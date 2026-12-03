import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  _1CreateanewtransactionRequestSchema,
  _2SendPaymentsPublicRequestSchema,
  _2SendPaymentsWithSavedCreditCardRequestSchema,
  _4DoauthorizationRequestSchema,
  CancelthetransactionRequestSchema,
  InsertAffiliationRequestSchema,
  InsertRuleRequestSchema,
  RefundthetransactionRequestSchema,
  RuleByIdRequestSchema,
  SettlethetransactionRequestSchema,
  UpdateAffiliationRequestSchema,
} from '../components'

export const apiHandler = new Hono()
  .post(
    '/api/pub/transactions/:transactionId/payments',
    sValidator('param', z.object({ transactionId: z.string() })),
    sValidator('query', z.object({ orderId: z.string().meta({ examples: ['{{orderId}}'] }) })),
    sValidator(
      'header',
      z.object({
        'x-provider-api-appkey': z.string().meta({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        'x-provider-api-apptoken': z.string().meta({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator('json', z.array(_2SendPaymentsPublicRequestSchema).meta({ description: '' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/affiliations',
    sValidator(
      'header',
      z.object({
        'x-provider-api-appkey': z.string().meta({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        'x-provider-api-apptoken': z.string().meta({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/affiliations',
    sValidator(
      'header',
      z.object({
        'x-provider-api-appkey': z.string().meta({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        'x-provider-api-apptoken': z.string().meta({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator('json', InsertAffiliationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/affiliations/:affiliationId',
    sValidator(
      'param',
      z.object({
        affiliationId: z.string().meta({ examples: ['e046d326-5421-45ab-95ae-f13d37f260b5'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-provider-api-appkey': z.string().meta({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        'x-provider-api-apptoken': z.string().meta({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/pvt/affiliations/:affiliationId',
    sValidator(
      'param',
      z.object({
        affiliationId: z.string().meta({ examples: ['e046d326-5421-45ab-95ae-f13d37f260b5'] }),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-provider-api-appkey': z.string().meta({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        'x-provider-api-apptoken': z.string().meta({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator('json', UpdateAffiliationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/installments',
    sValidator(
      'query',
      z.object({
        'request.value': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [10] }),
        'request.salesChannel': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        'request.paymentDetails[0].id': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [2] })
          .exactOptional(),
        'request.paymentDetails[0].value': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [10] })
          .exactOptional(),
        'request.paymentDetails[0].bin': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [411111] })
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        'x-provider-api-appkey': z.string().meta({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        'x-provider-api-apptoken': z.string().meta({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/merchants/payment-systems',
    sValidator(
      'header',
      z.object({
        'x-provider-api-appkey': z.string().meta({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        'x-provider-api-apptoken': z.string().meta({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/rules',
    sValidator(
      'header',
      z.object({
        'x-provider-api-appkey': z.string().meta({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        'x-provider-api-apptoken': z.string().meta({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/rules',
    sValidator(
      'header',
      z.object({
        'x-provider-api-appkey': z.string().meta({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        'x-provider-api-apptoken': z.string().meta({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator('json', InsertRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/rules/:ruleId',
    sValidator('param', z.object({ ruleId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-provider-api-appkey': z.string().meta({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        'x-provider-api-apptoken': z.string().meta({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/pvt/rules/:ruleId',
    sValidator('param', z.object({ ruleId: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().meta({ examples: ['application/json'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
        'x-provider-api-appkey': z.string().meta({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        'x-provider-api-apptoken': z.string().meta({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
      }),
    ),
    sValidator('json', RuleByIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/pvt/rules/:ruleId',
    sValidator('param', z.object({ ruleId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-provider-api-appkey': z.string().meta({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        'x-provider-api-apptoken': z.string().meta({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/transactions',
    sValidator(
      'header',
      z.object({
        'x-provider-api-appkey': z.string().meta({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        'x-provider-api-apptoken': z.string().meta({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator('json', _1CreateanewtransactionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/transactions/:transactionId',
    sValidator('param', z.object({ transactionId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-provider-api-appkey': z.string().meta({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        'x-provider-api-apptoken': z.string().meta({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/transactions/:transactionId/additional-data',
    sValidator('param', z.object({ transactionId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-provider-api-appkey': z.string().meta({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        'x-provider-api-apptoken': z.string().meta({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator(
      'json',
      z
        .object({
          name: z
            .string()
            .meta({ description: 'Type of data that will be added to the transaction.' })
            .exactOptional(),
          value: z
            .string()
            .meta({ description: 'Data to be added to the transaction.' })
            .exactOptional(),
        })
        .meta({ description: '' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/transactions/:transactionId/authorization-request',
    sValidator('param', z.object({ transactionId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-provider-api-appkey': z.string().meta({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        'x-provider-api-apptoken': z.string().meta({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator('json', _4DoauthorizationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/transactions/:transactionId/cancellation-request',
    sValidator('param', z.object({ transactionId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-provider-api-appkey': z.string().meta({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        'x-provider-api-apptoken': z.string().meta({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator('json', CancelthetransactionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/transactions/:transactionId/payments',
    sValidator('param', z.object({ transactionId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-provider-api-appkey': z.string().meta({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        'x-provider-api-apptoken': z.string().meta({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator(
      'json',
      z.array(_2SendPaymentsWithSavedCreditCardRequestSchema).meta({ description: '' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/transactions/:transactionId/payments/:paymentId',
    sValidator('param', z.object({ transactionId: z.string(), paymentId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-provider-api-appkey': z.string().meta({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        'x-provider-api-apptoken': z.string().meta({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/transactions/:transactionId/refunding-request',
    sValidator('param', z.object({ transactionId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-provider-api-appkey': z.string().meta({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        'x-provider-api-apptoken': z.string().meta({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator('json', RefundthetransactionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/transactions/:transactionId/settlement-request',
    sValidator('param', z.object({ transactionId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-provider-api-appkey': z.string().meta({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        'x-provider-api-apptoken': z.string().meta({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    sValidator('json', SettlethetransactionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/transactions/:transactionId/settlements',
    sValidator('param', z.object({ transactionId: z.string() })),
    sValidator(
      'header',
      z.object({
        'x-provider-api-appkey': z.string().meta({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        'x-provider-api-apptoken': z.string().meta({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
