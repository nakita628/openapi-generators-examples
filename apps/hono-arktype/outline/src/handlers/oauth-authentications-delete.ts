import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const oauthAuthenticationsDeleteHandler = new Hono().post(
  '/oauthAuthentications.delete',
  sValidator('json', type({ oauthClientId: 'string.uuid', 'scope?': 'string[]' })),
  (c) => { throw new Error('Not implemented') },
)
