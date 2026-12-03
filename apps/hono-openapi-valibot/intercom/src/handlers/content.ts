import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ContentBulkActionRequestSchema,
  ContentBulkActionResponseSchema,
  ContentSearchResponseSchema,
  ErrorSchema,
  IntercomVersionSchema,
} from '../components'

export const contentHandler = new Hono()
  .post(
    '/content/bulk_actions',
    describeRoute({
      summary: 'Run a bulk action on Knowledge Hub content',
      tags: ['Content'],
      operationId: 'bulkContentActions',
      description:
        "Asynchronously run a bulk action over up to 1,000 Knowledge Hub content items.\n\nSix actions are supported:\n  * `publish` and `unpublish` — apply to `article_content` only.\n  * `delete` — permanently delete content (excludes synced sources and `external_content`).\n  * `set_availability` — toggle Fin AI Agent, Copilot, and Sales Agent availability flags.\n  * `set_audience` — manage segment membership on content.\n  * `update_tags` — apply and/or remove existing tags on content. Unlike the other\n    actions, `update_tags` addresses articles by the parent `article` id, not\n    `article_content`. Tags must already exist and not be archived; supply at least one of\n    `add_tag_ids` / `remove_tag_ids`.\n\nThe endpoint validates the request, enqueues background work, and returns 202 with a\nplaceholder envelope. Items whose `type` is not in the action's allowlist are silently\ndropped before processing. Articles imported from synced sources (Confluence, Notion,\nZendesk, Salesforce Knowledge, etc.) are silently skipped on `delete` — they can only be\nremoved by disconnecting the underlying import source.\n\nRequires the `write_content` OAuth scope.\n",
      responses: {
        '202': {
          description: 'Accepted — work has been enqueued',
          content: {
            'application/json': {
              examples: {
                Queued: {
                  summary: 'Queued',
                  value: { type: 'content_bulk_action', status: 'queued' },
                },
              },
              schema: resolver(ContentBulkActionResponseSchema),
            },
          },
        },
        '401': {
          description:
            'Unauthorized. The token is invalid or is missing the `write_content` OAuth scope',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '12a938a3-314e-4939-b773-5cd45738bd21',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'a3e5b8e2-1234-5678-9abc-def012345678',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(ErrorSchema),
            },
          },
        },
        '422': {
          description: 'Invalid action, content_ids, or action-specific parameters',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    validator('json', ContentBulkActionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/content/search',
    describeRoute({
      summary: 'Search knowledge base contents',
      tags: ['Content'],
      operationId: 'searchContent',
      description:
        'Search the knowledge base contents — articles, snippets, external pages, uploaded files, and internal articles — using a keyword query.\n\nEach result row has a `type` discriminator. Most types (`content_snippet`, `external_content`, `file_source_content`, `internal_article`) return a flat `{ type, id, title }` shape. Help center articles return a nested shape with a `contents[]` array, one entry per locale.\n\nRequires the `read_content` OAuth scope.\n',
      responses: {
        '200': {
          description: 'Search successful',
          content: {
            'application/json': {
              examples: {
                'Search successful': {
                  value: {
                    type: 'list',
                    total_count: 5,
                    pages: { type: 'pages', page: 1, per_page: 10, total_pages: 1 },
                    data: [
                      { type: 'content_snippet', id: '123', title: 'Billing FAQ' },
                      { type: 'external_content', id: '456', title: 'How to reset your password' },
                      { type: 'file_source_content', id: '789', title: 'billing-guide.pdf' },
                      { type: 'internal_article', id: '012', title: 'Internal SOP: Refunds' },
                      {
                        type: 'article',
                        id: '345',
                        title: 'Billing FAQ',
                        contents: [
                          {
                            type: 'article_content',
                            id: '678',
                            title: 'Billing FAQ',
                            locale: 'en',
                          },
                          {
                            type: 'article_content',
                            id: '910',
                            title: 'Facturation FAQ',
                            locale: 'fr',
                          },
                        ],
                      },
                    ],
                  },
                },
              },
              schema: resolver(ContentSearchResponseSchema),
            },
          },
        },
        '400': {
          description:
            'Page number too high. `page` multiplied by `per_page` must not exceed 10,000, and `page` must not exceed 5001. Going over the 10,000 window returns `bad_request`.',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
        '401': {
          description:
            'Unauthorized. The token is invalid or is missing the `read_content` OAuth scope',
          content: {
            'application/json': {
              examples: {
                Unauthorized: {
                  value: {
                    type: 'error.list',
                    request_id: '12a938a3-314e-4939-b773-5cd45738bd21',
                    errors: [{ code: 'unauthorized', message: 'Access Token Invalid' }],
                  },
                },
                'Token lacks required scope': {
                  value: {
                    type: 'error.list',
                    request_id: 'a3e5b8e2-1234-5678-9abc-def012345678',
                    errors: [
                      { code: 'token_unauthorized', message: 'Not authorized to access resource' },
                    ],
                  },
                },
              },
              schema: resolver(ErrorSchema),
            },
          },
        },
        '422': {
          description: 'Invalid filter value',
          content: {
            'application/json': {
              examples: {
                'Invalid states value': {
                  value: {
                    type: 'error.list',
                    request_id: 'f0c3b8a5-1d62-4e97-a4b1-8c7e2d5a9f30',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'invalid value for states: "foo"; must be one of published, draft',
                      },
                    ],
                  },
                },
                'Incomplete folder filter': {
                  value: {
                    type: 'error.list',
                    request_id: '1a5e7c9d-3b84-4f20-96d1-e2b8a4c6f503',
                    errors: [
                      {
                        code: 'parameter_invalid',
                        message: 'folder_ids and folder_entity_type must be provided together',
                      },
                    ],
                  },
                },
              },
              schema: resolver(ErrorSchema),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        query: v.optional(v.pipe(v.string(), v.maxCodePoints(500))),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        per_page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(50),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        states: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.picklist(['published', 'draft'])),
          ),
        ),
        locales: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        tag_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        tag_operator: v.optional(v.picklist(['IN', 'NIN'])),
        any_tag_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        folder_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        folder_entity_type: v.optional(v.literal('folder')),
        content_types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'snippet',
                'external_content',
                'file_source_content',
                'internal_article',
                'article',
              ]),
            ),
          ),
        ),
        copilot_state: v.optional(v.picklist(['on', 'off'])),
        fin_service_state: v.optional(v.picklist(['on', 'off'])),
        fin_sales_state: v.optional(v.picklist(['on', 'off'])),
        created_by_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        last_updated_by_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        created_at_after: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        created_at_before: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        updated_at_after: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        updated_at_before: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'intercom-version': IntercomVersionSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
