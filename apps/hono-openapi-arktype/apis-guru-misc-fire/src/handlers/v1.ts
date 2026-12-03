import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const v1Handler = new Hono()
  .get(
    '/v1/accounts',
    describeRoute({
      description:
        'Returns all your fire.com Accounts. Ordered by Alias ascending. Can be paginated.',
      operationId: 'getAccounts',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'accounts?': type(
                    type({
                      'balance?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe(
                          'the balance of the account (in minor currency units - pence, cent etc. 434050 == 4,340.50 GBP for a GBP account).',
                        ),
                      'cbic?': type('string').describe(
                        'the BIC of the account (provided if currency is EUR).',
                      ),
                      'ccan?': type('string').describe('the Account Number of the account.'),
                      'ciban?': type('string').describe(
                        'the IBAN of the account (provided if currency is EUR).',
                      ),
                      'cnsc?': type('string').describe('the Sort Code of the account.'),
                      'colour?': type('string').describe('Internal Use'),
                      'currency?': type({
                        'code?': type("'EUR' | 'GBP'").describe(
                          'The three letter code for the currency - either `EUR` or `GBP`.',
                        ),
                        'description?': type('string').describe('The name of the currency'),
                      }).describe('The currency.'),
                      'defaultAccount?': type('boolean').describe(
                        'true if this is the default account for this currency. This will be the account that general fees are taken from (as opposed to per-transaction fees).',
                      ),
                      'directDebitsAllowed?': type('boolean').describe(
                        'Whether or not direct debits can be set up on this account.',
                      ),
                      'fopOnly?': type('boolean').describe(
                        'Indicates that this account is for collecting Fire Open Payments only. All other payments to this account will be returned.',
                      ),
                      'ican?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('identifier for the fire.com account (assigned by fire.com)'),
                      'name?': type('string').describe(
                        'the name the user gives to the account to help them identify it.',
                      ),
                      'status?': type("'LIVE' | 'BREXIT_MIGRATED'").describe(
                        'Live accounts can be used as normal. Migrated accounts were used before Brexit and are read-only.',
                      ),
                    }),
                  ).array(),
                }),
              ),
            },
          },
          description: 'An array of account objects.',
        },
        '401': { description: 'Access Token is Invalid or missing' },
      },
      summary: 'List all fire.com Accounts',
      tags: ['Accounts'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts',
    describeRoute({
      description:
        'Creates a new fire.com account.\n\n**Please note there is a charge associated with creating a new account.**\n',
      operationId: 'addAccount',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'balance?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe(
                      'the balance of the account (in minor currency units - pence, cent etc. 434050 == 4,340.50 GBP for a GBP account).',
                    ),
                  'cbic?': type('string').describe(
                    'the BIC of the account (provided if currency is EUR).',
                  ),
                  'ccan?': type('string').describe('the Account Number of the account.'),
                  'ciban?': type('string').describe(
                    'the IBAN of the account (provided if currency is EUR).',
                  ),
                  'cnsc?': type('string').describe('the Sort Code of the account.'),
                  'colour?': type('string').describe('Internal Use'),
                  'currency?': type({
                    'code?': type("'EUR' | 'GBP'").describe(
                      'The three letter code for the currency - either `EUR` or `GBP`.',
                    ),
                    'description?': type('string').describe('The name of the currency'),
                  }).describe('The currency.'),
                  'defaultAccount?': type('boolean').describe(
                    'true if this is the default account for this currency. This will be the account that general fees are taken from (as opposed to per-transaction fees).',
                  ),
                  'directDebitsAllowed?': type('boolean').describe(
                    'Whether or not direct debits can be set up on this account.',
                  ),
                  'fopOnly?': type('boolean').describe(
                    'Indicates that this account is for collecting Fire Open Payments only. All other payments to this account will be returned.',
                  ),
                  'ican?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('identifier for the fire.com account (assigned by fire.com)'),
                  'name?': type('string').describe(
                    'the name the user gives to the account to help them identify it.',
                  ),
                  'status?': type("'LIVE' | 'BREXIT_MIGRATED'").describe(
                    'Live accounts can be used as normal. Migrated accounts were used before Brexit and are read-only.',
                  ),
                }),
              ),
            },
          },
          description: 'The details of the new account',
        },
      },
      summary: 'Add a new account',
      tags: ['Accounts'],
    }),
    validator(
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
    describeRoute({
      description: 'You can retrieve the details of a fire.com Account by its `ican`.',
      operationId: 'getAccountById',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'balance?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe(
                      'the balance of the account (in minor currency units - pence, cent etc. 434050 == 4,340.50 GBP for a GBP account).',
                    ),
                  'cbic?': type('string').describe(
                    'the BIC of the account (provided if currency is EUR).',
                  ),
                  'ccan?': type('string').describe('the Account Number of the account.'),
                  'ciban?': type('string').describe(
                    'the IBAN of the account (provided if currency is EUR).',
                  ),
                  'cnsc?': type('string').describe('the Sort Code of the account.'),
                  'colour?': type('string').describe('Internal Use'),
                  'currency?': type({
                    'code?': type("'EUR' | 'GBP'").describe(
                      'The three letter code for the currency - either `EUR` or `GBP`.',
                    ),
                    'description?': type('string').describe('The name of the currency'),
                  }).describe('The currency.'),
                  'defaultAccount?': type('boolean').describe(
                    'true if this is the default account for this currency. This will be the account that general fees are taken from (as opposed to per-transaction fees).',
                  ),
                  'directDebitsAllowed?': type('boolean').describe(
                    'Whether or not direct debits can be set up on this account.',
                  ),
                  'fopOnly?': type('boolean').describe(
                    'Indicates that this account is for collecting Fire Open Payments only. All other payments to this account will be returned.',
                  ),
                  'ican?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('identifier for the fire.com account (assigned by fire.com)'),
                  'name?': type('string').describe(
                    'the name the user gives to the account to help them identify it.',
                  ),
                  'status?': type("'LIVE' | 'BREXIT_MIGRATED'").describe(
                    'Live accounts can be used as normal. Migrated accounts were used before Brexit and are read-only.',
                  ),
                }),
              ),
            },
          },
          description: 'An array of account objects.',
        },
        '401': { description: 'Access Token is Invalid or missing' },
      },
      summary: 'Retrieve the details of a fire.com Account',
      tags: ['Accounts'],
    }),
    validator(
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
    describeRoute({
      deprecated: true,
      description:
        'Retrieve a list of transactions against an account. Recommended to use the v3 endpoint instead.',
      operationId: 'getTransactionsByIdv1',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'dateRangeTo?': type('number.integer').describe(
                    'milisecond timestamp of date range to value.',
                  ),
                  'total?': type('number.integer').describe(
                    'The total number of card transactions in the list.',
                  ),
                  'transactions?': type(
                    type({
                      'amountAfterCharges?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe(
                          'Net amount lodged or taken from the account after fees and charges were applied.',
                        ),
                      'amountBeforeCharges?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe(
                          'Amount of the transaction before the fees and taxes were applied.',
                        ),
                      'balance?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe(
                          'the balance of the account (in minor currency units - pence, cent etc. 434050 == 4,340.50 GBP for a GBP account).',
                        ),
                      'batchItemDetails?': type({
                        'batchItemPublicUuid?': type('string').describe(
                          'The UUID for this item in the batch.',
                        ),
                        'batchName?': type('string').describe(
                          'The optional name given to the batch at creation time.',
                        ),
                        'batchPublicUuid?': type('string').describe('The UUID for this batch.'),
                        'jobNumber?': type('string').describe(
                          'The optional job number given to the batch to link it to your own system.',
                        ),
                      }).describe(
                        'Details of the batch run if this transaction was part of a batch.',
                      ),
                      'card?': type({
                        'alias?': 'string',
                        'cardId?': type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                        'embossBusinessName?': 'string',
                        'embossCardName?': 'string',
                        'expiryDate?': type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                        'maskedPan?': 'string',
                        'provider?': 'string',
                      }).describe('Details of the card used (if applicable)'),
                      'currency?': type({
                        'code?': type("'EUR' | 'GBP'").describe(
                          'The three letter code for the currency - either `EUR` or `GBP`.',
                        ),
                        'description?': type('string').describe('The name of the currency'),
                      }).describe('The currency.'),
                      'date?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('Date of the transaction'),
                      'dateAcknowledged?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                      'directDebitDetails?': type({
                        'directDebitReference?': type('string').describe(
                          'The direct debit reference.',
                        ),
                        'directDebitUuid?': type('string').describe(
                          'The UUID for the direct debit payment',
                        ),
                        'mandateReference?': type('string').describe(
                          'the reference of the mandate',
                        ),
                        'mandateUUid?': type('string').describe('The UUID for the mandate'),
                        'mandateUuid?': type('string').describe('The UUID for the mandate'),
                        'originatorAlias?': type('string').describe(
                          'The Alias of the party who sets up the direct debit.',
                        ),
                        'originatorLogoUrlLarge?': type('string').describe(
                          'URL pointing to a large version of the Originator Logo (if available)',
                        ),
                        'originatorLogoUrlSmall?': type('string').describe(
                          'URL pointing to a small version of the Originator Logo (if available)',
                        ),
                        'originatorName?': type('string').describe(
                          'The creator of the party who sets up the direct debit.',
                        ),
                        'originatorReference?': type('string').describe(
                          'Set by party who sets up the direct debit.',
                        ),
                      }).describe('Details of the direct debit (if applicable)'),
                      'eventUuid?': type('string').describe(
                        'An internal Fire reference for the transaction (UUID)',
                      ),
                      'feeAmount?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('The amount of the fee, if any.'),
                      'fxTradeDetails?': type({
                        'buyAmount?': type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe('amount of buyCurrency being bought'),
                        'buyCurrency?': type('string').describe('currency which is being bought'),
                        'fixedSide?': type('string').describe('type of trade - BUY or SELL'),
                        'provider?': type('string').describe(
                          'The FX provider used to make the trade.',
                        ),
                        'rate4d?': type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe('exchange rate'),
                        'sellAmount?': type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe('amount of sellCurrency being sold'),
                        'sellCurrency?': type('string').describe('currency which is being sold'),
                      }).describe('Details of the FX trade (if applicable)'),
                      'ican?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe(
                          'identifier for the fire.com account (assigned by fire.com) This field is only used in the condensed version.',
                        ),
                      'myRef?': type('string').describe('The comment/reference on the transaction'),
                      'paymentRequestPublicCode?': type('string').describe(
                        '(FOP payments only) The FOP Payment Code that was used to make this payment.',
                      ),
                      'proprietarySchemeDetails?': type(
                        type({
                          'data?': type('string').describe(
                            'the scheme proprietary data - key pairs separated by | and key/values separated by ^',
                          ),
                          'type?': type('string').describe(
                            'the type of proprietary scheme - SCT for SEPA, FPS for Faster Payments etc.',
                          ),
                        }),
                      )
                        .array()
                        .describe(
                          'Extra details about the transaction based on the scheme used to make the payment.',
                        ),
                      'refId?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('The id of the transaction.'),
                      'relatedParty?': type(
                        type(
                          type(
                            type({
                              'account?': type({
                                'accountNumber?': type('string').describe(
                                  'the Account Number of the account.',
                                ),
                                'alias?': type('string').describe(
                                  'the name the user gives to the account to help them identify it.',
                                ),
                                'bic?': type('string').describe(
                                  'the BIC of the account (provided if currency is EUR).',
                                ),
                                'iban?': type('string').describe(
                                  'the IBAN of the account (provided if currency is EUR).',
                                ),
                                'id?': type('bigint | number.integer')
                                  .or(/^-?\d+$/)
                                  .pipe((data) => BigInt(data))
                                  .narrow(
                                    (data, ctx) =>
                                      (data >= -9223372036854775808n &&
                                        data <= 9223372036854775807n) ||
                                      ctx.mustBe('an int64'),
                                  )
                                  .describe(
                                    'identifier for the fire.com account (assigned by fire.com)',
                                  ),
                                'nsc?': type('string').describe('the Sort Code of the account.'),
                              }),
                              'type?': "'FIRE_ACCOUNT'",
                            }),
                          ).or(
                            type({
                              'account?': type({
                                'accountNumber?': type('string').describe(
                                  'the Account Number of the account.',
                                ),
                                'alias?': type('string').describe(
                                  'the name the user gives to the account to help them identify it.',
                                ),
                                'bic?': type('string').describe(
                                  'the BIC of the account (provided if currency is EUR).',
                                ),
                                'iban?': type('string').describe(
                                  'the IBAN of the account (provided if currency is EUR).',
                                ),
                                'id?': type('bigint | number.integer')
                                  .or(/^-?\d+$/)
                                  .pipe((data) => BigInt(data))
                                  .narrow(
                                    (data, ctx) =>
                                      (data >= -9223372036854775808n &&
                                        data <= 9223372036854775807n) ||
                                      ctx.mustBe('an int64'),
                                  ),
                                'nsc?': type('string').describe('the Sort Code of the account.'),
                              }),
                              'type?': "'EXTERNAL_ACCOUNT'",
                            }),
                          ),
                        ).or(
                          type({
                            'account?': type({
                              'accountNumber?': type('string').describe(
                                'The account number of the Withdrawl account in reference',
                              ),
                              'alias?': type('string').describe(
                                'The Alias name of the Withdrawl account in reference',
                              ),
                              'bic?': type('string').describe(
                                'The BIC of the Withdrawl account in reference',
                              ),
                              'iban?': type('string').describe(
                                'The BIC of the Withdrawl account in reference',
                              ),
                              'id?': type('bigint | number.integer')
                                .or(/^-?\d+$/)
                                .pipe((data) => BigInt(data))
                                .narrow(
                                  (data, ctx) =>
                                    (data >= -9223372036854775808n &&
                                      data <= 9223372036854775807n) ||
                                    ctx.mustBe('an int64'),
                                )
                                .describe('The ID number of the Withdrawl account in reference'),
                              'nsc?': type('string').describe(
                                '(Conditional) Provide this field if using Mode 2 and the payee account is in GBP.',
                              ),
                            }),
                            'type?': "'WITHDRAWAL_ACCOUNT'",
                          }),
                        ),
                      )
                        .or(
                          type({
                            'cardMerchant?': type({
                              'acquirerIdDe32?': 'string',
                              'additionalAmtDe54?': 'string',
                              'additionalDataDe124?': 'string',
                              'additionalDataDe48?': 'string',
                              'authCodeDe38?': 'string',
                              'authorisedByGps?': 'string',
                              'avsResult?': 'string',
                              'billAmt?': type('bigint | number.integer')
                                .or(/^-?\d+$/)
                                .pipe((data) => BigInt(data))
                                .narrow(
                                  (data, ctx) =>
                                    (data >= -9223372036854775808n &&
                                      data <= 9223372036854775807n) ||
                                    ctx.mustBe('an int64'),
                                ),
                              'billCcy?': 'string',
                              'expiryDate?': 'string',
                              'mccCode?': 'string',
                              'merchIdDe42?': 'string',
                              'merchNameDe43?': 'string',
                              'mtId?': 'string',
                              'posDataDe22?': 'string',
                              'posDataDe61?': 'string',
                              'posTermnlDe41?': 'string',
                              'procCode?': 'string',
                              'recordDataDe120?': 'string',
                              'respCodeDe39?': 'string',
                              'retRefNoDe37?': 'string',
                              'statusCode?': 'string',
                              'token?': 'string',
                              'txnAmt4d?': type('bigint | number.integer')
                                .or(/^-?\d+$/)
                                .pipe((data) => BigInt(data))
                                .narrow(
                                  (data, ctx) =>
                                    (data >= -9223372036854775808n &&
                                      data <= 9223372036854775807n) ||
                                    ctx.mustBe('an int64'),
                                ),
                              'txnCcy?': 'string',
                              'txnCtry?': 'string',
                              'txnDesc?': 'string',
                              'txnStatCode?': 'string',
                              'txnType?': 'string',
                            }),
                            'type?': "'CARD_MERCHANT' | 'CARD_ATM'",
                          }),
                        )
                        .describe(
                          'Details of the related third party involved in the transaction.',
                        ),
                      'taxAmount?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe(
                          'The amount of the tax, if any (e.g. Stamp duty for ATM transactions)',
                        ),
                      'txnId?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe(
                          'The id of this side of the transaction (each transaction has two sides - a to and a from). This is used to get the details of the transaction.',
                        ),
                      'type?': type('string').describe(
                        'The type of the transaction:\n* `LODGEMENT` - Bank Transfer received\n* `PIS_LODGEMENT` - Fire Open Payments Lodgement received\n* `MANUAL_TRANSFER` - Manual Transfer to\n* `WITHDRAWAL` - Bank Transfer sent\n* `REVERSAL` - Credit Reversal\n* `DIRECT_DEBIT` - A direct debit.\n* `DIRECT_DEBIT_REPRESENTED` - A Direct Debit that was requested again after initially failing.\n* `DIRECT_DEBIT_REFUND` - A refund of a Direct debit.\n* `INTERNAL_TRANSFER_TO` - Internal Transfer sent (between two of my accounts of the same currency)\n* `INTERNAL_TRANSFER_FROM` - Internal Transfer received (between two of my accounts of the same currency)\n* `WITHDRAWAL_RETURNED` - Bank Transfer sent returned\n* `LODGEMENT_REVERSED` - Bank Transfer received returned\n* `FX_INTERNAL_TRANSFER_FROM` - FX Internal Transfer received (between two of my accounts of different currency)\n* `FX_INTERNAL_TRANSFER_TO` - FX Internal Transfer sent (between two of my accounts of different currency)\n* `CREATE_CARD` - The fee taken when a debit card is issued.\n* `ADD_ACCOUNT` - The fee taken when an account is created.\n* `CREATE_ADDITIONAL_USER` - The fee taken when an additional user is created.       \n* `CARD_POS_CONTACT_DEBIT` - Card used in store; read by magnetic stripe or pin\n* `CARD_POS_CONTACT_CREDIT` - Card used in store; read by magnetic stripe or pin\n* `CARD_POS_CONTACTLESS_DEBIT` - Card used in store; read by NFC\n* `CARD_POS_CONTACTLESS_CREDIT` - Card used in store; read by NFC\n* `CARD_ECOMMERCE_DEBIT` - Card used on the internet\n* `CARD_ECOMMERCE_CREDIT` - Card used on the internet\n* `CARD_ATM_DEBIT` - Card used in an ATM\n* `CARD_ATM_CREDIT` - Card used in an ATM\n* `CARD_INTERNATIONAL_POS_CONTACT_DEBIT` - Card used in store in non-processing currency; read by magnetic stripe or pin\n* `CARD_INTERNATIONAL_POS_CONTACT_CREDIT` - Card used in store in non-processing currency; read by magnetic stripe or pin\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT` - Card used in store in non-processing currency; read by NFC\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT` - Card used in store in non-processing currency; read by NFC\n* `CARD_INTERNATIONAL_ECOMMERCE_DEBIT\t` - Card used on the internet in non-processing currency\n* `CARD_INTERNATIONAL_ECOMMERCE_CREDIT` - Card used on the internet in non-processing currency\n* `CARD_INTERNATIONAL_ATM_DEBIT` - Card used in an ATM in non-processing currency\n* `CARD_INTERNATIONAL_ATM_CREDIT` - Card used in an ATM in non-processing currency\n* `CARD_POS_CONTACT_DEBIT_REVERSAL` - Card used in store; read by magnetic stripe or pin - reversed\n* `CARD_POS_CONTACT_CREDIT_REVERSAL` - Card used in store; read by magnetic stripe or pin - reversed\n* `CARD_POS_CONTACTLESS_DEBIT_REVERSAL` - Card used in store; read by NFC - reversed\n* `CARD_POS_CONTACTLESS_CREDIT_REVERSAL` - Card used in store; read by NFC - reversed\n* `CARD_ECOMMERCE_DEBIT_REVERSAL\t` - Card used on the internet - reversed\n* `CARD_ECOMMERCE_CREDIT_REVERSAL` - Card used on the internet - reversed\n* `CARD_ATM_DEBIT_REVERSAL` - Card used in an ATM - reversed\n* `CARD_ATM_CREDIT_REVERSAL` - Card used in an ATM - reversed\n* `CARD_INTERNATIONAL_POS_CONTACT_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by magnetic stripe or pin - reversed\n* `CARD_INTERNATIONAL_POS_CONTACT_CREDIT_REVERSAL` - Card used in store in non-processing currency; read by magnetic stripe or pin - reversed\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT_REVERSAL` - One or more of the transaction types above. This field can be repeated multiple times to allow for multiple transaction types.\n* `CARD_INTERNATIONAL_ECOMMERCE_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_ECOMMERCE_CREDIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_ATM_DEBIT_REVERSAL` - Card used on the internet in non-processing currency - reversed\n* `CARD_INTERNATIONAL_ATM_CREDIT_REVERSAL` - Card used on the internet in non-processing currency - reversed\n',
                      ),
                      'yourRef?': type('string').describe(
                        'The comment/reference on the transaction that appears on the recipients statement. Only for withdrawals',
                      ),
                    }),
                  ).array(),
                }),
              ),
            },
          },
          description: 'An array of transaction objects for the account with a count (`total`).',
        },
      },
      summary: 'List transactions for an account (v1)',
      tags: ['Transactions'],
    }),
    validator(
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
    validator(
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
    describeRoute({
      deprecated: true,
      description:
        'Retrieve a filtered list of transactions against an account. Recommended to use the v3 endpoint instead.\n* `dateRangeFrom` - A millisecond epoch time specifying the date range start date.\n* `dateRangeTo` - A millisecond epoch time specifying the date range end date.\n* `searchKeyword` - Search term to filter by from the reference field (`myRef`).\n* `transactionTypes` - One or more of the transaction types above. This field can be repeated multiple times to allow for multiple transaction types.\n* `offset` - The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.\n',
      operationId: 'getTransactionsFilteredById',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'dateRangeTo?': type('number.integer').describe(
                    'milisecond timestamp of date range to value.',
                  ),
                  'total?': type('number.integer').describe(
                    'The total number of card transactions in the list.',
                  ),
                  'transactions?': type(
                    type({
                      'amountAfterCharges?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe(
                          'Net amount lodged or taken from the account after fees and charges were applied.',
                        ),
                      'amountBeforeCharges?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe(
                          'Amount of the transaction before the fees and taxes were applied.',
                        ),
                      'balance?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe(
                          'the balance of the account (in minor currency units - pence, cent etc. 434050 == 4,340.50 GBP for a GBP account).',
                        ),
                      'batchItemDetails?': type({
                        'batchItemPublicUuid?': type('string').describe(
                          'The UUID for this item in the batch.',
                        ),
                        'batchName?': type('string').describe(
                          'The optional name given to the batch at creation time.',
                        ),
                        'batchPublicUuid?': type('string').describe('The UUID for this batch.'),
                        'jobNumber?': type('string').describe(
                          'The optional job number given to the batch to link it to your own system.',
                        ),
                      }).describe(
                        'Details of the batch run if this transaction was part of a batch.',
                      ),
                      'card?': type({
                        'alias?': 'string',
                        'cardId?': type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                        'embossBusinessName?': 'string',
                        'embossCardName?': 'string',
                        'expiryDate?': type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                        'maskedPan?': 'string',
                        'provider?': 'string',
                      }).describe('Details of the card used (if applicable)'),
                      'currency?': type({
                        'code?': type("'EUR' | 'GBP'").describe(
                          'The three letter code for the currency - either `EUR` or `GBP`.',
                        ),
                        'description?': type('string').describe('The name of the currency'),
                      }).describe('The currency.'),
                      'date?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('Date of the transaction'),
                      'dateAcknowledged?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                      'directDebitDetails?': type({
                        'directDebitReference?': type('string').describe(
                          'The direct debit reference.',
                        ),
                        'directDebitUuid?': type('string').describe(
                          'The UUID for the direct debit payment',
                        ),
                        'mandateReference?': type('string').describe(
                          'the reference of the mandate',
                        ),
                        'mandateUUid?': type('string').describe('The UUID for the mandate'),
                        'mandateUuid?': type('string').describe('The UUID for the mandate'),
                        'originatorAlias?': type('string').describe(
                          'The Alias of the party who sets up the direct debit.',
                        ),
                        'originatorLogoUrlLarge?': type('string').describe(
                          'URL pointing to a large version of the Originator Logo (if available)',
                        ),
                        'originatorLogoUrlSmall?': type('string').describe(
                          'URL pointing to a small version of the Originator Logo (if available)',
                        ),
                        'originatorName?': type('string').describe(
                          'The creator of the party who sets up the direct debit.',
                        ),
                        'originatorReference?': type('string').describe(
                          'Set by party who sets up the direct debit.',
                        ),
                      }).describe('Details of the direct debit (if applicable)'),
                      'eventUuid?': type('string').describe(
                        'An internal Fire reference for the transaction (UUID)',
                      ),
                      'feeAmount?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('The amount of the fee, if any.'),
                      'fxTradeDetails?': type({
                        'buyAmount?': type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe('amount of buyCurrency being bought'),
                        'buyCurrency?': type('string').describe('currency which is being bought'),
                        'fixedSide?': type('string').describe('type of trade - BUY or SELL'),
                        'provider?': type('string').describe(
                          'The FX provider used to make the trade.',
                        ),
                        'rate4d?': type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe('exchange rate'),
                        'sellAmount?': type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe('amount of sellCurrency being sold'),
                        'sellCurrency?': type('string').describe('currency which is being sold'),
                      }).describe('Details of the FX trade (if applicable)'),
                      'ican?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe(
                          'identifier for the fire.com account (assigned by fire.com) This field is only used in the condensed version.',
                        ),
                      'myRef?': type('string').describe('The comment/reference on the transaction'),
                      'paymentRequestPublicCode?': type('string').describe(
                        '(FOP payments only) The FOP Payment Code that was used to make this payment.',
                      ),
                      'proprietarySchemeDetails?': type(
                        type({
                          'data?': type('string').describe(
                            'the scheme proprietary data - key pairs separated by | and key/values separated by ^',
                          ),
                          'type?': type('string').describe(
                            'the type of proprietary scheme - SCT for SEPA, FPS for Faster Payments etc.',
                          ),
                        }),
                      )
                        .array()
                        .describe(
                          'Extra details about the transaction based on the scheme used to make the payment.',
                        ),
                      'refId?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('The id of the transaction.'),
                      'relatedParty?': type(
                        type(
                          type(
                            type({
                              'account?': type({
                                'accountNumber?': type('string').describe(
                                  'the Account Number of the account.',
                                ),
                                'alias?': type('string').describe(
                                  'the name the user gives to the account to help them identify it.',
                                ),
                                'bic?': type('string').describe(
                                  'the BIC of the account (provided if currency is EUR).',
                                ),
                                'iban?': type('string').describe(
                                  'the IBAN of the account (provided if currency is EUR).',
                                ),
                                'id?': type('bigint | number.integer')
                                  .or(/^-?\d+$/)
                                  .pipe((data) => BigInt(data))
                                  .narrow(
                                    (data, ctx) =>
                                      (data >= -9223372036854775808n &&
                                        data <= 9223372036854775807n) ||
                                      ctx.mustBe('an int64'),
                                  )
                                  .describe(
                                    'identifier for the fire.com account (assigned by fire.com)',
                                  ),
                                'nsc?': type('string').describe('the Sort Code of the account.'),
                              }),
                              'type?': "'FIRE_ACCOUNT'",
                            }),
                          ).or(
                            type({
                              'account?': type({
                                'accountNumber?': type('string').describe(
                                  'the Account Number of the account.',
                                ),
                                'alias?': type('string').describe(
                                  'the name the user gives to the account to help them identify it.',
                                ),
                                'bic?': type('string').describe(
                                  'the BIC of the account (provided if currency is EUR).',
                                ),
                                'iban?': type('string').describe(
                                  'the IBAN of the account (provided if currency is EUR).',
                                ),
                                'id?': type('bigint | number.integer')
                                  .or(/^-?\d+$/)
                                  .pipe((data) => BigInt(data))
                                  .narrow(
                                    (data, ctx) =>
                                      (data >= -9223372036854775808n &&
                                        data <= 9223372036854775807n) ||
                                      ctx.mustBe('an int64'),
                                  ),
                                'nsc?': type('string').describe('the Sort Code of the account.'),
                              }),
                              'type?': "'EXTERNAL_ACCOUNT'",
                            }),
                          ),
                        ).or(
                          type({
                            'account?': type({
                              'accountNumber?': type('string').describe(
                                'The account number of the Withdrawl account in reference',
                              ),
                              'alias?': type('string').describe(
                                'The Alias name of the Withdrawl account in reference',
                              ),
                              'bic?': type('string').describe(
                                'The BIC of the Withdrawl account in reference',
                              ),
                              'iban?': type('string').describe(
                                'The BIC of the Withdrawl account in reference',
                              ),
                              'id?': type('bigint | number.integer')
                                .or(/^-?\d+$/)
                                .pipe((data) => BigInt(data))
                                .narrow(
                                  (data, ctx) =>
                                    (data >= -9223372036854775808n &&
                                      data <= 9223372036854775807n) ||
                                    ctx.mustBe('an int64'),
                                )
                                .describe('The ID number of the Withdrawl account in reference'),
                              'nsc?': type('string').describe(
                                '(Conditional) Provide this field if using Mode 2 and the payee account is in GBP.',
                              ),
                            }),
                            'type?': "'WITHDRAWAL_ACCOUNT'",
                          }),
                        ),
                      )
                        .or(
                          type({
                            'cardMerchant?': type({
                              'acquirerIdDe32?': 'string',
                              'additionalAmtDe54?': 'string',
                              'additionalDataDe124?': 'string',
                              'additionalDataDe48?': 'string',
                              'authCodeDe38?': 'string',
                              'authorisedByGps?': 'string',
                              'avsResult?': 'string',
                              'billAmt?': type('bigint | number.integer')
                                .or(/^-?\d+$/)
                                .pipe((data) => BigInt(data))
                                .narrow(
                                  (data, ctx) =>
                                    (data >= -9223372036854775808n &&
                                      data <= 9223372036854775807n) ||
                                    ctx.mustBe('an int64'),
                                ),
                              'billCcy?': 'string',
                              'expiryDate?': 'string',
                              'mccCode?': 'string',
                              'merchIdDe42?': 'string',
                              'merchNameDe43?': 'string',
                              'mtId?': 'string',
                              'posDataDe22?': 'string',
                              'posDataDe61?': 'string',
                              'posTermnlDe41?': 'string',
                              'procCode?': 'string',
                              'recordDataDe120?': 'string',
                              'respCodeDe39?': 'string',
                              'retRefNoDe37?': 'string',
                              'statusCode?': 'string',
                              'token?': 'string',
                              'txnAmt4d?': type('bigint | number.integer')
                                .or(/^-?\d+$/)
                                .pipe((data) => BigInt(data))
                                .narrow(
                                  (data, ctx) =>
                                    (data >= -9223372036854775808n &&
                                      data <= 9223372036854775807n) ||
                                    ctx.mustBe('an int64'),
                                ),
                              'txnCcy?': 'string',
                              'txnCtry?': 'string',
                              'txnDesc?': 'string',
                              'txnStatCode?': 'string',
                              'txnType?': 'string',
                            }),
                            'type?': "'CARD_MERCHANT' | 'CARD_ATM'",
                          }),
                        )
                        .describe(
                          'Details of the related third party involved in the transaction.',
                        ),
                      'taxAmount?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe(
                          'The amount of the tax, if any (e.g. Stamp duty for ATM transactions)',
                        ),
                      'txnId?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe(
                          'The id of this side of the transaction (each transaction has two sides - a to and a from). This is used to get the details of the transaction.',
                        ),
                      'type?': type('string').describe(
                        'The type of the transaction:\n* `LODGEMENT` - Bank Transfer received\n* `PIS_LODGEMENT` - Fire Open Payments Lodgement received\n* `MANUAL_TRANSFER` - Manual Transfer to\n* `WITHDRAWAL` - Bank Transfer sent\n* `REVERSAL` - Credit Reversal\n* `DIRECT_DEBIT` - A direct debit.\n* `DIRECT_DEBIT_REPRESENTED` - A Direct Debit that was requested again after initially failing.\n* `DIRECT_DEBIT_REFUND` - A refund of a Direct debit.\n* `INTERNAL_TRANSFER_TO` - Internal Transfer sent (between two of my accounts of the same currency)\n* `INTERNAL_TRANSFER_FROM` - Internal Transfer received (between two of my accounts of the same currency)\n* `WITHDRAWAL_RETURNED` - Bank Transfer sent returned\n* `LODGEMENT_REVERSED` - Bank Transfer received returned\n* `FX_INTERNAL_TRANSFER_FROM` - FX Internal Transfer received (between two of my accounts of different currency)\n* `FX_INTERNAL_TRANSFER_TO` - FX Internal Transfer sent (between two of my accounts of different currency)\n* `CREATE_CARD` - The fee taken when a debit card is issued.\n* `ADD_ACCOUNT` - The fee taken when an account is created.\n* `CREATE_ADDITIONAL_USER` - The fee taken when an additional user is created.       \n* `CARD_POS_CONTACT_DEBIT` - Card used in store; read by magnetic stripe or pin\n* `CARD_POS_CONTACT_CREDIT` - Card used in store; read by magnetic stripe or pin\n* `CARD_POS_CONTACTLESS_DEBIT` - Card used in store; read by NFC\n* `CARD_POS_CONTACTLESS_CREDIT` - Card used in store; read by NFC\n* `CARD_ECOMMERCE_DEBIT` - Card used on the internet\n* `CARD_ECOMMERCE_CREDIT` - Card used on the internet\n* `CARD_ATM_DEBIT` - Card used in an ATM\n* `CARD_ATM_CREDIT` - Card used in an ATM\n* `CARD_INTERNATIONAL_POS_CONTACT_DEBIT` - Card used in store in non-processing currency; read by magnetic stripe or pin\n* `CARD_INTERNATIONAL_POS_CONTACT_CREDIT` - Card used in store in non-processing currency; read by magnetic stripe or pin\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT` - Card used in store in non-processing currency; read by NFC\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT` - Card used in store in non-processing currency; read by NFC\n* `CARD_INTERNATIONAL_ECOMMERCE_DEBIT\t` - Card used on the internet in non-processing currency\n* `CARD_INTERNATIONAL_ECOMMERCE_CREDIT` - Card used on the internet in non-processing currency\n* `CARD_INTERNATIONAL_ATM_DEBIT` - Card used in an ATM in non-processing currency\n* `CARD_INTERNATIONAL_ATM_CREDIT` - Card used in an ATM in non-processing currency\n* `CARD_POS_CONTACT_DEBIT_REVERSAL` - Card used in store; read by magnetic stripe or pin - reversed\n* `CARD_POS_CONTACT_CREDIT_REVERSAL` - Card used in store; read by magnetic stripe or pin - reversed\n* `CARD_POS_CONTACTLESS_DEBIT_REVERSAL` - Card used in store; read by NFC - reversed\n* `CARD_POS_CONTACTLESS_CREDIT_REVERSAL` - Card used in store; read by NFC - reversed\n* `CARD_ECOMMERCE_DEBIT_REVERSAL\t` - Card used on the internet - reversed\n* `CARD_ECOMMERCE_CREDIT_REVERSAL` - Card used on the internet - reversed\n* `CARD_ATM_DEBIT_REVERSAL` - Card used in an ATM - reversed\n* `CARD_ATM_CREDIT_REVERSAL` - Card used in an ATM - reversed\n* `CARD_INTERNATIONAL_POS_CONTACT_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by magnetic stripe or pin - reversed\n* `CARD_INTERNATIONAL_POS_CONTACT_CREDIT_REVERSAL` - Card used in store in non-processing currency; read by magnetic stripe or pin - reversed\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT_REVERSAL` - One or more of the transaction types above. This field can be repeated multiple times to allow for multiple transaction types.\n* `CARD_INTERNATIONAL_ECOMMERCE_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_ECOMMERCE_CREDIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_ATM_DEBIT_REVERSAL` - Card used on the internet in non-processing currency - reversed\n* `CARD_INTERNATIONAL_ATM_CREDIT_REVERSAL` - Card used on the internet in non-processing currency - reversed\n',
                      ),
                      'yourRef?': type('string').describe(
                        'The comment/reference on the transaction that appears on the recipients statement. Only for withdrawals',
                      ),
                    }),
                  ).array(),
                }),
              ),
            },
          },
          description:
            'An array of transaction objects for the account with a count (`total`) filtered by the specified query parameter.',
        },
      },
      summary: 'Filtered list of transactions for an account (v1)',
      tags: ['Transactions'],
    }),
    validator(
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
    validator(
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
    describeRoute({
      description: 'Create a new API Application with specified permissions',
      operationId: 'createApiApplication',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'applicationId?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('The ID of the API Application'),
                  'clientId?': type('string').describe('The Client ID of the new API Application'),
                  'clientKey?': type('string').describe(
                    'The Client Key of the new API Application',
                  ),
                  'enabled?': type('boolean').describe(
                    'Whether or not this API Application can be used',
                  ),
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
                  'refreshToken?': type('string').describe(
                    'The Refresh Token of the new API Application',
                  ),
                }),
              ),
            },
          },
          description: 'API Application created successfully',
        },
      },
      summary: 'Create a new API Application',
      tags: ['API'],
    }),
    validator(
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
    describeRoute({
      description:
        'Access to the API is by Bearer Tokens. The process is somewhat similar to OAuth2.0, but with some changes to improve security.\n\n  1. You must first log into the firework online application and create a new Application in the Profile > API page. (You will need your PIN digits and 2-Factor Authentication device).\n  \n  2. Give your application a Name and select the scope/permissions you need the application to have (more on Scopes below).\n  \n  3. You will be provided with three pieces of information - the App Refresh Token, Client ID and Client Key. You need to take note of the Client Key when it is displayed - it will not be shown again.\n  \n  \n  You now use these pieces of data to retrieve a short-term Access Token which you can use to access the API. The Access Token expires within a relatively short time, so even if it is compromised, the attacker will not have long to use it. The Client Key is the most important piece of information to keep secret. This should only ever be stored on a backend server, and never in a front end client or mobile app.\n\n\n  **If you ever accidentally reveal the Client Key (or accidentally commit it to Github for instance) it is vital that you log into firework online and delete/recreate the App Tokens as soon as possible. Anyone who has these three pieces of data can access the API to view your data and set up payments from your account (depending on the scope of the tokens).**\n  \n  \n  Once you have the access token, pass it as a header for every call, like so:\n\n  `Authorization: Bearer $ACCESS_TOKEN`\n\n  Whenever it expires, create a new nonce and get a new access token again.\n',
      operationId: 'authenticate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'accessToken?': type('string').describe(
                    'The App Bearer Access Token you can use in further API calls.',
                  ),
                  'apiApplicationId?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('The ID of the application you are using.'),
                  'businessId?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('The business ID for the business.'),
                  'expiry?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('The expiry date and time for this token (ISO-8601).'),
                  'permissions?': type('string[]').describe(
                    'The permissions assigned to the Access Token as an array of strings. This provides information on what API access it is allowed. See the section on Scope below.',
                  ),
                }),
              ),
            },
          },
          description: 'Successfully authenticated',
        },
      },
      security: [],
      summary: 'Authenticate with the API.',
      tags: ['Authentication'],
    }),
    validator(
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
  .get(
    '/v1/aspsps',
    describeRoute({
      description:
        'Returns all ASPSPs (Account Servicing Payment Service Provider) / banks. The list can be filtered by currency. You will need to enable the `PERM_BUSINESS_GET_ASPSPS` permission to use this endpoint.\n***This endpoint is only required if you intend to host the “Select ASPSP / bank” page yourself.***\n',
      operationId: 'getListOfAspsps',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'aspsps?': type(
                    type({
                      'alias?': type('string').describe('The name of the ASPSP / bank.'),
                      'aspspUuid?': type('string').describe(
                        'The UUID associated with the ASPSP / bank.',
                      ),
                      'country?': type({
                        'code?': type('string').describe(
                          'The 2-letter code for the country - e.g. `IE`, `GP`...',
                        ),
                        'description?': type('string').describe('The name of the country'),
                      }),
                      'currency?': type({
                        'code?': type("'EUR' | 'GBP'").describe(
                          'The three letter code for the currency - either `EUR` or `GBP`.',
                        ),
                        'description?': type('string').describe('The name of the currency'),
                      }).describe('The currency.'),
                      'dateCreated?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('The date the ASPSP / bank was created.'),
                      'lastUpdated?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('The date the ASPSP / bank was last updated.'),
                      'logoUrl?': type('string').describe(
                        "A link to the ASPSP / bank's logo in SVG format.",
                      ),
                    }),
                  ).array(),
                  'total?': type('number.integer').describe(
                    'The total number of ASPSPs in the list.',
                  ),
                }),
              ),
            },
          },
          description: 'A list of ASPSPs the customers can use to pay a payment.\n',
        },
      },
      summary: 'Get list of ASPSPs / Banks',
      tags: ['Open Banking'],
    }),
    validator('query', type({ 'currency?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batches',
    describeRoute({
      description: 'Returns the list of batch with the specified types and statuses.\n',
      operationId: 'getBatches',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'items?': type(
                    type({
                      'amount?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('The amount of funds to send. In cent or pence'),
                      'amountAfterCharges?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe(
                          'The amount of the transfer after fees and taxes. in pence or cent.',
                        ),
                      'batchItemUuid?': type('string').describe('A UUID for this item.'),
                      'dateCreated?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe(
                        'The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z',
                      ),
                      'feeAmount?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('The fee charged by fire.com for the payment. In pence or cent.'),
                      'icanFrom?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('The Fire account ID of the source account.'),
                      'icanTo?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe(
                          'The Fire account ID for the fire.com account the funds are sent to.',
                        ),
                      'lastUpdated?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe(
                        'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
                      ),
                      'ref?': type('string').describe('The reference on the transaction.'),
                      'refId?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe(
                          'The ID of the resulting payment in your account. Can be used to retrieve the transaction using the https://api.fire.com/business/v1/accounts/{accountId}/transactions/{refId} endpoint.',
                        ),
                      'result?': type({
                        'code?': type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                        'message?': 'string',
                      }).describe('The outcome of the attempted transaction.'),
                      'status?': type("'SUBMITTED' | 'REMOVED' | 'SUCCEEDED' | 'FAILED'").describe(
                        'status of the batch if internal trasnfer',
                      ),
                      'taxAmount?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe(
                          'Any taxes/duty collected by fire.com for this payments (e.g. stamp duty etc). In pence or cent.',
                        ),
                    }),
                  ).array(),
                  'total?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('total number of batches returned'),
                }),
              ),
            },
          },
          description: 'List all batches.',
        },
      },
      summary: 'List batches',
      tags: ['Payment Batches'],
    }),
    validator(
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
    describeRoute({
      description:
        'The fire.com API allows businesses to automate payments between their accounts or to third parties across the UK and Europe.\n\nFor added security, the API can only set up the payments in batches. These batches must be approved by an authorised user via the firework mobile app.\n\n\nThe process is as follows:\n\n**1.**Create a new batch\n\n**2.**Add payments to the batch\n\n**3.**Submit the batch for approval\n\nOnce the batch is submitted, the authorised users will receive notifications to their firework mobile apps. They can review the contents of the batch and then approve or reject it. If approved, the batch is then processed. You can avail of enhanced security by using Dual Authorisation to verify payments if you wish. Dual Authorisation can be enabled by you when setting up your API application in firework online.\n\n**Batch Life Cycle Events**\n\nA batch webhook can be specified to receive details of all the payments as they are processed. This webhook receives notifications for every event in the batch lifecycle.\n\nThe following events are triggered during a batch:\n\n**batch.opened:** Contains the details of the batch opened. Checks that the callback URL exists - unless a HTTP 200 response is returned, the callback URL will not be configured.\n\n**batch.item-added:** Details of the item added to the batch\n\n**batch.item-removed:** Details of the item removed from the batch\n\n**batch.cancelled:** Notifies that the batch was cancelled.\n\n**batch.submitted:** Notifes that the batch was submitted\n\n**batch.approved:** Notifies that the batch was approved.\n\n**batch.rejected:** Notifies that the batch was rejected.\n\n**batch.failed:** Notifies that the batch failed - includes the details of the failure (insufficient funds etc)\n\n**batch.completed:** Notifies that the batch completed successfully. Includes a summary.\n\nPush notifications are sent to the firework mobile app for many of these events too - these can be configured from within the app.\n\nThis is the first step in creating a batch payment.\n',
      operationId: 'createBatchPayment',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({ 'batchUuid?': type('string').describe('A UUID for this item.') }),
              ),
            },
          },
          description: 'Batch created successfully',
        },
      },
      summary: 'Create a new batch of payments',
      tags: ['Payment Batches'],
    }),
    validator(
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
    describeRoute({
      description: 'Returns the details of the batch specified in the API endpoint - {batchUuid}.',
      operationId: 'getDetailsSingleBatch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'batchName?': type('string').describe(
                    'An optional name you give to the batch at creation time',
                  ),
                  'batchUuid?': type('string').describe('A UUID for this item.'),
                  'callbackUrl?': type('string').describe(
                    'An optional POST URL that all events for this batch will be sent to.',
                  ),
                  'currency?': type('string').describe(
                    'All payments in the batch must be the same currency - either EUR or GBP',
                  ),
                  'dateCreated?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe(
                    'The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z',
                  ),
                  'jobNumber?': type('string').describe(
                    'An optional job number you can give to the batch to help link it to your own system.',
                  ),
                  'lastUpdated?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe(
                    'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
                  ),
                  'numberOfItemsFailed?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe(
                      'Once processed, a count of the number of items that didn’t process successfully.',
                    ),
                  'numberOfItemsSubmitted?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('A count of the number of items in the batch'),
                  'numberOfItemsSucceeded?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe(
                      'Once processed, a count of the number of items that processed successfully.',
                    ),
                  'sourceName?': type('string').describe(
                    'A string describing where the batch originated - for instance the name of the API token that was used, or showing that the batch was automatically created by fire.com (in the case of a new payee batch).',
                  ),
                  'status?': type(
                    "'PENDING_APPROVAL' | 'REJECTED' | 'COMPLETE' | 'OPEN' | 'CANCELLED' | 'PENDING_PARENT_BATCH_APPROVAL' | 'READY_FOR_PROCESSING' | 'PROCESSING'",
                  ).describe('status of the batch object'),
                  'type?': type("'INTERNAL_TRANSFER' | 'BANK_TRANSFER' | 'NEW_PAYEE'").describe(
                    'The type of the batch - can be one of the listed 3',
                  ),
                  'valueOfItemsFailed?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe(
                      'Once processed, a sum of the value of items that didn’t process successfully. Specified in pence or cent.',
                    ),
                  'valueOfItemsSubmitted?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe(
                      'A sum of the value of items in the batch. Specified in pence or cent.',
                    ),
                  'valueOfItemsSucceeded?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe(
                      'Once processed, a sum of the value of items that processed successfully. Specified in pence or cent.',
                    ),
                }),
              ),
            },
          },
          description:
            'Returns the details of the batch specified in the API endpoint - {batchUuid}.',
        },
      },
      summary: 'Get details of a single Batch',
      tags: ['Payment Batches'],
    }),
    validator('param', type({ batchUuid: type('string').describe('The uuid of the batch.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/batches/:batchUuid',
    describeRoute({
      description:
        'Submits the Batch (for approval in the case of a **BANK_TRANSFER**). If this is an **INTERNAL_TRANSFER** batch, the transfers are immediately queued for processing. If this is a **BANK_TRANSFER** batch, this will trigger requests for approval to the firework mobile apps of authorised users. Once those users approve the batch, it is queued for processing.\n\nYou can only submit a batch while it is in the OPEN state.\n',
      operationId: 'submitBatch',
      responses: {
        '204': {
          description:
            'No body is returned - a HTTP 204 No Content response signifies the call was successful.',
        },
      },
      summary: 'Submit a batch for approval',
      tags: ['Payment Batches'],
    }),
    validator('param', type({ batchUuid: type('string').describe('The uuid of the batch.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/batches/:batchUuid',
    describeRoute({
      description:
        'Cancels the Batch. You can only cancel a batch before it is submitted for approval (while it is in the OPEN state).',
      operationId: 'cancelBatchPayment',
      responses: { '200': { description: 'Batch payment deleted successfully.' } },
      summary: 'Cancel a batch',
      tags: ['Payment Batches'],
    }),
    validator('param', type({ batchUuid: type('string').describe('The uuid of the batch.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batches/:batchUuid/approvals',
    describeRoute({
      description: 'Returns a list of approvers for this batch.',
      operationId: 'getListofApproversForBatch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'approvals?': type(
                    type({
                      'emailAddress?': type('string').describe('User email address'),
                      'firstName?': 'string',
                      'lastName?': 'string',
                      'lastUpdated?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe(
                        'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
                      ),
                      'mobileNumber?': 'string',
                      'status?': 'string',
                      'userId?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('User id assigned by fire.com'),
                    }),
                  ).array(),
                }),
              ),
            },
          },
          description: 'A list of approvers for this batch.',
        },
      },
      summary: 'List Approvers for a Batch',
      tags: ['Payment Batches'],
    }),
    validator('param', type({ batchUuid: type('string').describe('The uuid of the batch.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/batches/:batchUuid/banktransfers',
    describeRoute({
      description: 'Returns a paginated list of items in the specified batch.',
      operationId: 'getItemsBatchBankTransfer',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'items?': type(
                    type({
                      'amount?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('The amount of funds to send. In cent or pence'),
                      'amountAfterCharges?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe(
                          'The amount of the transfer after fees and taxes. in pence or cent.',
                        ),
                      'batchItemUuid?': type('string').describe('A UUID for this item.'),
                      'dateCreated?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe(
                        'The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z',
                      ),
                      'feeAmount?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('The fee charged by fire.com for the payment. In pence or cent.'),
                      'icanFrom?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('The Fire account ID of the source account.'),
                      'icanTo?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe(
                          'The Fire account ID for the fire.com account the funds are sent to.',
                        ),
                      'lastUpdated?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe(
                        'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
                      ),
                      'ref?': type('string').describe('The reference on the transaction.'),
                      'refId?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe(
                          'The ID of the resulting payment in your account. Can be used to retrieve the transaction using the https://api.fire.com/business/v1/accounts/{accountId}/transactions/{refId} endpoint.',
                        ),
                      'result?': type({
                        'code?': type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                        'message?': 'string',
                      }).describe('The outcome of the attempted transaction.'),
                      'status?': type("'SUBMITTED' | 'REMOVED' | 'SUCCEEDED' | 'FAILED'").describe(
                        'status of the batch if internal trasnfer',
                      ),
                      'taxAmount?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe(
                          'Any taxes/duty collected by fire.com for this payments (e.g. stamp duty etc). In pence or cent.',
                        ),
                    }),
                  ).array(),
                  'total?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('total number of batches returned'),
                }),
              ),
            },
          },
          description:
            'A fire.com list object of Batch Items (Internal transfers or Bank transfers).',
        },
      },
      summary: 'List items in a Batch',
      tags: ['Payment Batches'],
    }),
    validator('param', type({ batchUuid: type('string').describe('The uuid of the batch.') })),
    validator(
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
    describeRoute({
      description:
        'There are two ways to process bank transfers - by Payee ID (**Mode 1**) or by Payee Account Details (**Mode 2**).\n\n**Mode 1:** Use the payee IDs of existing approved payees set up against your account. These batches can be approved in the normal manner.\n\n**Mode 2:** Use the account details of the payee. In the event that these details correspond to an existing approved payee, the batch can be approved as normal. If the account details are new, a batch of New Payees will automatically be created. This batch will need to be approved before the Payment batch can be approved. These payees will then exist as approved payees for future batches.\n',
      operationId: 'addBankTransferBatchPayment',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'batchItemUuid?': type('string').describe(
                    'A Batch Item UUID for this item. Note* Do not confuse this for BatchUuid when submitting a batch.',
                  ),
                }),
              ),
            },
          },
          description:
            'Batch payment added successfully. **Note*** Please use batchUuid when submitting a batch, not batchItemUuid.',
        },
      },
      summary: 'Add a bank transfer payment to the batch.',
      tags: ['Payment Batches'],
    }),
    validator('param', type({ batchUuid: type('string').describe('The uuid of the batch.') })),
    validator(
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
    describeRoute({
      description:
        'Removes a Payment from the Batch (Bank Transfers). You can only remove payments before the batch is submitted for approval (while it is in the OPEN state).',
      operationId: 'deleteBankTransferBatchPayment',
      responses: { '200': { description: 'Batch payment deleted successfully.' } },
      summary: 'Remove a Payment from the Batch (Bank Transfers)',
      tags: ['Payment Batches'],
    }),
    validator(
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
    describeRoute({
      description: 'Returns a paginated list of items in the specified batch.',
      operationId: 'getItemsBatchInternalTrasnfer',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'items?': type(
                    type({
                      'amount?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('The amount of funds to send. In cent or pence'),
                      'amountAfterCharges?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe(
                          'The amount of the transfer after fees and taxes. in pence or cent.',
                        ),
                      'batchItemUuid?': type('string').describe('A UUID for this item.'),
                      'dateCreated?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe(
                        'The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z',
                      ),
                      'feeAmount?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('The fee charged by fire.com for the payment. In pence or cent.'),
                      'icanFrom?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('The Fire account ID of the source account.'),
                      'icanTo?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe(
                          'The Fire account ID for the fire.com account the funds are sent to.',
                        ),
                      'lastUpdated?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe(
                        'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
                      ),
                      'ref?': type('string').describe('The reference on the transaction.'),
                      'refId?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe(
                          'The ID of the resulting payment in your account. Can be used to retrieve the transaction using the https://api.fire.com/business/v1/accounts/{accountId}/transactions/{refId} endpoint.',
                        ),
                      'result?': type({
                        'code?': type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                        'message?': 'string',
                      }).describe('The outcome of the attempted transaction.'),
                      'status?': type("'SUBMITTED' | 'REMOVED' | 'SUCCEEDED' | 'FAILED'").describe(
                        'status of the batch if internal trasnfer',
                      ),
                      'taxAmount?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe(
                          'Any taxes/duty collected by fire.com for this payments (e.g. stamp duty etc). In pence or cent.',
                        ),
                    }),
                  ).array(),
                  'total?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('total number of batches returned'),
                }),
              ),
            },
          },
          description:
            'A fire.com list object of Batch Items (Internal transfers or Bank transfers).',
        },
      },
      summary: 'List items in a Batch',
      tags: ['Payment Batches'],
    }),
    validator('param', type({ batchUuid: type('string').describe('The uuid of the batch.') })),
    validator(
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
    describeRoute({
      description:
        'Simply specify the source account, destination account, amount and a reference.',
      operationId: 'addInternalTransferBatchPayment',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'batchItemUuid?': type('string').describe(
                    'A Batch Item UUID for this item. Note* Do not confuse this for BatchUuid when submitting a batch.',
                  ),
                }),
              ),
            },
          },
          description:
            'Batch payment added successfully. Note* Please use batchUuid when submitting a batch, not batchItemUuid.',
        },
      },
      summary: 'Add an internal transfer payment to the batch',
      tags: ['Payment Batches'],
    }),
    validator('param', type({ batchUuid: type('string').describe('The uuid of the batch.') })),
    validator(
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
    describeRoute({
      description:
        'Removes a Payment from the Batch (Internal Transfer). You can only remove payments before the batch is submitted for approval (while it is in the OPEN state).',
      operationId: 'deleteInternalTransferBatchPayment',
      responses: { '200': { description: 'Batch payment deleted successfully.' } },
      summary: 'Remove a Payment from the Batch (Internal Transfer)',
      tags: ['Payment Batches'],
    }),
    validator(
      'param',
      type({
        batchUuid: type('string').describe('The uuid of the batch.'),
        itemUuid: type('string').describe('The uuid of the item to remove.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/cards',
    describeRoute({
      description: 'Returns a list of cards related to your fire.com account.',
      operationId: 'getListofCards',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'cards?': type(
                    type({
                      'blocked?': type('boolean').describe('Whether the card is blocked or not'),
                      'cardId?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('card id assigned by fire.com'),
                      'dateCreated?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('The date-time the card was created'),
                      'emailAddress?': type('string').describe('card user email address'),
                      'eurIcan?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('identifier for the eur fire.com account (assigned by fire.com)'),
                      'expiryDate?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('card expiry date'),
                      'firstName?': type('string').describe('card user first name'),
                      'gbpIcan?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('identifier for the gbp fire.com account (assigned by fire.com)'),
                      'lastName?': type('string').describe('card user last name'),
                      'maskedPan?': type('string').describe('card number (masked)'),
                      'provider?': type("'MASTERCARD'").describe('card provider'),
                      'status?': type(
                        "'LIVE' | 'CREATED_ACTIVE' | 'CREATED_INACTIVE' | 'DEACTIVATED'",
                      ).describe('card status'),
                      'statusReason?': type(
                        "'LOST_CARD' | 'STOLEN_CARD' | 'CARD_DESTROYED'",
                      ).describe('reason for card status'),
                      'userId?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('card user id assigned by fire.com'),
                    }),
                  ).array(),
                }),
              ),
            },
          },
          description: 'Successful response',
        },
        '401': { description: 'Access Token is Invalid or missing' },
        '403': { description: 'Access Token is Invalid or missing' },
      },
      summary: 'View List of Cards.',
      tags: ['Cards'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/cards',
    describeRoute({
      description:
        'You can create multiple debit cards which can be linked to your fire.com accounts.',
      operationId: 'createNewCard',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'cardId?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    ),
                  'expiryDate?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                  'maskedPan?': 'string',
                  'status?': "'CREATED_ACTIVE' | 'CREATED_INACTIVE'",
                }),
              ),
            },
          },
          description: 'Card created successfully',
        },
      },
      summary: 'Create a new debit card.',
      tags: ['Cards'],
    }),
    validator(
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
    describeRoute({
      description:
        'Updates status of an existing card to block which prevents any transactions being carried out with that card.',
      operationId: 'blockCard',
      responses: {
        '204': {
          description:
            'No body is returned - “Status 204 No Content” signifies the call was successful.',
        },
      },
      summary: 'Block a card',
      tags: ['Cards'],
    }),
    validator(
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
    describeRoute({
      description: 'Returns a list of cards transactions related to your fire.com card.',
      operationId: 'getListofCardTransactions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'dateRangeTo?': type('number.integer').describe(
                      'milisecond timestamp of date range to value.',
                    ),
                    'total?': type('number.integer').describe(
                      'The total number of card transactions in the list.',
                    ),
                    'transactions?': type(
                      type({
                        'amountAfterCharges?': type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe(
                            'Net amount lodged or taken from the account after fees and charges were applied.',
                          ),
                        'amountBeforeCharges?': type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe(
                            'Amount of the transaction before the fees and taxes were applied.',
                          ),
                        'balance?': type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe(
                            'the balance of the account (in minor currency units - pence, cent etc. 434050 == 4,340.50 GBP for a GBP account).',
                          ),
                        'batchItemDetails?': type({
                          'batchItemPublicUuid?': type('string').describe(
                            'The UUID for this item in the batch.',
                          ),
                          'batchName?': type('string').describe(
                            'The optional name given to the batch at creation time.',
                          ),
                          'batchPublicUuid?': type('string').describe('The UUID for this batch.'),
                          'jobNumber?': type('string').describe(
                            'The optional job number given to the batch to link it to your own system.',
                          ),
                        }).describe(
                          'Details of the batch run if this transaction was part of a batch.',
                        ),
                        'card?': type({
                          'alias?': 'string',
                          'cardId?': type('bigint | number.integer')
                            .or(/^-?\d+$/)
                            .pipe((data) => BigInt(data))
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            ),
                          'embossBusinessName?': 'string',
                          'embossCardName?': 'string',
                          'expiryDate?': type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                          'maskedPan?': 'string',
                          'provider?': 'string',
                        }).describe('Details of the card used (if applicable)'),
                        'currency?': type({
                          'code?': type("'EUR' | 'GBP'").describe(
                            'The three letter code for the currency - either `EUR` or `GBP`.',
                          ),
                          'description?': type('string').describe('The name of the currency'),
                        }).describe('The currency.'),
                        'date?': type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ).describe('Date of the transaction'),
                        'dateAcknowledged?': type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                        'directDebitDetails?': type({
                          'directDebitReference?': type('string').describe(
                            'The direct debit reference.',
                          ),
                          'directDebitUuid?': type('string').describe(
                            'The UUID for the direct debit payment',
                          ),
                          'mandateReference?': type('string').describe(
                            'the reference of the mandate',
                          ),
                          'mandateUUid?': type('string').describe('The UUID for the mandate'),
                          'mandateUuid?': type('string').describe('The UUID for the mandate'),
                          'originatorAlias?': type('string').describe(
                            'The Alias of the party who sets up the direct debit.',
                          ),
                          'originatorLogoUrlLarge?': type('string').describe(
                            'URL pointing to a large version of the Originator Logo (if available)',
                          ),
                          'originatorLogoUrlSmall?': type('string').describe(
                            'URL pointing to a small version of the Originator Logo (if available)',
                          ),
                          'originatorName?': type('string').describe(
                            'The creator of the party who sets up the direct debit.',
                          ),
                          'originatorReference?': type('string').describe(
                            'Set by party who sets up the direct debit.',
                          ),
                        }).describe('Details of the direct debit (if applicable)'),
                        'eventUuid?': type('string').describe(
                          'An internal Fire reference for the transaction (UUID)',
                        ),
                        'feeAmount?': type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe('The amount of the fee, if any.'),
                        'fxTradeDetails?': type({
                          'buyAmount?': type('bigint | number.integer')
                            .or(/^-?\d+$/)
                            .pipe((data) => BigInt(data))
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            )
                            .describe('amount of buyCurrency being bought'),
                          'buyCurrency?': type('string').describe('currency which is being bought'),
                          'fixedSide?': type('string').describe('type of trade - BUY or SELL'),
                          'provider?': type('string').describe(
                            'The FX provider used to make the trade.',
                          ),
                          'rate4d?': type('bigint | number.integer')
                            .or(/^-?\d+$/)
                            .pipe((data) => BigInt(data))
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            )
                            .describe('exchange rate'),
                          'sellAmount?': type('bigint | number.integer')
                            .or(/^-?\d+$/)
                            .pipe((data) => BigInt(data))
                            .narrow(
                              (data, ctx) =>
                                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                                ctx.mustBe('an int64'),
                            )
                            .describe('amount of sellCurrency being sold'),
                          'sellCurrency?': type('string').describe('currency which is being sold'),
                        }).describe('Details of the FX trade (if applicable)'),
                        'ican?': type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe(
                            'identifier for the fire.com account (assigned by fire.com) This field is only used in the condensed version.',
                          ),
                        'myRef?': type('string').describe(
                          'The comment/reference on the transaction',
                        ),
                        'paymentRequestPublicCode?': type('string').describe(
                          '(FOP payments only) The FOP Payment Code that was used to make this payment.',
                        ),
                        'proprietarySchemeDetails?': type(
                          type({
                            'data?': type('string').describe(
                              'the scheme proprietary data - key pairs separated by | and key/values separated by ^',
                            ),
                            'type?': type('string').describe(
                              'the type of proprietary scheme - SCT for SEPA, FPS for Faster Payments etc.',
                            ),
                          }),
                        )
                          .array()
                          .describe(
                            'Extra details about the transaction based on the scheme used to make the payment.',
                          ),
                        'refId?': type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe('The id of the transaction.'),
                        'relatedParty?': type(
                          type(
                            type(
                              type({
                                'account?': type({
                                  'accountNumber?': type('string').describe(
                                    'the Account Number of the account.',
                                  ),
                                  'alias?': type('string').describe(
                                    'the name the user gives to the account to help them identify it.',
                                  ),
                                  'bic?': type('string').describe(
                                    'the BIC of the account (provided if currency is EUR).',
                                  ),
                                  'iban?': type('string').describe(
                                    'the IBAN of the account (provided if currency is EUR).',
                                  ),
                                  'id?': type('bigint | number.integer')
                                    .or(/^-?\d+$/)
                                    .pipe((data) => BigInt(data))
                                    .narrow(
                                      (data, ctx) =>
                                        (data >= -9223372036854775808n &&
                                          data <= 9223372036854775807n) ||
                                        ctx.mustBe('an int64'),
                                    )
                                    .describe(
                                      'identifier for the fire.com account (assigned by fire.com)',
                                    ),
                                  'nsc?': type('string').describe('the Sort Code of the account.'),
                                }),
                                'type?': "'FIRE_ACCOUNT'",
                              }),
                            ).or(
                              type({
                                'account?': type({
                                  'accountNumber?': type('string').describe(
                                    'the Account Number of the account.',
                                  ),
                                  'alias?': type('string').describe(
                                    'the name the user gives to the account to help them identify it.',
                                  ),
                                  'bic?': type('string').describe(
                                    'the BIC of the account (provided if currency is EUR).',
                                  ),
                                  'iban?': type('string').describe(
                                    'the IBAN of the account (provided if currency is EUR).',
                                  ),
                                  'id?': type('bigint | number.integer')
                                    .or(/^-?\d+$/)
                                    .pipe((data) => BigInt(data))
                                    .narrow(
                                      (data, ctx) =>
                                        (data >= -9223372036854775808n &&
                                          data <= 9223372036854775807n) ||
                                        ctx.mustBe('an int64'),
                                    ),
                                  'nsc?': type('string').describe('the Sort Code of the account.'),
                                }),
                                'type?': "'EXTERNAL_ACCOUNT'",
                              }),
                            ),
                          ).or(
                            type({
                              'account?': type({
                                'accountNumber?': type('string').describe(
                                  'The account number of the Withdrawl account in reference',
                                ),
                                'alias?': type('string').describe(
                                  'The Alias name of the Withdrawl account in reference',
                                ),
                                'bic?': type('string').describe(
                                  'The BIC of the Withdrawl account in reference',
                                ),
                                'iban?': type('string').describe(
                                  'The BIC of the Withdrawl account in reference',
                                ),
                                'id?': type('bigint | number.integer')
                                  .or(/^-?\d+$/)
                                  .pipe((data) => BigInt(data))
                                  .narrow(
                                    (data, ctx) =>
                                      (data >= -9223372036854775808n &&
                                        data <= 9223372036854775807n) ||
                                      ctx.mustBe('an int64'),
                                  )
                                  .describe('The ID number of the Withdrawl account in reference'),
                                'nsc?': type('string').describe(
                                  '(Conditional) Provide this field if using Mode 2 and the payee account is in GBP.',
                                ),
                              }),
                              'type?': "'WITHDRAWAL_ACCOUNT'",
                            }),
                          ),
                        )
                          .or(
                            type({
                              'cardMerchant?': type({
                                'acquirerIdDe32?': 'string',
                                'additionalAmtDe54?': 'string',
                                'additionalDataDe124?': 'string',
                                'additionalDataDe48?': 'string',
                                'authCodeDe38?': 'string',
                                'authorisedByGps?': 'string',
                                'avsResult?': 'string',
                                'billAmt?': type('bigint | number.integer')
                                  .or(/^-?\d+$/)
                                  .pipe((data) => BigInt(data))
                                  .narrow(
                                    (data, ctx) =>
                                      (data >= -9223372036854775808n &&
                                        data <= 9223372036854775807n) ||
                                      ctx.mustBe('an int64'),
                                  ),
                                'billCcy?': 'string',
                                'expiryDate?': 'string',
                                'mccCode?': 'string',
                                'merchIdDe42?': 'string',
                                'merchNameDe43?': 'string',
                                'mtId?': 'string',
                                'posDataDe22?': 'string',
                                'posDataDe61?': 'string',
                                'posTermnlDe41?': 'string',
                                'procCode?': 'string',
                                'recordDataDe120?': 'string',
                                'respCodeDe39?': 'string',
                                'retRefNoDe37?': 'string',
                                'statusCode?': 'string',
                                'token?': 'string',
                                'txnAmt4d?': type('bigint | number.integer')
                                  .or(/^-?\d+$/)
                                  .pipe((data) => BigInt(data))
                                  .narrow(
                                    (data, ctx) =>
                                      (data >= -9223372036854775808n &&
                                        data <= 9223372036854775807n) ||
                                      ctx.mustBe('an int64'),
                                  ),
                                'txnCcy?': 'string',
                                'txnCtry?': 'string',
                                'txnDesc?': 'string',
                                'txnStatCode?': 'string',
                                'txnType?': 'string',
                              }),
                              'type?': "'CARD_MERCHANT' | 'CARD_ATM'",
                            }),
                          )
                          .describe(
                            'Details of the related third party involved in the transaction.',
                          ),
                        'taxAmount?': type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe(
                            'The amount of the tax, if any (e.g. Stamp duty for ATM transactions)',
                          ),
                        'txnId?': type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          )
                          .describe(
                            'The id of this side of the transaction (each transaction has two sides - a to and a from). This is used to get the details of the transaction.',
                          ),
                        'type?': type('string').describe(
                          'The type of the transaction:\n* `LODGEMENT` - Bank Transfer received\n* `PIS_LODGEMENT` - Fire Open Payments Lodgement received\n* `MANUAL_TRANSFER` - Manual Transfer to\n* `WITHDRAWAL` - Bank Transfer sent\n* `REVERSAL` - Credit Reversal\n* `DIRECT_DEBIT` - A direct debit.\n* `DIRECT_DEBIT_REPRESENTED` - A Direct Debit that was requested again after initially failing.\n* `DIRECT_DEBIT_REFUND` - A refund of a Direct debit.\n* `INTERNAL_TRANSFER_TO` - Internal Transfer sent (between two of my accounts of the same currency)\n* `INTERNAL_TRANSFER_FROM` - Internal Transfer received (between two of my accounts of the same currency)\n* `WITHDRAWAL_RETURNED` - Bank Transfer sent returned\n* `LODGEMENT_REVERSED` - Bank Transfer received returned\n* `FX_INTERNAL_TRANSFER_FROM` - FX Internal Transfer received (between two of my accounts of different currency)\n* `FX_INTERNAL_TRANSFER_TO` - FX Internal Transfer sent (between two of my accounts of different currency)\n* `CREATE_CARD` - The fee taken when a debit card is issued.\n* `ADD_ACCOUNT` - The fee taken when an account is created.\n* `CREATE_ADDITIONAL_USER` - The fee taken when an additional user is created.       \n* `CARD_POS_CONTACT_DEBIT` - Card used in store; read by magnetic stripe or pin\n* `CARD_POS_CONTACT_CREDIT` - Card used in store; read by magnetic stripe or pin\n* `CARD_POS_CONTACTLESS_DEBIT` - Card used in store; read by NFC\n* `CARD_POS_CONTACTLESS_CREDIT` - Card used in store; read by NFC\n* `CARD_ECOMMERCE_DEBIT` - Card used on the internet\n* `CARD_ECOMMERCE_CREDIT` - Card used on the internet\n* `CARD_ATM_DEBIT` - Card used in an ATM\n* `CARD_ATM_CREDIT` - Card used in an ATM\n* `CARD_INTERNATIONAL_POS_CONTACT_DEBIT` - Card used in store in non-processing currency; read by magnetic stripe or pin\n* `CARD_INTERNATIONAL_POS_CONTACT_CREDIT` - Card used in store in non-processing currency; read by magnetic stripe or pin\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT` - Card used in store in non-processing currency; read by NFC\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT` - Card used in store in non-processing currency; read by NFC\n* `CARD_INTERNATIONAL_ECOMMERCE_DEBIT\t` - Card used on the internet in non-processing currency\n* `CARD_INTERNATIONAL_ECOMMERCE_CREDIT` - Card used on the internet in non-processing currency\n* `CARD_INTERNATIONAL_ATM_DEBIT` - Card used in an ATM in non-processing currency\n* `CARD_INTERNATIONAL_ATM_CREDIT` - Card used in an ATM in non-processing currency\n* `CARD_POS_CONTACT_DEBIT_REVERSAL` - Card used in store; read by magnetic stripe or pin - reversed\n* `CARD_POS_CONTACT_CREDIT_REVERSAL` - Card used in store; read by magnetic stripe or pin - reversed\n* `CARD_POS_CONTACTLESS_DEBIT_REVERSAL` - Card used in store; read by NFC - reversed\n* `CARD_POS_CONTACTLESS_CREDIT_REVERSAL` - Card used in store; read by NFC - reversed\n* `CARD_ECOMMERCE_DEBIT_REVERSAL\t` - Card used on the internet - reversed\n* `CARD_ECOMMERCE_CREDIT_REVERSAL` - Card used on the internet - reversed\n* `CARD_ATM_DEBIT_REVERSAL` - Card used in an ATM - reversed\n* `CARD_ATM_CREDIT_REVERSAL` - Card used in an ATM - reversed\n* `CARD_INTERNATIONAL_POS_CONTACT_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by magnetic stripe or pin - reversed\n* `CARD_INTERNATIONAL_POS_CONTACT_CREDIT_REVERSAL` - Card used in store in non-processing currency; read by magnetic stripe or pin - reversed\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT_REVERSAL` - One or more of the transaction types above. This field can be repeated multiple times to allow for multiple transaction types.\n* `CARD_INTERNATIONAL_ECOMMERCE_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_ECOMMERCE_CREDIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_ATM_DEBIT_REVERSAL` - Card used on the internet in non-processing currency - reversed\n* `CARD_INTERNATIONAL_ATM_CREDIT_REVERSAL` - Card used on the internet in non-processing currency - reversed\n',
                        ),
                        'yourRef?': type('string').describe(
                          'The comment/reference on the transaction that appears on the recipients statement. Only for withdrawals',
                        ),
                      }),
                    ).array(),
                  }),
                ).array(),
              ),
            },
          },
          description: 'Successful response',
        },
        '401': { description: 'Access Token is Invalid or missing' },
        '403': { description: 'Access Token is Invalid or missing' },
      },
      summary: 'List Card Transactions.',
      tags: ['Cards'],
    }),
    validator(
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
    validator(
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
    describeRoute({
      description:
        'Updates status of an existing card to unblock which means that transactions can be carried out with that card.',
      operationId: 'unblockCard',
      responses: {
        '204': {
          description:
            'No body is returned - “Status 204 No Content” signifies the call was successful.',
        },
      },
      summary: 'Unblock a card',
      tags: ['Cards'],
    }),
    validator(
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
  .get(
    '/v1/directdebits',
    describeRoute({
      description:
        'Retrieve all direct debit payments associated with a direct debit mandate.\nThe permision needed to access this endpoint is PERM_BUSINESS_GET_DIRECT_DEBITS\n',
      operationId: 'getDirectDebitsForMandateUuid',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'directdebits?': type(
                    type({
                      'amount?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('Value of the payment'),
                      'currency?': type({
                        'code?': type("'EUR' | 'GBP'").describe(
                          'The three letter code for the currency - either `EUR` or `GBP`.',
                        ),
                        'description?': type('string').describe('The name of the currency'),
                      }).describe('The currency.'),
                      'dateCreated?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe(
                        'Date the direct debit was created. Milliseconds since the epoch (1970).',
                      ),
                      'directDebitReference?': type('string').describe(
                        'The direct debit reference.',
                      ),
                      'directDebitUuid?': type('string').describe(
                        'The UUID for the direct debit payment',
                      ),
                      'isDDIC?': type('boolean').describe(
                        'DDIC is a Direct Debit Indemnity Claim (i.e.a refund). If if the DD is requested to be refunded it is marked isDDIC true.',
                      ),
                      'lastUpdated?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe(
                        'Date the direct debit was last updated. Milliseconds since the epoch (1970).',
                      ),
                      'mandateUUid?': type('string').describe('The UUID for the mandate'),
                      'originatorAlias?': type('string').describe(
                        'The Alias of the party who sets up the direct debit.',
                      ),
                      'originatorName?': type('string').describe(
                        'The creator of the party who sets up the direct debit.',
                      ),
                      'originatorReference?': type('string').describe(
                        'Set by party who sets up the direct debit.',
                      ),
                      'schemeRejectReason?': type('string').describe('Reason why rejected'),
                      'schemeRejectReasonCode?': type(
                        "'0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | 'A' | 'B'",
                      ).describe(
                        'The reject code returned by the bank indicating an issue with the direct debit. Each ARRUD code represents a rejection reason.',
                      ),
                      'status?': type(
                        "'RECIEVED' | 'REJECT_REQUESTED' | 'REJECT_READY_FOR_PROCESSING' | 'REJECT_RECORD_IN_PROGRESS' | 'REJECT_RECORDED' | 'REJECT_FILE_CREATED' | 'REJECT_FILE_SENT' | 'COLLECTED' | 'REFUND_REQUESTED' | 'REFUND_RECORD_IN_PROGRESS' | 'REFUND_RECORDED' | 'REFUND_FILE_CREATED' | 'REFUND_FILE_SENT'",
                      ).describe(
                        "The statuses of the direct debit payments associated with the mandate.\n* 'RECIEVED' - Direct Debit has been recieved\n* 'REJECT_REQUESTED' - The direct debit has a rejected request associated with it\n* 'REJECT_READY_FOR_PROCESSING' \n* 'REJECT_RECORD_IN_PROGRESS'\n* 'REJECT_RECORDED'\n* 'REJECT_FILE_CREATED'\n* 'REJECT_FILE_SENT'\n* 'COLLECTED' - Direct debit collected\n* 'REFUND_REQUESTED' - Refund requested on direct debit\n* 'REFUND_RECORD_IN_PROGRESS' - Refund in progress on direct debit\n* 'REFUND_RECORDED'\n* 'REFUND_FILE_CREATED'\n* 'REFUND_FILE_SENT' \n",
                      ),
                      'targetIcan?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('The ican of your fire account that the money was taken from'),
                      'targetPayeeId?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('The payee that was created when the DD was processed'),
                      'type?': type(
                        "'FIRST_COLLECTION' | 'ONGOING_COLLECTION' | 'REPRESENTED_COLLECTION' | 'FINAL_COLLECTION'",
                      ).describe('The type of the direct debit.'),
                    }),
                  ).array(),
                  'total?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('Number of direct debits found'),
                }),
              ),
            },
          },
          description: 'Retrieve all direct debit payments associated with a direct debit mandate.',
        },
      },
      summary: 'Get all DD payments associated with a direct debit mandate',
      tags: ['Direct Debits'],
    }),
    validator('query', type({ mandateUuid: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/directdebits/:directDebitUuid',
    describeRoute({
      description:
        'Retrieve all details of a single direct debit collection/payment, whether successful or not.\nThe permision needed to access this endpoint is **PERM_BUSINESS_GET_DIRECT_DEBIT**\n',
      operationId: 'getDirectDebitByUuid',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'amount?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('Value of the payment'),
                  'currency?': type({
                    'code?': type("'EUR' | 'GBP'").describe(
                      'The three letter code for the currency - either `EUR` or `GBP`.',
                    ),
                    'description?': type('string').describe('The name of the currency'),
                  }).describe('The currency.'),
                  'dateCreated?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe(
                    'Date the direct debit was created. Milliseconds since the epoch (1970).',
                  ),
                  'directDebitReference?': type('string').describe('The direct debit reference.'),
                  'directDebitUuid?': type('string').describe(
                    'The UUID for the direct debit payment',
                  ),
                  'isDDIC?': type('boolean').describe(
                    'DDIC is a Direct Debit Indemnity Claim (i.e.a refund). If if the DD is requested to be refunded it is marked isDDIC true.',
                  ),
                  'lastUpdated?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe(
                    'Date the direct debit was last updated. Milliseconds since the epoch (1970).',
                  ),
                  'mandateUUid?': type('string').describe('The UUID for the mandate'),
                  'originatorAlias?': type('string').describe(
                    'The Alias of the party who sets up the direct debit.',
                  ),
                  'originatorName?': type('string').describe(
                    'The creator of the party who sets up the direct debit.',
                  ),
                  'originatorReference?': type('string').describe(
                    'Set by party who sets up the direct debit.',
                  ),
                  'schemeRejectReason?': type('string').describe('Reason why rejected'),
                  'schemeRejectReasonCode?': type(
                    "'0' | '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | 'A' | 'B'",
                  ).describe(
                    'The reject code returned by the bank indicating an issue with the direct debit. Each ARRUD code represents a rejection reason.',
                  ),
                  'status?': type(
                    "'RECIEVED' | 'REJECT_REQUESTED' | 'REJECT_READY_FOR_PROCESSING' | 'REJECT_RECORD_IN_PROGRESS' | 'REJECT_RECORDED' | 'REJECT_FILE_CREATED' | 'REJECT_FILE_SENT' | 'COLLECTED' | 'REFUND_REQUESTED' | 'REFUND_RECORD_IN_PROGRESS' | 'REFUND_RECORDED' | 'REFUND_FILE_CREATED' | 'REFUND_FILE_SENT'",
                  ).describe(
                    "The statuses of the direct debit payments associated with the mandate.\n* 'RECIEVED' - Direct Debit has been recieved\n* 'REJECT_REQUESTED' - The direct debit has a rejected request associated with it\n* 'REJECT_READY_FOR_PROCESSING' \n* 'REJECT_RECORD_IN_PROGRESS'\n* 'REJECT_RECORDED'\n* 'REJECT_FILE_CREATED'\n* 'REJECT_FILE_SENT'\n* 'COLLECTED' - Direct debit collected\n* 'REFUND_REQUESTED' - Refund requested on direct debit\n* 'REFUND_RECORD_IN_PROGRESS' - Refund in progress on direct debit\n* 'REFUND_RECORDED'\n* 'REFUND_FILE_CREATED'\n* 'REFUND_FILE_SENT' \n",
                  ),
                  'targetIcan?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('The ican of your fire account that the money was taken from'),
                  'targetPayeeId?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('The payee that was created when the DD was processed'),
                  'type?': type(
                    "'FIRST_COLLECTION' | 'ONGOING_COLLECTION' | 'REPRESENTED_COLLECTION' | 'FINAL_COLLECTION'",
                  ).describe('The type of the direct debit.'),
                }),
              ),
            },
          },
          description: 'Retrieve all details of a single direct debit collection/payment',
        },
      },
      summary: 'Get the details of a direct debit',
      tags: ['Direct Debits'],
    }),
    validator(
      'param',
      type({
        directDebitUuid: type('string').describe('The uuid of the direct debit to retrieve.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/directdebits/:directDebitUuid/reject',
    describeRoute({
      description:
        'This endpoint allows you to reject a direct debit payment where the status is still set to RECEIVED.\nPermission name PERM_BUSINESS_POST_DIRECT_DEBIT_REJECT\n',
      operationId: 'rejectDirectDebit',
      responses: { '204': { description: '204 no content' } },
      summary: 'Reject a direct debit payment',
      tags: ['Direct Debits'],
    }),
    validator(
      'param',
      type({
        directDebitUuid: type('string').describe('The uuid of the direct debit to retrieve.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/mandates',
    describeRoute({
      description: 'The permision needed to access this endpoint is PERM_BUSINESS_GET_MANDATES\n',
      operationId: 'getDirectDebitMandates',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'mandates?': type(
                    type({
                      'alias?': type('string').describe('The name of the alias'),
                      'currency?': type({
                        'code?': type("'EUR' | 'GBP'").describe(
                          'The three letter code for the currency - either `EUR` or `GBP`.',
                        ),
                        'description?': type('string').describe('The name of the currency'),
                      }).describe('The currency.'),
                      'dateCancelled?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe(
                        'Date the direct debit was canceled. Milliseconds since the epoch (1970).',
                      ),
                      'dateCompleted?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe(
                        'Date the direct debit was completed. Milliseconds since the epoch (1970).',
                      ),
                      'dateCreated?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe(
                        'Date the direct debit was created. Milliseconds since the epoch (1970).',
                      ),
                      'fireRejectionReason?': type
                        .enumerated(
                          'ACCOUNT_DOES_NOT_ACCEPT_DIRECT_DEBITS',
                          'DDIC',
                          'ACCOUNT_NOT_FOUND',
                          'ACCOUNT_NOT_LIVE',
                          'CUSTOMER_NOT_FOUND',
                          'BUSINESS_NOT_LIVE',
                          'BUSINESS_NOT_FULL',
                          'PERSONAL_USER_NOT_LIVE',
                          'PERSONAL_USER_NOT_FULL',
                          'MANDATE_ALREADY_EXISTS',
                          'MANDATE_WITH_DIFERENT_ACCOUNT',
                          'NULL_MANDATE_REFERENCE',
                          'INVALID_ACCOUNT_CURRENCY',
                          'INVALID_MANDATE_REFERENCE',
                          'REQUESTED_BY_CUSTOMER_VIA_SUPPORT',
                          'CUSTOMER_ACCOUNT_CLOSED',
                          'CUSTOMER_DECEASED',
                          'ACCOUNT_TRANSFERRED',
                          'MANDATE_NOT_FOUND',
                          'ACCOUNT_TRANSFERRED_TO_DIFFERENT_ACCOUNT',
                          'INVALID_ACCOUNT_TYPE',
                          'MANDATE_EXPIRED',
                          'MANDATE_CANCELLED',
                          'REQUESTED_BY_CUSTOMER',
                        )
                        .describe('Rejection reason if transaction is rejected'),
                      'lastUpdated?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe(
                        'Date the direct debit was last updated. Milliseconds since the epoch (1970).',
                      ),
                      'latestDirectDebitAmount?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('The value of largest direct debit collected'),
                      'latestDirectDebitDate?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('The date of latest direct debit collected'),
                      'mandateReference?': type('string').describe('the reference of the mandate'),
                      'mandateUuid?': type('string').describe('The UUID for the mandate'),
                      'numberOfDirectDebitCollected?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('The number of direct debits collected'),
                      'originatorAlias?': type('string').describe('The name of the alias'),
                      'originatorLogoUrlLarge?': type('string').describe(
                        'Logo url from party who sets up the direct debit.',
                      ),
                      'originatorLogoUrlSmall?': type('string').describe(
                        'Logo url from party who sets up the direct debit.',
                      ),
                      'originatorName?': type('string').describe(
                        'The creator of the party who sets up the direct debit.',
                      ),
                      'originatorReference?': type('string').describe(
                        'Set by party who sets up the direct debit.',
                      ),
                      'schemeCancelReason?': type('string').describe('Reason for cancelation'),
                      'schemeCancelReasonCode?': type('string').describe(
                        'The cancelation code returned by the bank indicating an issue with the direct debit. Each ARRUD code represents a rejection reason.',
                      ),
                      'status?': type(
                        "'CREATED' | 'LIVE' | 'REJECT_REQUESTED' | 'REJECT_RECORD_IN_PROGRESS' | 'REJECT_RECORDED' | 'REJECT_FILE_CREATED' | 'REJECT_FILE_SENT' | 'CANCEL_REQUESTED' | 'CANCEL_RECORD_IN_PROGRESS' | 'CANCEL_RECORDED' | 'CANCEL_FILE_CREATED' | 'CANCEL_FILE_SENT' | 'COMPLETE' | 'DORMANT'",
                      ).describe(
                        "The status of the mandate.\n* 'CREATED'\n* 'LIVE'\n* 'REJECT_REQUESTED'\n* 'REJECT_RECORD_IN_PROGRESS'\n* 'REJECT_RECORDED'\n* 'REJECT_FILE_CREATED'\n* 'REJECT_FILE_SENT'\n* 'CANCEL_REQUESTED'\n* 'CANCEL_RECORD_IN_PROGRESS'\n* 'CANCEL_RECORDED'\n* 'CANCEL_FILE_CREATED'\n* 'CANCEL_FILE_SENT'\n* 'COMPLETE'\n* 'DORMANT'\n",
                      ),
                      'targetIcan?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('Identifier for the fire.com account (assigned by fire.com)'),
                      'valueOfDirectDebitCollected?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('The value of direct debits collected'),
                    }),
                  ).array(),
                  'total?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('Number of direct debits found'),
                }),
              ),
            },
          },
          description: 'List all direct debit mandates.',
        },
      },
      summary: 'List all direct debit mandates',
      tags: ['Direct Debits'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/mandates/:mandateUuid',
    describeRoute({
      description:
        'Retrieve all details for a direct debit mandate.\nThe permision needed to access this endpoint is PERM_BUSINESS_GET_MANDATE\n',
      operationId: 'getMandate',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'alias?': type('string').describe('The name of the alias'),
                  'currency?': type({
                    'code?': type("'EUR' | 'GBP'").describe(
                      'The three letter code for the currency - either `EUR` or `GBP`.',
                    ),
                    'description?': type('string').describe('The name of the currency'),
                  }).describe('The currency.'),
                  'dateCancelled?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe(
                    'Date the direct debit was canceled. Milliseconds since the epoch (1970).',
                  ),
                  'dateCompleted?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe(
                    'Date the direct debit was completed. Milliseconds since the epoch (1970).',
                  ),
                  'dateCreated?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe(
                    'Date the direct debit was created. Milliseconds since the epoch (1970).',
                  ),
                  'fireRejectionReason?': type
                    .enumerated(
                      'ACCOUNT_DOES_NOT_ACCEPT_DIRECT_DEBITS',
                      'DDIC',
                      'ACCOUNT_NOT_FOUND',
                      'ACCOUNT_NOT_LIVE',
                      'CUSTOMER_NOT_FOUND',
                      'BUSINESS_NOT_LIVE',
                      'BUSINESS_NOT_FULL',
                      'PERSONAL_USER_NOT_LIVE',
                      'PERSONAL_USER_NOT_FULL',
                      'MANDATE_ALREADY_EXISTS',
                      'MANDATE_WITH_DIFERENT_ACCOUNT',
                      'NULL_MANDATE_REFERENCE',
                      'INVALID_ACCOUNT_CURRENCY',
                      'INVALID_MANDATE_REFERENCE',
                      'REQUESTED_BY_CUSTOMER_VIA_SUPPORT',
                      'CUSTOMER_ACCOUNT_CLOSED',
                      'CUSTOMER_DECEASED',
                      'ACCOUNT_TRANSFERRED',
                      'MANDATE_NOT_FOUND',
                      'ACCOUNT_TRANSFERRED_TO_DIFFERENT_ACCOUNT',
                      'INVALID_ACCOUNT_TYPE',
                      'MANDATE_EXPIRED',
                      'MANDATE_CANCELLED',
                      'REQUESTED_BY_CUSTOMER',
                    )
                    .describe('Rejection reason if transaction is rejected'),
                  'lastUpdated?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe(
                    'Date the direct debit was last updated. Milliseconds since the epoch (1970).',
                  ),
                  'latestDirectDebitAmount?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('The value of largest direct debit collected'),
                  'latestDirectDebitDate?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe('The date of latest direct debit collected'),
                  'mandateReference?': type('string').describe('the reference of the mandate'),
                  'mandateUuid?': type('string').describe('The UUID for the mandate'),
                  'numberOfDirectDebitCollected?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('The number of direct debits collected'),
                  'originatorAlias?': type('string').describe('The name of the alias'),
                  'originatorLogoUrlLarge?': type('string').describe(
                    'Logo url from party who sets up the direct debit.',
                  ),
                  'originatorLogoUrlSmall?': type('string').describe(
                    'Logo url from party who sets up the direct debit.',
                  ),
                  'originatorName?': type('string').describe(
                    'The creator of the party who sets up the direct debit.',
                  ),
                  'originatorReference?': type('string').describe(
                    'Set by party who sets up the direct debit.',
                  ),
                  'schemeCancelReason?': type('string').describe('Reason for cancelation'),
                  'schemeCancelReasonCode?': type('string').describe(
                    'The cancelation code returned by the bank indicating an issue with the direct debit. Each ARRUD code represents a rejection reason.',
                  ),
                  'status?': type(
                    "'CREATED' | 'LIVE' | 'REJECT_REQUESTED' | 'REJECT_RECORD_IN_PROGRESS' | 'REJECT_RECORDED' | 'REJECT_FILE_CREATED' | 'REJECT_FILE_SENT' | 'CANCEL_REQUESTED' | 'CANCEL_RECORD_IN_PROGRESS' | 'CANCEL_RECORDED' | 'CANCEL_FILE_CREATED' | 'CANCEL_FILE_SENT' | 'COMPLETE' | 'DORMANT'",
                  ).describe(
                    "The status of the mandate.\n* 'CREATED'\n* 'LIVE'\n* 'REJECT_REQUESTED'\n* 'REJECT_RECORD_IN_PROGRESS'\n* 'REJECT_RECORDED'\n* 'REJECT_FILE_CREATED'\n* 'REJECT_FILE_SENT'\n* 'CANCEL_REQUESTED'\n* 'CANCEL_RECORD_IN_PROGRESS'\n* 'CANCEL_RECORDED'\n* 'CANCEL_FILE_CREATED'\n* 'CANCEL_FILE_SENT'\n* 'COMPLETE'\n* 'DORMANT'\n",
                  ),
                  'targetIcan?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('Identifier for the fire.com account (assigned by fire.com)'),
                  'valueOfDirectDebitCollected?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('The value of direct debits collected'),
                }),
              ),
            },
          },
          description: 'Retrieve all details for a direct debit mandate.',
        },
      },
      summary: 'Get direct debit mandate details',
      tags: ['Direct Debits'],
    }),
    validator(
      'param',
      type({ mandateUuid: type('string').describe('The uuid of the mandate to retrieve.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/mandates/:mandateUuid',
    describeRoute({
      description:
        'Update Direct Debit Mandate Alias\nThe permision needed to access this endpoint is PERM_BUSINESS_PUT_MANDATE\n',
      operationId: 'updateMandateAlias',
      responses: { '204': { description: '204 no content' } },
      summary: 'Update a direct debit mandate alias',
      tags: ['Direct Debits'],
    }),
    validator(
      'param',
      type({ mandateUuid: type('string').describe('The uuid of the mandate to update.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/mandates/:mandateUuid/activate',
    describeRoute({
      description:
        'This endpoint can only be used to activate a direct debit mandate when it is in the status REJECT_REQUESTED (even if the account has direct debits disabled). This action will also enable the account for direct debits if it was previously set to be disabled.\nThe permision needed to access this endpoint is PERM_BUSINESS_POST_MANDATE_ACTIVATE\n',
      operationId: 'activateMandate',
      responses: { '204': { description: '204 no content' } },
      summary: 'Activate a direct debit mandate',
      tags: ['Direct Debits'],
    }),
    validator(
      'param',
      type({ mandateUuid: type('string').describe('The uuid of the mandate to activate.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/mandates/:mandateUuid/cancel',
    describeRoute({
      description:
        'This endpoint allows you to cancel a direct debit mandate.\nThe permision needed to access this endpoint is PERM_BUSINESS_POST_MANDATE_CANCEL\n',
      operationId: 'cancelMandateByUuid',
      responses: { '204': { description: '204 no content' } },
      summary: 'Cancel a direct debit mandate',
      tags: ['Direct Debits'],
    }),
    validator(
      'param',
      type({ mandateUuid: type('string').describe('The uuid of the mandate to cancel.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/payees',
    describeRoute({
      description:
        'Returns all your payee bank accounts. \n\nOrdered by payee name ascending. \n\nCan be paginated.\n',
      operationId: 'getPayees',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'fundingSources?': type(
                    type({
                      'accountHolderName?': type('string').describe(
                        'The name on the payee bank account.',
                      ),
                      'accountName?': type('string').describe(
                        'The alias attributed to the payee, usually set by the user when creating the payee.',
                      ),
                      'accountNumber?': type('string').describe(
                        'The Account Number of the account if currency is GBP.',
                      ),
                      'bic?': type('string').describe('The BIC of the account if currency is EUR.'),
                      'createdBy?': type(
                        "'CUSTOMER' | 'LODGEMENT' | 'DIRECT DEBIT' | 'OPEN BANKING' | 'FIRE OPEN PAYMENT' | 'FIRE DIRECT'",
                      ).describe('The creation source of the payee.'),
                      'currency?': type({
                        'code?': type("'EUR' | 'GBP'").describe(
                          'The three letter code for the currency - either `EUR` or `GBP`.',
                        ),
                        'description?': type('string').describe('The name of the currency'),
                      }).describe('The currency.'),
                      'dateCreated?': type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ).describe('The date the payee was created. ISO Date Time.'),
                      'iban?': type('string').describe(
                        'The IBAN of the account if currency is EUR.',
                      ),
                      'id?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe(
                          'Identifier for the fire.com payee bank account (assigned by fire.com).',
                        ),
                      'nsc?': type('string').describe(
                        'The Sort Code of the account if currency is GBP.',
                      ),
                      'status?': type("'CREATED' | 'LIVE' | 'CLOSED' | 'ARCHIVED'").describe(
                        "The status of the payee. Only payees in LIVE status can be selected as a destination account for an outgoing payment.\n  * 'CREATED' - The payee has been set-up via Bank Transfer Received, Direct Debit, or Open Banking. This payee must be converted to LIVE status to select as a destination account for an outgoing payment.\n  * 'LIVE' - The payee can be selected as a destination account for an outgoing payment.\n  * 'CLOSED'\n  * 'ARCHIVED' - The payee has been deleted and must be added again to be selected as a destination account for an outgoing payment.\n",
                      ),
                    }),
                  ).array(),
                  'total?': type('number.integer').describe(
                    'The total number of payees in the list.',
                  ),
                }),
              ),
            },
          },
          description: 'An array of Payee Bank Accounts',
        },
      },
      summary: 'List all Payee Bank Accounts',
      tags: ['Payee Bank Accounts'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/paymentrequests',
    describeRoute({
      description:
        'Fire Open Payments is a feature of the fire.com business account that leverages Open Banking to allow your customers to pay you via bank transfer and to reconcile those payments as they are received into your fire.com GBP or EUR account.\n\nTo set up each Fire Open Payment you first need to create a payment request. This contains the details of the payment such as the amount, destination account, description as well as various other specific fields that you want to associate with the payment. The payment request is represented as a URL with a unique code which can then be incorporated into an eCommerce shopping cart as an alternative form of payment. For example, you can put “Pay by Bank” on your website along with “Pay by Card” and “Pay by PayPal”. It can also be distributed by a variety of means such as by email, SMS, WhatsApp, encoded as a QR code, NFC tag, etc.\n\nConsumers confirm the payment details such as the amount are correct, select their bank and authorise the payment. Payments can be made from all major UK banks.\n\nThe funds are settled into your fire.com account, fully reconciled, with your specified fields provided.\n\nThere are two implementation options you can use to display payment pages with Fire Open Payments.\n1. **Hosted Payment Pages:** fire.com hosts the payment pages - this option allows you to re-direct your customer to the hosted fire.com payment pages displaying the payment details confirmation, bank selection, consent and response pages.\n2. **Integrated Payment Pages:** You host the payments page yourself - this option allows you to have control of the UI and UX for displaying the payment details confirmation, bank selection and response pages. Once the response is received, fire.com can re-direct the payer back to your website.\n\n## Hosted Payment Pages Option\n![Image](https://fire.com/docs/images/fop-hosted-flow.png)\n\nThe payer is brought through 5 stages to complete the payment:\n1. **View Payment Details page:** The payer must first be clear on the amount of the payment, who they are paying and the reason for the payment.\n2. **Select Bank / Account Provider page:** The payer then selects their bank. Again this step is offered as part of the fire.com payment UI.\n3. **Consent page:**  The payer must provide consent to the PISP (fire.com) prior to authorising the payment. This is a regulatory requirement, this page must be hosted by fire.com.\n4. **Authenticate and Authorise Payment:** The payer will be redirected to their bank’s online site or mobile banking app. After authenticating, the details of the payment will be displayed, and the payer will authorise the payment.\n5. **Response page:** It is a regulatory requirement that the PISP (fire.com) display the results of the payment and provide the same information that would be provided if the payer had made the payment via their banking application. fire.com must display this page, before optionally redirecting the payer back to your website.\n\nTo implement the hosted Fire Open Payments option you need to do the following:\n1. You can create a new Fire Open Payment request either within Firework Online or via the API.\n2. Create your new API application with the appropriate permissions required in Firework Online, as outlined in the “Authentication” steps. The permissions needed are:\n    - “Create a Payment Request”\n    - “Get Payment Details”\n\n3. Use the Refresh Token, Client ID and Client Key to create an access token as outlined in the “Authentication” steps.\n4. On your website, create a “Pay by Bank” button alongside your other available payment methods, such as Cards and PayPal.\n5. After the user clicks on “Pay by Bank”, you need to create a new Fire Open Payment request as outlined in the “Create a Fire Open Payment” steps. The Create a Fire Open Payment request endpoint returns a unique code for the payment request.\n6. Create a URL using the code returned in this format: `https://payments.fire.com/{code}` and redirect your customer to this page.\n7. fire.com will host all the pages that the customer needs to review and authorise the payment. fire.com will will return the paymentUUID of the successful or failed transaction to the returnUrl that you supplied when creating the Fire Open Payment request. fire.com can also optionally send a “webhook” to your website notifying you of the transaction’s outcome.\n8. Once fire.com responds with the paymentUUID and/or the webhook to your website, you need to call the “Get Payment Details” endpoint to get the details of the transaction. This will let you know whether the transaction was successful or not. You can set up the “Payment Request Payment Authorised” webhook to notify you once the payment is authorised or cancelled.\n9. The funds will be received into your GBP or EUR account. Funding will typically be within 6 business hours.\n\nOnce the code is returned the payment can be viewed and paid by going to the following URL: `https://payments.fire.com/{code}`\n\nThis request creates a new Fire Open Payment Payment. A code is returned that can be shared to your customers as a URL by any channel you wish.\nYou will need to enable the `PERM_BUSINESS_POST_PAYMENT_REQUEST` permission to use this endpoint.\n',
      operationId: 'newPaymentRequest',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'code?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
                    )
                    .describe(
                      'The code for this request. Create a URL in this format: `https://payments.fire.com/{code}` and share to your customers.\n',
                    ),
                  'type?': type("'OTHER'").describe(
                    'The type of Fire Open Payment that was created.',
                  ),
                }),
              ),
            },
          },
          description: 'Payment Request created successfully',
        },
      },
      summary: 'Create a Fire Open Payment request',
      tags: ['Open Banking'],
    }),
    validator(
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
    describeRoute({
      description:
        'Returns the details of a specific payment.\n\nAs the customer goes through the process of making the payment the status of the payment will change.\n\n* `AWAITING_AUTHORISATION` -This is the initial status of all your payments.\n* `AUTHORISED` - This is the status that your payment is set to after the customer has authorised the payment with their ASPSP / bank.\n* `AWAITING_MULTI_AUTHORISATION` - Some business accounts such as charities require dual authorisation.\n* `NOT_AUTHORISED` - Either your customer clicked on cancel or the payment was rejected by their ASPSP / bank.\n* `PENDING` - This is the status that your payment is set to after the customer has authorised the payment with their ASPSP / bank but the bank may want to carry out another check before funding the transaction.\n* `PAID` - Funds were received into your fire.com GBP or EUR account from your customer’s ASPSP / bank.\n\n\nYou will need to enable the `PERM_BUSINESS_GET_PAYMENT` permission to use this endpoint.\n',
      operationId: 'getPaymentDetails',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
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
                  'currency?': type({
                    'code?': type("'EUR' | 'GBP'").describe(
                      'The three letter code for the currency - either `EUR` or `GBP`.',
                    ),
                    'description?': type('string').describe('The name of the currency'),
                  }).describe('The currency.'),
                  'description?': type('string').describe(
                    'A public facing description of the request. This will be shown to the user when they tap or scan the request.',
                  ),
                  'expiry?': type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe(
                    'This is the expiry of the payment request. After this time, the payment cannot be paid.',
                  ),
                  'icanTo?': type('bigint | number.integer')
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
                  'myRef?': type('string').describe('An internal description of the request.'),
                  'orderDetails?': type({
                    'comment1?': type('string').describe(
                      'This is your own comment for the transaction.',
                    ),
                    'comment2?': type('string').describe(
                      'This is your own comment for the transaction.',
                    ),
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
                    'merchantNumber?': type('string').describe(
                      'Your Merchant Number (if applicable).',
                    ),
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
                  'paymentRequestCode?': type('string')
                    .narrow(
                      (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
                    )
                    .describe('The code that was returned when you created the payment request.'),
                  'paymentUuid?': type('string').describe('A unique id for the transaction.'),
                  'returnUrl?': type('string').describe(
                    'The merchant return URL where the customer will be re-directed to with the result of the transaction.',
                  ),
                  'status?': type(
                    "'AWAITING_AUTHORISATION' | 'AUTHORISED' | 'AWAITING_MULTI_AUTHORISATION' | 'NOT_AUTHORISED' | 'PAID' | 'REJECTED' | 'ACCEPTED' | 'RECEIVED'",
                  ).describe('The status of the transaction'),
                  'transactionType?': type("'REFUND_REQUEST' | 'PAYMENT'").describe(
                    'The type of payment request payment',
                  ),
                  'type?': type("'OTHER'").describe(
                    'The type of Fire Open Payment that was created',
                  ),
                  'webhookUrl?': type('string').describe(
                    'A URL to be called in the background with the details of the payment after the payment is complete',
                  ),
                }),
              ),
            },
          },
          description: 'The Payment Request details object',
        },
      },
      summary: 'Get Payment Details',
      tags: ['Open Banking'],
    }),
    validator(
      'param',
      type({ paymentUuid: type('string').describe('The unique id for the transaction.') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/user/:userId',
    describeRoute({
      description: 'You can retrieve the details of a specific fire.com user',
      operationId: 'getUser',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type({
                  'emailAddress?': type('string').describe('email address for user'),
                  'firstName?': type('string').describe('User first name'),
                  'id?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe('The User ID for this User'),
                  'lastName?': type('string').describe('User second name'),
                  'lastlogin?': type('string').describe('Timestamp on when user last logged in.'),
                  'mobileApplicationDetails?': type({
                    'OS?': type("'Android' | 'IOS' | 'OTHER'").describe(
                      'Operating system of device.',
                    ),
                    'businessUserId?': type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      )
                      .describe('Business user ID'),
                    'clientID?': type('string').describe('Client ID of user.'),
                    'deviceName?': type("'iPhone' | 'Android' | 'Other'").describe(
                      'type of device.',
                    ),
                    'deviceOSVersion?': type('string').describe('OS version for device.'),
                    'mobileApplicationId?': type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      )
                      .describe('Mobile application id for user.'),
                    'status?': type("'LIVE' | 'CLOSED' | 'LOCKED' | 'SMS_SENT'").describe(
                      'Status of user',
                    ),
                  }),
                  'mobileNumber?': type('string').describe('User mobile number'),
                  'role?': type("'ADMIN' | 'FULL_USER' | 'READ_ONLY' | 'CARD_ONLY'").describe(
                    'User role',
                  ),
                  'status?': type(
                    "'LIVE' | 'CLOSED' | 'FROZEN' | 'INVITE_SENT' | 'SMS_CODE_SENT'",
                  ).describe('Status of user'),
                  'userCvl?': type('string').describe(
                    'Users Cvl type ID (shows up when status is LIVE)',
                  ),
                }),
              ),
            },
          },
          description: 'Unique information about a User.',
        },
      },
      summary: 'Returns details of a specific fire.com user.',
      tags: ['Users'],
    }),
    validator(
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
  .get(
    '/v1/users',
    describeRoute({
      description: 'You can retrieve the details of all fire.com users on your acount.',
      operationId: 'getUsers',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                type(
                  type({
                    'emailAddress?': type('string').describe('email address for user'),
                    'firstName?': type('string').describe('User first name'),
                    'id?': type('bigint | number.integer')
                      .or(/^-?\d+$/)
                      .pipe((data) => BigInt(data))
                      .narrow(
                        (data, ctx) =>
                          (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                          ctx.mustBe('an int64'),
                      )
                      .describe('The User ID for this User'),
                    'lastName?': type('string').describe('User second name'),
                    'lastlogin?': type('string').describe('Timestamp on when user last logged in.'),
                    'mobileApplicationDetails?': type({
                      'OS?': type("'Android' | 'IOS' | 'OTHER'").describe(
                        'Operating system of device.',
                      ),
                      'businessUserId?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('Business user ID'),
                      'clientID?': type('string').describe('Client ID of user.'),
                      'deviceName?': type("'iPhone' | 'Android' | 'Other'").describe(
                        'type of device.',
                      ),
                      'deviceOSVersion?': type('string').describe('OS version for device.'),
                      'mobileApplicationId?': type('bigint | number.integer')
                        .or(/^-?\d+$/)
                        .pipe((data) => BigInt(data))
                        .narrow(
                          (data, ctx) =>
                            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                            ctx.mustBe('an int64'),
                        )
                        .describe('Mobile application id for user.'),
                      'status?': type("'LIVE' | 'CLOSED' | 'LOCKED' | 'SMS_SENT'").describe(
                        'Status of user',
                      ),
                    }),
                    'mobileNumber?': type('string').describe('User mobile number'),
                    'role?': type("'ADMIN' | 'FULL_USER' | 'READ_ONLY' | 'CARD_ONLY'").describe(
                      'User role',
                    ),
                    'status?': type(
                      "'LIVE' | 'CLOSED' | 'FROZEN' | 'INVITE_SENT' | 'SMS_CODE_SENT'",
                    ).describe('Status of user'),
                    'userCvl?': type('string').describe(
                      'Users Cvl type ID (shows up when status is LIVE)',
                    ),
                  }),
                ).array(),
              ),
            },
          },
          description: 'List of all Users.',
        },
      },
      summary: 'Returns list of all users on your fire.com account',
      tags: ['Users'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
