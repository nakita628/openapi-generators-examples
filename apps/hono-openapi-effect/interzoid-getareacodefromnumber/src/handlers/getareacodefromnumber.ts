import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const getareacodefromnumberHandler = new Hono().get(
  '/getareacodefromnumber',
  describeRoute({
    description:
      'The area code will be parsed out of a telephone number and used to retrieve information about the area code.',
    operationId: 'getareacodefromnumber',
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
        description: 'Telephone number area code information',
      },
      '400': { description: 'bad request - insufficient parameters' },
      '402': { description: 'credits exhausted' },
      '403': { description: 'invalid license API key' },
      '404': { description: 'area code not found' },
      '405': { description: 'method not allowed' },
      '500': { description: 'internal server error' },
    },
    summary: 'Gets area code information from a telephone number',
    tags: ['Area Code Information'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ license: Schema.String, number: Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
