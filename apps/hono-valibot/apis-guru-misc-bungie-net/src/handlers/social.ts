import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const socialHandler = new Hono()
  .get('/Social/Friends/', (c) => { throw new Error('Not implemented') })
  .post(
    '/Social/Friends/Add/:membershipId/',
    sValidator('param', v.object({ membershipId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Social/Friends/Remove/:membershipId/',
    sValidator('param', v.object({ membershipId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Social/Friends/Requests/', (c) => { throw new Error('Not implemented') })
  .post(
    '/Social/Friends/Requests/Accept/:membershipId/',
    sValidator('param', v.object({ membershipId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Social/Friends/Requests/Decline/:membershipId/',
    sValidator('param', v.object({ membershipId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Social/Friends/Requests/Remove/:membershipId/',
    sValidator('param', v.object({ membershipId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Social/PlatformFriends/:friendPlatform/:page/',
    sValidator(
      'param',
      v.object({
        friendPlatform: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        page: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
