import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const apisHandler = new Hono()
  .get('/apis/authorization.k8s.io/v1/', (c) => { throw new Error('Not implemented') })
  .post(
    '/apis/authorization.k8s.io/v1/namespaces/:namespace/localsubjectaccessreviews',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ namespace: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dryRun: Schema.optionalKey(Schema.String),
          fieldManager: Schema.optionalKey(Schema.String),
          fieldValidation: Schema.optionalKey(Schema.String),
          pretty: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis/authorization.k8s.io/v1/selfsubjectaccessreviews',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dryRun: Schema.optionalKey(Schema.String),
          fieldManager: Schema.optionalKey(Schema.String),
          fieldValidation: Schema.optionalKey(Schema.String),
          pretty: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis/authorization.k8s.io/v1/selfsubjectrulesreviews',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dryRun: Schema.optionalKey(Schema.String),
          fieldManager: Schema.optionalKey(Schema.String),
          fieldValidation: Schema.optionalKey(Schema.String),
          pretty: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/apis/authorization.k8s.io/v1/subjectaccessreviews',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          dryRun: Schema.optionalKey(Schema.String),
          fieldManager: Schema.optionalKey(Schema.String),
          fieldValidation: Schema.optionalKey(Schema.String),
          pretty: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
