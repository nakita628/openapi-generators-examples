import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
  AccessTokenCreateRequestBodySchema,
  AccessTokenUpdateRequestBodySchema,
} from '../components'

export const accessTokenHandler = new Hono()
  .get('/access_token', (c) => { throw new Error('Not implemented') })
  .post('/access_token', tbValidator('json', AccessTokenCreateRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/access_token/:token_prefix',
    tbValidator('param', Type.Object({ token_prefix: Type.String() })),
    tbValidator('json', AccessTokenUpdateRequestBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/access_token/:token_prefix',
    tbValidator('param', Type.Object({ token_prefix: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
