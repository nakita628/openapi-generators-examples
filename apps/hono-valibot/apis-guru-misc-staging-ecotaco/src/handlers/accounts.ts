import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const accountsHandler = new Hono()
  .get(
    '/accounts',
    sValidator(
      'header',
      v.partial(v.object({ accept: v.string(), 'accept-language': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts',
    sValidator(
      'header',
      v.partial(v.object({ accept: v.string(), 'accept-language': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts',
    sValidator(
      'header',
      v.partial(v.object({ accept: v.string(), 'accept-language': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/password',
    sValidator(
      'header',
      v.partial(v.object({ accept: v.string(), 'accept-language': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/payment_methods',
    sValidator(
      'header',
      v.partial(v.object({ accept: v.string(), 'accept-language': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/settings',
    sValidator(
      'header',
      v.partial(v.object({ accept: v.string(), 'accept-language': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/sign_in',
    sValidator(
      'header',
      v.partial(v.object({ accept: v.string(), 'accept-language': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/update_password',
    sValidator(
      'header',
      v.partial(v.object({ accept: v.string(), 'accept-language': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
