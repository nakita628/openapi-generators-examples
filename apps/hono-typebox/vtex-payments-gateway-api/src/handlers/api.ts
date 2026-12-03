import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
    tbValidator('param', Type.Object({ transactionId: Type.String() })),
    tbValidator('query', Type.Object({ orderId: Type.String({ examples: ['{{orderId}}'] }) })),
    tbValidator(
      'header',
      Type.Object({
        'x-provider-api-appkey': Type.String({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        'x-provider-api-apptoken': Type.String({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        accept: Type.String({ examples: ['application/json'] }),
        'content-type': Type.String({ examples: ['application/json'] }),
      }),
    ),
    tbValidator('json', Type.Array(_2SendPaymentsPublicRequestSchema, { description: '' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/affiliations',
    tbValidator(
      'header',
      Type.Object({
        'x-provider-api-appkey': Type.String({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        'x-provider-api-apptoken': Type.String({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/affiliations',
    tbValidator(
      'header',
      Type.Object({
        'x-provider-api-appkey': Type.String({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        'x-provider-api-apptoken': Type.String({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    tbValidator('json', InsertAffiliationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/affiliations/:affiliationId',
    tbValidator(
      'param',
      Type.Object({
        affiliationId: Type.String({ examples: ['e046d326-5421-45ab-95ae-f13d37f260b5'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-provider-api-appkey': Type.String({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        'x-provider-api-apptoken': Type.String({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/pvt/affiliations/:affiliationId',
    tbValidator(
      'param',
      Type.Object({
        affiliationId: Type.String({ examples: ['e046d326-5421-45ab-95ae-f13d37f260b5'] }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-provider-api-appkey': Type.String({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        'x-provider-api-apptoken': Type.String({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        accept: Type.String({ examples: ['application/json'] }),
        'content-type': Type.String({ examples: ['application/json'] }),
      }),
    ),
    tbValidator('json', UpdateAffiliationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/installments',
    tbValidator(
      'query',
      Type.Object({
        'request.value': Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        'request.salesChannel': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'request.paymentDetails[0].id': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'request.paymentDetails[0].value': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'request.paymentDetails[0].bin': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-provider-api-appkey': Type.String({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        'x-provider-api-apptoken': Type.String({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/merchants/payment-systems',
    tbValidator(
      'header',
      Type.Object({
        'x-provider-api-appkey': Type.String({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        'x-provider-api-apptoken': Type.String({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/rules',
    tbValidator(
      'header',
      Type.Object({
        'x-provider-api-appkey': Type.String({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        'x-provider-api-apptoken': Type.String({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/rules',
    tbValidator(
      'header',
      Type.Object({
        'x-provider-api-appkey': Type.String({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        'x-provider-api-apptoken': Type.String({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        accept: Type.String({ examples: ['application/json'] }),
        'content-type': Type.String({ examples: ['application/json'] }),
      }),
    ),
    tbValidator('json', InsertRuleRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/rules/:ruleId',
    tbValidator('param', Type.Object({ ruleId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-provider-api-appkey': Type.String({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        'x-provider-api-apptoken': Type.String({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/pvt/rules/:ruleId',
    tbValidator('param', Type.Object({ ruleId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        accept: Type.String({ examples: ['application/json'] }),
        'content-type': Type.String({ examples: ['application/json'] }),
        'x-provider-api-appkey': Type.String({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        'x-provider-api-apptoken': Type.String({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
      }),
    ),
    tbValidator('json', RuleByIdRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/pvt/rules/:ruleId',
    tbValidator('param', Type.Object({ ruleId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-provider-api-appkey': Type.String({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        'x-provider-api-apptoken': Type.String({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/transactions',
    tbValidator(
      'header',
      Type.Object({
        'x-provider-api-appkey': Type.String({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        'x-provider-api-apptoken': Type.String({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        accept: Type.String({ examples: ['application/json'] }),
        'content-type': Type.String({ examples: ['application/json'] }),
      }),
    ),
    tbValidator('json', _1CreateanewtransactionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/transactions/:transactionId',
    tbValidator('param', Type.Object({ transactionId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-provider-api-appkey': Type.String({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        'x-provider-api-apptoken': Type.String({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/transactions/:transactionId/additional-data',
    tbValidator('param', Type.Object({ transactionId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-provider-api-appkey': Type.String({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        'x-provider-api-apptoken': Type.String({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        accept: Type.String({ examples: ['application/json'] }),
        'content-type': Type.String({ examples: ['application/json'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          name: Type.Optional(
            Type.String({ description: 'Type of data that will be added to the transaction.' }),
          ),
          value: Type.Optional(
            Type.String({ description: 'Data to be added to the transaction.' }),
          ),
        },
        { description: '' },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/transactions/:transactionId/authorization-request',
    tbValidator('param', Type.Object({ transactionId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-provider-api-appkey': Type.String({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        'x-provider-api-apptoken': Type.String({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        accept: Type.String({ examples: ['application/json'] }),
        'content-type': Type.String({ examples: ['application/json'] }),
      }),
    ),
    tbValidator('json', _4DoauthorizationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/transactions/:transactionId/cancellation-request',
    tbValidator('param', Type.Object({ transactionId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-provider-api-appkey': Type.String({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        'x-provider-api-apptoken': Type.String({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        accept: Type.String({ examples: ['application/json'] }),
        'content-type': Type.String({ examples: ['application/json'] }),
      }),
    ),
    tbValidator('json', CancelthetransactionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/transactions/:transactionId/payments',
    tbValidator('param', Type.Object({ transactionId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-provider-api-appkey': Type.String({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        'x-provider-api-apptoken': Type.String({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        accept: Type.String({ examples: ['application/json'] }),
        'content-type': Type.String({ examples: ['application/json'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Array(_2SendPaymentsWithSavedCreditCardRequestSchema, { description: '' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/transactions/:transactionId/payments/:paymentId',
    tbValidator('param', Type.Object({ transactionId: Type.String(), paymentId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-provider-api-appkey': Type.String({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        'x-provider-api-apptoken': Type.String({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/transactions/:transactionId/refunding-request',
    tbValidator('param', Type.Object({ transactionId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-provider-api-appkey': Type.String({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        'x-provider-api-apptoken': Type.String({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        accept: Type.String({ examples: ['application/json'] }),
        'content-type': Type.String({ examples: ['application/json'] }),
      }),
    ),
    tbValidator('json', RefundthetransactionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/transactions/:transactionId/settlement-request',
    tbValidator('param', Type.Object({ transactionId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-provider-api-appkey': Type.String({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        'x-provider-api-apptoken': Type.String({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        accept: Type.String({ examples: ['application/json'] }),
        'content-type': Type.String({ examples: ['application/json'] }),
      }),
    ),
    tbValidator('json', SettlethetransactionRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/transactions/:transactionId/settlements',
    tbValidator('param', Type.Object({ transactionId: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'x-provider-api-appkey': Type.String({ examples: ['{{X-PROVIDER-API-AppKey}}'] }),
        'x-provider-api-apptoken': Type.String({ examples: ['{{X-PROVIDER-API-AppToken}}'] }),
        'content-type': Type.String({ examples: ['application/json'] }),
        accept: Type.String({ examples: ['application/json'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
