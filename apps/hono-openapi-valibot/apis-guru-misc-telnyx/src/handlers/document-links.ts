import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  GenericErrorResponseResponse,
  ListDocServiceDocumentLinksResponseResponse,
} from '../components'

export const documentLinksHandler = new Hono().get(
  '/document_links',
  describeRoute({
    description: 'List all documents links ordered by created_at descending.',
    operationId: 'listDocumentLinks',
    responses: {
      '200': ListDocServiceDocumentLinksResponseResponse,
      default: GenericErrorResponseResponse,
    },
    summary: 'List all document links',
    tags: ['Documents'],
  }),
  validator(
    'query',
    v.object({
      'page[number]': v.pipe(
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
      'page[size]': v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(250),
          ),
          '20',
        ),
        v.metadata({ default: 20 }),
      ),
      'filter[document_id]': v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      ),
      'filter[linked_record_type]': v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['porting_order'] })),
      ),
      'filter[linked_resource_id]': v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
