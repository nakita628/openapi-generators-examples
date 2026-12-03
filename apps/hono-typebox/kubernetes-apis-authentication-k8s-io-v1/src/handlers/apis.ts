import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const apisHandler = new Hono()
  .get('/apis/authentication.k8s.io/v1/', (c) => { throw new Error('Not implemented') })
  .post(
    '/apis/authentication.k8s.io/v1/selfsubjectreviews',
    tbValidator(
      'query',
      Type.Object({
        dryRun: Type.Optional(Type.String()),
        fieldManager: Type.Optional(Type.String()),
        fieldValidation: Type.Optional(Type.String()),
        pretty: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis/authentication.k8s.io/v1/tokenreviews',
    tbValidator(
      'query',
      Type.Object({
        dryRun: Type.Optional(Type.String()),
        fieldManager: Type.Optional(Type.String()),
        fieldValidation: Type.Optional(Type.String()),
        pretty: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
