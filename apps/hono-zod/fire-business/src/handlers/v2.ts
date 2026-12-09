import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AccountConfigurationSchema, StatusSchema } from '../components'

export const v2Handler = new Hono()
  .get('/v2/accounts', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/accounts/:ican',
    sValidator(
      'param',
      z.object({
        ican: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The ican of the account to retrieve' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/accounts/:ican',
    sValidator(
      'param',
      z.object({
        ican: z
          .string()
          .meta({ description: 'The unique id for the account', examples: ['12345'] }),
      }),
    ),
    sValidator('json', AccountConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/accounts/:ican/internationaldetails',
    sValidator(
      'param',
      z.object({
        ican: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The ican of the account to retrieve' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/activities', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/paymentrequests/:paymentRequestCode/payments',
    sValidator(
      'param',
      z.object({
        paymentRequestCode: z
          .string()
          .meta({
            description: 'The unique 8-character code identifying the payment request.',
            examples: ['1234abcd'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/paymentrequests/:paymentRequestCode/reports',
    sValidator(
      'param',
      z.object({
        paymentRequestCode: z
          .string()
          .meta({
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
    sValidator(
      'param',
      z.object({
        paymentRequestCode: z
          .string()
          .meta({
            description: 'The unique 8-character code identifying the payment request.',
            examples: ['1234abcd'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/fx/rate',
    sValidator(
      'query',
      z.object({
        sellCurrency: z.string().meta({ description: 'The currency the money is currently in' }),
        buyCurrency: z
          .string()
          .meta({ description: 'The currency the money is being converted to' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/limits', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/webhooks/:webhookId/events/:event/test',
    sValidator(
      'param',
      z.object({
        webhookId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The ID of the webhook to test', examples: [32] }),
        event: z
          .enum([
            'LODGEMENT_RECEIVED',
            'PAYMENT_RECEIVED',
            'PAYMENT_REQUEST_PAYMENT_RECEIVED',
            'ACCOUNT_CREATED',
            'CARD_CREATED',
            'CARD_AUTHORISATION',
            'CARD_SETTLEMENT',
            'PAYMENT_REQUEST_PAYMENT_AUTHORISED',
            'PIS_LODGEMENT_RECEIVED',
          ])
          .meta({
            description:
              'The type of event to send. Currently only one event type is associated with each webhook, however this may change in future.',
            examples: ['CARD_AUTHORISATION'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/webhooks', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/batches/:batchUuid/newpayees',
    sValidator(
      'param',
      z.object({
        batchUuid: z
          .string()
          .meta({
            description: 'The UUID for the batch',
            examples: ['2DF456A-1234-5ABC-BAC0-C0CED23544F1'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentUuid',
    sValidator(
      'param',
      z.object({
        paymentUuid: z
          .string()
          .meta({
            description: 'The unique id for the transaction.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/batches/:batchUuid/internationaltransfers',
    sValidator(
      'param',
      z.object({
        batchUuid: z
          .string()
          .meta({
            description: 'The uuid of the batch.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        offset: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
            examples: ['0'],
          })
          .exactOptional(),
        limit: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description: 'The number of records to return. Defaults to 10 - max is 200.',
            examples: ['10'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/batches/:batchUuid/internationaltransfers',
    sValidator(
      'param',
      z.object({
        batchUuid: z
          .string()
          .meta({
            description: 'The uuid of the batch.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
      }),
    ),
    sValidator(
      'json',
      z.object({
        icanFrom: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'The Fire account ID for the fire.com account the funds are taken from.',
            examples: [2001],
          })
          .exactOptional(),
        payeeId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'The ID of the existing payee', examples: [15002] })
          .exactOptional(),
        amount: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The value of the payment in the beneficiary currency. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
            examples: [500],
          })
          .exactOptional(),
        myRef: z
          .string()
          .meta({
            description:
              'The reference on the transaction for your records - not shown to the beneficiary.',
            examples: ['Payment to John Smith for Consultancy in device.'],
          })
          .exactOptional(),
        yourRef: z
          .string()
          .meta({
            description:
              'The reference on the transaction - displayed on the beneficiary bank statement.',
            examples: ['ACME LTD - INV 23434'],
          })
          .exactOptional(),
        paymentReason: z
          .string()
          .meta({
            description:
              'The reason for the payment, used for transaction monitoring purposes. Must be one of Invoice Payment|Salary/Dividend Payment|Expenses|Savings|Other',
            examples: ['Invoice Payment, Salary/Dividend Payment'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/batches/:batchUuid/internationaltransfers/:itemUuid',
    sValidator(
      'param',
      z.object({
        batchUuid: z
          .string()
          .meta({
            description: 'The uuid of the batch.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        itemUuid: z.string().meta({ description: 'The uuid of the item to remove.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/users/:userId/address',
    sValidator(
      'param',
      z.object({
        userId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'Lists a specific User', examples: [14059] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/services', (c) => { throw new Error('Not implemented') })
  .put(
    '/v2/paymentrequests/:paymentRequestCode/status',
    sValidator(
      'param',
      z.object({
        paymentRequestCode: z
          .string()
          .meta({
            description: 'The code of the payment request to update',
            examples: ['xyzabcde'],
          }),
      }),
    ),
    sValidator('json', StatusSchema),
    (c) => { throw new Error('Not implemented') },
  )
