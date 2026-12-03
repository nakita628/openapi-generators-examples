import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const setTextHandler = new Hono()
  .get(
    '/setText',
    describeRoute({
      operationId: 'setTextUsingGET',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }),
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
      summary: 'sets the text of a pad',
      tags: ['pad'],
    }),
    validator('query', type({ 'padID?': 'string', 'text?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/setText',
    describeRoute({
      operationId: 'setTextUsingPOST',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ 'code?': 'number.integer', 'data?': type({}), 'message?': 'string' }),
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
      summary: 'sets the text of a pad',
      tags: ['pad'],
    }),
    validator('query', type({ 'padID?': 'string', 'text?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
