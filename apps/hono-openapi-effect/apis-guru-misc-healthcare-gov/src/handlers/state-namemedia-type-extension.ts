import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { StatePageSchema } from '../components'

export const stateNamemediaTypeExtensionHandler = new Hono().get(
  '/:stateName:mediaTypeExtension',
  describeRoute({
    description: 'Returns pages content.',
    responses: {
      '200': {
        content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(StatePageSchema)) } },
        description: 'OK',
      },
      '404': { description: 'Resource not found.' },
    },
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({ mediaTypeExtension: Schema.Literal('.json'), stateName: Schema.String }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
