import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const apisHandler = new Hono()
  .get('/apis/authorization.k8s.io/v1/', (c) => { throw new Error('Not implemented') })
  .post(
    '/apis/authorization.k8s.io/v1/namespaces/:namespace/localsubjectaccessreviews',
    tbValidator('param', Type.Object({ namespace: Type.String() })),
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
    '/apis/authorization.k8s.io/v1/selfsubjectaccessreviews',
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
    '/apis/authorization.k8s.io/v1/selfsubjectrulesreviews',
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
    '/apis/authorization.k8s.io/v1/subjectaccessreviews',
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
