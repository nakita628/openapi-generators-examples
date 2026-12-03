import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const getSessionInfoHandler = new Hono()
  .get(
    '/getSessionInfo',
    describeRoute({
      operationId: 'getSessionInfoUsingGET',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'code?': 'number.integer',
                  'data?': type({
                    'info?': type({
                      'authorID?': 'string',
                      'groupID?': 'string',
                      'id?': 'string',
                      'validUntil?': 'number.integer',
                    }),
                  }),
                  'message?': 'string',
                }),
              ),
            },
          },
          description: 'ok (code 0)',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }),
              ),
            },
          },
          description: 'generic api error (code 1)',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }),
              ),
            },
          },
          description: 'no or wrong API key (code 4)',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }),
              ),
            },
          },
          description: 'internal api error (code 2)',
        },
      },
      summary: 'returns informations about a session',
      tags: ['session'],
    }),
    validator('query', type({ 'sessionID?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/getSessionInfo',
    describeRoute({
      operationId: 'getSessionInfoUsingPOST',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'code?': 'number.integer',
                  'data?': type({
                    'info?': type({
                      'authorID?': 'string',
                      'groupID?': 'string',
                      'id?': 'string',
                      'validUntil?': 'number.integer',
                    }),
                  }),
                  'message?': 'string',
                }),
              ),
            },
          },
          description: 'ok (code 0)',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }),
              ),
            },
          },
          description: 'generic api error (code 1)',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }),
              ),
            },
          },
          description: 'no or wrong API key (code 4)',
        },
        '500': {
          content: {
            'application/json': {
              schema: resolver(
                type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }),
              ),
            },
          },
          description: 'internal api error (code 2)',
        },
      },
      summary: 'returns informations about a session',
      tags: ['session'],
    }),
    validator('query', type({ 'sessionID?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
