import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TemplateBuildRequestV3Schema } from '../components'

export const v3Handler = new Hono().post(
  '/v3/templates',
  sValidator(
    'header',
    v.partial(
      v.object({
        'idempotency-key': v.pipe(
          v.string(),
          v.regex(/^[a-z0-9-]+$/),
          v.minCodePoints(1),
          v.maxCodePoints(255),
        ),
      }),
    ),
  ),
  sValidator('json', TemplateBuildRequestV3Schema),
  (c) => { throw new Error('Not implemented') },
)
