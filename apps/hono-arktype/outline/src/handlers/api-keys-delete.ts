import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const apiKeysDeleteHandler = new Hono().post(
  '/apiKeys.delete',
  sValidator(
    'json',
    type({ id: type('string.uuid').describe('Unique identifier for the API key.') }),
  ),
  (c) => { throw new Error('Not implemented') },
)
