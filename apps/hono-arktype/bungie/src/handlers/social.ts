import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const socialHandler = new Hono()
  .get('/Social/Friends/', (c) => { throw new Error('Not implemented') })
  .get('/Social/Friends/Requests/', (c) => { throw new Error('Not implemented') })
  .post(
    '/Social/Friends/Add/:membershipId/',
    sValidator('param', type({ membershipId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Social/Friends/Requests/Accept/:membershipId/',
    sValidator('param', type({ membershipId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Social/Friends/Requests/Decline/:membershipId/',
    sValidator('param', type({ membershipId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Social/Friends/Remove/:membershipId/',
    sValidator('param', type({ membershipId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Social/Friends/Requests/Remove/:membershipId/',
    sValidator('param', type({ membershipId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Social/PlatformFriends/:friendPlatform/:page/',
    sValidator(
      'param',
      type({
        friendPlatform: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        page: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
