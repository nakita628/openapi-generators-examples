import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        query: z.string().exactOptional(),
        sort: z.string().exactOptional(),
        pageNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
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
    validator('param', z.object({ userAccountId: z.string() })),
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
    validator('param', z.object({ userAccountId: z.string() })),
    validator(
      'query',
      z.object({
        userId: z.string(),
        email: z.string().exactOptional(),
        name: z.string().exactOptional(),
        customData: z.string().exactOptional(),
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
    validator('param', z.object({ userAccountId: z.string() })),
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
    validator('param', z.object({ userAccountId: z.string() })),
    validator(
      'query',
      z.object({
        userId: z.string(),
        email: z.string().exactOptional(),
        name: z.string().exactOptional(),
        customData: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
