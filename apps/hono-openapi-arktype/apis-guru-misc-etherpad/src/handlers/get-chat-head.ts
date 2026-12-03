import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const getChatHeadHandler = new Hono()
  .get(
    '/getChatHead',
    describeRoute({
      operationId: 'getChatHeadUsingGET',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'code?': 'number.integer',
                  'data?': type({
                    'chatHead?': type({
                      'text?': 'string',
                      'time?': 'number.integer',
                      'userId?': 'string',
                      'userName?': 'string',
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
      summary: 'returns the chatHead (chat-message) of the pad',
      tags: ['pad'],
    }),
    validator('query', type({ 'padID?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/getChatHead',
    describeRoute({
      operationId: 'getChatHeadUsingPOST',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'code?': 'number.integer',
                  'data?': type({
                    'chatHead?': type({
                      'text?': 'string',
                      'time?': 'number.integer',
                      'userId?': 'string',
                      'userName?': 'string',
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
      summary: 'returns the chatHead (chat-message) of the pad',
      tags: ['pad'],
    }),
    validator('query', type({ 'padID?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
