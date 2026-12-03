import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          userIp: v.string(),
        }),
      ),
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
      v.object({
        accountId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          userIp: v.string(),
        }),
      ),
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
    validator('param', v.object({ accountId: v.string(), billingId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          userIp: v.string(),
        }),
      ),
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
    validator('param', v.object({ accountId: v.string(), billingId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          userIp: v.string(),
        }),
      ),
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
    validator('param', v.object({ accountId: v.string(), billingId: v.string() })),
    validator(
      'query',
      v.partial(
        v.object({
          alt: v.literal('json'),
          fields: v.string(),
          key: v.string(),
          oauth_token: v.string(),
          prettyPrint: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          quotaUser: v.string(),
          userIp: v.string(),
        }),
      ),
    ),
    validator('json', BudgetSchema),
    (c) => { throw new Error('Not implemented') },
  )
