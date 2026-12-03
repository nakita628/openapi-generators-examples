import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { EmptySchema } from '../components'

export const deploymentEnvironmentsHandler = new Hono()
  .get(
    '/deploymentEnvironments',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          owner: Schema.optionalKey(Schema.String),
          nextToken: Schema.optionalKey(Schema.String),
          maxResults: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/deploymentEnvironments',
    sValidator('json', Schema.toStandardSchemaV1(EmptySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/deploymentEnvironments/:deploymentEnvironmentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ deploymentEnvironmentId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/deploymentEnvironments/:deploymentEnvironmentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ deploymentEnvironmentId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EmptySchema)),
    (c) => { throw new Error('Not implemented') },
  )
