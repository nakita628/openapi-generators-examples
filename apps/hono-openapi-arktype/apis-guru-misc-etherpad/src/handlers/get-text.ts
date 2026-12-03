import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const getTextHandler = new Hono()
  .get(
    '/getText',
    describeRoute({
      operationId: 'getTextUsingGET',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'code?': 'number.integer',
                  'data?': type({ 'text?': 'string' }),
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
      summary: 'returns the text of a pad',
      tags: ['pad'],
    }),
    validator('query', type({ 'padID?': 'string', 'rev?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/getText',
    describeRoute({
      operationId: 'getTextUsingPOST',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'code?': 'number.integer',
                  'data?': type({ 'text?': 'string' }),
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
      summary: 'returns the text of a pad',
      tags: ['pad'],
    }),
    validator('query', type({ 'padID?': 'string', 'rev?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
