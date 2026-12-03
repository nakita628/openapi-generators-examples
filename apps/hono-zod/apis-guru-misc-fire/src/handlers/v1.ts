import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const v1Handler = new Hono()
  .get('/v1/accounts', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/accounts',
    sValidator(
      'json',
      z.object({
        acceptFeesAndCharges: z
          .boolean()
          .meta({ description: 'a field to indicate you accept the fee for a new account' })
          .exactOptional(),
        accountName: z
          .string()
          .max(50)
          .meta({ description: 'Name to give the new account', examples: ['Operating Account'] })
          .exactOptional(),
        currency: z
          .enum(['EUR', 'GBP'])
          .meta({ description: 'The currency of the new account' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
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
  .get(
    '/v1/accounts/:ican/transactions',
    sValidator(
      'param',
      z.object({
        ican: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The ican of the account to retrieve' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        limit: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The number of records to return. Defaults to 10 - max is 200.' }),
        offset: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:ican/transactions/filter',
    sValidator(
      'param',
      z.object({
        ican: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'The ican of the account to retrieve' }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        dateRangeFrom: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'A millisecond epoch time specifying the date range start date.' }),
        dateRangeTo: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ description: 'A millisecond epoch time specifying the date range end date.' }),
        searchKeyword: z
          .string()
          .meta({ description: 'Search term to filter by from the reference field (`myRef`).' }),
        transactionTypes: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'One or more of the transaction types above. This field can be repeated multiple times to allow for multiple transaction types.',
          }),
        offset: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({
            description:
              'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/apps',
    sValidator(
      'json',
      z.object({
        applicationName: z
          .string()
          .meta({
            description: 'A name for the API Application to help you identify it',
            examples: ['Batch Processing API'],
          })
          .exactOptional(),
        enabled: z
          .boolean()
          .meta({
            description: 'Whether or not this API Application can be used',
            examples: [true],
          })
          .exactOptional(),
        expiry: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'The date that this API Application can no longer be used.',
            examples: ['2019-08-22T07:48:56.460Z'],
          })
          .exactOptional(),
        ican: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The ICAN of one of your Fire accounts. Restrict this API Application to a certan account.',
          })
          .exactOptional(),
        numberOfPayeeApprovalsRequired: z
          .int()
          .meta({
            description: 'Number of approvals required to create a payee in a batch',
            examples: [1],
          })
          .exactOptional(),
        numberOfPaymentApprovalsRequired: z
          .int()
          .meta({
            description: 'Number of approvals required to process a payment in a batch',
            examples: [1],
          })
          .exactOptional(),
        permissions: z
          .array(z.string())
          .meta({
            description: 'The list of permissions required',
            examples: [['PERM_BUSINESS_POST_PAYMENT_REQUEST', 'PERM_BUSINESS_GET_ASPSPS']],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/apps/accesstokens',
    sValidator(
      'json',
      z.object({
        clientId: z
          .string()
          .meta({
            description: 'The Client ID for this API Application',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          })
          .exactOptional(),
        clientSecret: z
          .string()
          .meta({
            description:
              'The SHA256 hash of the nonce above and the app’s Client Key. The Client Key will only be shown to you when you create the app, so don’t forget to save it somewhere safe. SECRET=( `/bin/echo -n $NONCE$CLIENT_KEY | sha256sum` ).',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          })
          .exactOptional(),
        grantType: z
          .literal('AccessToken')
          .meta({
            description:
              'Always `AccessToken`. (This will change to `refresh_token` in a future release.)',
          })
          .exactOptional(),
        nonce: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'A random non-repeating number used as a salt for the `clientSecret` below. The simplest nonce is a unix time.',
            examples: [728345638475],
          })
          .exactOptional(),
        refreshToken: z
          .string()
          .meta({
            description: 'The Refresh Token for this API Application',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/aspsps',
    sValidator('query', z.object({ currency: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batches',
    sValidator(
      'query',
      z.object({
        batchStatus: z
          .enum(['SUBMITTED', 'REMOVED', 'SUCCEEDED', 'FAILED'])
          .meta({
            description: 'The status of the batch if internal transfer.',
            examples: ['SUBMITTED'],
          })
          .exactOptional(),
        batchTypes: z
          .enum(['INTERNAL_TRANSFER', 'BANK_TRANSFER', 'NEW_PAYEE'])
          .meta({
            description: 'The type of the batch. Can be one of the 3 listed enums.',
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/batches',
    sValidator(
      'json',
      z.object({
        batchName: z
          .string()
          .meta({
            description: 'An optional name you give to the batch at creation time.',
            examples: ['January 2018 Payroll'],
          })
          .exactOptional(),
        callbackUrl: z
          .string()
          .meta({
            description: 'An optional POST URL that all events for this batch will be sent to.',
            examples: ['https://my.webserver.com/cb/payroll'],
          })
          .exactOptional(),
        currency: z
          .string()
          .meta({ description: 'GBP or EUR', examples: ['EUR'] })
          .exactOptional(),
        jobNumber: z
          .string()
          .meta({
            description:
              'An optional job number you can give to the batch to help link it to your own system.',
            examples: ['2022-01-PR'],
          })
          .exactOptional(),
        type: z
          .enum(['BANK_TRANSFER', 'INTERNAL_TRANSFER'])
          .meta({ description: 'The type of the batch - can be one of the listed 3' })
          .exactOptional(),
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
    sValidator(
      'json',
      z.xor([
        z.object({
          amount: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'The value of the transaction', examples: [500] })
            .exactOptional(),
          destAccountHolderName: z
            .string()
            .meta({ description: 'The destination account holder name', examples: ['John Smith'] })
            .exactOptional(),
          destAccountNumber: z
            .string()
            .meta({
              description: 'The destination Account Number if a GBP bank transfer',
              examples: ['12345678'],
            })
            .exactOptional(),
          destIban: z
            .string()
            .meta({
              description: 'The destination IBAN if a Euro Bank transfer',
              examples: ['IE00AIBK93123412341234'],
            })
            .exactOptional(),
          destNsc: z
            .string()
            .meta({
              description: 'The destination Nsc if a GBP bank transfer',
              examples: ['123456'],
            })
            .exactOptional(),
          icanFrom: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description: 'The Fire account ID for the fire.com account the funds are taken from.',
              examples: [2001],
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
          payeeType: z
            .literal('ACCOUNT_DETAILS')
            .meta({
              description:
                'Use ACCOUNT_DETAILS if you are providing account numbers/sort codes/IBANs (Mode 2). Specify the account details in the destIban, destAccountHolderName, destNsc or destAccountNumber fields as appropriate.',
              examples: ['ACCOUNT_DETAILS'],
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
        }),
        z.object({
          amount: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({ description: 'The value of the transaction', examples: [500] })
            .exactOptional(),
          icanFrom: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description: 'The Fire account ID for the fire.com account the funds are taken from.',
              examples: [2001],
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
          payeeId: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .meta({
              description: 'The ID of the existing or automatically created payee',
              examples: [15002],
            })
            .exactOptional(),
          payeeType: z
            .literal('PAYEE_ID')
            .meta({
              description: 'Use PAYEE_ID if you are paying existing approved payees (Mode 1).',
              examples: ['PAYEE_ID'],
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
        }),
      ]),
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
        amount: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'amount of funds to be transfered', examples: [10000] })
          .exactOptional(),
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
  .get('/v1/cards', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/cards',
    sValidator(
      'json',
      z.object({
        acceptFeesAndCharges: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        addressType: z
          .enum(['HOME', 'BUSINESS'])
          .meta({ examples: ['BUSINESS'] })
          .exactOptional(),
        cardPin: z
          .string()
          .meta({ examples: [5345] })
          .exactOptional(),
        eurIcan: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [2150] })
          .exactOptional(),
        gbpIcan: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [2152] })
          .exactOptional(),
        userId: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [3245] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/cards/:cardId/block',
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
  .get(
    '/v1/cards/:cardId/transactions',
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
    '/v1/cards/:cardId/unblock',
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
  .post(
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
  .get('/v1/payees', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/paymentrequests',
    sValidator(
      'json',
      z.object({
        additionalFields: z
          .string()
          .meta({
            description:
              'These fields will be dispalyed to the payer when using the hosted option. You can choose to display any of `ORDER_ID`, `PRODUCT_ID`, `CUSTOMER_ID`, `CUSTOMER_NUMBER` and `COMMENT2` to the payer.',
            examples: ['ORDER_ID|PRODUCT_ID|CUSTOMER_ID|CUSTOMER_NUMBER|COMMENT2'],
          })
          .exactOptional(),
        amount: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The requested amount to pay. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
            examples: [1000],
          })
          .exactOptional(),
        collectFields: z
          .string()
          .meta({
            description:
              "For the hosted option, the payer will be asked to fill in these fields but they will not be mandatory. You can choose to collect any of the payer's `ADDRESS`, `REFERENCE` and/or `COMMENT1`. If you choose to collect these fields from the payer, you cannot set 'delivery’, 'variableReference’ or 'comment1’ fields respectively.",
            examples: ['ADDRESS|REFERENCE|COMMENT1'],
          })
          .exactOptional(),
        currency: z
          .enum(['EUR', 'GBP'])
          .meta({
            description:
              'Either `EUR` or `GBP`, and must correspond to the currency of the account the funds are being lodged into in the `icanTo`.',
          }),
        description: z
          .string()
          .meta({
            description:
              'A public facing description of the request. This will be shown to the user when they tap or scan the request.',
            examples: ['Gym Fees Oct 2020'],
          }),
        expiry: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'This is the expiry of the payment request. After this time, the payment cannot be paid.',
            examples: ['2020-10-22T07:48:56.460Z'],
          })
          .exactOptional(),
        icanTo: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({
            description:
              'The ican of the account to collect the funds into. Must be one of your fire.com Accounts.',
            examples: [42],
          }),
        mandatoryFields: z
          .string()
          .meta({
            description:
              "For the hosted option, these fields will be madatory for the payer to fill in on the hosted payment page. You can choose to collect any the payer's `ADDRESS`, `REFERENCE` and/or `COMMENT1`. If you choose to collect these fields from the payer, you cannot set 'delivery’, 'variableReference’ or 'comment1’ fields respectively.",
            examples: ['ADDRESS|REFERENCE|COMMENT1'],
          })
          .exactOptional(),
        maxNumberPayments: z
          .int()
          .meta({
            description:
              'The max number of people who can pay this request. Must be set to 1 for the ECOMMERCE_GOODS and ECOMMERCE_SERVICES types.',
            examples: [1],
          })
          .exactOptional(),
        myRef: z
          .string()
          .meta({ description: 'An internal description of the request.', examples: ['Fees'] }),
        orderDetails: z
          .object({
            comment1: z
              .string()
              .meta({
                description: 'This is your own comment for the transaction.',
                examples: ['Additional comments about the transaction'],
              })
              .exactOptional(),
            comment2: z
              .string()
              .meta({
                description: 'This is your own comment for the transaction.',
                examples: ['Additional comments about the transaction'],
              })
              .exactOptional(),
            customerNumber: z
              .string()
              .meta({
                description:
                  'Use this field to store a customer number for the transaction (for example).',
                examples: ['123645'],
              })
              .exactOptional(),
            deliveryAddressLine1: z
              .string()
              .meta({
                description: 'The first line of the delivery address.',
                examples: ['12 The Street'],
              })
              .exactOptional(),
            deliveryAddressLine2: z
              .string()
              .meta({
                description: 'The second line of the delivery address.',
                examples: ['The Way'],
              })
              .exactOptional(),
            deliveryCity: z
              .string()
              .meta({ description: 'Delivery address city', examples: ['London'] })
              .exactOptional(),
            deliveryCountry: z
              .string()
              .meta({ description: '2-digit code for the country', examples: ['GB'] })
              .exactOptional(),
            deliveryPostCode: z
              .string()
              .meta({ description: 'Delivery address post code', examples: ['EC15155'] })
              .exactOptional(),
            merchantCustomerIdentification: z
              .string()
              .meta({
                description:
                  'This is a reference you use to uniquely identify each of your customers.',
                examples: [8303863544],
              })
              .exactOptional(),
            merchantNumber: z
              .string()
              .meta({ description: 'Your Merchant Number (if applicable).', examples: ['1234567'] })
              .exactOptional(),
            orderId: z
              .string()
              .meta({
                description:
                  'Use this field to store the order id for the transaction. The Order Id cannot be set unless the `maxNumberPayments` is 1.',
                examples: ['6c28a47d-4502-4111'],
              })
              .exactOptional(),
            productId: z
              .string()
              .meta({
                description:
                  'Use this field to store a product id for the transaction (for example).',
                examples: ['ZFDAA-1221'],
              })
              .exactOptional(),
            variableReference: z
              .string()
              .meta({
                description:
                  'Use this field to store any other reference for the transaction (for example, a phone number).',
                examples: ['John Doe'],
              })
              .exactOptional(),
          })
          .exactOptional(),
        returnUrl: z
          .string()
          .meta({
            description:
              'The merchant return URL where the customer will be re-directed to with the result of the transaction.',
            examples: ['https://example.com/callback'],
          })
          .exactOptional(),
        type: z
          .literal('OTHER')
          .meta({ description: 'The type of Fire Open Payment that was created' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payments/:paymentUuid',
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
    '/v1/user/:userId',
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
  .get('/v1/users', (c) => { throw new Error('Not implemented') })
