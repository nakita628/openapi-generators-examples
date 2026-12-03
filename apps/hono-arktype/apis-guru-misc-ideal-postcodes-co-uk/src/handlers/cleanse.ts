import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ApiKeyParamSchema } from '../components'

export const cleanseHandler = new Hono().post(
  '/cleanse/addresses',
  sValidator('query', type({ 'api_key?': ApiKeyParamSchema })),
  sValidator(
    'json',
    type({ query: type('string').describe('Freeform address input to cleanse\n') }),
  ),
  (c) => { throw new Error('Not implemented') },
)
