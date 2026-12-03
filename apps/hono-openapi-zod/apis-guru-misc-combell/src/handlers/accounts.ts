import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AccountSchema,
  AccountDetailSchema,
  AssetTypeSchema,
  BadRequestResponseSchema,
  CreateAccountSchema,
} from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts',
    describeRoute({
      operationId: 'GetAccounts',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(z.array(AccountSchema)) } },
          description: 'Success',
          headers: {
            'X-Paging-Skipped': {
              description: 'The number of results that have been skipped.',
              schema: { type: 'integer' },
            },
            'X-Paging-Take': {
              description:
                'The number of items in the current take. The number might differ from the requested take. It represents the actual number of items returned in the response.',
              schema: { type: 'integer' },
            },
            'X-Paging-TotalResults': {
              description: 'The total number of results regardless of paging.',
              schema: { type: 'integer' },
            },
          },
        },
      },
      summary: 'Overview of accounts',
      tags: ['Accounts'],
    }),
    validator(
      'query',
      z.object({
        skip: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The number of items to skip in the resultset.' })
          .exactOptional(),
        take: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({
            description:
              'The number of items to return in the resultset. The returned count can be equal or less than this number.',
          })
          .exactOptional(),
        asset_type: AssetTypeSchema.exactOptional(),
        identifier: z
          .string()
          .nullable()
          .meta({ description: 'Return only accounts, matching the specified identifier.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts',
    describeRoute({
      description:
        'The creation of an account requires some background processing. There is no instant feedback of the creation status.',
      operationId: 'CreateAccount',
      responses: {
        '202': { description: 'Success' },
        '400': {
          content: { 'application/json': { schema: resolver(BadRequestResponseSchema) } },
          description: 'Bad Request',
        },
      },
      summary: 'Create a new account',
      tags: ['Accounts'],
    }),
    validator('json', CreateAccountSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:accountId',
    describeRoute({
      description: '',
      operationId: 'GetAccount',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(AccountDetailSchema) } },
          description: 'Success',
        },
      },
      summary: 'Get a specific account',
      tags: ['Accounts'],
    }),
    validator('param', z.object({ accountId: z.string() })),
    validator(
      'query',
      z.object({
        account_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ description: 'The id of the account.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
