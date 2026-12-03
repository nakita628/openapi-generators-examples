import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  FunctionCompileRequestSchema,
  FunctionDryrunRequestSchema,
  FunctionDeploymentRequestSchema,
} from '../components'

export const functionsHandler = new Hono()
  .post(
    '/functions/compile',
    sValidator('json', Schema.toStandardSchemaV1(FunctionCompileRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/functions/dryruns',
    sValidator('json', Schema.toStandardSchemaV1(FunctionDryrunRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/functions/dryruns/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/functions/deployments',
    sValidator('json', Schema.toStandardSchemaV1(FunctionDeploymentRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/functions/deployments/:id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
