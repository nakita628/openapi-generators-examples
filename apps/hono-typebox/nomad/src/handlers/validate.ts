import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { JobValidateRequestSchema } from '../components'

export const validateHandler = new Hono().post(
  '/validate/job',
  tbValidator(
    'query',
    Type.Object({
      region: Type.Optional(Type.String()),
      namespace: Type.Optional(Type.String()),
      idempotency_token: Type.Optional(Type.String()),
    }),
  ),
  tbValidator('header', Type.Object({ 'x-nomad-token': Type.Optional(Type.String()) })),
  tbValidator('json', JobValidateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
