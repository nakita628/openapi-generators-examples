import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const blockTypeHandler = new Hono().get(
  '/:blockType/oauth/authorize',
  describeRoute({
    operationId: 'credentials.authorizeOAuth',
    responses: {
      '307': {
        description: 'OK',
        headers: { location: { schema: { type: 'string' }, required: true } },
      },
      '400': {
        description: '400',
        content: {
          'application/json': {
            schema: resolver(
              type(
                type({
                  defined: 'true',
                  code: "'BAD_REQUEST'",
                  status: '400',
                  message: 'string',
                  'data?': 'unknown',
                }),
              ).or(
                type({
                  defined: 'false',
                  code: 'string',
                  status: 'number',
                  message: 'string',
                  'data?': 'unknown',
                }),
              ),
            ),
          },
        },
      },
      '401': {
        description: '401',
        content: {
          'application/json': {
            schema: resolver(
              type(
                type({
                  defined: 'true',
                  code: "'UNAUTHORIZED'",
                  status: '401',
                  message: 'string',
                  'data?': 'unknown',
                }),
              ).or(
                type({
                  defined: 'false',
                  code: 'string',
                  status: 'number',
                  message: 'string',
                  'data?': 'unknown',
                }),
              ),
            ),
          },
        },
      },
      '403': {
        description: '403',
        content: {
          'application/json': {
            schema: resolver(
              type(
                type({
                  defined: 'true',
                  code: "'FORBIDDEN'",
                  status: '403',
                  message: 'string',
                  'data?': 'unknown',
                }),
              ).or(
                type({
                  defined: 'false',
                  code: 'string',
                  status: 'number',
                  message: 'string',
                  'data?': 'unknown',
                }),
              ),
            ),
          },
        },
      },
      '404': {
        description: '404',
        content: {
          'application/json': {
            schema: resolver(
              type(
                type({
                  defined: 'true',
                  code: "'NOT_FOUND'",
                  status: '404',
                  message: 'string',
                  'data?': 'unknown',
                }),
              ).or(
                type({
                  defined: 'false',
                  code: 'string',
                  status: 'number',
                  message: 'string',
                  'data?': 'unknown',
                }),
              ),
            ),
          },
        },
      },
      '500': {
        description: '500',
        content: {
          'application/json': {
            schema: resolver(
              type(
                type({
                  defined: 'true',
                  code: "'INTERNAL_SERVER_ERROR'",
                  status: '500',
                  message: 'string',
                  'data?': 'unknown',
                }),
              ).or(
                type({
                  defined: 'false',
                  code: 'string',
                  status: 'number',
                  message: 'string',
                  'data?': 'unknown',
                }),
              ),
            ),
          },
        },
      },
    },
  }),
  validator('param', type({ blockType: 'string' })),
  validator('query', type({ 'clientId?': 'string', 'state?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
