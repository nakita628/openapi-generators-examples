import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('param', v.object({ transactionId: v.string() })),
    sValidator(
      'query',
      v.object({ orderId: v.pipe(v.string(), v.metadata({ examples: ['{{orderId}}'] })) }),
    ),
    sValidator(
      'header',
      v.object({
        'x-provider-api-appkey': v.pipe(
          v.string(),
          v.metadata({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        ),
        'x-provider-api-apptoken': v.pipe(
          v.string(),
          v.metadata({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        ),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    sValidator('json', v.pipe(v.array(_2SendPaymentsPublicRequestSchema), v.description(''))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/affiliations',
    sValidator(
      'header',
      v.object({
        'x-provider-api-appkey': v.pipe(
          v.string(),
          v.metadata({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        ),
        'x-provider-api-apptoken': v.pipe(
          v.string(),
          v.metadata({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        ),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/affiliations',
    sValidator(
      'header',
      v.object({
        'x-provider-api-appkey': v.pipe(
          v.string(),
          v.metadata({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        ),
        'x-provider-api-apptoken': v.pipe(
          v.string(),
          v.metadata({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        ),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    sValidator('json', InsertAffiliationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/affiliations/:affiliationId',
    sValidator(
      'param',
      v.object({
        affiliationId: v.pipe(
          v.string(),
          v.metadata({ examples: ['e046d326-5421-45ab-95ae-f13d37f260b5'] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-provider-api-appkey': v.pipe(
          v.string(),
          v.metadata({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        ),
        'x-provider-api-apptoken': v.pipe(
          v.string(),
          v.metadata({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        ),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/pvt/affiliations/:affiliationId',
    sValidator(
      'param',
      v.object({
        affiliationId: v.pipe(
          v.string(),
          v.metadata({ examples: ['e046d326-5421-45ab-95ae-f13d37f260b5'] }),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-provider-api-appkey': v.pipe(
          v.string(),
          v.metadata({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        ),
        'x-provider-api-apptoken': v.pipe(
          v.string(),
          v.metadata({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        ),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    sValidator('json', UpdateAffiliationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/installments',
    sValidator(
      'query',
      v.object({
        'request.value': v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          v.metadata({ examples: [10] }),
        ),
        'request.salesChannel': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        'request.paymentDetails[0].id': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [2] }),
          ),
        ),
        'request.paymentDetails[0].value': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [10] }),
          ),
        ),
        'request.paymentDetails[0].bin': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.metadata({ examples: [411111] }),
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        'x-provider-api-appkey': v.pipe(
          v.string(),
          v.metadata({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        ),
        'x-provider-api-apptoken': v.pipe(
          v.string(),
          v.metadata({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        ),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/merchants/payment-systems',
    sValidator(
      'header',
      v.object({
        'x-provider-api-appkey': v.pipe(
          v.string(),
          v.metadata({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        ),
        'x-provider-api-apptoken': v.pipe(
          v.string(),
          v.metadata({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        ),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/rules',
    sValidator(
      'header',
      v.object({
        'x-provider-api-appkey': v.pipe(
          v.string(),
          v.metadata({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        ),
        'x-provider-api-apptoken': v.pipe(
          v.string(),
          v.metadata({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        ),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/rules',
    sValidator(
      'header',
      v.object({
        'x-provider-api-appkey': v.pipe(
          v.string(),
          v.metadata({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        ),
        'x-provider-api-apptoken': v.pipe(
          v.string(),
          v.metadata({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        ),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    sValidator('json', InsertRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/rules/:ruleId',
    sValidator('param', v.object({ ruleId: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-provider-api-appkey': v.pipe(
          v.string(),
          v.metadata({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        ),
        'x-provider-api-apptoken': v.pipe(
          v.string(),
          v.metadata({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        ),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/pvt/rules/:ruleId',
    sValidator('param', v.object({ ruleId: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'x-provider-api-appkey': v.pipe(
          v.string(),
          v.metadata({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        ),
        'x-provider-api-apptoken': v.pipe(
          v.string(),
          v.metadata({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        ),
      }),
    ),
    sValidator('json', RuleByIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/pvt/rules/:ruleId',
    sValidator('param', v.object({ ruleId: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-provider-api-appkey': v.pipe(
          v.string(),
          v.metadata({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        ),
        'x-provider-api-apptoken': v.pipe(
          v.string(),
          v.metadata({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        ),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/transactions',
    sValidator(
      'header',
      v.object({
        'x-provider-api-appkey': v.pipe(
          v.string(),
          v.metadata({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        ),
        'x-provider-api-apptoken': v.pipe(
          v.string(),
          v.metadata({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        ),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    sValidator('json', _1CreateanewtransactionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/transactions/:transactionId',
    sValidator('param', v.object({ transactionId: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-provider-api-appkey': v.pipe(
          v.string(),
          v.metadata({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        ),
        'x-provider-api-apptoken': v.pipe(
          v.string(),
          v.metadata({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        ),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/transactions/:transactionId/additional-data',
    sValidator('param', v.object({ transactionId: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-provider-api-appkey': v.pipe(
          v.string(),
          v.metadata({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        ),
        'x-provider-api-apptoken': v.pipe(
          v.string(),
          v.metadata({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        ),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            name: v.pipe(
              v.string(),
              v.description('Type of data that will be added to the transaction.'),
            ),
            value: v.pipe(v.string(), v.description('Data to be added to the transaction.')),
          }),
        ),
        v.description(''),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/transactions/:transactionId/authorization-request',
    sValidator('param', v.object({ transactionId: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-provider-api-appkey': v.pipe(
          v.string(),
          v.metadata({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        ),
        'x-provider-api-apptoken': v.pipe(
          v.string(),
          v.metadata({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        ),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    sValidator('json', _4DoauthorizationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/transactions/:transactionId/cancellation-request',
    sValidator('param', v.object({ transactionId: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-provider-api-appkey': v.pipe(
          v.string(),
          v.metadata({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        ),
        'x-provider-api-apptoken': v.pipe(
          v.string(),
          v.metadata({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        ),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    sValidator('json', CancelthetransactionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/transactions/:transactionId/payments',
    sValidator('param', v.object({ transactionId: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-provider-api-appkey': v.pipe(
          v.string(),
          v.metadata({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        ),
        'x-provider-api-apptoken': v.pipe(
          v.string(),
          v.metadata({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        ),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    sValidator(
      'json',
      v.pipe(v.array(_2SendPaymentsWithSavedCreditCardRequestSchema), v.description('')),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/transactions/:transactionId/payments/:paymentId',
    sValidator('param', v.object({ transactionId: v.string(), paymentId: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-provider-api-appkey': v.pipe(
          v.string(),
          v.metadata({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        ),
        'x-provider-api-apptoken': v.pipe(
          v.string(),
          v.metadata({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        ),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/transactions/:transactionId/refunding-request',
    sValidator('param', v.object({ transactionId: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-provider-api-appkey': v.pipe(
          v.string(),
          v.metadata({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        ),
        'x-provider-api-apptoken': v.pipe(
          v.string(),
          v.metadata({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        ),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    sValidator('json', RefundthetransactionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/transactions/:transactionId/settlement-request',
    sValidator('param', v.object({ transactionId: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-provider-api-appkey': v.pipe(
          v.string(),
          v.metadata({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        ),
        'x-provider-api-apptoken': v.pipe(
          v.string(),
          v.metadata({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        ),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    sValidator('json', SettlethetransactionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/transactions/:transactionId/settlements',
    sValidator('param', v.object({ transactionId: v.string() })),
    sValidator(
      'header',
      v.object({
        'x-provider-api-appkey': v.pipe(
          v.string(),
          v.metadata({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        ),
        'x-provider-api-apptoken': v.pipe(
          v.string(),
          v.metadata({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        ),
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
