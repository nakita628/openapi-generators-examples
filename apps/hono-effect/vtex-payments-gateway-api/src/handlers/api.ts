import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ transactionId: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ orderId: Schema.String.annotate({ jsonSchemaExamples: ['{{orderId}}'] }) }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-provider-api-appkey': Schema.String.annotate({
            jsonSchemaExamples: ['{{X-PROVIDER-API-AppKey}}'],
          }),
          'x-provider-api-apptoken': Schema.String.annotate({
            jsonSchemaExamples: ['{{X-PROVIDER-API-AppToken}}'],
          }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(_2SendPaymentsPublicRequestSchema).annotate({ description: '' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/affiliations',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-provider-api-appkey': Schema.String.annotate({
            jsonSchemaExamples: ['{{X-PROVIDER-API-AppKey}}'],
          }),
          'x-provider-api-apptoken': Schema.String.annotate({
            jsonSchemaExamples: ['{{X-PROVIDER-API-AppToken}}'],
          }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/affiliations',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-provider-api-appkey': Schema.String.annotate({
            jsonSchemaExamples: ['{{X-PROVIDER-API-AppKey}}'],
          }),
          'x-provider-api-apptoken': Schema.String.annotate({
            jsonSchemaExamples: ['{{X-PROVIDER-API-AppToken}}'],
          }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(InsertAffiliationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/affiliations/:affiliationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          affiliationId: Schema.String.annotate({
            jsonSchemaExamples: ['e046d326-5421-45ab-95ae-f13d37f260b5'],
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-provider-api-appkey': Schema.String.annotate({
            jsonSchemaExamples: ['{{X-PROVIDER-API-AppKey}}'],
          }),
          'x-provider-api-apptoken': Schema.String.annotate({
            jsonSchemaExamples: ['{{X-PROVIDER-API-AppToken}}'],
          }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/pvt/affiliations/:affiliationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          affiliationId: Schema.String.annotate({
            jsonSchemaExamples: ['e046d326-5421-45ab-95ae-f13d37f260b5'],
          }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-provider-api-appkey': Schema.String.annotate({
            jsonSchemaExamples: ['{{X-PROVIDER-API-AppKey}}'],
          }),
          'x-provider-api-apptoken': Schema.String.annotate({
            jsonSchemaExamples: ['{{X-PROVIDER-API-AppToken}}'],
          }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateAffiliationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/installments',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'request.value': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({ jsonSchemaExamples: [10] }),
          'request.salesChannel': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ jsonSchemaExamples: [1] }),
          ),
          'request.paymentDetails[0].id': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ jsonSchemaExamples: [2] }),
          ),
          'request.paymentDetails[0].value': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ jsonSchemaExamples: [10] }),
          ),
          'request.paymentDetails[0].bin': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32())
              .annotate({ jsonSchemaExamples: [411111] }),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-provider-api-appkey': Schema.String.annotate({
            jsonSchemaExamples: ['{{X-PROVIDER-API-AppKey}}'],
          }),
          'x-provider-api-apptoken': Schema.String.annotate({
            jsonSchemaExamples: ['{{X-PROVIDER-API-AppToken}}'],
          }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/merchants/payment-systems',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-provider-api-appkey': Schema.String.annotate({
            jsonSchemaExamples: ['{{X-PROVIDER-API-AppKey}}'],
          }),
          'x-provider-api-apptoken': Schema.String.annotate({
            jsonSchemaExamples: ['{{X-PROVIDER-API-AppToken}}'],
          }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/rules',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-provider-api-appkey': Schema.String.annotate({
            jsonSchemaExamples: ['{{X-PROVIDER-API-AppKey}}'],
          }),
          'x-provider-api-apptoken': Schema.String.annotate({
            jsonSchemaExamples: ['{{X-PROVIDER-API-AppToken}}'],
          }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/rules',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-provider-api-appkey': Schema.String.annotate({
            jsonSchemaExamples: ['{{X-PROVIDER-API-AppKey}}'],
          }),
          'x-provider-api-apptoken': Schema.String.annotate({
            jsonSchemaExamples: ['{{X-PROVIDER-API-AppToken}}'],
          }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(InsertRuleRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/rules/:ruleId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ ruleId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-provider-api-appkey': Schema.String.annotate({
            jsonSchemaExamples: ['{{X-PROVIDER-API-AppKey}}'],
          }),
          'x-provider-api-apptoken': Schema.String.annotate({
            jsonSchemaExamples: ['{{X-PROVIDER-API-AppToken}}'],
          }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/pvt/rules/:ruleId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ ruleId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'x-provider-api-appkey': Schema.String.annotate({
            jsonSchemaExamples: ['{{X-PROVIDER-API-AppKey}}'],
          }),
          'x-provider-api-apptoken': Schema.String.annotate({
            jsonSchemaExamples: ['{{X-PROVIDER-API-AppToken}}'],
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RuleByIdRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/pvt/rules/:ruleId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ ruleId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-provider-api-appkey': Schema.String.annotate({
            jsonSchemaExamples: ['{{X-PROVIDER-API-AppKey}}'],
          }),
          'x-provider-api-apptoken': Schema.String.annotate({
            jsonSchemaExamples: ['{{X-PROVIDER-API-AppToken}}'],
          }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/transactions',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-provider-api-appkey': Schema.String.annotate({
            jsonSchemaExamples: ['{{X-PROVIDER-API-AppKey}}'],
          }),
          'x-provider-api-apptoken': Schema.String.annotate({
            jsonSchemaExamples: ['{{X-PROVIDER-API-AppToken}}'],
          }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(_1CreateanewtransactionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/transactions/:transactionId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ transactionId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-provider-api-appkey': Schema.String.annotate({
            jsonSchemaExamples: ['{{X-PROVIDER-API-AppKey}}'],
          }),
          'x-provider-api-apptoken': Schema.String.annotate({
            jsonSchemaExamples: ['{{X-PROVIDER-API-AppToken}}'],
          }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/transactions/:transactionId/additional-data',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ transactionId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-provider-api-appkey': Schema.String.annotate({
            jsonSchemaExamples: ['{{X-PROVIDER-API-AppKey}}'],
          }),
          'x-provider-api-apptoken': Schema.String.annotate({
            jsonSchemaExamples: ['{{X-PROVIDER-API-AppToken}}'],
          }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Type of data that will be added to the transaction.',
            }),
          ),
          value: Schema.optionalKey(
            Schema.String.annotate({ description: 'Data to be added to the transaction.' }),
          ),
        }).annotate({ description: '' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/transactions/:transactionId/authorization-request',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ transactionId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-provider-api-appkey': Schema.String.annotate({
            jsonSchemaExamples: ['{{X-PROVIDER-API-AppKey}}'],
          }),
          'x-provider-api-apptoken': Schema.String.annotate({
            jsonSchemaExamples: ['{{X-PROVIDER-API-AppToken}}'],
          }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(_4DoauthorizationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/transactions/:transactionId/cancellation-request',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ transactionId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-provider-api-appkey': Schema.String.annotate({
            jsonSchemaExamples: ['{{X-PROVIDER-API-AppKey}}'],
          }),
          'x-provider-api-apptoken': Schema.String.annotate({
            jsonSchemaExamples: ['{{X-PROVIDER-API-AppToken}}'],
          }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CancelthetransactionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/transactions/:transactionId/payments',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ transactionId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-provider-api-appkey': Schema.String.annotate({
            jsonSchemaExamples: ['{{X-PROVIDER-API-AppKey}}'],
          }),
          'x-provider-api-apptoken': Schema.String.annotate({
            jsonSchemaExamples: ['{{X-PROVIDER-API-AppToken}}'],
          }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(_2SendPaymentsWithSavedCreditCardRequestSchema).annotate({ description: '' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/transactions/:transactionId/payments/:paymentId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ transactionId: Schema.String, paymentId: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-provider-api-appkey': Schema.String.annotate({
            jsonSchemaExamples: ['{{X-PROVIDER-API-AppKey}}'],
          }),
          'x-provider-api-apptoken': Schema.String.annotate({
            jsonSchemaExamples: ['{{X-PROVIDER-API-AppToken}}'],
          }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/transactions/:transactionId/refunding-request',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ transactionId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-provider-api-appkey': Schema.String.annotate({
            jsonSchemaExamples: ['{{X-PROVIDER-API-AppKey}}'],
          }),
          'x-provider-api-apptoken': Schema.String.annotate({
            jsonSchemaExamples: ['{{X-PROVIDER-API-AppToken}}'],
          }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RefundthetransactionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pvt/transactions/:transactionId/settlement-request',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ transactionId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-provider-api-appkey': Schema.String.annotate({
            jsonSchemaExamples: ['{{X-PROVIDER-API-AppKey}}'],
          }),
          'x-provider-api-apptoken': Schema.String.annotate({
            jsonSchemaExamples: ['{{X-PROVIDER-API-AppToken}}'],
          }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SettlethetransactionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pvt/transactions/:transactionId/settlements',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ transactionId: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-provider-api-appkey': Schema.String.annotate({
            jsonSchemaExamples: ['{{X-PROVIDER-API-AppKey}}'],
          }),
          'x-provider-api-apptoken': Schema.String.annotate({
            jsonSchemaExamples: ['{{X-PROVIDER-API-AppToken}}'],
          }),
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
