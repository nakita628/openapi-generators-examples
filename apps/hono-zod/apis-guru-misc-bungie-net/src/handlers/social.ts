import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const socialHandler = new Hono()
  .get('/Social/Friends/', (c) => { throw new Error('Not implemented') })
  .post(
    '/Social/Friends/Add/:membershipId/',
    sValidator('param', z.object({ membershipId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Social/Friends/Remove/:membershipId/',
    sValidator('param', z.object({ membershipId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Social/Friends/Requests/', (c) => { throw new Error('Not implemented') })
  .post(
    '/Social/Friends/Requests/Accept/:membershipId/',
    sValidator('param', z.object({ membershipId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Social/Friends/Requests/Decline/:membershipId/',
    sValidator('param', z.object({ membershipId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Social/Friends/Requests/Remove/:membershipId/',
    sValidator('param', z.object({ membershipId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Social/PlatformFriends/:friendPlatform/:page/',
    sValidator(
      'param',
      z.object({
        friendPlatform: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        page: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
