import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TemplateBuildRequestV3Schema } from '../components'

export const v3Handler = new Hono().post(
  '/v3/templates',
  sValidator(
    'header',
    z.object({
      'idempotency-key': z
        .string()
        .regex(/^[a-z0-9-]+$/)
        .min(1)
        .max(255)
        .exactOptional(),
    }),
  ),
  sValidator('json', TemplateBuildRequestV3Schema),
  (c) => { throw new Error('Not implemented') },
)
