import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const getfullnamematchHandler = new Hono().get(
  '/getfullnamematch',
  describeRoute({
    description:
      'Gets a similarity key for matching purposes for full name data, where first and last name are part of the same field.',
    operationId: 'getfullnamematch',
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
        description: 'Generated similarity key for full name data',
      },
      '400': { description: 'bad request - insufficient parameters' },
      '402': { description: 'credits exhausted' },
      '403': { description: 'invalid license API key' },
      '405': { description: 'method not allowed' },
      '500': { description: 'internal server error' },
    },
    summary: 'Gets a similarity key for matching purposes for full name data',
    tags: ['Full Name Match Similarity Key'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ license: Schema.String, fullname: Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
