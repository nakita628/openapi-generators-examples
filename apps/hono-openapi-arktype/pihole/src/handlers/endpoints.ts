import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { type } from 'arktype'

export const endpointsHandler = new Hono().get(
  '/endpoints',
  describeRoute({
    summary: 'Get list of available API endpoints',
    tags: ['FTL information'],
    operationId: 'get_endpoints',
    description: 'This API hook returns the list of all available API endpoints.\n',
    responses: {
      '200': {
        description: 'OK',
        content: {
          'application/json': {
            schema: resolver(
              type(
                type({
                  'endpoints?': type({
                    'get?': type(
                      type({
                        'uri?': type('string').describe('URI'),
                        'parameters?': type('string').describe('Parameters'),
                      }),
                    ).array(),
                    'post?': type(
                      type({
                        'uri?': type('string').describe('URI'),
                        'parameters?': type('string').describe('Parameters'),
                      }),
                    ).array(),
                    'put?': type(
                      type({
                        'uri?': type('string').describe('URI'),
                        'parameters?': type('string').describe('Parameters'),
                      }),
                    ).array(),
                    'patch?': type(
                      type({
                        'uri?': type('string').describe('URI'),
                        'parameters?': type('string').describe('Parameters'),
                      }),
                    ).array(),
                    'delete?': type(
                      type({
                        'uri?': type('string').describe('URI'),
                        'parameters?': type('string').describe('Parameters'),
                      }),
                    ).array(),
                  }).describe('Endpoints'),
                }),
              ).and(Paths1authDeleteResponses404ContentApplication1jsonSchema),
            ),
          },
        },
      },
      '401': {
        description: 'Unauthorized',
        content: {
          'application/json': {
            schema: resolver(
              type(Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0).and(
                Paths1authDeleteResponses404ContentApplication1jsonSchema,
              ),
            ),
          },
        },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
