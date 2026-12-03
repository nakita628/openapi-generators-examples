import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { JobValidateRequestSchema } from '../components'

export const validateHandler = new Hono().post(
  '/validate/job',
  sValidator(
    'query',
    type({ 'region?': 'string', 'namespace?': 'string', 'idempotency_token?': 'string' }),
  ),
  sValidator('header', type({ 'x-nomad-token?': 'string' })),
  sValidator('json', JobValidateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
