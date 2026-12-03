import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { PageSchema } from '../components'

export const pageNamemediaTypeExtensionHandler = new Hono().get(
  '/:pageName:mediaTypeExtension',
  describeRoute({
    description: 'Returns pages content.',
    responses: {
      '200': {
        content: {
          'application/html': { schema: resolver(Schema.toStandardSchemaV1(PageSchema)) },
        },
        description: 'OK',
      },
      '404': { description: 'Resource not found.' },
    },
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({ mediaTypeExtension: Schema.Literal('.json'), pageName: Schema.String }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
