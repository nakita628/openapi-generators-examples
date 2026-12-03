import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const getChatHistoryHandler = new Hono()
  .get(
    '/getChatHistory',
    describeRoute({
      operationId: 'getChatHistoryUsingGET',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'code?': 'number.integer',
                  'data?': type({
                    'messages?': type(
                      type({
                        'text?': 'string',
                        'time?': 'number.integer',
                        'userId?': 'string',
                        'userName?': 'string',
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
      summary: 'returns the chat history',
      tags: ['pad'],
    }),
    validator('query', type({ 'padID?': 'string', 'start?': 'string', 'end?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/getChatHistory',
    describeRoute({
      operationId: 'getChatHistoryUsingPOST',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'code?': 'number.integer',
                  'data?': type({
                    'messages?': type(
                      type({
                        'text?': 'string',
                        'time?': 'number.integer',
                        'userId?': 'string',
                        'userName?': 'string',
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
      summary: 'returns the chat history',
      tags: ['pad'],
    }),
    validator('query', type({ 'padID?': 'string', 'start?': 'string', 'end?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
