import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { JobValidateRequestSchema } from '../components'

export const validateHandler = new Hono().post(
  '/validate/job',
  sValidator(
    'query',
    v.partial(
      v.object({ region: v.string(), namespace: v.string(), idempotency_token: v.string() }),
    ),
  ),
  sValidator('header', v.partial(v.object({ 'x-nomad-token': v.string() }))),
  sValidator('json', JobValidateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
