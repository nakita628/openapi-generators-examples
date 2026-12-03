import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    validator('param', z.object({ developerAccountId: z.string() })),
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
    validator('param', z.object({ developerAccountId: z.string() })),
    validator(
      'query',
      z.object({
        developerId: z.string(),
        email: z.string().exactOptional(),
        name: z.string().exactOptional(),
        customData: z.string().exactOptional(),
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
    validator('param', z.object({ developerAccountId: z.string() })),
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
    validator('param', z.object({ developerAccountId: z.string() })),
    validator(
      'query',
      z.object({
        developerId: z.string(),
        email: z.string().exactOptional(),
        name: z.string().exactOptional(),
        customData: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
