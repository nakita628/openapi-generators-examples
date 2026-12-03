import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const pathHandler = new Hono().get(
  '/:path',
  describeRoute({ tags: ['StaticResource'], responses: { '200': { description: 'OK' } } }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({ path: Schema.String.check(Schema.isPattern(/^(?!(api|feed)\/).*/)) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
