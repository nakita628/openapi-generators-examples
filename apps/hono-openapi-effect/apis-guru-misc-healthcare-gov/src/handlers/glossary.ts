import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { GlossaryPageSchema } from '../components'

export const glossaryHandler = new Hono().get(
  '/glossary/:pageName:mediaTypeExtension',
  describeRoute({
    description: 'Returns pages content.',
    responses: {
      '200': {
        content: {
          'application/html': { schema: resolver(Schema.toStandardSchemaV1(GlossaryPageSchema)) },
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
