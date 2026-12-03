import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
              toStandardSchemaV1(
                Type.Object({
                  content: Type.Optional(
                    Type.Array(
                      Type.Object({
                        amountAfterCharges: Type.Optional(
                          Type.Integer({
                            description:
                              'Net amount lodged or taken from the account after fees and charges were applied.',
                            examples: [5000],
                          }),
                        ),
                        amountBeforeCharges: Type.Optional(
                          Type.Integer({
                            description:
                              'Amount of the transaction before the fees and taxes were applied.',
                            examples: [5000],
                          }),
                        ),
                        balance: Type.Optional(
                          Type.Integer({
                            description:
                              'the balance of the account (in minor currency units - pence, cent etc. 434050 == 4,340.50 GBP for a GBP account).',
                            examples: [8500],
                          }),
                        ),
                        batchItemDetails: Type.Optional(
                          Type.Object(
                            {
                              batchItemPublicUuid: Type.Optional(
                                Type.String({
                                  description: 'The UUID for this item in the batch.',
                                  examples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'],
                                }),
                              ),
                              batchName: Type.Optional(
                                Type.String({
                                  description:
                                    'The optional name given to the batch at creation time.',
                                  examples: ['Payroll 2022-11'],
                                }),
                              ),
                              batchPublicUuid: Type.Optional(
                                Type.String({
                                  description: 'The UUID for this batch.',
                                  examples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'],
                                }),
                              ),
                              jobNumber: Type.Optional(
                                Type.String({
                                  description:
                                    'The optional job number given to the batch to link it to your own system.',
                                  examples: ['2018-01-PR'],
                                }),
                              ),
                            },
                            {
                              description:
                                'Details of the batch run if this transaction was part of a batch.',
                            },
                          ),
                        ),
                        card: Type.Optional(
                          Type.Object(
                            {
                              alias: Type.Optional(Type.String()),
                              cardId: Type.Optional(Type.Integer()),
                              embossBusinessName: Type.Optional(Type.String()),
                              embossCardName: Type.Optional(Type.String()),
                              expiryDate: Type.Optional(Type.String({ format: 'date-time' })),
                              maskedPan: Type.Optional(Type.String()),
                              provider: Type.Optional(Type.String()),
                            },
                            { description: 'Details of the card used (if applicable)' },
                          ),
                        ),
                        currency: Type.Optional(
                          Type.Object(
                            {
                              code: Type.Optional(
                                Type.Union([Type.Literal('EUR'), Type.Literal('GBP')], {
                                  description:
                                    'The three letter code for the currency - either `EUR` or `GBP`.',
                                }),
                              ),
                              description: Type.Optional(
                                Type.String({
                                  description: 'The name of the currency',
                                  examples: ['Euro'],
                                }),
                              ),
                            },
                            { description: 'The currency.' },
                          ),
                        ),
                        date: Type.Optional(
                          Type.String({
                            format: 'date-time',
                            description: 'Date of the transaction',
                            examples: ['2021-04-13T11:06:32.437Z'],
                          }),
                        ),
                        dateAcknowledged: Type.Optional(
                          Type.String({
                            format: 'date-time',
                            examples: ['2021-04-13T11:06:32.437Z'],
                          }),
                        ),
                        directDebitDetails: Type.Optional(
                          Type.Object(
                            {
                              directDebitReference: Type.Optional(
                                Type.String({
                                  description: 'The direct debit reference.',
                                  examples: ['VODA-ABC453-1'],
                                }),
                              ),
                              directDebitUuid: Type.Optional(
                                Type.String({
                                  description: 'The UUID for the direct debit payment',
                                  examples: ['42de0705-e3f1-44fa-8c41-79973eb80eb2'],
                                }),
                              ),
                              mandateReference: Type.Optional(
                                Type.String({
                                  description: 'the reference of the mandate',
                                  examples: ['CRZ-102190123'],
                                }),
                              ),
                              mandateUUid: Type.Optional(
                                Type.String({
                                  description: 'The UUID for the mandate',
                                  examples: ['f171b143-e3eb-47de-85a6-1c1f1108c701'],
                                }),
                              ),
                              mandateUuid: Type.Optional(
                                Type.String({
                                  description: 'The UUID for the mandate',
                                  examples: ['28d627c3-1889-44c8-ae59-6f6b20239260'],
                                }),
                              ),
                              originatorAlias: Type.Optional(
                                Type.String({
                                  description:
                                    'The Alias of the party who sets up the direct debit.',
                                  examples: ['Three'],
                                }),
                              ),
                              originatorLogoUrlLarge: Type.Optional(
                                Type.String({
                                  description:
                                    'URL pointing to a large version of the Originator Logo (if available)',
                                  examples: [
                                    'https://s3-eu-west-1.amazonaws.com/live-fire-assets/prod/49dc9a01-8261-4d98-bebf-c3842c2d3c5d-small.png',
                                  ],
                                }),
                              ),
                              originatorLogoUrlSmall: Type.Optional(
                                Type.String({
                                  description:
                                    'URL pointing to a small version of the Originator Logo (if available)',
                                  examples: [
                                    'https://s3-eu-west-1.amazonaws.com/live-fire-assets/prod/49dc9a01-8261-4d98-bebf-c3842c2d3c5d-small.png',
                                  ],
                                }),
                              ),
                              originatorName: Type.Optional(
                                Type.String({
                                  description:
                                    'The creator of the party who sets up the direct debit.',
                                  examples: ['Vodafone PLC'],
                                }),
                              ),
                              originatorReference: Type.Optional(
                                Type.String({
                                  description: 'Set by party who sets up the direct debit.',
                                  examples: ['VODA-123456'],
                                }),
                              ),
                            },
                            { description: 'Details of the direct debit (if applicable)' },
                          ),
                        ),
                        eventUuid: Type.Optional(
                          Type.String({
                            description: 'An internal Fire reference for the transaction (UUID)',
                            examples: ['42de0705-e3f1-44fa-8c41-79973eb80eb2'],
                          }),
                        ),
                        feeAmount: Type.Optional(
                          Type.Integer({
                            description: 'The amount of the fee, if any.',
                            examples: [0],
                          }),
                        ),
                        fxTradeDetails: Type.Optional(
                          Type.Object(
                            {
                              buyAmount: Type.Optional(
                                Type.Integer({
                                  description: 'amount of buyCurrency being bought',
                                  examples: [359],
                                }),
                              ),
                              buyCurrency: Type.Optional(
                                Type.String({
                                  description: 'currency which is being bought',
                                  examples: ['GBP'],
                                }),
                              ),
                              fixedSide: Type.Optional(
                                Type.String({
                                  description: 'type of trade - BUY or SELL',
                                  examples: ['SELL'],
                                }),
                              ),
                              provider: Type.Optional(
                                Type.String({
                                  description: 'The FX provider used to make the trade.',
                                  examples: ['TCC'],
                                }),
                              ),
                              rate4d: Type.Optional(
                                Type.Integer({ description: 'exchange rate', examples: [7180] }),
                              ),
                              sellAmount: Type.Optional(
                                Type.Integer({
                                  description: 'amount of sellCurrency being sold',
                                  examples: [500],
                                }),
                              ),
                              sellCurrency: Type.Optional(
                                Type.String({
                                  description: 'currency which is being sold',
                                  examples: ['EUR'],
                                }),
                              ),
                            },
                            { description: 'Details of the FX trade (if applicable)' },
                          ),
                        ),
                        ican: Type.Optional(
                          Type.Integer({
                            description:
                              'identifier for the fire.com account (assigned by fire.com) This field is only used in the condensed version.',
                            examples: [1951],
                          }),
                        ),
                        myRef: Type.Optional(
                          Type.String({
                            description: 'The comment/reference on the transaction',
                            examples: ['Transfer to main account'],
                          }),
                        ),
                        paymentRequestPublicCode: Type.Optional(
                          Type.String({
                            description:
                              '(FOP payments only) The FOP Payment Code that was used to make this payment.',
                            examples: ['1abcdefg'],
                          }),
                        ),
                        proprietarySchemeDetails: Type.Optional(
                          Type.Array(
                            Type.Object({
                              data: Type.Optional(
                                Type.String({
                                  description:
                                    'the scheme proprietary data - key pairs separated by | and key/values separated by ^',
                                  examples: [
                                    'remittanceInfoUnstructured^FIRE440286865OD1|instructionId^O223151336499079',
                                  ],
                                }),
                              ),
                              type: Type.Optional(
                                Type.String({
                                  description:
                                    'the type of proprietary scheme - SCT for SEPA, FPS for Faster Payments etc.',
                                  examples: ['SCT'],
                                }),
                              ),
                            }),
                            {
                              description:
                                'Extra details about the transaction based on the scheme used to make the payment.',
                            },
                          ),
                        ),
                        refId: Type.Optional(
                          Type.Integer({
                            description: 'The id of the transaction.',
                            examples: [26774],
                          }),
                        ),
                        relatedParty: Type.Optional(
                          Type.Union(
                            [
                              Type.Object({
                                account: Type.Optional(
                                  Type.Object({
                                    accountNumber: Type.Optional(
                                      Type.String({
                                        description: 'the Account Number of the account.',
                                        examples: ['11111111'],
                                      }),
                                    ),
                                    alias: Type.Optional(
                                      Type.String({
                                        description:
                                          'the name the user gives to the account to help them identify it.',
                                        examples: ['Main Account'],
                                      }),
                                    ),
                                    bic: Type.Optional(
                                      Type.String({
                                        description:
                                          'the BIC of the account (provided if currency is EUR).',
                                        examples: ['CPAYIE2D'],
                                      }),
                                    ),
                                    iban: Type.Optional(
                                      Type.String({
                                        description:
                                          'the IBAN of the account (provided if currency is EUR).',
                                        examples: ['IE54CPAY99119911111111'],
                                      }),
                                    ),
                                    id: Type.Optional(
                                      Type.Integer({
                                        description:
                                          'identifier for the fire.com account (assigned by fire.com)',
                                        examples: [42],
                                      }),
                                    ),
                                    nsc: Type.Optional(
                                      Type.String({
                                        description: 'the Sort Code of the account.',
                                        examples: ['232221'],
                                      }),
                                    ),
                                  }),
                                ),
                                type: Type.Optional(Type.Literal('FIRE_ACCOUNT')),
                              }),
                              Type.Object({
                                account: Type.Optional(
                                  Type.Object({
                                    accountNumber: Type.Optional(
                                      Type.String({
                                        description: 'the Account Number of the account.',
                                        examples: ['11111111'],
                                      }),
                                    ),
                                    alias: Type.Optional(
                                      Type.String({
                                        description:
                                          'the name the user gives to the account to help them identify it.',
                                        examples: ['Main Account'],
                                      }),
                                    ),
                                    bic: Type.Optional(
                                      Type.String({
                                        description:
                                          'the BIC of the account (provided if currency is EUR).',
                                        examples: ['CPAYIE2D'],
                                      }),
                                    ),
                                    iban: Type.Optional(
                                      Type.String({
                                        description:
                                          'the IBAN of the account (provided if currency is EUR).',
                                        examples: ['IE54CPAY99119911111111'],
                                      }),
                                    ),
                                    id: Type.Optional(Type.Integer()),
                                    nsc: Type.Optional(
                                      Type.String({
                                        description: 'the Sort Code of the account.',
                                        examples: ['232221'],
                                      }),
                                    ),
                                  }),
                                ),
                                type: Type.Optional(Type.Literal('EXTERNAL_ACCOUNT')),
                              }),
                              Type.Object({
                                account: Type.Optional(
                                  Type.Object({
                                    accountNumber: Type.Optional(
                                      Type.String({
                                        description:
                                          'The account number of the Withdrawl account in reference',
                                        examples: ['00000000'],
                                      }),
                                    ),
                                    alias: Type.Optional(
                                      Type.String({
                                        description:
                                          'The Alias name of the Withdrawl account in reference',
                                        examples: ['Smyth and Co.'],
                                      }),
                                    ),
                                    bic: Type.Optional(
                                      Type.String({
                                        description:
                                          'The BIC of the Withdrawl account in reference',
                                        examples: ['CPAYIE2D'],
                                      }),
                                    ),
                                    iban: Type.Optional(
                                      Type.String({
                                        description:
                                          'The BIC of the Withdrawl account in reference',
                                        examples: ['IE76CPAY99119900000000'],
                                      }),
                                    ),
                                    id: Type.Optional(
                                      Type.Integer({
                                        description:
                                          'The ID number of the Withdrawl account in reference',
                                        examples: [123],
                                      }),
                                    ),
                                    nsc: Type.Optional(
                                      Type.String({
                                        description:
                                          '(Conditional) Provide this field if using Mode 2 and the payee account is in GBP.',
                                        examples: ['991199'],
                                      }),
                                    ),
                                  }),
                                ),
                                type: Type.Optional(Type.Literal('WITHDRAWAL_ACCOUNT')),
                              }),
                              Type.Object({
                                cardMerchant: Type.Optional(
                                  Type.Object({
                                    acquirerIdDe32: Type.Optional(
                                      Type.String({ examples: [6011329] }),
                                    ),
                                    additionalAmtDe54: Type.Optional(Type.String()),
                                    additionalDataDe124: Type.Optional(Type.String()),
                                    additionalDataDe48: Type.Optional(
                                      Type.String({ examples: ['010X610500000'] }),
                                    ),
                                    authCodeDe38: Type.Optional(
                                      Type.String({ examples: ['177449'] }),
                                    ),
                                    authorisedByGps: Type.Optional(
                                      Type.String({ examples: ['N'] }),
                                    ),
                                    avsResult: Type.Optional(Type.String({ examples: ['N'] })),
                                    billAmt: Type.Optional(Type.Integer({ examples: [-1000] })),
                                    billCcy: Type.Optional(Type.String({ examples: ['978'] })),
                                    expiryDate: Type.Optional(Type.String()),
                                    mccCode: Type.Optional(Type.String({ examples: ['5521'] })),
                                    merchIdDe42: Type.Optional(
                                      Type.String({ examples: [13152429] }),
                                    ),
                                    merchNameDe43: Type.Optional(
                                      Type.String({ examples: ['ABC Coffee Shop'] }),
                                    ),
                                    mtId: Type.Optional(Type.String({ examples: ['0100'] })),
                                    posDataDe22: Type.Optional(Type.String({ examples: ['051'] })),
                                    posDataDe61: Type.Optional(
                                      Type.String({ examples: [1000030037299999] }),
                                    ),
                                    posTermnlDe41: Type.Optional(
                                      Type.String({ examples: ['80266721'] }),
                                    ),
                                    procCode: Type.Optional(Type.String({ examples: ['000000'] })),
                                    recordDataDe120: Type.Optional(Type.String()),
                                    respCodeDe39: Type.Optional(Type.String({ examples: ['00'] })),
                                    retRefNoDe37: Type.Optional(
                                      Type.String({ examples: [10900006720] }),
                                    ),
                                    statusCode: Type.Optional(Type.String({ examples: ['00'] })),
                                    token: Type.Optional(Type.String({ examples: ['976307363'] })),
                                    txnAmt4d: Type.Optional(Type.Integer({ examples: [1000] })),
                                    txnCcy: Type.Optional(Type.String({ examples: ['978'] })),
                                    txnCtry: Type.Optional(Type.String({ examples: ['IRL'] })),
                                    txnDesc: Type.Optional(
                                      Type.String({ examples: ['ABC Coffee Shop'] }),
                                    ),
                                    txnStatCode: Type.Optional(Type.String({ examples: ['A'] })),
                                    txnType: Type.Optional(Type.String({ examples: ['A'] })),
                                  }),
                                ),
                                type: Type.Optional(
                                  Type.Union([
                                    Type.Literal('CARD_MERCHANT'),
                                    Type.Literal('CARD_ATM'),
                                  ]),
                                ),
                              }),
                            ],
                            {
                              description:
                                'Details of the related third party involved in the transaction.',
                            },
                          ),
                        ),
                        taxAmount: Type.Optional(
                          Type.Integer({
                            description:
                              'The amount of the tax, if any (e.g. Stamp duty for ATM transactions)',
                            examples: [0],
                          }),
                        ),
                        txnId: Type.Optional(
                          Type.Integer({
                            description:
                              'The id of this side of the transaction (each transaction has two sides - a to and a from). This is used to get the details of the transaction.',
                            examples: [30157],
                          }),
                        ),
                        type: Type.Optional(
                          Type.String({
                            description:
                              'The type of the transaction:\n* `LODGEMENT` - Bank Transfer received\n* `PIS_LODGEMENT` - Fire Open Payments Lodgement received\n* `MANUAL_TRANSFER` - Manual Transfer to\n* `WITHDRAWAL` - Bank Transfer sent\n* `REVERSAL` - Credit Reversal\n* `DIRECT_DEBIT` - A direct debit.\n* `DIRECT_DEBIT_REPRESENTED` - A Direct Debit that was requested again after initially failing.\n* `DIRECT_DEBIT_REFUND` - A refund of a Direct debit.\n* `INTERNAL_TRANSFER_TO` - Internal Transfer sent (between two of my accounts of the same currency)\n* `INTERNAL_TRANSFER_FROM` - Internal Transfer received (between two of my accounts of the same currency)\n* `WITHDRAWAL_RETURNED` - Bank Transfer sent returned\n* `LODGEMENT_REVERSED` - Bank Transfer received returned\n* `FX_INTERNAL_TRANSFER_FROM` - FX Internal Transfer received (between two of my accounts of different currency)\n* `FX_INTERNAL_TRANSFER_TO` - FX Internal Transfer sent (between two of my accounts of different currency)\n* `CREATE_CARD` - The fee taken when a debit card is issued.\n* `ADD_ACCOUNT` - The fee taken when an account is created.\n* `CREATE_ADDITIONAL_USER` - The fee taken when an additional user is created.       \n* `CARD_POS_CONTACT_DEBIT` - Card used in store; read by magnetic stripe or pin\n* `CARD_POS_CONTACT_CREDIT` - Card used in store; read by magnetic stripe or pin\n* `CARD_POS_CONTACTLESS_DEBIT` - Card used in store; read by NFC\n* `CARD_POS_CONTACTLESS_CREDIT` - Card used in store; read by NFC\n* `CARD_ECOMMERCE_DEBIT` - Card used on the internet\n* `CARD_ECOMMERCE_CREDIT` - Card used on the internet\n* `CARD_ATM_DEBIT` - Card used in an ATM\n* `CARD_ATM_CREDIT` - Card used in an ATM\n* `CARD_INTERNATIONAL_POS_CONTACT_DEBIT` - Card used in store in non-processing currency; read by magnetic stripe or pin\n* `CARD_INTERNATIONAL_POS_CONTACT_CREDIT` - Card used in store in non-processing currency; read by magnetic stripe or pin\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT` - Card used in store in non-processing currency; read by NFC\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT` - Card used in store in non-processing currency; read by NFC\n* `CARD_INTERNATIONAL_ECOMMERCE_DEBIT\t` - Card used on the internet in non-processing currency\n* `CARD_INTERNATIONAL_ECOMMERCE_CREDIT` - Card used on the internet in non-processing currency\n* `CARD_INTERNATIONAL_ATM_DEBIT` - Card used in an ATM in non-processing currency\n* `CARD_INTERNATIONAL_ATM_CREDIT` - Card used in an ATM in non-processing currency\n* `CARD_POS_CONTACT_DEBIT_REVERSAL` - Card used in store; read by magnetic stripe or pin - reversed\n* `CARD_POS_CONTACT_CREDIT_REVERSAL` - Card used in store; read by magnetic stripe or pin - reversed\n* `CARD_POS_CONTACTLESS_DEBIT_REVERSAL` - Card used in store; read by NFC - reversed\n* `CARD_POS_CONTACTLESS_CREDIT_REVERSAL` - Card used in store; read by NFC - reversed\n* `CARD_ECOMMERCE_DEBIT_REVERSAL\t` - Card used on the internet - reversed\n* `CARD_ECOMMERCE_CREDIT_REVERSAL` - Card used on the internet - reversed\n* `CARD_ATM_DEBIT_REVERSAL` - Card used in an ATM - reversed\n* `CARD_ATM_CREDIT_REVERSAL` - Card used in an ATM - reversed\n* `CARD_INTERNATIONAL_POS_CONTACT_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by magnetic stripe or pin - reversed\n* `CARD_INTERNATIONAL_POS_CONTACT_CREDIT_REVERSAL` - Card used in store in non-processing currency; read by magnetic stripe or pin - reversed\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT_REVERSAL` - One or more of the transaction types above. This field can be repeated multiple times to allow for multiple transaction types.\n* `CARD_INTERNATIONAL_ECOMMERCE_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_ECOMMERCE_CREDIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_ATM_DEBIT_REVERSAL` - Card used on the internet in non-processing currency - reversed\n* `CARD_INTERNATIONAL_ATM_CREDIT_REVERSAL` - Card used on the internet in non-processing currency - reversed\n',
                            examples: ['WITHDRAWAL'],
                          }),
                        ),
                        yourRef: Type.Optional(
                          Type.String({
                            description:
                              'The comment/reference on the transaction that appears on the recipients statement. Only for withdrawals',
                            examples: ['From John Smith'],
                          }),
                        ),
                      }),
                    ),
                  ),
                  links: Type.Optional(
                    Type.Array(
                      Type.Object({
                        href: Type.Optional(
                          Type.String({
                            description:
                              'https://api.fire.com/business/v3/accounts/1/transactions?startAfter=eyJpY2F',
                            examples: ['The URL of the linked page'],
                          }),
                        ),
                        rel: Type.Optional(
                          Type.String({
                            description:
                              'The relationship of this link to the current object - self, next, prev page.',
                            examples: ['self'],
                          }),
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
    toStandardSchemaV1(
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
  ),
  validator(
    'query',
    toStandardSchemaV1(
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
        dateRangeFrom: Type.Optional(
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
        dateRangeTo: Type.Optional(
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
        startAfter: Type.Optional(
          Type.String({
            description:
              'A pointer to the position in the resultset to start from. Used when paging through results using the linked pages.',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
