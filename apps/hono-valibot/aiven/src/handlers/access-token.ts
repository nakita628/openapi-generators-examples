import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  AccessTokenCreateRequestBodySchema,
  AccessTokenUpdateRequestBodySchema,
} from '../components'

export const accessTokenHandler = new Hono()
  .get('/access_token', (c) => { throw new Error('Not implemented') })
  .post('/access_token', sValidator('json', AccessTokenCreateRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/access_token/:token_prefix',
    sValidator('param', v.object({ token_prefix: v.string() })),
    sValidator('json', AccessTokenUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/access_token/:token_prefix',
    sValidator('param', v.object({ token_prefix: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
