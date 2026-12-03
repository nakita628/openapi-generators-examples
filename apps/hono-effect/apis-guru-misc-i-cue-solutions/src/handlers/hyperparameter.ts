import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { HyperparameterModelSchema } from '../components'

export const hyperparameterHandler = new Hono()
  .get(
    '/hyperparameter',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hyperparameter',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(HyperparameterModelSchema)),
    (c) => { throw new Error('Not implemented') },
  )
