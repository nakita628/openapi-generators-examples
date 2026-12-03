import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { EditTeamOptionSchema } from '../components'

export const teamsHandler = new Hono()
  .get(
    '/teams/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teams/:id',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/teams/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    sValidator('json', EditTeamOptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:id/activities/feeds',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        date: z.iso.date().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:id/members',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:id/members/:username',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()), username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/teams/:id/members/:username',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()), username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teams/:id/members/:username',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()), username: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:id/repos',
    sValidator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/teams/:id/repos/:org/:repo',
    sValidator(
      'param',
      z.object({ id: z.coerce.bigint().pipe(z.int64()), org: z.string(), repo: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/teams/:id/repos/:org/:repo',
    sValidator(
      'param',
      z.object({ id: z.coerce.bigint().pipe(z.int64()), org: z.string(), repo: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/teams/:id/repos/:org/:repo',
    sValidator(
      'param',
      z.object({ id: z.coerce.bigint().pipe(z.int64()), org: z.string(), repo: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
