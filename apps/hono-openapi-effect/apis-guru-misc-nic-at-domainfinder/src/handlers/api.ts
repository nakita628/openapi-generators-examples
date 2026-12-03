import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const apiHandler = new Hono().get(
  '/api/v1/suggest',
  describeRoute({
    description:
      'Provides a list of available .at domain names related to the given input term or domain',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({ '': Schema.optionalKey(Schema.Array(Schema.String)) }).annotate({
                  jsonSchemaExamples: [['mynewdomain.at', 'newdomain.at']],
                }),
              ),
            ),
          },
        },
        description: 'List of domain suggestions',
      },
    },
    summary: 'Get .at domain name suggestions',
  }),
  validator('query', Schema.toStandardSchemaV1(Schema.Struct({ term: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
