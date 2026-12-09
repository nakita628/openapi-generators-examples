import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { AccountConfigurationSchema, StatusSchema } from '../components'

export const v2Handler = new Hono()
  .get('/v2/accounts', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/accounts/:ican',
    tbValidator(
      'param',
      Type.Object({
        ican: Codec(
          Type.Refine(
            Type.Refine(
              Type.String({
                description: 'The ican of the account to retrieve',
                pattern: '^-?\\d+$',
              }),
              (value) => BigInt(value) >= -9223372036854775808n,
              () => 'must be >= -9223372036854775808',
            ),
            (value) => BigInt(value) <= 9223372036854775807n,
            () => 'must be <= 9223372036854775807',
          ),
        )
          .Decode((value) => BigInt(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/accounts/:ican',
    tbValidator(
      'param',
      Type.Object({
        ican: Type.String({ description: 'The unique id for the account', examples: ['12345'] }),
      }),
    ),
    tbValidator('json', AccountConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/accounts/:ican/internationaldetails',
    tbValidator(
      'param',
      Type.Object({
        ican: Codec(
          Type.Refine(
            Type.Refine(
              Type.String({
                description: 'The ican of the account to retrieve',
                pattern: '^-?\\d+$',
              }),
              (value) => BigInt(value) >= -9223372036854775808n,
              () => 'must be >= -9223372036854775808',
            ),
            (value) => BigInt(value) <= 9223372036854775807n,
            () => 'must be <= 9223372036854775807',
          ),
        )
          .Decode((value) => BigInt(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/activities', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/paymentrequests/:paymentRequestCode/payments',
    tbValidator(
      'param',
      Type.Object({
        paymentRequestCode: Type.String({
          description: 'The unique 8-character code identifying the payment request.',
          examples: ['1234abcd'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/paymentrequests/:paymentRequestCode/reports',
    tbValidator(
      'param',
      Type.Object({
        paymentRequestCode: Type.String({
          description: 'The unique 8-character code identifying the payment request.',
          examples: ['1234abcd'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/paymentrequests/sent', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/paymentrequests/:paymentRequestCode/public',
    tbValidator(
      'param',
      Type.Object({
        paymentRequestCode: Type.String({
          description: 'The unique 8-character code identifying the payment request.',
          examples: ['1234abcd'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/fx/rate',
    tbValidator(
      'query',
      Type.Object({
        sellCurrency: Type.String({ description: 'The currency the money is currently in' }),
        buyCurrency: Type.String({ description: 'The currency the money is being converted to' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/limits', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/webhooks/:webhookId/events/:event/test',
    tbValidator(
      'param',
      Type.Object({
        webhookId: Codec(
          Type.Refine(
            Type.Refine(
              Type.String({
                description: 'The ID of the webhook to test',
                examples: ['32'],
                pattern: '^-?\\d+$',
              }),
              (value) => BigInt(value) >= -9223372036854775808n,
              () => 'must be >= -9223372036854775808',
            ),
            (value) => BigInt(value) <= 9223372036854775807n,
            () => 'must be <= 9223372036854775807',
          ),
        )
          .Decode((value) => BigInt(value))
          .Encode((value) => String(value)),
        event: Type.Union(
          [
            Type.Literal('LODGEMENT_RECEIVED'),
            Type.Literal('PAYMENT_RECEIVED'),
            Type.Literal('PAYMENT_REQUEST_PAYMENT_RECEIVED'),
            Type.Literal('ACCOUNT_CREATED'),
            Type.Literal('CARD_CREATED'),
            Type.Literal('CARD_AUTHORISATION'),
            Type.Literal('CARD_SETTLEMENT'),
            Type.Literal('PAYMENT_REQUEST_PAYMENT_AUTHORISED'),
            Type.Literal('PIS_LODGEMENT_RECEIVED'),
          ],
          {
            description:
              'The type of event to send. Currently only one event type is associated with each webhook, however this may change in future.',
            examples: ['CARD_AUTHORISATION'],
          },
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/webhooks', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/batches/:batchUuid/newpayees',
    tbValidator(
      'param',
      Type.Object({
        batchUuid: Type.String({
          description: 'The UUID for the batch',
          examples: ['2DF456A-1234-5ABC-BAC0-C0CED23544F1'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentUuid',
    tbValidator(
      'param',
      Type.Object({
        paymentUuid: Type.String({
          description: 'The unique id for the transaction.',
          examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/batches/:batchUuid/internationaltransfers',
    tbValidator(
      'param',
      Type.Object({
        batchUuid: Type.String({
          description: 'The uuid of the batch.',
          examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({
                  description:
                    'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
                  examples: ['0'],
                  pattern: '^-?\\d+$',
                }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({
                  description: 'The number of records to return. Defaults to 10 - max is 200.',
                  examples: ['10'],
                  pattern: '^-?\\d+$',
                }),
                (value) => BigInt(value) >= -9223372036854775808n,
                () => 'must be >= -9223372036854775808',
              ),
              (value) => BigInt(value) <= 9223372036854775807n,
              () => 'must be <= 9223372036854775807',
            ),
          )
            .Decode((value) => BigInt(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/batches/:batchUuid/internationaltransfers',
    tbValidator(
      'param',
      Type.Object({
        batchUuid: Type.String({
          description: 'The uuid of the batch.',
          examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        icanFrom: Type.Optional(
          Type.Integer({
            description: 'The Fire account ID for the fire.com account the funds are taken from.',
            examples: [2001],
          }),
        ),
        payeeId: Type.Optional(
          Type.Integer({ description: 'The ID of the existing payee', examples: [15002] }),
        ),
        amount: Type.Optional(
          Type.Integer({
            description:
              'The value of the payment in the beneficiary currency. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
            examples: [500],
          }),
        ),
        myRef: Type.Optional(
          Type.String({
            description:
              'The reference on the transaction for your records - not shown to the beneficiary.',
            examples: ['Payment to John Smith for Consultancy in device.'],
          }),
        ),
        yourRef: Type.Optional(
          Type.String({
            description:
              'The reference on the transaction - displayed on the beneficiary bank statement.',
            examples: ['ACME LTD - INV 23434'],
          }),
        ),
        paymentReason: Type.Optional(
          Type.String({
            description:
              'The reason for the payment, used for transaction monitoring purposes. Must be one of Invoice Payment|Salary/Dividend Payment|Expenses|Savings|Other',
            examples: ['Invoice Payment, Salary/Dividend Payment'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/batches/:batchUuid/internationaltransfers/:itemUuid',
    tbValidator(
      'param',
      Type.Object({
        batchUuid: Type.String({
          description: 'The uuid of the batch.',
          examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
        }),
        itemUuid: Type.String({ description: 'The uuid of the item to remove.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/users/:userId/address',
    tbValidator(
      'param',
      Type.Object({
        userId: Codec(
          Type.Refine(
            Type.Refine(
              Type.String({
                description: 'Lists a specific User',
                examples: ['14059'],
                pattern: '^-?\\d+$',
              }),
              (value) => BigInt(value) >= -9223372036854775808n,
              () => 'must be >= -9223372036854775808',
            ),
            (value) => BigInt(value) <= 9223372036854775807n,
            () => 'must be <= 9223372036854775807',
          ),
        )
          .Decode((value) => BigInt(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/services', (c) => { throw new Error('Not implemented') })
  .put(
    '/v2/paymentrequests/:paymentRequestCode/status',
    tbValidator(
      'param',
      Type.Object({
        paymentRequestCode: Type.String({
          description: 'The code of the payment request to update',
          examples: ['xyzabcde'],
        }),
      }),
    ),
    tbValidator('json', StatusSchema),
    (c) => { throw new Error('Not implemented') },
  )
