import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DeveloperAccountSchema, DeveloperAccountPagesSchema } from '../components'

export const developerAccountsHandler = new Hono()
  .get(
    '/developerAccounts',
    describeRoute({
      description:
        '- Results are paginated and the default is value is 1000 if no limit is provided\n',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        default: {
          content: { '*/*': { schema: resolver(DeveloperAccountPagesSchema) } },
          description: 'OK',
        },
      },
      summary: 'Returns a paginated list of developerAccounts',
      tags: ['developerAccounts : Find and modify developer accounts'],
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
    '/developerAccounts/:developerAccountId',
    describeRoute({
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '404': { description: 'Not Found - Developer account is not found' },
        default: {
          content: { '*/*': { schema: resolver(DeveloperAccountSchema) } },
          description: 'OK',
        },
      },
      summary: 'Returns a single developer account',
      tags: ['developerAccounts : Find and modify developer accounts'],
    }),
    validator('param', type({ developerAccountId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/developerAccounts/:developerAccountId',
    describeRoute({
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        default: {
          content: { '*/*': { schema: resolver(DeveloperAccountSchema) } },
          description: 'OK',
        },
      },
      summary: "Updates the developer account or adds the developer account if it doesn't exist",
      tags: ['developerAccounts : Find and modify developer accounts'],
    }),
    validator('param', type({ developerAccountId: 'string' })),
    validator(
      'query',
      type({
        developerId: 'string',
        'email?': 'string',
        'name?': 'string',
        'customData?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/developerAccounts/:developerAccountId',
    describeRoute({
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        default: { description: 'OK' },
      },
      summary: 'Removes the developer account',
      tags: ['developerAccounts : Find and modify developer accounts'],
    }),
    validator('param', type({ developerAccountId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/developerAccounts/:developerAccountId',
    describeRoute({
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '404': { description: 'Not Found - The developer is not found' },
        default: {
          content: { '*/*': { schema: resolver(DeveloperAccountSchema) } },
          description: 'OK',
        },
      },
      summary: 'Updates the developer account fields',
      tags: ['developerAccounts : Find and modify developer accounts'],
    }),
    validator('param', type({ developerAccountId: 'string' })),
    validator(
      'query',
      type({
        developerId: 'string',
        'email?': 'string',
        'name?': 'string',
        'customData?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
