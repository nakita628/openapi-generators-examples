import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const v1Handler = new Hono()
  .get('/v1/accounts', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/accounts',
    tbValidator(
      'json',
      Type.Object({
        acceptFeesAndCharges: Type.Optional(
          Type.Boolean({ description: 'a field to indicate you accept the fee for a new account' }),
        ),
        accountName: Type.Optional(
          Type.String({
            maxLength: 50,
            description: 'Name to give the new account',
            examples: ['Operating Account'],
          }),
        ),
        currency: Type.Optional(
          Type.Union([Type.Literal('EUR'), Type.Literal('GBP')], {
            description: 'The currency of the new account',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:ican',
    tbValidator(
      'param',
      Type.Object({
        ican: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:ican/transactions',
    tbValidator(
      'param',
      Type.Object({
        ican: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        offset: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:ican/transactions/filter',
    tbValidator(
      'param',
      Type.Object({
        ican: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        dateRangeFrom: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        dateRangeTo: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
        searchKeyword: Type.String({
          description: 'Search term to filter by from the reference field (`myRef`).',
        }),
        transactionTypes: Type.Array(Type.String(), {
          description:
            'One or more of the transaction types above. This field can be repeated multiple times to allow for multiple transaction types.',
        }),
        offset: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/apps',
    tbValidator(
      'json',
      Type.Object({
        applicationName: Type.Optional(
          Type.String({
            description: 'A name for the API Application to help you identify it',
            examples: ['Batch Processing API'],
          }),
        ),
        enabled: Type.Optional(
          Type.Boolean({
            description: 'Whether or not this API Application can be used',
            examples: [true],
          }),
        ),
        expiry: Type.Optional(
          Type.String({
            format: 'date-time',
            description: 'The date that this API Application can no longer be used.',
            examples: ['2019-08-22T07:48:56.460Z'],
          }),
        ),
        ican: Type.Optional(
          Type.Integer({
            description:
              'The ICAN of one of your Fire accounts. Restrict this API Application to a certan account.',
          }),
        ),
        numberOfPayeeApprovalsRequired: Type.Optional(
          Type.Integer({
            description: 'Number of approvals required to create a payee in a batch',
            examples: [1],
          }),
        ),
        numberOfPaymentApprovalsRequired: Type.Optional(
          Type.Integer({
            description: 'Number of approvals required to process a payment in a batch',
            examples: [1],
          }),
        ),
        permissions: Type.Optional(
          Type.Array(Type.String(), {
            description: 'The list of permissions required',
            examples: [['PERM_BUSINESS_POST_PAYMENT_REQUEST', 'PERM_BUSINESS_GET_ASPSPS']],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/apps/accesstokens',
    tbValidator(
      'json',
      Type.Object({
        clientId: Type.Optional(
          Type.String({
            description: 'The Client ID for this API Application',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        ),
        clientSecret: Type.Optional(
          Type.String({
            description:
              'The SHA256 hash of the nonce above and the app’s Client Key. The Client Key will only be shown to you when you create the app, so don’t forget to save it somewhere safe. SECRET=( `/bin/echo -n $NONCE$CLIENT_KEY | sha256sum` ).',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        ),
        grantType: Type.Optional(
          Type.Literal('AccessToken', {
            description:
              'Always `AccessToken`. (This will change to `refresh_token` in a future release.)',
          }),
        ),
        nonce: Type.Optional(
          Type.Integer({
            description:
              'A random non-repeating number used as a salt for the `clientSecret` below. The simplest nonce is a unix time.',
            examples: [728345638475],
          }),
        ),
        refreshToken: Type.Optional(
          Type.String({
            description: 'The Refresh Token for this API Application',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/aspsps',
    tbValidator('query', Type.Object({ currency: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batches',
    tbValidator(
      'query',
      Type.Object({
        batchStatus: Type.Optional(
          Type.Union(
            [
              Type.Literal('SUBMITTED'),
              Type.Literal('REMOVED'),
              Type.Literal('SUCCEEDED'),
              Type.Literal('FAILED'),
            ],
            {
              description: 'The status of the batch if internal transfer.',
              examples: ['SUBMITTED'],
            },
          ),
        ),
        batchTypes: Type.Optional(
          Type.Union(
            [
              Type.Literal('INTERNAL_TRANSFER'),
              Type.Literal('BANK_TRANSFER'),
              Type.Literal('NEW_PAYEE'),
            ],
            {
              description: 'The type of the batch. Can be one of the 3 listed enums.',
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/batches',
    tbValidator(
      'json',
      Type.Object({
        batchName: Type.Optional(
          Type.String({
            description: 'An optional name you give to the batch at creation time.',
            examples: ['January 2018 Payroll'],
          }),
        ),
        callbackUrl: Type.Optional(
          Type.String({
            description: 'An optional POST URL that all events for this batch will be sent to.',
            examples: ['https://my.webserver.com/cb/payroll'],
          }),
        ),
        currency: Type.Optional(Type.String({ description: 'GBP or EUR', examples: ['EUR'] })),
        jobNumber: Type.Optional(
          Type.String({
            description:
              'An optional job number you can give to the batch to help link it to your own system.',
            examples: ['2022-01-PR'],
          }),
        ),
        type: Type.Optional(
          Type.Union([Type.Literal('BANK_TRANSFER'), Type.Literal('INTERNAL_TRANSFER')], {
            description: 'The type of the batch - can be one of the listed 3',
          }),
        ),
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
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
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
      Type.Union([
        Type.Object({
          amount: Type.Optional(
            Type.Integer({ description: 'The value of the transaction', examples: [500] }),
          ),
          destAccountHolderName: Type.Optional(
            Type.String({
              description: 'The destination account holder name',
              examples: ['John Smith'],
            }),
          ),
          destAccountNumber: Type.Optional(
            Type.String({
              description: 'The destination Account Number if a GBP bank transfer',
              examples: ['12345678'],
            }),
          ),
          destIban: Type.Optional(
            Type.String({
              description: 'The destination IBAN if a Euro Bank transfer',
              examples: ['IE00AIBK93123412341234'],
            }),
          ),
          destNsc: Type.Optional(
            Type.String({
              description: 'The destination Nsc if a GBP bank transfer',
              examples: ['123456'],
            }),
          ),
          icanFrom: Type.Optional(
            Type.Integer({
              description: 'The Fire account ID for the fire.com account the funds are taken from.',
              examples: [2001],
            }),
          ),
          myRef: Type.Optional(
            Type.String({
              description:
                'The reference on the transaction for your records - not shown to the beneficiary.',
              examples: ['Payment to John Smith for Consultancy in device.'],
            }),
          ),
          payeeType: Type.Optional(
            Type.Literal('ACCOUNT_DETAILS', {
              description:
                'Use ACCOUNT_DETAILS if you are providing account numbers/sort codes/IBANs (Mode 2). Specify the account details in the destIban, destAccountHolderName, destNsc or destAccountNumber fields as appropriate.',
              examples: ['ACCOUNT_DETAILS'],
            }),
          ),
          yourRef: Type.Optional(
            Type.String({
              description:
                'The reference on the transaction - displayed on the beneficiary bank statement.',
              examples: ['ACME LTD - INV 23434'],
            }),
          ),
        }),
        Type.Object({
          amount: Type.Optional(
            Type.Integer({ description: 'The value of the transaction', examples: [500] }),
          ),
          icanFrom: Type.Optional(
            Type.Integer({
              description: 'The Fire account ID for the fire.com account the funds are taken from.',
              examples: [2001],
            }),
          ),
          myRef: Type.Optional(
            Type.String({
              description:
                'The reference on the transaction for your records - not shown to the beneficiary.',
              examples: ['Payment to John Smith for Consultancy in device.'],
            }),
          ),
          payeeId: Type.Optional(
            Type.Integer({
              description: 'The ID of the existing or automatically created payee',
              examples: [15002],
            }),
          ),
          payeeType: Type.Optional(
            Type.Literal('PAYEE_ID', {
              description: 'Use PAYEE_ID if you are paying existing approved payees (Mode 1).',
              examples: ['PAYEE_ID'],
            }),
          ),
          yourRef: Type.Optional(
            Type.String({
              description:
                'The reference on the transaction - displayed on the beneficiary bank statement.',
              examples: ['ACME LTD - INV 23434'],
            }),
          ),
        }),
      ]),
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
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        limit: Type.Optional(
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
        amount: Type.Optional(
          Type.Integer({ description: 'amount of funds to be transfered', examples: [10000] }),
        ),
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
  .get('/v1/cards', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/cards',
    tbValidator(
      'json',
      Type.Object({
        acceptFeesAndCharges: Type.Optional(Type.Boolean({ examples: [true] })),
        addressType: Type.Optional(
          Type.Union([Type.Literal('HOME'), Type.Literal('BUSINESS')], { examples: ['BUSINESS'] }),
        ),
        cardPin: Type.Optional(Type.String({ examples: [5345] })),
        eurIcan: Type.Optional(Type.Integer({ examples: [2150] })),
        gbpIcan: Type.Optional(Type.Integer({ examples: [2152] })),
        userId: Type.Optional(Type.Integer({ examples: [3245] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/cards/:cardId/block',
    tbValidator(
      'param',
      Type.Object({
        cardId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/cards/:cardId/transactions',
    tbValidator(
      'param',
      Type.Object({
        cardId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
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
        offset: Type.Optional(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/cards/:cardId/unblock',
    tbValidator(
      'param',
      Type.Object({
        cardId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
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
  .post(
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
  .get('/v1/payees', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/paymentrequests',
    tbValidator(
      'json',
      Type.Object({
        additionalFields: Type.Optional(
          Type.String({
            description:
              'These fields will be dispalyed to the payer when using the hosted option. You can choose to display any of `ORDER_ID`, `PRODUCT_ID`, `CUSTOMER_ID`, `CUSTOMER_NUMBER` and `COMMENT2` to the payer.',
            examples: ['ORDER_ID|PRODUCT_ID|CUSTOMER_ID|CUSTOMER_NUMBER|COMMENT2'],
          }),
        ),
        amount: Type.Optional(
          Type.Integer({
            description:
              'The requested amount to pay. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
            examples: [1000],
          }),
        ),
        collectFields: Type.Optional(
          Type.String({
            description:
              "For the hosted option, the payer will be asked to fill in these fields but they will not be mandatory. You can choose to collect any of the payer's `ADDRESS`, `REFERENCE` and/or `COMMENT1`. If you choose to collect these fields from the payer, you cannot set 'delivery’, 'variableReference’ or 'comment1’ fields respectively.",
            examples: ['ADDRESS|REFERENCE|COMMENT1'],
          }),
        ),
        currency: Type.Union([Type.Literal('EUR'), Type.Literal('GBP')], {
          description:
            'Either `EUR` or `GBP`, and must correspond to the currency of the account the funds are being lodged into in the `icanTo`.',
        }),
        description: Type.String({
          description:
            'A public facing description of the request. This will be shown to the user when they tap or scan the request.',
          examples: ['Gym Fees Oct 2020'],
        }),
        expiry: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'This is the expiry of the payment request. After this time, the payment cannot be paid.',
            examples: ['2020-10-22T07:48:56.460Z'],
          }),
        ),
        icanTo: Type.Integer({
          description:
            'The ican of the account to collect the funds into. Must be one of your fire.com Accounts.',
          examples: [42],
        }),
        mandatoryFields: Type.Optional(
          Type.String({
            description:
              "For the hosted option, these fields will be madatory for the payer to fill in on the hosted payment page. You can choose to collect any the payer's `ADDRESS`, `REFERENCE` and/or `COMMENT1`. If you choose to collect these fields from the payer, you cannot set 'delivery’, 'variableReference’ or 'comment1’ fields respectively.",
            examples: ['ADDRESS|REFERENCE|COMMENT1'],
          }),
        ),
        maxNumberPayments: Type.Optional(
          Type.Integer({
            description:
              'The max number of people who can pay this request. Must be set to 1 for the ECOMMERCE_GOODS and ECOMMERCE_SERVICES types.',
            examples: [1],
          }),
        ),
        myRef: Type.String({
          description: 'An internal description of the request.',
          examples: ['Fees'],
        }),
        orderDetails: Type.Optional(
          Type.Object({
            comment1: Type.Optional(
              Type.String({
                description: 'This is your own comment for the transaction.',
                examples: ['Additional comments about the transaction'],
              }),
            ),
            comment2: Type.Optional(
              Type.String({
                description: 'This is your own comment for the transaction.',
                examples: ['Additional comments about the transaction'],
              }),
            ),
            customerNumber: Type.Optional(
              Type.String({
                description:
                  'Use this field to store a customer number for the transaction (for example).',
                examples: ['123645'],
              }),
            ),
            deliveryAddressLine1: Type.Optional(
              Type.String({
                description: 'The first line of the delivery address.',
                examples: ['12 The Street'],
              }),
            ),
            deliveryAddressLine2: Type.Optional(
              Type.String({
                description: 'The second line of the delivery address.',
                examples: ['The Way'],
              }),
            ),
            deliveryCity: Type.Optional(
              Type.String({ description: 'Delivery address city', examples: ['London'] }),
            ),
            deliveryCountry: Type.Optional(
              Type.String({ description: '2-digit code for the country', examples: ['GB'] }),
            ),
            deliveryPostCode: Type.Optional(
              Type.String({ description: 'Delivery address post code', examples: ['EC15155'] }),
            ),
            merchantCustomerIdentification: Type.Optional(
              Type.String({
                description:
                  'This is a reference you use to uniquely identify each of your customers.',
                examples: [8303863544],
              }),
            ),
            merchantNumber: Type.Optional(
              Type.String({
                description: 'Your Merchant Number (if applicable).',
                examples: ['1234567'],
              }),
            ),
            orderId: Type.Optional(
              Type.String({
                description:
                  'Use this field to store the order id for the transaction. The Order Id cannot be set unless the `maxNumberPayments` is 1.',
                examples: ['6c28a47d-4502-4111'],
              }),
            ),
            productId: Type.Optional(
              Type.String({
                description:
                  'Use this field to store a product id for the transaction (for example).',
                examples: ['ZFDAA-1221'],
              }),
            ),
            variableReference: Type.Optional(
              Type.String({
                description:
                  'Use this field to store any other reference for the transaction (for example, a phone number).',
                examples: ['John Doe'],
              }),
            ),
          }),
        ),
        returnUrl: Type.Optional(
          Type.String({
            description:
              'The merchant return URL where the customer will be re-directed to with the result of the transaction.',
            examples: ['https://example.com/callback'],
          }),
        ),
        type: Type.Literal('OTHER', {
          description: 'The type of Fire Open Payment that was created',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payments/:paymentUuid',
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
    '/v1/user/:userId',
    tbValidator(
      'param',
      Type.Object({
        userId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/users', (c) => { throw new Error('Not implemented') })
