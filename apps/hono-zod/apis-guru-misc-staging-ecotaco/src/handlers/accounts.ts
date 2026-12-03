import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const accountsHandler = new Hono()
  .get(
    '/accounts',
    sValidator(
      'header',
      z.object({
        accept: z.string().exactOptional(),
        'accept-language': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts',
    sValidator(
      'header',
      z.object({
        accept: z.string().exactOptional(),
        'accept-language': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts',
    sValidator(
      'header',
      z.object({
        accept: z.string().exactOptional(),
        'accept-language': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/password',
    sValidator(
      'header',
      z.object({
        accept: z.string().exactOptional(),
        'accept-language': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/payment_methods',
    sValidator(
      'header',
      z.object({
        accept: z.string().exactOptional(),
        'accept-language': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/settings',
    sValidator(
      'header',
      z.object({
        accept: z.string().exactOptional(),
        'accept-language': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts/sign_in',
    sValidator(
      'header',
      z.object({
        accept: z.string().exactOptional(),
        'accept-language': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/update_password',
    sValidator(
      'header',
      z.object({
        accept: z.string().exactOptional(),
        'accept-language': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
