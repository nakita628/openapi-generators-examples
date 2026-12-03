import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const listSessionsOfAuthorHandler = new Hono()
  .get(
    '/listSessionsOfAuthor',
    describeRoute({
      operationId: 'listSessionsOfAuthorUsingGET',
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
      summary: 'returns all sessions of an author',
      tags: ['author'],
    }),
    validator('query', type({ 'authorID?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/listSessionsOfAuthor',
    describeRoute({
      operationId: 'listSessionsOfAuthorUsingPOST',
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
      summary: 'returns all sessions of an author',
      tags: ['author'],
    }),
    validator('query', type({ 'authorID?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
