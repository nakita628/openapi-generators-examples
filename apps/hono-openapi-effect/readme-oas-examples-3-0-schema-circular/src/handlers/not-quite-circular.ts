import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ZoneRulesSchema } from '../components'

export const notQuiteCircularHandler = new Hono().post(
  '/not-quite-circular',
  describeRoute({
    description:
      'This is a schema that is technically circular, but not in a way that will cause infinite recursion when processing it.',
    responses: { '200': { description: 'successful operation' } },
  }),
  validator(
    'json',
    Schema.toStandardSchemaV1(Schema.Struct({ rules: Schema.optionalKey(ZoneRulesSchema) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
