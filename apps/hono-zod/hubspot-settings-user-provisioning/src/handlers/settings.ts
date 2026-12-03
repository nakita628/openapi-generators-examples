import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { PublicUserUpdateSchema, UserProvisionRequestSchema } from '../components'

export const settingsHandler = new Hono()
  .get(
    '/settings/users/2026-09',
    sValidator(
      'query',
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/settings/users/2026-09', sValidator('json', UserProvisionRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/settings/users/2026-09/roles', (c) => { throw new Error('Not implemented') })
  .get('/settings/users/2026-09/seats', (c) => { throw new Error('Not implemented') })
  .get('/settings/users/2026-09/teams', (c) => { throw new Error('Not implemented') })
  .get(
    '/settings/users/2026-09/:userId',
    sValidator('param', z.object({ userId: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        idProperty: z
          .enum(['EMAIL', 'USER_ID'])
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/settings/users/2026-09/:userId',
    sValidator('param', z.object({ userId: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        idProperty: z
          .enum(['EMAIL', 'USER_ID'])
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    sValidator('json', PublicUserUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/users/2026-09/:userId',
    sValidator('param', z.object({ userId: z.string().meta({ examples: [null] }) })),
    sValidator(
      'query',
      z.object({
        idProperty: z
          .enum(['EMAIL', 'USER_ID'])
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
