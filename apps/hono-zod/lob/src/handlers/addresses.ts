import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  DateFilterSchema,
  MetadataSchema,
  AdrIdSchema,
  AddressEditableUsSchema,
  AddressEditableIntlSchema,
  AddressEditableSchema,
} from '../components'

export const addressesHandler = new Hono()
  .get(
    '/addresses',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .default(10)
          .meta({ examples: [10] })
          .exactOptional(),
        'before/after': z
          .intersection(
            z.object({
              before: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                })
                .exactOptional(),
              after: z
                .string()
                .meta({
                  description:
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                })
                .exactOptional(),
            }),
            z.union([z.any(), z.any()]),
          )
          .exactOptional(),
        include: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        date_created: DateFilterSchema.exactOptional(),
        metadata: MetadataSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/addresses',
    sValidator('json', AddressEditableSchema),
    sValidator('form', z.union([AddressEditableUsSchema, AddressEditableIntlSchema])),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/addresses/:adr_id', sValidator('param', z.object({ adr_id: AdrIdSchema })), (c) => { throw new Error('Not implemented') })
  .delete('/addresses/:adr_id', sValidator('param', z.object({ adr_id: AdrIdSchema })), (c) => { throw new Error('Not implemented') })
