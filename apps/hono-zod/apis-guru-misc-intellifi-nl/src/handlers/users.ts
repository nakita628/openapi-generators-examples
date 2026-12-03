import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { IdReadOnlySchema, TimeCreatedSchema, TimeUpdatedSchema, UserSchema } from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    sValidator(
      'query',
      z.object({
        after: z.iso.datetime({ offset: true }).exactOptional(),
        after_id: z.string().exactOptional(),
        before: z.string().exactOptional(),
        before_id: z.string().exactOptional(),
        from: z.string().exactOptional(),
        from_id: z.string().exactOptional(),
        id_only: z.stringbool().default(false).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(100)
          .exactOptional(),
        populate: z.string().exactOptional(),
        results_only: z.stringbool().default(false).exactOptional(),
        select: z.string().exactOptional(),
        sort: z.string().default('-id').exactOptional(),
        until: z.string().exactOptional(),
        until_id: z.string().exactOptional(),
        timeout_s: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        id: IdReadOnlySchema.exactOptional(),
        time_created: TimeCreatedSchema.exactOptional(),
        time_updated: TimeUpdatedSchema.exactOptional(),
        email: z.string().exactOptional(),
        first_name: z.string().exactOptional(),
        last_name: z.string().exactOptional(),
        is_admin: z.stringbool().exactOptional(),
        is_locked: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/users', sValidator('json', UserSchema), (c) => { throw new Error('Not implemented') })
  .get('/users/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/users/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/users/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
