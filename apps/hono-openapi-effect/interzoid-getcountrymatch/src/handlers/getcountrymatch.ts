import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const getcountrymatchHandler = new Hono().get(
  '/getcountrymatch',
  describeRoute({
    description: 'Gets a similarity key to use for matching purposes for country name data',
    operationId: 'getcountrymatch',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  Code: Schema.optionalKey(Schema.String),
                  Credits: Schema.optionalKey(Schema.String),
                  Simkey: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
          },
        },
        description: 'Generated similarity key for country name data',
      },
      '400': { description: 'bad request - insufficient parameters' },
      '402': { description: 'credits exhausted' },
      '403': { description: 'invalid license API key' },
      '405': { description: 'method not allowed' },
      '500': { description: 'internal server error' },
    },
    summary: 'Gets a similarity key for matching purposes for country name data',
    tags: ['Country Match Similarity Key'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ license: Schema.String, country: Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
