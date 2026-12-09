import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AccountConfigurationSchema, StatusSchema } from '../components'

export const v2Handler = new Hono()
  .get('/v2/accounts', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/accounts/:ican',
    sValidator(
      'param',
      v.object({
        ican: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              description: 'The ican of the account to retrieve',
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('The ican of the account to retrieve'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/accounts/:ican',
    sValidator(
      'param',
      v.object({
        ican: v.pipe(
          v.string(),
          v.description('The unique id for the account'),
          v.metadata({ examples: ['12345'] }),
        ),
      }),
    ),
    sValidator('json', AccountConfigurationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v2/accounts/:ican/internationaldetails',
    sValidator(
      'param',
      v.object({
        ican: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              description: 'The ican of the account to retrieve',
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('The ican of the account to retrieve'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/activities', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/paymentrequests/:paymentRequestCode/payments',
    sValidator(
      'param',
      v.object({
        paymentRequestCode: v.pipe(
          v.string(),
          v.description('The unique 8-character code identifying the payment request.'),
          v.metadata({ examples: ['1234abcd'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/paymentrequests/:paymentRequestCode/reports',
    sValidator(
      'param',
      v.object({
        paymentRequestCode: v.pipe(
          v.string(),
          v.description('The unique 8-character code identifying the payment request.'),
          v.metadata({ examples: ['1234abcd'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/paymentrequests/sent', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/paymentrequests/:paymentRequestCode/public',
    sValidator(
      'param',
      v.object({
        paymentRequestCode: v.pipe(
          v.string(),
          v.description('The unique 8-character code identifying the payment request.'),
          v.metadata({ examples: ['1234abcd'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/fx/rate',
    sValidator(
      'query',
      v.object({
        sellCurrency: v.pipe(v.string(), v.description('The currency the money is currently in')),
        buyCurrency: v.pipe(
          v.string(),
          v.description('The currency the money is being converted to'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/limits', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/webhooks/:webhookId/events/:event/test',
    sValidator(
      'param',
      v.object({
        webhookId: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              description: 'The ID of the webhook to test',
              examples: [32],
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('The ID of the webhook to test'),
          v.metadata({ examples: [32] }),
        ),
        event: v.pipe(
          v.picklist([
            'LODGEMENT_RECEIVED',
            'PAYMENT_RECEIVED',
            'PAYMENT_REQUEST_PAYMENT_RECEIVED',
            'ACCOUNT_CREATED',
            'CARD_CREATED',
            'CARD_AUTHORISATION',
            'CARD_SETTLEMENT',
            'PAYMENT_REQUEST_PAYMENT_AUTHORISED',
            'PIS_LODGEMENT_RECEIVED',
          ]),
          v.description(
            'The type of event to send. Currently only one event type is associated with each webhook, however this may change in future.',
          ),
          v.metadata({ examples: ['CARD_AUTHORISATION'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/webhooks', (c) => { throw new Error('Not implemented') })
  .get(
    '/v2/batches/:batchUuid/newpayees',
    sValidator(
      'param',
      v.object({
        batchUuid: v.pipe(
          v.string(),
          v.description('The UUID for the batch'),
          v.metadata({ examples: ['2DF456A-1234-5ABC-BAC0-C0CED23544F1'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/payments/:paymentUuid',
    sValidator(
      'param',
      v.object({
        paymentUuid: v.pipe(
          v.string(),
          v.description('The unique id for the transaction.'),
          v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/batches/:batchUuid/internationaltransfers',
    sValidator(
      'param',
      v.object({
        batchUuid: v.pipe(
          v.string(),
          v.description('The uuid of the batch.'),
          v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.metadata({
                type: 'integer',
                format: 'int64',
                description:
                  'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
                examples: ['0'],
              }),
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.description(
              'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
            ),
            v.metadata({ examples: ['0'] }),
          ),
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.metadata({
                type: 'integer',
                format: 'int64',
                description: 'The number of records to return. Defaults to 10 - max is 200.',
                examples: ['10'],
              }),
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.description('The number of records to return. Defaults to 10 - max is 200.'),
            v.metadata({ examples: ['10'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v2/batches/:batchUuid/internationaltransfers',
    sValidator(
      'param',
      v.object({
        batchUuid: v.pipe(
          v.string(),
          v.description('The uuid of the batch.'),
          v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
        ),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          icanFrom: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The Fire account ID for the fire.com account the funds are taken from.'),
            v.metadata({ examples: [2001] }),
          ),
          payeeId: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description('The ID of the existing payee'),
            v.metadata({ examples: [15002] }),
          ),
          amount: v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.description(
              'The value of the payment in the beneficiary currency. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
            ),
            v.metadata({ examples: [500] }),
          ),
          myRef: v.pipe(
            v.string(),
            v.description(
              'The reference on the transaction for your records - not shown to the beneficiary.',
            ),
            v.metadata({ examples: ['Payment to John Smith for Consultancy in device.'] }),
          ),
          yourRef: v.pipe(
            v.string(),
            v.description(
              'The reference on the transaction - displayed on the beneficiary bank statement.',
            ),
            v.metadata({ examples: ['ACME LTD - INV 23434'] }),
          ),
          paymentReason: v.pipe(
            v.string(),
            v.description(
              'The reason for the payment, used for transaction monitoring purposes. Must be one of Invoice Payment|Salary/Dividend Payment|Expenses|Savings|Other',
            ),
            v.metadata({ examples: ['Invoice Payment, Salary/Dividend Payment'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v2/batches/:batchUuid/internationaltransfers/:itemUuid',
    sValidator(
      'param',
      v.object({
        batchUuid: v.pipe(
          v.string(),
          v.description('The uuid of the batch.'),
          v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
        ),
        itemUuid: v.pipe(v.string(), v.description('The uuid of the item to remove.')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v2/users/:userId/address',
    sValidator(
      'param',
      v.object({
        userId: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              description: 'Lists a specific User',
              examples: [14059],
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('Lists a specific User'),
          v.metadata({ examples: [14059] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v2/services', (c) => { throw new Error('Not implemented') })
  .put(
    '/v2/paymentrequests/:paymentRequestCode/status',
    sValidator(
      'param',
      v.object({
        paymentRequestCode: v.pipe(
          v.string(),
          v.description('The code of the payment request to update'),
          v.metadata({ examples: ['xyzabcde'] }),
        ),
      }),
    ),
    sValidator('json', StatusSchema),
    (c) => { throw new Error('Not implemented') },
  )
