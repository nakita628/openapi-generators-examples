import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DateFilterSchema, MetadataSchema, AdrIdSchema, AddressEditableSchema } from '../components'

export const addressesHandler = new Hono()
  .get(
    '/addresses',
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '10',
          ),
          v.metadata({ examples: [10], default: 10 }),
        ),
        'before/after': v.optional(
          v.intersect([
            v.partial(
              v.object({
                before: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                  ),
                ),
                after: v.pipe(
                  v.string(),
                  v.description(
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                  ),
                ),
              }),
            ),
            v.union([v.any(), v.any()]),
          ]),
        ),
        include: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        date_created: v.optional(DateFilterSchema),
        metadata: v.optional(MetadataSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/addresses',
    sValidator('json', AddressEditableSchema),
    sValidator('form', AddressEditableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/addresses/:adr_id', sValidator('param', v.object({ adr_id: AdrIdSchema })), (c) => { throw new Error('Not implemented') })
  .delete('/addresses/:adr_id', sValidator('param', v.object({ adr_id: AdrIdSchema })), (c) => { throw new Error('Not implemented') })
