import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        ican: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The ican of the account to retrieve' }),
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
      z.object({
        cardId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The cardid of the card to retrieve the associated transactions' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        limit: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The number of records to return' })
          .exactOptional(),
        offset: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The page of records to return' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/me/cards/:cardId/block',
    sValidator(
      'param',
      z.object({
        cardId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The cardid of the card to block' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/me/cards/:cardId/unblock',
    sValidator(
      'param',
      z.object({
        cardId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The cardid of the card to unblock' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/paymentrequests', sValidator('json', NewPaymentRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/paymentrequests/:paymentRequestCode',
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
    '/v1/aspsps',
    sValidator('query', z.object({ currency: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/users', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/users/:userId',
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
  .get('/v1/apps', (c) => { throw new Error('Not implemented') })
  .post('/v1/apps', sValidator('json', NewApiApplicationSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/apps/:applicationId/permissions',
    sValidator(
      'param',
      z.object({
        applicationId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'The number associated with the app to retrieve the associated permissions',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/apps/permissions', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/payees',
    sValidator(
      'query',
      z.object({
        limit: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The number of records to return. Defaults to 10 - max is 200.' })
          .exactOptional(),
        offset: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payees/:payeeId',
    sValidator(
      'param',
      z.object({
        payeeId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The unique ID of the payee.', examples: [346748] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payees/:payeeId/transactions',
    sValidator(
      'param',
      z.object({
        payeeId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The unique ID of the payee.', examples: [346748] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/directdebits', sValidator('query', z.object({ mandateUuid: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/directdebits/:directDebitUuid',
    sValidator(
      'param',
      z.object({
        directDebitUuid: z
          .string()
          .meta({
            description: 'The uuid of the direct debit to retrieve.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/directdebits/:directDebitUuid/reject',
    sValidator(
      'param',
      z.object({
        directDebitUuid: z
          .string()
          .meta({
            description: 'The uuid of the direct debit to retrieve.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/mandates', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/mandates/:mandateUuid',
    sValidator(
      'param',
      z.object({
        mandateUuid: z
          .string()
          .meta({
            description: 'The uuid of the mandate to retrieve.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/mandates/:mandateUuid',
    sValidator(
      'param',
      z.object({
        mandateUuid: z
          .string()
          .meta({
            description: 'The uuid of the mandate to update.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
      }),
    ),
    sValidator('json', AliasSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/mandates/:mandateUuid/cancel',
    sValidator(
      'param',
      z.object({
        mandateUuid: z
          .string()
          .meta({
            description: 'The uuid of the mandate to cancel.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/mandates/:mandateUuid/activate',
    sValidator(
      'param',
      z.object({
        mandateUuid: z
          .string()
          .meta({
            description: 'The uuid of the mandate to activate.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batches',
    sValidator(
      'query',
      z.object({
        batchTypes: z
          .enum(['INTERNAL_TRANSFER', 'BANK_TRANSFER', 'INTERNATIONAL_TRANSFER', 'NEW_PAYEE'])
          .meta({
            description: 'The type of the batch. Can be one of the listed enums.',
            examples: ['INTERNAL_TRANSFER'],
          })
          .exactOptional(),
        orderBy: z
          .literal('DATE')
          .meta({
            description: 'You can order the batches by date. No other options at this time',
            examples: ['DATE'],
          })
          .exactOptional(),
        order: z
          .enum(['DESC', 'ASC'])
          .meta({
            description: 'You can order the batches by ascending or descending order.',
            examples: ['DESC'],
          })
          .exactOptional(),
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
  .post('/v1/batches', sValidator('json', NewBatchSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/batches/:batchUuid/internaltransfers',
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
    '/v1/batches/:batchUuid/internaltransfers',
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
            description: 'The account ID for the fire.com account the funds are taken from',
            examples: [2001],
          })
          .exactOptional(),
        icanTo: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description: 'The account ID for the fire.com account the funds are directed to',
            examples: [3221],
          })
          .exactOptional(),
        amount: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The amount of funds to be transferred. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
            examples: [10000],
          })
          .exactOptional(),
        ref: z
          .string()
          .meta({
            description: 'The reference on the transaction',
            examples: ['Moving funds to Operating Account'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batches/:batchUuid/banktransfers',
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
    '/v1/batches/:batchUuid/banktransfers',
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
    sValidator('json', z.xor([BatchItemBankTransferMode1Schema, BatchItemBankTransferMode2Schema])),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/batches/:batchUuid/internaltransfers/:itemUuid',
    sValidator(
      'param',
      z.object({
        batchUuid: z
          .string()
          .meta({
            description: 'The uuid of the batch.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        itemUuid: z
          .string()
          .meta({
            description: 'The uuid of the item to remove.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/batches/:batchUuid/banktransfers/:itemUuid',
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
    '/v1/batches/:batchUuid',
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/batches/:batchUuid',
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/batches/:batchUuid',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batches/:batchUuid/approvals',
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
    (c) => { throw new Error('Not implemented') },
  )
