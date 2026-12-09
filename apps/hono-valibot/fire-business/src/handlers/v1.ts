import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  NewAccountSchema,
  AuthenticationDataSchema,
  NewCardSchema,
  NewApiApplicationSchema,
  NewBatchSchema,
  NewPaymentRequestSchema,
  BatchItemBankTransferMode1Schema,
  BatchItemBankTransferMode2Schema,
  AliasSchema,
} from '../components'

export const v1Handler = new Hono()
  .post('/v1/apps/accesstokens', sValidator('json', AuthenticationDataSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/accounts', (c) => { throw new Error('Not implemented') })
  .post('/v1/accounts', sValidator('json', NewAccountSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/accounts/:ican',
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
  .get('/v1/cards', (c) => { throw new Error('Not implemented') })
  .post('/v1/cards', sValidator('json', NewCardSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/me/cards/:cardId/transactions',
    sValidator(
      'param',
      v.object({
        cardId: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              description: 'The cardid of the card to retrieve the associated transactions',
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('The cardid of the card to retrieve the associated transactions'),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.metadata({
                type: 'integer',
                format: 'int64',
                description: 'The number of records to return',
              }),
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.description('The number of records to return'),
          ),
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.metadata({
                type: 'integer',
                format: 'int64',
                description: 'The page of records to return',
              }),
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
            v.description('The page of records to return'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/me/cards/:cardId/block',
    sValidator(
      'param',
      v.object({
        cardId: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              description: 'The cardid of the card to block',
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('The cardid of the card to block'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/me/cards/:cardId/unblock',
    sValidator(
      'param',
      v.object({
        cardId: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              description: 'The cardid of the card to unblock',
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('The cardid of the card to unblock'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/paymentrequests', sValidator('json', NewPaymentRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/paymentrequests/:paymentRequestCode',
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
  .get('/v1/aspsps', sValidator('query', v.partial(v.object({ currency: v.string() }))), (c) => { throw new Error('Not implemented') })
  .get('/v1/users', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/users/:userId',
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
  .get('/v1/apps', (c) => { throw new Error('Not implemented') })
  .post('/v1/apps', sValidator('json', NewApiApplicationSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/apps/:applicationId/permissions',
    sValidator(
      'param',
      v.object({
        applicationId: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              description:
                'The number associated with the app to retrieve the associated permissions',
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
            'The number associated with the app to retrieve the associated permissions',
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/apps/permissions', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/payees',
    sValidator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.pipe(
              v.string(),
              v.metadata({
                type: 'integer',
                format: 'int64',
                description: 'The number of records to return. Defaults to 10 - max is 200.',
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
          ),
          offset: v.pipe(
            v.pipe(
              v.string(),
              v.metadata({
                type: 'integer',
                format: 'int64',
                description:
                  'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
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
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payees/:payeeId',
    sValidator(
      'param',
      v.object({
        payeeId: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              description: 'The unique ID of the payee.',
              examples: [346748],
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('The unique ID of the payee.'),
          v.metadata({ examples: [346748] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payees/:payeeId/transactions',
    sValidator(
      'param',
      v.object({
        payeeId: v.pipe(
          v.pipe(
            v.string(),
            v.metadata({
              type: 'integer',
              format: 'int64',
              description: 'The unique ID of the payee.',
              examples: [346748],
            }),
            v.pipe(
              v.string(),
              v.regex(/^-?\d+$/),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          ),
          v.description('The unique ID of the payee.'),
          v.metadata({ examples: [346748] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/directdebits', sValidator('query', v.object({ mandateUuid: v.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/directdebits/:directDebitUuid',
    sValidator(
      'param',
      v.object({
        directDebitUuid: v.pipe(
          v.string(),
          v.description('The uuid of the direct debit to retrieve.'),
          v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/directdebits/:directDebitUuid/reject',
    sValidator(
      'param',
      v.object({
        directDebitUuid: v.pipe(
          v.string(),
          v.description('The uuid of the direct debit to retrieve.'),
          v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/mandates', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/mandates/:mandateUuid',
    sValidator(
      'param',
      v.object({
        mandateUuid: v.pipe(
          v.string(),
          v.description('The uuid of the mandate to retrieve.'),
          v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/mandates/:mandateUuid',
    sValidator(
      'param',
      v.object({
        mandateUuid: v.pipe(
          v.string(),
          v.description('The uuid of the mandate to update.'),
          v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
        ),
      }),
    ),
    sValidator('json', AliasSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/mandates/:mandateUuid/cancel',
    sValidator(
      'param',
      v.object({
        mandateUuid: v.pipe(
          v.string(),
          v.description('The uuid of the mandate to cancel.'),
          v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/mandates/:mandateUuid/activate',
    sValidator(
      'param',
      v.object({
        mandateUuid: v.pipe(
          v.string(),
          v.description('The uuid of the mandate to activate.'),
          v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batches',
    sValidator(
      'query',
      v.partial(
        v.object({
          batchTypes: v.pipe(
            v.picklist([
              'INTERNAL_TRANSFER',
              'BANK_TRANSFER',
              'INTERNATIONAL_TRANSFER',
              'NEW_PAYEE',
            ]),
            v.description('The type of the batch. Can be one of the listed enums.'),
            v.metadata({ examples: ['INTERNAL_TRANSFER'] }),
          ),
          orderBy: v.pipe(
            v.literal('DATE'),
            v.description('You can order the batches by date. No other options at this time'),
            v.metadata({ examples: ['DATE'] }),
          ),
          order: v.pipe(
            v.picklist(['DESC', 'ASC']),
            v.description('You can order the batches by ascending or descending order.'),
            v.metadata({ examples: ['DESC'] }),
          ),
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
  .post('/v1/batches', sValidator('json', NewBatchSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/batches/:batchUuid/internaltransfers',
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
    '/v1/batches/:batchUuid/internaltransfers',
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
            v.description('The account ID for the fire.com account the funds are taken from'),
            v.metadata({ examples: [2001] }),
          ),
          icanTo: v.pipe(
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
            v.description('The account ID for the fire.com account the funds are directed to'),
            v.metadata({ examples: [3221] }),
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
              'The amount of funds to be transferred. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
            ),
            v.metadata({ examples: [10000] }),
          ),
          ref: v.pipe(
            v.string(),
            v.description('The reference on the transaction'),
            v.metadata({ examples: ['Moving funds to Operating Account'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batches/:batchUuid/banktransfers',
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
    '/v1/batches/:batchUuid/banktransfers',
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
      v.union([BatchItemBankTransferMode1Schema, BatchItemBankTransferMode2Schema]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/batches/:batchUuid/internaltransfers/:itemUuid',
    sValidator(
      'param',
      v.object({
        batchUuid: v.pipe(
          v.string(),
          v.description('The uuid of the batch.'),
          v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
        ),
        itemUuid: v.pipe(
          v.string(),
          v.description('The uuid of the item to remove.'),
          v.metadata({ examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/batches/:batchUuid/banktransfers/:itemUuid',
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
    '/v1/batches/:batchUuid',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/batches/:batchUuid',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/batches/:batchUuid',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batches/:batchUuid/approvals',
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
    (c) => { throw new Error('Not implemented') },
  )
