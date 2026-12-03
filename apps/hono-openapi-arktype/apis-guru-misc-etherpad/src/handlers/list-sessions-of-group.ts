import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const listSessionsOfGroupHandler = new Hono()
  .get(
    '/listSessionsOfGroup',
    describeRoute({
      operationId: 'listSessionsOfGroupUsingGET',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'code?': 'number.integer',
                  'data?': type({
                    'sessions?': type(
                      type({
                        'authorID?': 'string',
                        'groupID?': 'string',
                        'id?': 'string',
                        'validUntil?': 'number.integer',
                      }),
                    ).array(),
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
      summary: '',
      tags: ['group'],
    }),
    validator('query', type({ 'groupID?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/listSessionsOfGroup',
    describeRoute({
      operationId: 'listSessionsOfGroupUsingPOST',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'code?': 'number.integer',
                  'data?': type({
                    'sessions?': type(
                      type({
                        'authorID?': 'string',
                        'groupID?': 'string',
                        'id?': 'string',
                        'validUntil?': 'number.integer',
                      }),
                    ).array(),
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
      summary: '',
      tags: ['group'],
    }),
    validator('query', type({ 'groupID?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
