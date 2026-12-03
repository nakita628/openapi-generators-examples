import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { AboutSchema } from '../components'

export const aboutHandler = new Hono().get(
  '/about',
  describeRoute({
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(AboutSchema)) },
          'application/x-yaml': { schema: resolver(Schema.toStandardSchemaV1(AboutSchema)) },
          'application/xml': { schema: resolver(Schema.toStandardSchemaV1(AboutSchema)) },
        },
        description:
          '**The metadata about this API&#58; version number, release date and available languages.**\n',
      },
      '400': { description: '**At least one error was found in the request parameters.**\n' },
      '405': { description: '**HTTP method POST is not allowed.**\n' },
      '500': { description: '**Unexpected server error.**                \n' },
    },
    summary:
      'Metadata about this API&#58; version number, release date and available languages.\n\nMetadata requests are NOT billed.\n',
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ outputFormat: Schema.optionalKey(Schema.String) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
