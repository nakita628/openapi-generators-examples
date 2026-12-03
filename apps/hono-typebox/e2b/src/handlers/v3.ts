import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { TemplateBuildRequestV3Schema } from '../components'

export const v3Handler = new Hono().post(
  '/v3/templates',
  tbValidator(
    'header',
    Type.Object({
      'idempotency-key': Type.Optional(
        Type.String({ pattern: '^[a-z0-9-]+$', minLength: 1, maxLength: 255 }),
      ),
    }),
  ),
  tbValidator('json', TemplateBuildRequestV3Schema),
  (c) => { throw new Error('Not implemented') },
)
