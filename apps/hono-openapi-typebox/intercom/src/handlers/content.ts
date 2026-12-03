import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ContentBulkActionRequestSchema,
  ContentBulkActionResponseSchema,
  ContentSearchResponseSchema,
  ErrorSchema,
  IntercomVersionSchema,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              schema: resolver(toStandardSchemaV1(ContentBulkActionResponseSchema)),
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
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
        '422': {
          description: 'Invalid action, content_ids, or action-specific parameters',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    validator('json', toStandardSchemaV1(ContentBulkActionRequestSchema)),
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
              schema: resolver(toStandardSchemaV1(ContentSearchResponseSchema)),
            },
          },
        },
        '400': {
          description:
            'Page number too high. `page` multiplied by `per_page` must not exceed 10,000, and `page` must not exceed 5001. Going over the 10,000 window returns `bad_request`.',
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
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
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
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
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          query: Type.Optional(Type.String({ maxLength: 500 })),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          per_page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 50,
                () => 'must be <= 50',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          states: Type.Optional(
            Type.Array(Type.Union([Type.Literal('published'), Type.Literal('draft')])),
          ),
          locales: Type.Optional(Type.Array(Type.String())),
          tag_ids: Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          ),
          tag_operator: Type.Optional(Type.Union([Type.Literal('IN'), Type.Literal('NIN')])),
          any_tag_ids: Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          ),
          folder_ids: Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          ),
          folder_entity_type: Type.Optional(Type.Literal('folder')),
          content_types: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('snippet'),
                Type.Literal('external_content'),
                Type.Literal('file_source_content'),
                Type.Literal('internal_article'),
                Type.Literal('article'),
              ]),
            ),
          ),
          copilot_state: Type.Optional(Type.Union([Type.Literal('on'), Type.Literal('off')])),
          fin_service_state: Type.Optional(Type.Union([Type.Literal('on'), Type.Literal('off')])),
          fin_sales_state: Type.Optional(Type.Union([Type.Literal('on'), Type.Literal('off')])),
          created_by_ids: Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          ),
          last_updated_by_ids: Type.Optional(
            Type.Array(
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
            ),
          ),
          created_at_after: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          created_at_before: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          updated_at_after: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          updated_at_before: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'intercom-version': Type.Optional(IntercomVersionSchema) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
