import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { PublicUserUpdateSchema, UserProvisionRequestSchema } from '../components'

export const settingsHandler = new Hono()
  .get(
    '/settings/users/2026-09',
    sValidator(
      'query',
      v.partial(
        v.object({
          after: v.pipe(v.string(), v.metadata({ examples: [null] })),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [null] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/settings/users/2026-09', sValidator('json', UserProvisionRequestSchema), (c) => { throw new Error('Not implemented') })
  .get('/settings/users/2026-09/roles', (c) => { throw new Error('Not implemented') })
  .get('/settings/users/2026-09/seats', (c) => { throw new Error('Not implemented') })
  .get('/settings/users/2026-09/teams', (c) => { throw new Error('Not implemented') })
  .get(
    '/settings/users/2026-09/:userId',
    sValidator('param', v.object({ userId: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
    sValidator(
      'query',
      v.partial(
        v.object({
          idProperty: v.pipe(v.picklist(['EMAIL', 'USER_ID']), v.metadata({ examples: [null] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/settings/users/2026-09/:userId',
    sValidator('param', v.object({ userId: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
    sValidator(
      'query',
      v.partial(
        v.object({
          idProperty: v.pipe(v.picklist(['EMAIL', 'USER_ID']), v.metadata({ examples: [null] })),
        }),
      ),
    ),
    sValidator('json', PublicUserUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/settings/users/2026-09/:userId',
    sValidator('param', v.object({ userId: v.pipe(v.string(), v.metadata({ examples: [null] })) })),
    sValidator(
      'query',
      v.partial(
        v.object({
          idProperty: v.pipe(v.picklist(['EMAIL', 'USER_ID']), v.metadata({ examples: [null] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
