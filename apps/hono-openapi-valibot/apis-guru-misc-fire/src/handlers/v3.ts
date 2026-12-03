import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
              v.partial(
                v.object({
                  content: v.array(
                    v.partial(
                      v.object({
                        amountAfterCharges: v.pipe(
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
                            'Net amount lodged or taken from the account after fees and charges were applied.',
                          ),
                          v.metadata({ examples: [5000] }),
                        ),
                        amountBeforeCharges: v.pipe(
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
                            'Amount of the transaction before the fees and taxes were applied.',
                          ),
                          v.metadata({ examples: [5000] }),
                        ),
                        balance: v.pipe(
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
                            'the balance of the account (in minor currency units - pence, cent etc. 434050 == 4,340.50 GBP for a GBP account).',
                          ),
                          v.metadata({ examples: [8500] }),
                        ),
                        batchItemDetails: v.pipe(
                          v.partial(
                            v.object({
                              batchItemPublicUuid: v.pipe(
                                v.string(),
                                v.description('The UUID for this item in the batch.'),
                                v.metadata({ examples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'] }),
                              ),
                              batchName: v.pipe(
                                v.string(),
                                v.description(
                                  'The optional name given to the batch at creation time.',
                                ),
                                v.metadata({ examples: ['Payroll 2022-11'] }),
                              ),
                              batchPublicUuid: v.pipe(
                                v.string(),
                                v.description('The UUID for this batch.'),
                                v.metadata({ examples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'] }),
                              ),
                              jobNumber: v.pipe(
                                v.string(),
                                v.description(
                                  'The optional job number given to the batch to link it to your own system.',
                                ),
                                v.metadata({ examples: ['2018-01-PR'] }),
                              ),
                            }),
                          ),
                          v.description(
                            'Details of the batch run if this transaction was part of a batch.',
                          ),
                        ),
                        card: v.pipe(
                          v.partial(
                            v.object({
                              alias: v.string(),
                              cardId: v.pipe(
                                v.union([
                                  v.bigint(),
                                  v.pipe(v.number(), v.integer()),
                                  v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                ]),
                                v.transform((input) => BigInt(input)),
                                v.minValue(-9223372036854775808n),
                                v.maxValue(9223372036854775807n),
                              ),
                              embossBusinessName: v.string(),
                              embossCardName: v.string(),
                              expiryDate: v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              maskedPan: v.string(),
                              provider: v.string(),
                            }),
                          ),
                          v.description('Details of the card used (if applicable)'),
                        ),
                        currency: v.pipe(
                          v.partial(
                            v.object({
                              code: v.pipe(
                                v.picklist(['EUR', 'GBP']),
                                v.description(
                                  'The three letter code for the currency - either `EUR` or `GBP`.',
                                ),
                              ),
                              description: v.pipe(
                                v.string(),
                                v.description('The name of the currency'),
                                v.metadata({ examples: ['Euro'] }),
                              ),
                            }),
                          ),
                          v.description('The currency.'),
                        ),
                        date: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description('Date of the transaction'),
                          v.metadata({ examples: ['2021-04-13T11:06:32.437Z'] }),
                        ),
                        dateAcknowledged: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.metadata({ examples: ['2021-04-13T11:06:32.437Z'] }),
                        ),
                        directDebitDetails: v.pipe(
                          v.partial(
                            v.object({
                              directDebitReference: v.pipe(
                                v.string(),
                                v.description('The direct debit reference.'),
                                v.metadata({ examples: ['VODA-ABC453-1'] }),
                              ),
                              directDebitUuid: v.pipe(
                                v.string(),
                                v.description('The UUID for the direct debit payment'),
                                v.metadata({ examples: ['42de0705-e3f1-44fa-8c41-79973eb80eb2'] }),
                              ),
                              mandateReference: v.pipe(
                                v.string(),
                                v.description('the reference of the mandate'),
                                v.metadata({ examples: ['CRZ-102190123'] }),
                              ),
                              mandateUUid: v.pipe(
                                v.string(),
                                v.description('The UUID for the mandate'),
                                v.metadata({ examples: ['f171b143-e3eb-47de-85a6-1c1f1108c701'] }),
                              ),
                              mandateUuid: v.pipe(
                                v.string(),
                                v.description('The UUID for the mandate'),
                                v.metadata({ examples: ['28d627c3-1889-44c8-ae59-6f6b20239260'] }),
                              ),
                              originatorAlias: v.pipe(
                                v.string(),
                                v.description(
                                  'The Alias of the party who sets up the direct debit.',
                                ),
                                v.metadata({ examples: ['Three'] }),
                              ),
                              originatorLogoUrlLarge: v.pipe(
                                v.string(),
                                v.description(
                                  'URL pointing to a large version of the Originator Logo (if available)',
                                ),
                                v.metadata({
                                  examples: [
                                    'https://s3-eu-west-1.amazonaws.com/live-fire-assets/prod/49dc9a01-8261-4d98-bebf-c3842c2d3c5d-small.png',
                                  ],
                                }),
                              ),
                              originatorLogoUrlSmall: v.pipe(
                                v.string(),
                                v.description(
                                  'URL pointing to a small version of the Originator Logo (if available)',
                                ),
                                v.metadata({
                                  examples: [
                                    'https://s3-eu-west-1.amazonaws.com/live-fire-assets/prod/49dc9a01-8261-4d98-bebf-c3842c2d3c5d-small.png',
                                  ],
                                }),
                              ),
                              originatorName: v.pipe(
                                v.string(),
                                v.description(
                                  'The creator of the party who sets up the direct debit.',
                                ),
                                v.metadata({ examples: ['Vodafone PLC'] }),
                              ),
                              originatorReference: v.pipe(
                                v.string(),
                                v.description('Set by party who sets up the direct debit.'),
                                v.metadata({ examples: ['VODA-123456'] }),
                              ),
                            }),
                          ),
                          v.description('Details of the direct debit (if applicable)'),
                        ),
                        eventUuid: v.pipe(
                          v.string(),
                          v.description('An internal Fire reference for the transaction (UUID)'),
                          v.metadata({ examples: ['42de0705-e3f1-44fa-8c41-79973eb80eb2'] }),
                        ),
                        feeAmount: v.pipe(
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
                          v.description('The amount of the fee, if any.'),
                          v.metadata({ examples: [0] }),
                        ),
                        fxTradeDetails: v.pipe(
                          v.partial(
                            v.object({
                              buyAmount: v.pipe(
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
                                v.description('amount of buyCurrency being bought'),
                                v.metadata({ examples: [359] }),
                              ),
                              buyCurrency: v.pipe(
                                v.string(),
                                v.description('currency which is being bought'),
                                v.metadata({ examples: ['GBP'] }),
                              ),
                              fixedSide: v.pipe(
                                v.string(),
                                v.description('type of trade - BUY or SELL'),
                                v.metadata({ examples: ['SELL'] }),
                              ),
                              provider: v.pipe(
                                v.string(),
                                v.description('The FX provider used to make the trade.'),
                                v.metadata({ examples: ['TCC'] }),
                              ),
                              rate4d: v.pipe(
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
                                v.description('exchange rate'),
                                v.metadata({ examples: [7180] }),
                              ),
                              sellAmount: v.pipe(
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
                                v.description('amount of sellCurrency being sold'),
                                v.metadata({ examples: [500] }),
                              ),
                              sellCurrency: v.pipe(
                                v.string(),
                                v.description('currency which is being sold'),
                                v.metadata({ examples: ['EUR'] }),
                              ),
                            }),
                          ),
                          v.description('Details of the FX trade (if applicable)'),
                        ),
                        ican: v.pipe(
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
                            'identifier for the fire.com account (assigned by fire.com) This field is only used in the condensed version.',
                          ),
                          v.metadata({ examples: [1951] }),
                        ),
                        myRef: v.pipe(
                          v.string(),
                          v.description('The comment/reference on the transaction'),
                          v.metadata({ examples: ['Transfer to main account'] }),
                        ),
                        paymentRequestPublicCode: v.pipe(
                          v.string(),
                          v.description(
                            '(FOP payments only) The FOP Payment Code that was used to make this payment.',
                          ),
                          v.metadata({ examples: ['1abcdefg'] }),
                        ),
                        proprietarySchemeDetails: v.pipe(
                          v.array(
                            v.partial(
                              v.object({
                                data: v.pipe(
                                  v.string(),
                                  v.description(
                                    'the scheme proprietary data - key pairs separated by | and key/values separated by ^',
                                  ),
                                  v.metadata({
                                    examples: [
                                      'remittanceInfoUnstructured^FIRE440286865OD1|instructionId^O223151336499079',
                                    ],
                                  }),
                                ),
                                type: v.pipe(
                                  v.string(),
                                  v.description(
                                    'the type of proprietary scheme - SCT for SEPA, FPS for Faster Payments etc.',
                                  ),
                                  v.metadata({ examples: ['SCT'] }),
                                ),
                              }),
                            ),
                          ),
                          v.description(
                            'Extra details about the transaction based on the scheme used to make the payment.',
                          ),
                        ),
                        refId: v.pipe(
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
                          v.description('The id of the transaction.'),
                          v.metadata({ examples: [26774] }),
                        ),
                        relatedParty: v.pipe(
                          v.union([
                            v.partial(
                              v.object({
                                account: v.partial(
                                  v.object({
                                    accountNumber: v.pipe(
                                      v.string(),
                                      v.description('the Account Number of the account.'),
                                      v.metadata({ examples: ['11111111'] }),
                                    ),
                                    alias: v.pipe(
                                      v.string(),
                                      v.description(
                                        'the name the user gives to the account to help them identify it.',
                                      ),
                                      v.metadata({ examples: ['Main Account'] }),
                                    ),
                                    bic: v.pipe(
                                      v.string(),
                                      v.description(
                                        'the BIC of the account (provided if currency is EUR).',
                                      ),
                                      v.metadata({ examples: ['CPAYIE2D'] }),
                                    ),
                                    iban: v.pipe(
                                      v.string(),
                                      v.description(
                                        'the IBAN of the account (provided if currency is EUR).',
                                      ),
                                      v.metadata({ examples: ['IE54CPAY99119911111111'] }),
                                    ),
                                    id: v.pipe(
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
                                        'identifier for the fire.com account (assigned by fire.com)',
                                      ),
                                      v.metadata({ examples: [42] }),
                                    ),
                                    nsc: v.pipe(
                                      v.string(),
                                      v.description('the Sort Code of the account.'),
                                      v.metadata({ examples: ['232221'] }),
                                    ),
                                  }),
                                ),
                                type: v.literal('FIRE_ACCOUNT'),
                              }),
                            ),
                            v.partial(
                              v.object({
                                account: v.partial(
                                  v.object({
                                    accountNumber: v.pipe(
                                      v.string(),
                                      v.description('the Account Number of the account.'),
                                      v.metadata({ examples: ['11111111'] }),
                                    ),
                                    alias: v.pipe(
                                      v.string(),
                                      v.description(
                                        'the name the user gives to the account to help them identify it.',
                                      ),
                                      v.metadata({ examples: ['Main Account'] }),
                                    ),
                                    bic: v.pipe(
                                      v.string(),
                                      v.description(
                                        'the BIC of the account (provided if currency is EUR).',
                                      ),
                                      v.metadata({ examples: ['CPAYIE2D'] }),
                                    ),
                                    iban: v.pipe(
                                      v.string(),
                                      v.description(
                                        'the IBAN of the account (provided if currency is EUR).',
                                      ),
                                      v.metadata({ examples: ['IE54CPAY99119911111111'] }),
                                    ),
                                    id: v.pipe(
                                      v.union([
                                        v.bigint(),
                                        v.pipe(v.number(), v.integer()),
                                        v.pipe(v.string(), v.regex(/^-?\d+$/)),
                                      ]),
                                      v.transform((input) => BigInt(input)),
                                      v.minValue(-9223372036854775808n),
                                      v.maxValue(9223372036854775807n),
                                    ),
                                    nsc: v.pipe(
                                      v.string(),
                                      v.description('the Sort Code of the account.'),
                                      v.metadata({ examples: ['232221'] }),
                                    ),
                                  }),
                                ),
                                type: v.literal('EXTERNAL_ACCOUNT'),
                              }),
                            ),
                            v.partial(
                              v.object({
                                account: v.partial(
                                  v.object({
                                    accountNumber: v.pipe(
                                      v.string(),
                                      v.description(
                                        'The account number of the Withdrawl account in reference',
                                      ),
                                      v.metadata({ examples: ['00000000'] }),
                                    ),
                                    alias: v.pipe(
                                      v.string(),
                                      v.description(
                                        'The Alias name of the Withdrawl account in reference',
                                      ),
                                      v.metadata({ examples: ['Smyth and Co.'] }),
                                    ),
                                    bic: v.pipe(
                                      v.string(),
                                      v.description(
                                        'The BIC of the Withdrawl account in reference',
                                      ),
                                      v.metadata({ examples: ['CPAYIE2D'] }),
                                    ),
                                    iban: v.pipe(
                                      v.string(),
                                      v.description(
                                        'The BIC of the Withdrawl account in reference',
                                      ),
                                      v.metadata({ examples: ['IE76CPAY99119900000000'] }),
                                    ),
                                    id: v.pipe(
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
                                        'The ID number of the Withdrawl account in reference',
                                      ),
                                      v.metadata({ examples: [123] }),
                                    ),
                                    nsc: v.pipe(
                                      v.string(),
                                      v.description(
                                        '(Conditional) Provide this field if using Mode 2 and the payee account is in GBP.',
                                      ),
                                      v.metadata({ examples: ['991199'] }),
                                    ),
                                  }),
                                ),
                                type: v.literal('WITHDRAWAL_ACCOUNT'),
                              }),
                            ),
                            v.partial(
                              v.object({
                                cardMerchant: v.partial(
                                  v.object({
                                    acquirerIdDe32: v.pipe(
                                      v.string(),
                                      v.metadata({ examples: [6011329] }),
                                    ),
                                    additionalAmtDe54: v.string(),
                                    additionalDataDe124: v.string(),
                                    additionalDataDe48: v.pipe(
                                      v.string(),
                                      v.metadata({ examples: ['010X610500000'] }),
                                    ),
                                    authCodeDe38: v.pipe(
                                      v.string(),
                                      v.metadata({ examples: ['177449'] }),
                                    ),
                                    authorisedByGps: v.pipe(
                                      v.string(),
                                      v.metadata({ examples: ['N'] }),
                                    ),
                                    avsResult: v.pipe(v.string(), v.metadata({ examples: ['N'] })),
                                    billAmt: v.pipe(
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
                                      v.metadata({ examples: [-1000] }),
                                    ),
                                    billCcy: v.pipe(v.string(), v.metadata({ examples: ['978'] })),
                                    expiryDate: v.string(),
                                    mccCode: v.pipe(v.string(), v.metadata({ examples: ['5521'] })),
                                    merchIdDe42: v.pipe(
                                      v.string(),
                                      v.metadata({ examples: [13152429] }),
                                    ),
                                    merchNameDe43: v.pipe(
                                      v.string(),
                                      v.metadata({ examples: ['ABC Coffee Shop'] }),
                                    ),
                                    mtId: v.pipe(v.string(), v.metadata({ examples: ['0100'] })),
                                    posDataDe22: v.pipe(
                                      v.string(),
                                      v.metadata({ examples: ['051'] }),
                                    ),
                                    posDataDe61: v.pipe(
                                      v.string(),
                                      v.metadata({ examples: [1000030037299999] }),
                                    ),
                                    posTermnlDe41: v.pipe(
                                      v.string(),
                                      v.metadata({ examples: ['80266721'] }),
                                    ),
                                    procCode: v.pipe(
                                      v.string(),
                                      v.metadata({ examples: ['000000'] }),
                                    ),
                                    recordDataDe120: v.string(),
                                    respCodeDe39: v.pipe(
                                      v.string(),
                                      v.metadata({ examples: ['00'] }),
                                    ),
                                    retRefNoDe37: v.pipe(
                                      v.string(),
                                      v.metadata({ examples: [10900006720] }),
                                    ),
                                    statusCode: v.pipe(
                                      v.string(),
                                      v.metadata({ examples: ['00'] }),
                                    ),
                                    token: v.pipe(
                                      v.string(),
                                      v.metadata({ examples: ['976307363'] }),
                                    ),
                                    txnAmt4d: v.pipe(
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
                                      v.metadata({ examples: [1000] }),
                                    ),
                                    txnCcy: v.pipe(v.string(), v.metadata({ examples: ['978'] })),
                                    txnCtry: v.pipe(v.string(), v.metadata({ examples: ['IRL'] })),
                                    txnDesc: v.pipe(
                                      v.string(),
                                      v.metadata({ examples: ['ABC Coffee Shop'] }),
                                    ),
                                    txnStatCode: v.pipe(
                                      v.string(),
                                      v.metadata({ examples: ['A'] }),
                                    ),
                                    txnType: v.pipe(v.string(), v.metadata({ examples: ['A'] })),
                                  }),
                                ),
                                type: v.picklist(['CARD_MERCHANT', 'CARD_ATM']),
                              }),
                            ),
                          ]),
                          v.description(
                            'Details of the related third party involved in the transaction.',
                          ),
                        ),
                        taxAmount: v.pipe(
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
                            'The amount of the tax, if any (e.g. Stamp duty for ATM transactions)',
                          ),
                          v.metadata({ examples: [0] }),
                        ),
                        txnId: v.pipe(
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
                            'The id of this side of the transaction (each transaction has two sides - a to and a from). This is used to get the details of the transaction.',
                          ),
                          v.metadata({ examples: [30157] }),
                        ),
                        type: v.pipe(
                          v.string(),
                          v.description(
                            'The type of the transaction:\n* `LODGEMENT` - Bank Transfer received\n* `PIS_LODGEMENT` - Fire Open Payments Lodgement received\n* `MANUAL_TRANSFER` - Manual Transfer to\n* `WITHDRAWAL` - Bank Transfer sent\n* `REVERSAL` - Credit Reversal\n* `DIRECT_DEBIT` - A direct debit.\n* `DIRECT_DEBIT_REPRESENTED` - A Direct Debit that was requested again after initially failing.\n* `DIRECT_DEBIT_REFUND` - A refund of a Direct debit.\n* `INTERNAL_TRANSFER_TO` - Internal Transfer sent (between two of my accounts of the same currency)\n* `INTERNAL_TRANSFER_FROM` - Internal Transfer received (between two of my accounts of the same currency)\n* `WITHDRAWAL_RETURNED` - Bank Transfer sent returned\n* `LODGEMENT_REVERSED` - Bank Transfer received returned\n* `FX_INTERNAL_TRANSFER_FROM` - FX Internal Transfer received (between two of my accounts of different currency)\n* `FX_INTERNAL_TRANSFER_TO` - FX Internal Transfer sent (between two of my accounts of different currency)\n* `CREATE_CARD` - The fee taken when a debit card is issued.\n* `ADD_ACCOUNT` - The fee taken when an account is created.\n* `CREATE_ADDITIONAL_USER` - The fee taken when an additional user is created.       \n* `CARD_POS_CONTACT_DEBIT` - Card used in store; read by magnetic stripe or pin\n* `CARD_POS_CONTACT_CREDIT` - Card used in store; read by magnetic stripe or pin\n* `CARD_POS_CONTACTLESS_DEBIT` - Card used in store; read by NFC\n* `CARD_POS_CONTACTLESS_CREDIT` - Card used in store; read by NFC\n* `CARD_ECOMMERCE_DEBIT` - Card used on the internet\n* `CARD_ECOMMERCE_CREDIT` - Card used on the internet\n* `CARD_ATM_DEBIT` - Card used in an ATM\n* `CARD_ATM_CREDIT` - Card used in an ATM\n* `CARD_INTERNATIONAL_POS_CONTACT_DEBIT` - Card used in store in non-processing currency; read by magnetic stripe or pin\n* `CARD_INTERNATIONAL_POS_CONTACT_CREDIT` - Card used in store in non-processing currency; read by magnetic stripe or pin\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT` - Card used in store in non-processing currency; read by NFC\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT` - Card used in store in non-processing currency; read by NFC\n* `CARD_INTERNATIONAL_ECOMMERCE_DEBIT\t` - Card used on the internet in non-processing currency\n* `CARD_INTERNATIONAL_ECOMMERCE_CREDIT` - Card used on the internet in non-processing currency\n* `CARD_INTERNATIONAL_ATM_DEBIT` - Card used in an ATM in non-processing currency\n* `CARD_INTERNATIONAL_ATM_CREDIT` - Card used in an ATM in non-processing currency\n* `CARD_POS_CONTACT_DEBIT_REVERSAL` - Card used in store; read by magnetic stripe or pin - reversed\n* `CARD_POS_CONTACT_CREDIT_REVERSAL` - Card used in store; read by magnetic stripe or pin - reversed\n* `CARD_POS_CONTACTLESS_DEBIT_REVERSAL` - Card used in store; read by NFC - reversed\n* `CARD_POS_CONTACTLESS_CREDIT_REVERSAL` - Card used in store; read by NFC - reversed\n* `CARD_ECOMMERCE_DEBIT_REVERSAL\t` - Card used on the internet - reversed\n* `CARD_ECOMMERCE_CREDIT_REVERSAL` - Card used on the internet - reversed\n* `CARD_ATM_DEBIT_REVERSAL` - Card used in an ATM - reversed\n* `CARD_ATM_CREDIT_REVERSAL` - Card used in an ATM - reversed\n* `CARD_INTERNATIONAL_POS_CONTACT_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by magnetic stripe or pin - reversed\n* `CARD_INTERNATIONAL_POS_CONTACT_CREDIT_REVERSAL` - Card used in store in non-processing currency; read by magnetic stripe or pin - reversed\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT_REVERSAL` - One or more of the transaction types above. This field can be repeated multiple times to allow for multiple transaction types.\n* `CARD_INTERNATIONAL_ECOMMERCE_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_ECOMMERCE_CREDIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_ATM_DEBIT_REVERSAL` - Card used on the internet in non-processing currency - reversed\n* `CARD_INTERNATIONAL_ATM_CREDIT_REVERSAL` - Card used on the internet in non-processing currency - reversed\n',
                          ),
                          v.metadata({ examples: ['WITHDRAWAL'] }),
                        ),
                        yourRef: v.pipe(
                          v.string(),
                          v.description(
                            'The comment/reference on the transaction that appears on the recipients statement. Only for withdrawals',
                          ),
                          v.metadata({ examples: ['From John Smith'] }),
                        ),
                      }),
                    ),
                  ),
                  links: v.array(
                    v.partial(
                      v.object({
                        href: v.pipe(
                          v.string(),
                          v.description(
                            'https://api.fire.com/business/v3/accounts/1/transactions?startAfter=eyJpY2F',
                          ),
                          v.metadata({ examples: ['The URL of the linked page'] }),
                        ),
                        rel: v.pipe(
                          v.string(),
                          v.description(
                            'The relationship of this link to the current object - self, next, prev page.',
                          ),
                          v.metadata({ examples: ['self'] }),
                        ),
                      }),
                    ),
                  ),
                }),
              ),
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
    v.object({
      ican: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The ican of the account to retrieve'),
      ),
    }),
  ),
  validator(
    'query',
    v.partial(
      v.object({
        limit: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('The number of records to return. Defaults to 10 - max is 200.'),
        ),
        dateRangeFrom: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('A millisecond epoch time specifying the date range start date.'),
        ),
        dateRangeTo: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('A millisecond epoch time specifying the date range end date.'),
        ),
        startAfter: v.pipe(
          v.string(),
          v.description(
            'A pointer to the position in the resultset to start from. Used when paging through results using the linked pages.',
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
