import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AccessTokenCreateRequestBodySchema,
  AccessTokenUpdateRequestBodySchema,
} from '../components'

export const accessTokenHandler = new Hono()
  .get('/access_token', (c) => { throw new Error('Not implemented') })
  .post('/access_token', sValidator('json', AccessTokenCreateRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/access_token/:token_prefix',
    sValidator('param', z.object({ token_prefix: z.string() })),
    sValidator('json', AccessTokenUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/access_token/:token_prefix',
    sValidator('param', z.object({ token_prefix: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
