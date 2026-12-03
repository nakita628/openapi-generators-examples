import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { UserAccountSchema, UserAccountPagesSchema } from '../components'

export const userAccountsHandler = new Hono()
  .get(
    '/userAccounts',
    describeRoute({
      description:
        '- Results are paginated and the default is value is 1000 if no limit is provided\n',
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        default: {
          content: { '*/*': { schema: resolver(UserAccountPagesSchema) } },
          description: 'OK',
        },
      },
      summary: 'Returns a paginated list of userAccounts',
      tags: ['userAccounts : Find and modify user accounts '],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          query: v.string(),
          sort: v.string(),
          pageNumber: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/userAccounts/:userAccountId',
    describeRoute({
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '404': { description: 'Not Found - Developer account is not found' },
        default: { content: { '*/*': { schema: resolver(UserAccountSchema) } }, description: 'OK' },
      },
      summary: 'Returns a single user account',
      tags: ['userAccounts : Find and modify user accounts '],
    }),
    validator('param', v.object({ userAccountId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userAccounts/:userAccountId',
    describeRoute({
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        default: { content: { '*/*': { schema: resolver(UserAccountSchema) } }, description: 'OK' },
      },
      summary: "Updates the user account or adds the user account if it doesn't exist",
      tags: ['userAccounts : Find and modify user accounts '],
    }),
    validator('param', v.object({ userAccountId: v.string() })),
    validator(
      'query',
      v.object({
        userId: v.string(),
        email: v.optional(v.string()),
        name: v.optional(v.string()),
        customData: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/userAccounts/:userAccountId',
    describeRoute({
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        default: { description: 'OK' },
      },
      summary: 'Removes the user account',
      tags: ['userAccounts : Find and modify user accounts '],
    }),
    validator('param', v.object({ userAccountId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/userAccounts/:userAccountId',
    describeRoute({
      responses: {
        '400': {
          description: 'Bad Request - Required parameters are missing, malformed or invalid',
        },
        '404': { description: 'Not Found - User account is not found' },
        default: { content: { '*/*': { schema: resolver(UserAccountSchema) } }, description: 'OK' },
      },
      summary: 'Updates the user account fields',
      tags: ['userAccounts : Find and modify user accounts '],
    }),
    validator('param', v.object({ userAccountId: v.string() })),
    validator(
      'query',
      v.object({
        userId: v.string(),
        email: v.optional(v.string()),
        name: v.optional(v.string()),
        customData: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
