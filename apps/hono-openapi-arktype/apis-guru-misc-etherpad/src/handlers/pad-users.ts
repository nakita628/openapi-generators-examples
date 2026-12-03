import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const padUsersHandler = new Hono()
  .get(
    '/padUsers',
    describeRoute({
      operationId: 'padUsersUsingGET',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'code?': 'number.integer',
                  'data?': type({
                    'padUsers?': type(
                      type({
                        'colorId?': 'string',
                        'id?': 'string',
                        'name?': 'string',
                        'timestamp?': 'number.integer',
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
      summary: 'returns the list of users that are currently editing this pad',
      tags: ['pad'],
    }),
    validator('query', type({ 'padID?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/padUsers',
    describeRoute({
      operationId: 'padUsersUsingPOST',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'code?': 'number.integer',
                  'data?': type({
                    'padUsers?': type(
                      type({
                        'colorId?': 'string',
                        'id?': 'string',
                        'name?': 'string',
                        'timestamp?': 'number.integer',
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
      summary: 'returns the list of users that are currently editing this pad',
      tags: ['pad'],
    }),
    validator('query', type({ 'padID?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
