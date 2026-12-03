import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { BillingInfoSchema, BillingInfoListSchema, BudgetSchema } from '../components'

export const billinginfoHandler = new Hono()
  .get(
    '/billinginfo',
    describeRoute({
      description:
        'Retrieves a list of billing information for all accounts of the authenticated user.',
      operationId: 'adexchangebuyer.billingInfo.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BillingInfoListSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
      tags: ['billingInfo'],
    }),
    validator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billinginfo/:accountId',
    describeRoute({
      description: 'Returns the billing information for one account specified by account ID.',
      operationId: 'adexchangebuyer.billingInfo.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BillingInfoSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
      tags: ['billingInfo'],
    }),
    validator(
      'param',
      z.object({
        accountId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billinginfo/:accountId/:billingId',
    describeRoute({
      description:
        'Returns the budget information for the adgroup specified by the accountId and billingId.',
      operationId: 'adexchangebuyer.budget.get',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BudgetSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
      tags: ['budget'],
    }),
    validator('param', z.object({ accountId: z.string(), billingId: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/billinginfo/:accountId/:billingId',
    describeRoute({
      description:
        'Updates the budget amount for the budget of the adgroup specified by the accountId and billingId, with the budget amount in the request.',
      operationId: 'adexchangebuyer.budget.update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BudgetSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
      tags: ['budget'],
    }),
    validator('param', z.object({ accountId: z.string(), billingId: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    validator('json', BudgetSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/billinginfo/:accountId/:billingId',
    describeRoute({
      description:
        'Updates the budget amount for the budget of the adgroup specified by the accountId and billingId, with the budget amount in the request. This method supports patch semantics.',
      operationId: 'adexchangebuyer.budget.patch',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(BudgetSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
          Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
        },
      ],
      tags: ['budget'],
    }),
    validator('param', z.object({ accountId: z.string(), billingId: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.literal('json').exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
      }),
    ),
    validator('json', BudgetSchema),
    (c) => { throw new Error('Not implemented') },
  )
