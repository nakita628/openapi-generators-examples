import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { JobValidateRequestSchema } from '../components'

export const validateHandler = new Hono().post(
  '/validate/job',
  sValidator(
    'query',
    z.object({
      region: z.string().exactOptional(),
      namespace: z.string().exactOptional(),
      idempotency_token: z.string().exactOptional(),
    }),
  ),
  sValidator('header', z.object({ 'x-nomad-token': z.string().exactOptional() })),
  sValidator('json', JobValidateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
