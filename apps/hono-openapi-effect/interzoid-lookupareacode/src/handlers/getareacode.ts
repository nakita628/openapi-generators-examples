import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const getareacodeHandler = new Hono().get(
  '/getareacode',
  describeRoute({
    description: 'Gets telephone area code information for a given area code.',
    operationId: 'getareacode',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  Abbreviation: Schema.optionalKey(Schema.String),
                  AreaCode: Schema.optionalKey(Schema.String),
                  Code: Schema.optionalKey(Schema.String),
                  Credits: Schema.optionalKey(Schema.String),
                  Locale: Schema.optionalKey(Schema.String),
                  PrimaryCity: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
          },
        },
        description: 'Telephone area code information',
      },
      '400': { description: 'bad request - insufficient parameters' },
      '402': { description: 'credits exhausted' },
      '403': { description: 'invalid license API key' },
      '404': { description: 'area code not found' },
      '405': { description: 'method not allowed' },
      '500': { description: 'internal server error' },
    },
    summary: 'Gets telephone area code information',
    tags: ['Area Code Information'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ license: Schema.String, areacode: Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
