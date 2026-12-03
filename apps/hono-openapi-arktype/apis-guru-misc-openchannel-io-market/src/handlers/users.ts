import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { UserSchema, UserPagesSchema } from '../components'

export const usersHandler = new Hono()
  .get(
    '/users',
    describeRoute({
      description:
        '- Results are paginated and the default is value is 100 if no limit is provided\n',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        default: { content: { '*/*': { schema: resolver(UserPagesSchema) } }, description: 'OK' },
      },
      summary: 'Returns a paginated list of users',
      tags: ['users : Find and modify users '],
    }),
    validator(
      'query',
      type({
        'query?': 'string',
        'sort?': 'string',
        'pageNumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:userId',
    describeRoute({
      description:
        '- Results are returned for the market provided within the basic authentication credentials\n',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '404': { description: 'Not Found - User is not found' },
        default: { content: { '*/*': { schema: resolver(UserSchema) } }, description: 'OK' },
      },
      summary: 'Return a single user',
      tags: ['users : Find and modify users '],
    }),
    validator('param', type({ userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:userId',
    describeRoute({
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        default: { content: { '*/*': { schema: resolver(UserSchema) } }, description: 'OK' },
      },
      summary: "Updates a single user or adds the user if they don't exist",
      tags: ['users : Find and modify users '],
    }),
    validator('param', type({ userId: 'string' })),
    validator(
      'query',
      type({
        'type?': 'string',
        'email?': 'string',
        'username?': 'string',
        'name?': 'string',
        'customData?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/users/:userId',
    describeRoute({
      description:
        '- Results are returned for the market provided within the basic authentication credentials\n',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '404': { description: 'Not Found - User is not found' },
        default: { description: 'OK' },
      },
      summary: 'Removes a single user',
      tags: ['users : Find and modify users '],
    }),
    validator('param', type({ userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/users/:userId',
    describeRoute({
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '404': { description: 'Not Found - User is not found' },
        default: { content: { '*/*': { schema: resolver(UserSchema) } }, description: 'OK' },
      },
      summary: 'Updates user fields',
      tags: ['users : Find and modify users '],
    }),
    validator('param', type({ userId: 'string' })),
    validator(
      'query',
      type({
        'type?': 'string',
        'email?': 'string',
        'username?': 'string',
        'name?': 'string',
        'customData?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
