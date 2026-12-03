import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const recordsHandler = new Hono()
  .get(
    '/records',
    sValidator(
      'query',
      z.object({
        model: z.string(),
        cursor: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        filter: z.enum(['added', 'updated', 'deleted']).exactOptional(),
        modified_after: z.iso.datetime({ offset: true }).exactOptional(),
        delta: z.string().exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).max(100),
          )
          .exactOptional(),
        variant: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ 'connection-id': z.string(), 'provider-config-key': z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/records/prune',
    sValidator(
      'header',
      z.object({ 'connection-id': z.string(), 'provider-config-key': z.string() }),
    ),
    sValidator(
      'json',
      z.object({
        model: z.string().meta({ description: 'The data model to prune records from' }),
        variant: z.string().meta({ description: 'The variant of the model' }).exactOptional(),
        until_cursor: z
          .string()
          .meta({
            description:
              'Prune all records up to and including this cursor. Use the cursor value from _nango_metadata.cursor of the record you want to prune up to.',
          }),
        limit: z
          .int()
          .min(1)
          .max(10000)
          .meta({
            description:
              'The maximum number of records to prune in this request. Defaults to 1000.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
