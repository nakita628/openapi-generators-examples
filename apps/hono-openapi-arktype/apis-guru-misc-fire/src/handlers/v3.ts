import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

export const v3Handler = new Hono().get(
  '/v3/accounts/:ican/transactions',
  describeRoute({
    description:
      'Retrieve a list of transactions against an account. Initially, use the optional `limit`, `dateRangeFrom` and `dateRangeTo` query params to limit your query, then use the embedded `next` or `prev` links in the response to get newer or older pages.\n',
    operationId: 'getTransactionsByIdv3',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              type({
                'content?': type(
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
                      'mandateReference?': type('string').describe('the reference of the mandate'),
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
                                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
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
                                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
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
                                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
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
                      .describe('Details of the related third party involved in the transaction.'),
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
                'links?': type(
                  type({
                    'href?': type('string').describe(
                      'https://api.fire.com/business/v3/accounts/1/transactions?startAfter=eyJpY2F',
                    ),
                    'rel?': type('string').describe(
                      'The relationship of this link to the current object - self, next, prev page.',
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
    summary: 'List transactions for an account (v3)',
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
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The number of records to return. Defaults to 10 - max is 200.'),
      'dateRangeFrom?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('A millisecond epoch time specifying the date range start date.'),
      'dateRangeTo?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('A millisecond epoch time specifying the date range end date.'),
      'startAfter?': type('string').describe(
        'A pointer to the position in the resultset to start from. Used when paging through results using the linked pages.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
