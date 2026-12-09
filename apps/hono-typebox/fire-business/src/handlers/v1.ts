import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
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
  .post('/v1/apps/accesstokens', tbValidator('json', AuthenticationDataSchema), (c) => { throw new Error('Not implemented') })
  .get('/v1/accounts', (c) => { throw new Error('Not implemented') })
  .post('/v1/accounts', tbValidator('json', NewAccountSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/accounts/:ican',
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
  .get('/v1/cards', (c) => { throw new Error('Not implemented') })
  .post('/v1/cards', tbValidator('json', NewCardSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/me/cards/:cardId/transactions',
    tbValidator(
      'param',
      Type.Object({
        cardId: Codec(
          Type.Refine(
            Type.Refine(
              Type.String({
                description: 'The cardid of the card to retrieve the associated transactions',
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
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({
                  description: 'The number of records to return',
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
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ description: 'The page of records to return', pattern: '^-?\\d+$' }),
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
    '/v1/me/cards/:cardId/block',
    tbValidator(
      'param',
      Type.Object({
        cardId: Codec(
          Type.Refine(
            Type.Refine(
              Type.String({ description: 'The cardid of the card to block', pattern: '^-?\\d+$' }),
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
  .post(
    '/v1/me/cards/:cardId/unblock',
    tbValidator(
      'param',
      Type.Object({
        cardId: Codec(
          Type.Refine(
            Type.Refine(
              Type.String({
                description: 'The cardid of the card to unblock',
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
  .post('/v1/paymentrequests', tbValidator('json', NewPaymentRequestSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/paymentrequests/:paymentRequestCode',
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
    '/v1/aspsps',
    tbValidator('query', Type.Object({ currency: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/users', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/users/:userId',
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
  .get('/v1/apps', (c) => { throw new Error('Not implemented') })
  .post('/v1/apps', tbValidator('json', NewApiApplicationSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/apps/:applicationId/permissions',
    tbValidator(
      'param',
      Type.Object({
        applicationId: Codec(
          Type.Refine(
            Type.Refine(
              Type.String({
                description:
                  'The number associated with the app to retrieve the associated permissions',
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
  .get('/v1/apps/permissions', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/payees',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({
                  description: 'The number of records to return. Defaults to 10 - max is 200.',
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
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({
                  description:
                    'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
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
  .get(
    '/v1/payees/:payeeId',
    tbValidator(
      'param',
      Type.Object({
        payeeId: Codec(
          Type.Refine(
            Type.Refine(
              Type.String({
                description: 'The unique ID of the payee.',
                examples: ['346748'],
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
  .get(
    '/v1/payees/:payeeId/transactions',
    tbValidator(
      'param',
      Type.Object({
        payeeId: Codec(
          Type.Refine(
            Type.Refine(
              Type.String({
                description: 'The unique ID of the payee.',
                examples: ['346748'],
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
  .get(
    '/v1/directdebits',
    tbValidator('query', Type.Object({ mandateUuid: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/directdebits/:directDebitUuid',
    tbValidator(
      'param',
      Type.Object({
        directDebitUuid: Type.String({
          description: 'The uuid of the direct debit to retrieve.',
          examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/directdebits/:directDebitUuid/reject',
    tbValidator(
      'param',
      Type.Object({
        directDebitUuid: Type.String({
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
    tbValidator(
      'param',
      Type.Object({
        mandateUuid: Type.String({
          description: 'The uuid of the mandate to retrieve.',
          examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/mandates/:mandateUuid',
    tbValidator(
      'param',
      Type.Object({
        mandateUuid: Type.String({
          description: 'The uuid of the mandate to update.',
          examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
        }),
      }),
    ),
    tbValidator('json', AliasSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/mandates/:mandateUuid/cancel',
    tbValidator(
      'param',
      Type.Object({
        mandateUuid: Type.String({
          description: 'The uuid of the mandate to cancel.',
          examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/mandates/:mandateUuid/activate',
    tbValidator(
      'param',
      Type.Object({
        mandateUuid: Type.String({
          description: 'The uuid of the mandate to activate.',
          examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batches',
    tbValidator(
      'query',
      Type.Object({
        batchTypes: Type.Optional(
          Type.Union(
            [
              Type.Literal('INTERNAL_TRANSFER'),
              Type.Literal('BANK_TRANSFER'),
              Type.Literal('INTERNATIONAL_TRANSFER'),
              Type.Literal('NEW_PAYEE'),
            ],
            {
              description: 'The type of the batch. Can be one of the listed enums.',
              examples: ['INTERNAL_TRANSFER'],
            },
          ),
        ),
        orderBy: Type.Optional(
          Type.Literal('DATE', {
            description: 'You can order the batches by date. No other options at this time',
            examples: ['DATE'],
          }),
        ),
        order: Type.Optional(
          Type.Union([Type.Literal('DESC'), Type.Literal('ASC')], {
            description: 'You can order the batches by ascending or descending order.',
            examples: ['DESC'],
          }),
        ),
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
  .post('/v1/batches', tbValidator('json', NewBatchSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/batches/:batchUuid/internaltransfers',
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
    '/v1/batches/:batchUuid/internaltransfers',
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
            description: 'The account ID for the fire.com account the funds are taken from',
            examples: [2001],
          }),
        ),
        icanTo: Type.Optional(
          Type.Integer({
            description: 'The account ID for the fire.com account the funds are directed to',
            examples: [3221],
          }),
        ),
        amount: Type.Optional(
          Type.Integer({
            description:
              'The amount of funds to be transferred. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
            examples: [10000],
          }),
        ),
        ref: Type.Optional(
          Type.String({
            description: 'The reference on the transaction',
            examples: ['Moving funds to Operating Account'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batches/:batchUuid/banktransfers',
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
    '/v1/batches/:batchUuid/banktransfers',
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
      Type.Union([BatchItemBankTransferMode1Schema, BatchItemBankTransferMode2Schema]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/batches/:batchUuid/internaltransfers/:itemUuid',
    tbValidator(
      'param',
      Type.Object({
        batchUuid: Type.String({
          description: 'The uuid of the batch.',
          examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
        }),
        itemUuid: Type.String({
          description: 'The uuid of the item to remove.',
          examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/batches/:batchUuid/banktransfers/:itemUuid',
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
    '/v1/batches/:batchUuid',
    tbValidator(
      'param',
      Type.Object({
        batchUuid: Type.String({
          description: 'The uuid of the batch.',
          examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/batches/:batchUuid',
    tbValidator(
      'param',
      Type.Object({
        batchUuid: Type.String({
          description: 'The uuid of the batch.',
          examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/batches/:batchUuid',
    tbValidator(
      'param',
      Type.Object({
        batchUuid: Type.String({
          description: 'The uuid of the batch.',
          examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batches/:batchUuid/approvals',
    tbValidator(
      'param',
      Type.Object({
        batchUuid: Type.String({
          description: 'The uuid of the batch.',
          examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
