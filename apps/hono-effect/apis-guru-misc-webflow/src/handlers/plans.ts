import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { EmptySchema } from '../components'

export const plansHandler = new Hono()
  .get(
    '/plans',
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
  .options('/plans', sValidator('json', Schema.toStandardSchemaV1(EmptySchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/plans/:planId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ planId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/plans/:planId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ planId: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(EmptySchema)),
    (c) => { throw new Error('Not implemented') },
  )
