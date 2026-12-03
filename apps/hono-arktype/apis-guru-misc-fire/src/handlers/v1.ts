import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const v1Handler = new Hono()
  .get('/v1/accounts', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/accounts',
    sValidator(
      'json',
      type({
        'acceptFeesAndCharges?': type('boolean').describe(
          'a field to indicate you accept the fee for a new account',
        ),
        'accountName?': type('string')
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
          .describe('Name to give the new account'),
        'currency?': type("'EUR' | 'GBP'").describe('The currency of the new account'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:ican',
    sValidator(
      'param',
      type({
        ican: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The ican of the account to retrieve'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:ican/transactions',
    sValidator(
      'param',
      type({
        ican: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The ican of the account to retrieve'),
      }),
    ),
    sValidator(
      'query',
      type({
        limit: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of records to return. Defaults to 10 - max is 200.'),
        offset: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:ican/transactions/filter',
    sValidator(
      'param',
      type({
        ican: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The ican of the account to retrieve'),
      }),
    ),
    sValidator(
      'query',
      type({
        dateRangeFrom: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('A millisecond epoch time specifying the date range start date.'),
        dateRangeTo: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('A millisecond epoch time specifying the date range end date.'),
        searchKeyword: type('string').describe(
          'Search term to filter by from the reference field (`myRef`).',
        ),
        transactionTypes: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe(
            'One or more of the transaction types above. This field can be repeated multiple times to allow for multiple transaction types.',
          ),
        offset: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/apps',
    sValidator(
      'json',
      type({
        'applicationName?': type('string').describe(
          'A name for the API Application to help you identify it',
        ),
        'enabled?': type('boolean').describe('Whether or not this API Application can be used'),
        'expiry?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date that this API Application can no longer be used.'),
        'ican?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The ICAN of one of your Fire accounts. Restrict this API Application to a certan account.',
          ),
        'numberOfPayeeApprovalsRequired?': type('number.integer').describe(
          'Number of approvals required to create a payee in a batch',
        ),
        'numberOfPaymentApprovalsRequired?': type('number.integer').describe(
          'Number of approvals required to process a payment in a batch',
        ),
        'permissions?': type('string[]').describe('The list of permissions required'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/apps/accesstokens',
    sValidator(
      'json',
      type({
        'clientId?': type('string').describe('The Client ID for this API Application'),
        'clientSecret?': type('string').describe(
          'The SHA256 hash of the nonce above and the app’s Client Key. The Client Key will only be shown to you when you create the app, so don’t forget to save it somewhere safe. SECRET=( `/bin/echo -n $NONCE$CLIENT_KEY | sha256sum` ).',
        ),
        'grantType?': type("'AccessToken'").describe(
          'Always `AccessToken`. (This will change to `refresh_token` in a future release.)',
        ),
        'nonce?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'A random non-repeating number used as a salt for the `clientSecret` below. The simplest nonce is a unix time.',
          ),
        'refreshToken?': type('string').describe('The Refresh Token for this API Application'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/aspsps', sValidator('query', type({ 'currency?': 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/batches',
    sValidator(
      'query',
      type({
        'batchStatus?': type("'SUBMITTED' | 'REMOVED' | 'SUCCEEDED' | 'FAILED'").describe(
          'The status of the batch if internal transfer.',
        ),
        'batchTypes?': type("'INTERNAL_TRANSFER' | 'BANK_TRANSFER' | 'NEW_PAYEE'").describe(
          'The type of the batch. Can be one of the 3 listed enums.',
        ),
        'orderBy?': type("'DATE'").describe(
          'You can order the batches by date. No other options at this time',
        ),
        'order?': type("'DESC' | 'ASC'").describe(
          'You can order the batches by ascending or descending order.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/batches',
    sValidator(
      'json',
      type({
        'batchName?': type('string').describe(
          'An optional name you give to the batch at creation time.',
        ),
        'callbackUrl?': type('string').describe(
          'An optional POST URL that all events for this batch will be sent to.',
        ),
        'currency?': type('string').describe('GBP or EUR'),
        'jobNumber?': type('string').describe(
          'An optional job number you can give to the batch to help link it to your own system.',
        ),
        'type?': type("'BANK_TRANSFER' | 'INTERNAL_TRANSFER'").describe(
          'The type of the batch - can be one of the listed 3',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batches/:batchUuid',
    sValidator('param', type({ batchUuid: type('string').describe('The uuid of the batch.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/batches/:batchUuid',
    sValidator('param', type({ batchUuid: type('string').describe('The uuid of the batch.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/batches/:batchUuid',
    sValidator('param', type({ batchUuid: type('string').describe('The uuid of the batch.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batches/:batchUuid/approvals',
    sValidator('param', type({ batchUuid: type('string').describe('The uuid of the batch.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batches/:batchUuid/banktransfers',
    sValidator('param', type({ batchUuid: type('string').describe('The uuid of the batch.') })),
    sValidator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
          ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of records to return. Defaults to 10 - max is 200.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/batches/:batchUuid/banktransfers',
    sValidator('param', type({ batchUuid: type('string').describe('The uuid of the batch.') })),
    sValidator(
      'json',
      type(
        type({
          'amount?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The value of the transaction'),
          'destAccountHolderName?': type('string').describe('The destination account holder name'),
          'destAccountNumber?': type('string').describe(
            'The destination Account Number if a GBP bank transfer',
          ),
          'destIban?': type('string').describe('The destination IBAN if a Euro Bank transfer'),
          'destNsc?': type('string').describe('The destination Nsc if a GBP bank transfer'),
          'icanFrom?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The Fire account ID for the fire.com account the funds are taken from.'),
          'myRef?': type('string').describe(
            'The reference on the transaction for your records - not shown to the beneficiary.',
          ),
          'payeeType?': type("'ACCOUNT_DETAILS'").describe(
            'Use ACCOUNT_DETAILS if you are providing account numbers/sort codes/IBANs (Mode 2). Specify the account details in the destIban, destAccountHolderName, destNsc or destAccountNumber fields as appropriate.',
          ),
          'yourRef?': type('string').describe(
            'The reference on the transaction - displayed on the beneficiary bank statement.',
          ),
        }),
      ).or(
        type({
          'amount?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The value of the transaction'),
          'icanFrom?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The Fire account ID for the fire.com account the funds are taken from.'),
          'myRef?': type('string').describe(
            'The reference on the transaction for your records - not shown to the beneficiary.',
          ),
          'payeeId?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('The ID of the existing or automatically created payee'),
          'payeeType?': type("'PAYEE_ID'").describe(
            'Use PAYEE_ID if you are paying existing approved payees (Mode 1).',
          ),
          'yourRef?': type('string').describe(
            'The reference on the transaction - displayed on the beneficiary bank statement.',
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/batches/:batchUuid/banktransfers/:itemUuid',
    sValidator(
      'param',
      type({
        batchUuid: type('string').describe('The uuid of the batch.'),
        itemUuid: type('string').describe('The uuid of the item to remove.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batches/:batchUuid/internaltransfers',
    sValidator('param', type({ batchUuid: type('string').describe('The uuid of the batch.') })),
    sValidator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
          ),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of records to return. Defaults to 10 - max is 200.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/batches/:batchUuid/internaltransfers',
    sValidator('param', type({ batchUuid: type('string').describe('The uuid of the batch.') })),
    sValidator(
      'json',
      type({
        'amount?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('amount of funds to be transfered'),
        'icanFrom?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The account ID for the fire.com account the funds are taken from'),
        'icanTo?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The account ID for the fire.com account the funds are directed to'),
        'ref?': type('string').describe('The reference on the transaction'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/batches/:batchUuid/internaltransfers/:itemUuid',
    sValidator(
      'param',
      type({
        batchUuid: type('string').describe('The uuid of the batch.'),
        itemUuid: type('string').describe('The uuid of the item to remove.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/cards', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/cards',
    sValidator(
      'json',
      type({
        'acceptFeesAndCharges?': 'boolean',
        'addressType?': "'HOME' | 'BUSINESS'",
        'cardPin?': 'string',
        'eurIcan?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'gbpIcan?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'userId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/cards/:cardId/block',
    sValidator(
      'param',
      type({
        cardId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The cardid of the card to block'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/cards/:cardId/transactions',
    sValidator(
      'param',
      type({
        cardId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The cardid of the card to retrieve the associated transactions'),
      }),
    ),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The number of records to return'),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The page of records to return'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/cards/:cardId/unblock',
    sValidator(
      'param',
      type({
        cardId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The cardid of the card to unblock'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/directdebits', sValidator('query', type({ mandateUuid: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/directdebits/:directDebitUuid',
    sValidator(
      'param',
      type({
        directDebitUuid: type('string').describe('The uuid of the direct debit to retrieve.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/directdebits/:directDebitUuid/reject',
    sValidator(
      'param',
      type({
        directDebitUuid: type('string').describe('The uuid of the direct debit to retrieve.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/mandates', (c) => { throw new Error('Not implemented') })
  .get(
    '/v1/mandates/:mandateUuid',
    sValidator(
      'param',
      type({ mandateUuid: type('string').describe('The uuid of the mandate to retrieve.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/mandates/:mandateUuid',
    sValidator(
      'param',
      type({ mandateUuid: type('string').describe('The uuid of the mandate to update.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/mandates/:mandateUuid/activate',
    sValidator(
      'param',
      type({ mandateUuid: type('string').describe('The uuid of the mandate to activate.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/mandates/:mandateUuid/cancel',
    sValidator(
      'param',
      type({ mandateUuid: type('string').describe('The uuid of the mandate to cancel.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/payees', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/paymentrequests',
    sValidator(
      'json',
      type({
        'additionalFields?': type('string').describe(
          'These fields will be dispalyed to the payer when using the hosted option. You can choose to display any of `ORDER_ID`, `PRODUCT_ID`, `CUSTOMER_ID`, `CUSTOMER_NUMBER` and `COMMENT2` to the payer.',
        ),
        'amount?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The requested amount to pay. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
          ),
        'collectFields?': type('string').describe(
          "For the hosted option, the payer will be asked to fill in these fields but they will not be mandatory. You can choose to collect any of the payer's `ADDRESS`, `REFERENCE` and/or `COMMENT1`. If you choose to collect these fields from the payer, you cannot set 'delivery’, 'variableReference’ or 'comment1’ fields respectively.",
        ),
        currency: type("'EUR' | 'GBP'").describe(
          'Either `EUR` or `GBP`, and must correspond to the currency of the account the funds are being lodged into in the `icanTo`.',
        ),
        description: type('string').describe(
          'A public facing description of the request. This will be shown to the user when they tap or scan the request.',
        ),
        'expiry?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'This is the expiry of the payment request. After this time, the payment cannot be paid.',
        ),
        icanTo: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'The ican of the account to collect the funds into. Must be one of your fire.com Accounts.',
          ),
        'mandatoryFields?': type('string').describe(
          "For the hosted option, these fields will be madatory for the payer to fill in on the hosted payment page. You can choose to collect any the payer's `ADDRESS`, `REFERENCE` and/or `COMMENT1`. If you choose to collect these fields from the payer, you cannot set 'delivery’, 'variableReference’ or 'comment1’ fields respectively.",
        ),
        'maxNumberPayments?': type('number.integer').describe(
          'The max number of people who can pay this request. Must be set to 1 for the ECOMMERCE_GOODS and ECOMMERCE_SERVICES types.',
        ),
        myRef: type('string').describe('An internal description of the request.'),
        'orderDetails?': type({
          'comment1?': type('string').describe('This is your own comment for the transaction.'),
          'comment2?': type('string').describe('This is your own comment for the transaction.'),
          'customerNumber?': type('string').describe(
            'Use this field to store a customer number for the transaction (for example).',
          ),
          'deliveryAddressLine1?': type('string').describe(
            'The first line of the delivery address.',
          ),
          'deliveryAddressLine2?': type('string').describe(
            'The second line of the delivery address.',
          ),
          'deliveryCity?': type('string').describe('Delivery address city'),
          'deliveryCountry?': type('string').describe('2-digit code for the country'),
          'deliveryPostCode?': type('string').describe('Delivery address post code'),
          'merchantCustomerIdentification?': type('string').describe(
            'This is a reference you use to uniquely identify each of your customers.',
          ),
          'merchantNumber?': type('string').describe('Your Merchant Number (if applicable).'),
          'orderId?': type('string').describe(
            'Use this field to store the order id for the transaction. The Order Id cannot be set unless the `maxNumberPayments` is 1.',
          ),
          'productId?': type('string').describe(
            'Use this field to store a product id for the transaction (for example).',
          ),
          'variableReference?': type('string').describe(
            'Use this field to store any other reference for the transaction (for example, a phone number).',
          ),
        }),
        'returnUrl?': type('string').describe(
          'The merchant return URL where the customer will be re-directed to with the result of the transaction.',
        ),
        type: type("'OTHER'").describe('The type of Fire Open Payment that was created'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payments/:paymentUuid',
    sValidator(
      'param',
      type({ paymentUuid: type('string').describe('The unique id for the transaction.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/user/:userId',
    sValidator(
      'param',
      type({
        userId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Lists a specific User'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/users', (c) => { throw new Error('Not implemented') })
