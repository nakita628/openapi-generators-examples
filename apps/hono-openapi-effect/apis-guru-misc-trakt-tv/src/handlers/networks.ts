import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const networksHandler = new Hono().get(
  '/networks',
  describeRoute({
    description: 'Get a list of all TV networks, including the name.',
    operationId: 'Get networks',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: { value: [{ name: 'A&E' }, { name: 'ABC (US)' }, { name: 'AMC' }] },
            },
          },
        },
        description: 'OK',
        headers: {},
      },
    },
    summary: 'Get networks',
    tags: ['Networks'],
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'trakt-api-version': Schema.optionalKey(Schema.String),
        'trakt-api-key': Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
