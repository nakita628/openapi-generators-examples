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
                toStandardSchemaV1(
                  Type.Object({
                    accounts: Type.Optional(
                      Type.Array(
                        Type.Object({
                          balance: Type.Optional(
                            Type.Integer({
                              description:
                                'the balance of the account (in minor currency units - pence, cent etc. 434050 == 4,340.50 GBP for a GBP account).',
                              examples: [23950],
                            }),
                          ),
                          cbic: Type.Optional(
                            Type.String({
                              description: 'the BIC of the account (provided if currency is EUR).',
                              examples: ['CPAYIE2D'],
                            }),
                          ),
                          ccan: Type.Optional(
                            Type.String({
                              description: 'the Account Number of the account.',
                              examples: ['11111111'],
                            }),
                          ),
                          ciban: Type.Optional(
                            Type.String({
                              description: 'the IBAN of the account (provided if currency is EUR).',
                              examples: ['IE54CPAY99119911111111'],
                            }),
                          ),
                          cnsc: Type.Optional(
                            Type.String({
                              description: 'the Sort Code of the account.',
                              examples: ['232221'],
                            }),
                          ),
                          colour: Type.Optional(
                            Type.String({
                              description: 'Internal Use',
                              examples: ['ORANGE'],
                              deprecated: true,
                            }),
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
                          defaultAccount: Type.Optional(
                            Type.Boolean({
                              description:
                                'true if this is the default account for this currency. This will be the account that general fees are taken from (as opposed to per-transaction fees).',
                              examples: [true],
                            }),
                          ),
                          directDebitsAllowed: Type.Optional(
                            Type.Boolean({
                              description:
                                'Whether or not direct debits can be set up on this account.',
                              examples: [false],
                            }),
                          ),
                          fopOnly: Type.Optional(
                            Type.Boolean({
                              description:
                                'Indicates that this account is for collecting Fire Open Payments only. All other payments to this account will be returned.',
                              examples: [false],
                            }),
                          ),
                          ican: Type.Optional(
                            Type.Integer({
                              description:
                                'identifier for the fire.com account (assigned by fire.com)',
                              examples: [42],
                            }),
                          ),
                          name: Type.Optional(
                            Type.String({
                              description:
                                'the name the user gives to the account to help them identify it.',
                              examples: ['Main Account'],
                            }),
                          ),
                          status: Type.Optional(
                            Type.Union([Type.Literal('LIVE'), Type.Literal('BREXIT_MIGRATED')], {
                              description:
                                'Live accounts can be used as normal. Migrated accounts were used before Brexit and are read-only.',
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
                toStandardSchemaV1(
                  Type.Object({
                    balance: Type.Optional(
                      Type.Integer({
                        description:
                          'the balance of the account (in minor currency units - pence, cent etc. 434050 == 4,340.50 GBP for a GBP account).',
                        examples: [23950],
                      }),
                    ),
                    cbic: Type.Optional(
                      Type.String({
                        description: 'the BIC of the account (provided if currency is EUR).',
                        examples: ['CPAYIE2D'],
                      }),
                    ),
                    ccan: Type.Optional(
                      Type.String({
                        description: 'the Account Number of the account.',
                        examples: ['11111111'],
                      }),
                    ),
                    ciban: Type.Optional(
                      Type.String({
                        description: 'the IBAN of the account (provided if currency is EUR).',
                        examples: ['IE54CPAY99119911111111'],
                      }),
                    ),
                    cnsc: Type.Optional(
                      Type.String({
                        description: 'the Sort Code of the account.',
                        examples: ['232221'],
                      }),
                    ),
                    colour: Type.Optional(
                      Type.String({
                        description: 'Internal Use',
                        examples: ['ORANGE'],
                        deprecated: true,
                      }),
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
                    defaultAccount: Type.Optional(
                      Type.Boolean({
                        description:
                          'true if this is the default account for this currency. This will be the account that general fees are taken from (as opposed to per-transaction fees).',
                        examples: [true],
                      }),
                    ),
                    directDebitsAllowed: Type.Optional(
                      Type.Boolean({
                        description: 'Whether or not direct debits can be set up on this account.',
                        examples: [false],
                      }),
                    ),
                    fopOnly: Type.Optional(
                      Type.Boolean({
                        description:
                          'Indicates that this account is for collecting Fire Open Payments only. All other payments to this account will be returned.',
                        examples: [false],
                      }),
                    ),
                    ican: Type.Optional(
                      Type.Integer({
                        description: 'identifier for the fire.com account (assigned by fire.com)',
                        examples: [42],
                      }),
                    ),
                    name: Type.Optional(
                      Type.String({
                        description:
                          'the name the user gives to the account to help them identify it.',
                        examples: ['Main Account'],
                      }),
                    ),
                    status: Type.Optional(
                      Type.Union([Type.Literal('LIVE'), Type.Literal('BREXIT_MIGRATED')], {
                        description:
                          'Live accounts can be used as normal. Migrated accounts were used before Brexit and are read-only.',
                      }),
                    ),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          acceptFeesAndCharges: Type.Optional(
            Type.Boolean({
              description: 'a field to indicate you accept the fee for a new account',
            }),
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
                toStandardSchemaV1(
                  Type.Object({
                    balance: Type.Optional(
                      Type.Integer({
                        description:
                          'the balance of the account (in minor currency units - pence, cent etc. 434050 == 4,340.50 GBP for a GBP account).',
                        examples: [23950],
                      }),
                    ),
                    cbic: Type.Optional(
                      Type.String({
                        description: 'the BIC of the account (provided if currency is EUR).',
                        examples: ['CPAYIE2D'],
                      }),
                    ),
                    ccan: Type.Optional(
                      Type.String({
                        description: 'the Account Number of the account.',
                        examples: ['11111111'],
                      }),
                    ),
                    ciban: Type.Optional(
                      Type.String({
                        description: 'the IBAN of the account (provided if currency is EUR).',
                        examples: ['IE54CPAY99119911111111'],
                      }),
                    ),
                    cnsc: Type.Optional(
                      Type.String({
                        description: 'the Sort Code of the account.',
                        examples: ['232221'],
                      }),
                    ),
                    colour: Type.Optional(
                      Type.String({
                        description: 'Internal Use',
                        examples: ['ORANGE'],
                        deprecated: true,
                      }),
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
                    defaultAccount: Type.Optional(
                      Type.Boolean({
                        description:
                          'true if this is the default account for this currency. This will be the account that general fees are taken from (as opposed to per-transaction fees).',
                        examples: [true],
                      }),
                    ),
                    directDebitsAllowed: Type.Optional(
                      Type.Boolean({
                        description: 'Whether or not direct debits can be set up on this account.',
                        examples: [false],
                      }),
                    ),
                    fopOnly: Type.Optional(
                      Type.Boolean({
                        description:
                          'Indicates that this account is for collecting Fire Open Payments only. All other payments to this account will be returned.',
                        examples: [false],
                      }),
                    ),
                    ican: Type.Optional(
                      Type.Integer({
                        description: 'identifier for the fire.com account (assigned by fire.com)',
                        examples: [42],
                      }),
                    ),
                    name: Type.Optional(
                      Type.String({
                        description:
                          'the name the user gives to the account to help them identify it.',
                        examples: ['Main Account'],
                      }),
                    ),
                    status: Type.Optional(
                      Type.Union([Type.Literal('LIVE'), Type.Literal('BREXIT_MIGRATED')], {
                        description:
                          'Live accounts can be used as normal. Migrated accounts were used before Brexit and are read-only.',
                      }),
                    ),
                  }),
                ),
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
                toStandardSchemaV1(
                  Type.Object({
                    dateRangeTo: Type.Optional(
                      Type.Integer({
                        description: 'milisecond timestamp of date range to value.',
                        examples: [1547744156603],
                      }),
                    ),
                    total: Type.Optional(
                      Type.Integer({
                        description: 'The total number of card transactions in the list.',
                        examples: [1],
                      }),
                    ),
                    transactions: Type.Optional(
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
                                      posDataDe22: Type.Optional(
                                        Type.String({ examples: ['051'] }),
                                      ),
                                      posDataDe61: Type.Optional(
                                        Type.String({ examples: [1000030037299999] }),
                                      ),
                                      posTermnlDe41: Type.Optional(
                                        Type.String({ examples: ['80266721'] }),
                                      ),
                                      procCode: Type.Optional(
                                        Type.String({ examples: ['000000'] }),
                                      ),
                                      recordDataDe120: Type.Optional(Type.String()),
                                      respCodeDe39: Type.Optional(
                                        Type.String({ examples: ['00'] }),
                                      ),
                                      retRefNoDe37: Type.Optional(
                                        Type.String({ examples: [10900006720] }),
                                      ),
                                      statusCode: Type.Optional(Type.String({ examples: ['00'] })),
                                      token: Type.Optional(
                                        Type.String({ examples: ['976307363'] }),
                                      ),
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
                  }),
                ),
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
                toStandardSchemaV1(
                  Type.Object({
                    dateRangeTo: Type.Optional(
                      Type.Integer({
                        description: 'milisecond timestamp of date range to value.',
                        examples: [1547744156603],
                      }),
                    ),
                    total: Type.Optional(
                      Type.Integer({
                        description: 'The total number of card transactions in the list.',
                        examples: [1],
                      }),
                    ),
                    transactions: Type.Optional(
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
                                      posDataDe22: Type.Optional(
                                        Type.String({ examples: ['051'] }),
                                      ),
                                      posDataDe61: Type.Optional(
                                        Type.String({ examples: [1000030037299999] }),
                                      ),
                                      posTermnlDe41: Type.Optional(
                                        Type.String({ examples: ['80266721'] }),
                                      ),
                                      procCode: Type.Optional(
                                        Type.String({ examples: ['000000'] }),
                                      ),
                                      recordDataDe120: Type.Optional(Type.String()),
                                      respCodeDe39: Type.Optional(
                                        Type.String({ examples: ['00'] }),
                                      ),
                                      retRefNoDe37: Type.Optional(
                                        Type.String({ examples: [10900006720] }),
                                      ),
                                      statusCode: Type.Optional(Type.String({ examples: ['00'] })),
                                      token: Type.Optional(
                                        Type.String({ examples: ['976307363'] }),
                                      ),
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
                  }),
                ),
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
                toStandardSchemaV1(
                  Type.Object({
                    applicationId: Type.Optional(
                      Type.Integer({
                        description: 'The ID of the API Application',
                        examples: [45345],
                      }),
                    ),
                    clientId: Type.Optional(
                      Type.String({
                        description: 'The Client ID of the new API Application',
                        examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
                      }),
                    ),
                    clientKey: Type.Optional(
                      Type.String({
                        description: 'The Client Key of the new API Application',
                        examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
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
                    refreshToken: Type.Optional(
                      Type.String({
                        description: 'The Refresh Token of the new API Application',
                        examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
                      }),
                    ),
                  }),
                ),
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
      toStandardSchemaV1(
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
                toStandardSchemaV1(
                  Type.Object({
                    accessToken: Type.Optional(
                      Type.String({
                        description:
                          'The App Bearer Access Token you can use in further API calls.',
                        examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
                      }),
                    ),
                    apiApplicationId: Type.Optional(
                      Type.Integer({
                        description: 'The ID of the application you are using.',
                        examples: [433],
                      }),
                    ),
                    businessId: Type.Optional(
                      Type.Integer({
                        description: 'The business ID for the business.',
                        examples: [248],
                      }),
                    ),
                    expiry: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description: 'The expiry date and time for this token (ISO-8601).',
                        examples: ['2020-10-22T07:48:56.460Z'],
                      }),
                    ),
                    permissions: Type.Optional(
                      Type.Array(Type.String(), {
                        description:
                          'The permissions assigned to the Access Token as an array of strings. This provides information on what API access it is allowed. See the section on Scope below.',
                        examples: [
                          [
                            'PERM_BUSINESSES_GET_ACCOUNTS',
                            'PERM_BUSINESSES_GET_ACCOUNT_TRANSACTIONS',
                          ],
                        ],
                      }),
                    ),
                  }),
                ),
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
      toStandardSchemaV1(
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
                toStandardSchemaV1(
                  Type.Object({
                    aspsps: Type.Optional(
                      Type.Array(
                        Type.Object({
                          alias: Type.Optional(
                            Type.String({
                              description: 'The name of the ASPSP / bank.',
                              examples: ['Demo Bank'],
                            }),
                          ),
                          aspspUuid: Type.Optional(
                            Type.String({
                              description: 'The UUID associated with the ASPSP / bank.',
                              examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
                            }),
                          ),
                          country: Type.Optional(
                            Type.Object({
                              code: Type.Optional(
                                Type.String({
                                  description:
                                    'The 2-letter code for the country - e.g. `IE`, `GP`...',
                                  examples: ['GB'],
                                }),
                              ),
                              description: Type.Optional(
                                Type.String({
                                  description: 'The name of the country',
                                  examples: ['United Kingdom'],
                                }),
                              ),
                            }),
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
                          dateCreated: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description: 'The date the ASPSP / bank was created.',
                              examples: ['2019-08-22T07:48:56.460Z'],
                            }),
                          ),
                          lastUpdated: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description: 'The date the ASPSP / bank was last updated.',
                              examples: ['2019-08-22T07:48:56.460Z'],
                            }),
                          ),
                          logoUrl: Type.Optional(
                            Type.String({
                              description: "A link to the ASPSP / bank's logo in SVG format.",
                              examples: ['https://assets.fire.com/pisp/demo.svg'],
                            }),
                          ),
                        }),
                      ),
                    ),
                    total: Type.Optional(
                      Type.Integer({
                        description: 'The total number of ASPSPs in the list.',
                        examples: [10],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'A list of ASPSPs the customers can use to pay a payment.\n',
        },
      },
      summary: 'Get list of ASPSPs / Banks',
      tags: ['Open Banking'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ currency: Type.Optional(Type.String()) }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    items: Type.Optional(
                      Type.Array(
                        Type.Object({
                          amount: Type.Optional(
                            Type.Integer({
                              description: 'The amount of funds to send. In cent or pence',
                              examples: [10000],
                            }),
                          ),
                          amountAfterCharges: Type.Optional(
                            Type.Integer({
                              description:
                                'The amount of the transfer after fees and taxes. in pence or cent.',
                              examples: [10000],
                            }),
                          ),
                          batchItemUuid: Type.Optional(
                            Type.String({
                              description: 'A UUID for this item.',
                              examples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'],
                            }),
                          ),
                          dateCreated: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description:
                                'The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z',
                              examples: ['2021-04-04T10:48:53.540Z'],
                            }),
                          ),
                          feeAmount: Type.Optional(
                            Type.Integer({
                              description:
                                'The fee charged by fire.com for the payment. In pence or cent.',
                              examples: [0],
                            }),
                          ),
                          icanFrom: Type.Optional(
                            Type.Integer({
                              description: 'The Fire account ID of the source account.',
                              examples: [2150],
                            }),
                          ),
                          icanTo: Type.Optional(
                            Type.Integer({
                              description:
                                'The Fire account ID for the fire.com account the funds are sent to.',
                              examples: [1002],
                            }),
                          ),
                          lastUpdated: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description:
                                'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
                              examples: ['2021-04-04T10:48:53.540Z'],
                            }),
                          ),
                          ref: Type.Optional(
                            Type.String({
                              description: 'The reference on the transaction.',
                              examples: ['Testing a transfer via batch'],
                            }),
                          ),
                          refId: Type.Optional(
                            Type.Integer({
                              description:
                                'The ID of the resulting payment in your account. Can be used to retrieve the transaction using the https://api.fire.com/business/v1/accounts/{accountId}/transactions/{refId} endpoint.',
                              examples: [123782],
                            }),
                          ),
                          result: Type.Optional(
                            Type.Object(
                              {
                                code: Type.Optional(Type.Integer({ examples: [500001] })),
                                message: Type.Optional(Type.String({ examples: ['SUCCESS'] })),
                              },
                              { description: 'The outcome of the attempted transaction.' },
                            ),
                          ),
                          status: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('SUBMITTED'),
                                Type.Literal('REMOVED'),
                                Type.Literal('SUCCEEDED'),
                                Type.Literal('FAILED'),
                              ],
                              {
                                description: 'status of the batch if internal trasnfer',
                                examples: ['SUCCEEDED'],
                              },
                            ),
                          ),
                          taxAmount: Type.Optional(
                            Type.Integer({
                              description:
                                'Any taxes/duty collected by fire.com for this payments (e.g. stamp duty etc). In pence or cent.',
                              examples: [0],
                            }),
                          ),
                        }),
                      ),
                    ),
                    total: Type.Optional(
                      Type.Integer({
                        description: 'total number of batches returned',
                        examples: [1],
                      }),
                    ),
                  }),
                ),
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
      toStandardSchemaV1(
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
                toStandardSchemaV1(
                  Type.Object({
                    batchUuid: Type.Optional(
                      Type.String({
                        description: 'A UUID for this item.',
                        examples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'],
                      }),
                    ),
                  }),
                ),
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
      toStandardSchemaV1(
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
                toStandardSchemaV1(
                  Type.Object({
                    batchName: Type.Optional(
                      Type.String({
                        description: 'An optional name you give to the batch at creation time',
                        examples: ['January 2018 Payroll'],
                      }),
                    ),
                    batchUuid: Type.Optional(
                      Type.String({
                        description: 'A UUID for this item.',
                        examples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'],
                      }),
                    ),
                    callbackUrl: Type.Optional(
                      Type.String({
                        description:
                          'An optional POST URL that all events for this batch will be sent to.',
                        examples: ['https://my.webserver.com/cb/payroll'],
                      }),
                    ),
                    currency: Type.Optional(
                      Type.String({
                        description:
                          'All payments in the batch must be the same currency - either EUR or GBP',
                        examples: ['EUR'],
                      }),
                    ),
                    dateCreated: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description:
                          'The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z',
                        examples: ['2021-04-04T10:48:53.540Z'],
                      }),
                    ),
                    jobNumber: Type.Optional(
                      Type.String({
                        description:
                          'An optional job number you can give to the batch to help link it to your own system.',
                        examples: ['2018-01-PR'],
                      }),
                    ),
                    lastUpdated: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description:
                          'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
                        examples: ['2021-04-04T10:48:53.540Z'],
                      }),
                    ),
                    numberOfItemsFailed: Type.Optional(
                      Type.Integer({
                        description:
                          'Once processed, a count of the number of items that didn’t process successfully.',
                        examples: [0],
                      }),
                    ),
                    numberOfItemsSubmitted: Type.Optional(
                      Type.Integer({
                        description: 'A count of the number of items in the batch',
                        examples: [1],
                      }),
                    ),
                    numberOfItemsSucceeded: Type.Optional(
                      Type.Integer({
                        description:
                          'Once processed, a count of the number of items that processed successfully.',
                        examples: [1],
                      }),
                    ),
                    sourceName: Type.Optional(
                      Type.String({
                        description:
                          'A string describing where the batch originated - for instance the name of the API token that was used, or showing that the batch was automatically created by fire.com (in the case of a new payee batch).',
                        examples: ['Payment API'],
                      }),
                    ),
                    status: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('PENDING_APPROVAL'),
                          Type.Literal('REJECTED'),
                          Type.Literal('COMPLETE'),
                          Type.Literal('OPEN'),
                          Type.Literal('CANCELLED'),
                          Type.Literal('PENDING_PARENT_BATCH_APPROVAL'),
                          Type.Literal('READY_FOR_PROCESSING'),
                          Type.Literal('PROCESSING'),
                        ],
                        { description: 'status of the batch object', examples: ['COMPLETE'] },
                      ),
                    ),
                    type: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('INTERNAL_TRANSFER'),
                          Type.Literal('BANK_TRANSFER'),
                          Type.Literal('NEW_PAYEE'),
                        ],
                        { description: 'The type of the batch - can be one of the listed 3' },
                      ),
                    ),
                    valueOfItemsFailed: Type.Optional(
                      Type.Integer({
                        description:
                          'Once processed, a sum of the value of items that didn’t process successfully. Specified in pence or cent.',
                        examples: [0],
                      }),
                    ),
                    valueOfItemsSubmitted: Type.Optional(
                      Type.Integer({
                        description:
                          'A sum of the value of items in the batch. Specified in pence or cent.',
                        examples: [10000],
                      }),
                    ),
                    valueOfItemsSucceeded: Type.Optional(
                      Type.Integer({
                        description:
                          'Once processed, a sum of the value of items that processed successfully. Specified in pence or cent.',
                        examples: [10000],
                      }),
                    ),
                  }),
                ),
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          batchUuid: Type.String({
            description: 'The uuid of the batch.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          batchUuid: Type.String({
            description: 'The uuid of the batch.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          batchUuid: Type.String({
            description: 'The uuid of the batch.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    approvals: Type.Optional(
                      Type.Array(
                        Type.Object({
                          emailAddress: Type.Optional(
                            Type.String({
                              description: 'User email address',
                              examples: ['jane.doe@example.com'],
                            }),
                          ),
                          firstName: Type.Optional(Type.String({ examples: ['Jane'] })),
                          lastName: Type.Optional(Type.String({ examples: ['Doe'] })),
                          lastUpdated: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description:
                                'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
                              examples: ['2021-04-04T10:48:53.540Z'],
                            }),
                          ),
                          mobileNumber: Type.Optional(Type.String({ examples: [353871234567] })),
                          status: Type.Optional(Type.String({ examples: ['PENDING_APPROVAL'] })),
                          userId: Type.Optional(
                            Type.Integer({
                              description: 'User id assigned by fire.com',
                              examples: [3138],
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
          description: 'A list of approvers for this batch.',
        },
      },
      summary: 'List Approvers for a Batch',
      tags: ['Payment Batches'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          batchUuid: Type.String({
            description: 'The uuid of the batch.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    items: Type.Optional(
                      Type.Array(
                        Type.Object({
                          amount: Type.Optional(
                            Type.Integer({
                              description: 'The amount of funds to send. In cent or pence',
                              examples: [10000],
                            }),
                          ),
                          amountAfterCharges: Type.Optional(
                            Type.Integer({
                              description:
                                'The amount of the transfer after fees and taxes. in pence or cent.',
                              examples: [10000],
                            }),
                          ),
                          batchItemUuid: Type.Optional(
                            Type.String({
                              description: 'A UUID for this item.',
                              examples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'],
                            }),
                          ),
                          dateCreated: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description:
                                'The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z',
                              examples: ['2021-04-04T10:48:53.540Z'],
                            }),
                          ),
                          feeAmount: Type.Optional(
                            Type.Integer({
                              description:
                                'The fee charged by fire.com for the payment. In pence or cent.',
                              examples: [0],
                            }),
                          ),
                          icanFrom: Type.Optional(
                            Type.Integer({
                              description: 'The Fire account ID of the source account.',
                              examples: [2150],
                            }),
                          ),
                          icanTo: Type.Optional(
                            Type.Integer({
                              description:
                                'The Fire account ID for the fire.com account the funds are sent to.',
                              examples: [1002],
                            }),
                          ),
                          lastUpdated: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description:
                                'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
                              examples: ['2021-04-04T10:48:53.540Z'],
                            }),
                          ),
                          ref: Type.Optional(
                            Type.String({
                              description: 'The reference on the transaction.',
                              examples: ['Testing a transfer via batch'],
                            }),
                          ),
                          refId: Type.Optional(
                            Type.Integer({
                              description:
                                'The ID of the resulting payment in your account. Can be used to retrieve the transaction using the https://api.fire.com/business/v1/accounts/{accountId}/transactions/{refId} endpoint.',
                              examples: [123782],
                            }),
                          ),
                          result: Type.Optional(
                            Type.Object(
                              {
                                code: Type.Optional(Type.Integer({ examples: [500001] })),
                                message: Type.Optional(Type.String({ examples: ['SUCCESS'] })),
                              },
                              { description: 'The outcome of the attempted transaction.' },
                            ),
                          ),
                          status: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('SUBMITTED'),
                                Type.Literal('REMOVED'),
                                Type.Literal('SUCCEEDED'),
                                Type.Literal('FAILED'),
                              ],
                              {
                                description: 'status of the batch if internal trasnfer',
                                examples: ['SUCCEEDED'],
                              },
                            ),
                          ),
                          taxAmount: Type.Optional(
                            Type.Integer({
                              description:
                                'Any taxes/duty collected by fire.com for this payments (e.g. stamp duty etc). In pence or cent.',
                              examples: [0],
                            }),
                          ),
                        }),
                      ),
                    ),
                    total: Type.Optional(
                      Type.Integer({
                        description: 'total number of batches returned',
                        examples: [1],
                      }),
                    ),
                  }),
                ),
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          batchUuid: Type.String({
            description: 'The uuid of the batch.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
                toStandardSchemaV1(
                  Type.Object({
                    batchItemUuid: Type.Optional(
                      Type.String({
                        description:
                          'A Batch Item UUID for this item. Note* Do not confuse this for BatchUuid when submitting a batch.',
                        examples: ['fba4a76a-ce51-4fc1-b562-98ec01299e4d'],
                      }),
                    ),
                  }),
                ),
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          batchUuid: Type.String({
            description: 'The uuid of the batch.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
                description:
                  'The Fire account ID for the fire.com account the funds are taken from.',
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
                description:
                  'The Fire account ID for the fire.com account the funds are taken from.',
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
      toStandardSchemaV1(
        Type.Object({
          batchUuid: Type.String({
            description: 'The uuid of the batch.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
          itemUuid: Type.String({ description: 'The uuid of the item to remove.' }),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    items: Type.Optional(
                      Type.Array(
                        Type.Object({
                          amount: Type.Optional(
                            Type.Integer({
                              description: 'The amount of funds to send. In cent or pence',
                              examples: [10000],
                            }),
                          ),
                          amountAfterCharges: Type.Optional(
                            Type.Integer({
                              description:
                                'The amount of the transfer after fees and taxes. in pence or cent.',
                              examples: [10000],
                            }),
                          ),
                          batchItemUuid: Type.Optional(
                            Type.String({
                              description: 'A UUID for this item.',
                              examples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'],
                            }),
                          ),
                          dateCreated: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description:
                                'The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z',
                              examples: ['2021-04-04T10:48:53.540Z'],
                            }),
                          ),
                          feeAmount: Type.Optional(
                            Type.Integer({
                              description:
                                'The fee charged by fire.com for the payment. In pence or cent.',
                              examples: [0],
                            }),
                          ),
                          icanFrom: Type.Optional(
                            Type.Integer({
                              description: 'The Fire account ID of the source account.',
                              examples: [2150],
                            }),
                          ),
                          icanTo: Type.Optional(
                            Type.Integer({
                              description:
                                'The Fire account ID for the fire.com account the funds are sent to.',
                              examples: [1002],
                            }),
                          ),
                          lastUpdated: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description:
                                'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
                              examples: ['2021-04-04T10:48:53.540Z'],
                            }),
                          ),
                          ref: Type.Optional(
                            Type.String({
                              description: 'The reference on the transaction.',
                              examples: ['Testing a transfer via batch'],
                            }),
                          ),
                          refId: Type.Optional(
                            Type.Integer({
                              description:
                                'The ID of the resulting payment in your account. Can be used to retrieve the transaction using the https://api.fire.com/business/v1/accounts/{accountId}/transactions/{refId} endpoint.',
                              examples: [123782],
                            }),
                          ),
                          result: Type.Optional(
                            Type.Object(
                              {
                                code: Type.Optional(Type.Integer({ examples: [500001] })),
                                message: Type.Optional(Type.String({ examples: ['SUCCESS'] })),
                              },
                              { description: 'The outcome of the attempted transaction.' },
                            ),
                          ),
                          status: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('SUBMITTED'),
                                Type.Literal('REMOVED'),
                                Type.Literal('SUCCEEDED'),
                                Type.Literal('FAILED'),
                              ],
                              {
                                description: 'status of the batch if internal trasnfer',
                                examples: ['SUCCEEDED'],
                              },
                            ),
                          ),
                          taxAmount: Type.Optional(
                            Type.Integer({
                              description:
                                'Any taxes/duty collected by fire.com for this payments (e.g. stamp duty etc). In pence or cent.',
                              examples: [0],
                            }),
                          ),
                        }),
                      ),
                    ),
                    total: Type.Optional(
                      Type.Integer({
                        description: 'total number of batches returned',
                        examples: [1],
                      }),
                    ),
                  }),
                ),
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          batchUuid: Type.String({
            description: 'The uuid of the batch.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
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
                toStandardSchemaV1(
                  Type.Object({
                    batchItemUuid: Type.Optional(
                      Type.String({
                        description:
                          'A Batch Item UUID for this item. Note* Do not confuse this for BatchUuid when submitting a batch.',
                        examples: ['fba4a76a-ce51-4fc1-b562-98ec01299e4d'],
                      }),
                    ),
                  }),
                ),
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          batchUuid: Type.String({
            description: 'The uuid of the batch.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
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
      toStandardSchemaV1(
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
                toStandardSchemaV1(
                  Type.Object({
                    cards: Type.Optional(
                      Type.Array(
                        Type.Object({
                          blocked: Type.Optional(
                            Type.Boolean({
                              description: 'Whether the card is blocked or not',
                              examples: [false],
                            }),
                          ),
                          cardId: Type.Optional(
                            Type.Integer({
                              description: 'card id assigned by fire.com',
                              examples: [51],
                            }),
                          ),
                          dateCreated: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description: 'The date-time the card was created',
                              examples: ['2017-01-19T16:38:15.803Z'],
                            }),
                          ),
                          emailAddress: Type.Optional(
                            Type.String({
                              description: 'card user email address',
                              examples: ['user@example.com'],
                            }),
                          ),
                          eurIcan: Type.Optional(
                            Type.Integer({
                              description:
                                'identifier for the eur fire.com account (assigned by fire.com)',
                              examples: [2150],
                            }),
                          ),
                          expiryDate: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description: 'card expiry date',
                              examples: ['2019-01-31T00:00:00.000Z'],
                            }),
                          ),
                          firstName: Type.Optional(
                            Type.String({
                              description: 'card user first name',
                              examples: ['John'],
                            }),
                          ),
                          gbpIcan: Type.Optional(
                            Type.Integer({
                              description:
                                'identifier for the gbp fire.com account (assigned by fire.com)',
                              examples: [2152],
                            }),
                          ),
                          lastName: Type.Optional(
                            Type.String({ description: 'card user last name', examples: ['Doe'] }),
                          ),
                          maskedPan: Type.Optional(
                            Type.String({
                              description: 'card number (masked)',
                              examples: ['537455******1111'],
                            }),
                          ),
                          provider: Type.Optional(
                            Type.Literal('MASTERCARD', {
                              description: 'card provider',
                              examples: ['MASTERCARD'],
                            }),
                          ),
                          status: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('LIVE'),
                                Type.Literal('CREATED_ACTIVE'),
                                Type.Literal('CREATED_INACTIVE'),
                                Type.Literal('DEACTIVATED'),
                              ],
                              { description: 'card status', examples: ['LIVE'] },
                            ),
                          ),
                          statusReason: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('LOST_CARD'),
                                Type.Literal('STOLEN_CARD'),
                                Type.Literal('CARD_DESTROYED'),
                              ],
                              { description: 'reason for card status', examples: ['LOST_CARD'] },
                            ),
                          ),
                          userId: Type.Optional(
                            Type.Integer({
                              description: 'card user id assigned by fire.com',
                              examples: [3138],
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
                toStandardSchemaV1(
                  Type.Object({
                    cardId: Type.Optional(Type.Integer({ examples: [51] })),
                    expiryDate: Type.Optional(
                      Type.String({ format: 'date-time', examples: ['2019-01-31T00:00:00.000Z'] }),
                    ),
                    maskedPan: Type.Optional(Type.String({ examples: ['537455******1111'] })),
                    status: Type.Optional(
                      Type.Union(
                        [Type.Literal('CREATED_ACTIVE'), Type.Literal('CREATED_INACTIVE')],
                        { examples: ['CREATED_ACTIVE'] },
                      ),
                    ),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          acceptFeesAndCharges: Type.Optional(Type.Boolean({ examples: [true] })),
          addressType: Type.Optional(
            Type.Union([Type.Literal('HOME'), Type.Literal('BUSINESS')], {
              examples: ['BUSINESS'],
            }),
          ),
          cardPin: Type.Optional(Type.String({ examples: [5345] })),
          eurIcan: Type.Optional(Type.Integer({ examples: [2150] })),
          gbpIcan: Type.Optional(Type.Integer({ examples: [2152] })),
          userId: Type.Optional(Type.Integer({ examples: [3245] })),
        }),
      ),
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
      toStandardSchemaV1(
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      dateRangeTo: Type.Optional(
                        Type.Integer({
                          description: 'milisecond timestamp of date range to value.',
                          examples: [1547744156603],
                        }),
                      ),
                      total: Type.Optional(
                        Type.Integer({
                          description: 'The total number of card transactions in the list.',
                          examples: [1],
                        }),
                      ),
                      transactions: Type.Optional(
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
                                description:
                                  'An internal Fire reference for the transaction (UUID)',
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
                                    Type.Integer({
                                      description: 'exchange rate',
                                      examples: [7180],
                                    }),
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
                                        posDataDe22: Type.Optional(
                                          Type.String({ examples: ['051'] }),
                                        ),
                                        posDataDe61: Type.Optional(
                                          Type.String({ examples: [1000030037299999] }),
                                        ),
                                        posTermnlDe41: Type.Optional(
                                          Type.String({ examples: ['80266721'] }),
                                        ),
                                        procCode: Type.Optional(
                                          Type.String({ examples: ['000000'] }),
                                        ),
                                        recordDataDe120: Type.Optional(Type.String()),
                                        respCodeDe39: Type.Optional(
                                          Type.String({ examples: ['00'] }),
                                        ),
                                        retRefNoDe37: Type.Optional(
                                          Type.String({ examples: [10900006720] }),
                                        ),
                                        statusCode: Type.Optional(
                                          Type.String({ examples: ['00'] }),
                                        ),
                                        token: Type.Optional(
                                          Type.String({ examples: ['976307363'] }),
                                        ),
                                        txnAmt4d: Type.Optional(Type.Integer({ examples: [1000] })),
                                        txnCcy: Type.Optional(Type.String({ examples: ['978'] })),
                                        txnCtry: Type.Optional(Type.String({ examples: ['IRL'] })),
                                        txnDesc: Type.Optional(
                                          Type.String({ examples: ['ABC Coffee Shop'] }),
                                        ),
                                        txnStatCode: Type.Optional(
                                          Type.String({ examples: ['A'] }),
                                        ),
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
                    }),
                  ),
                ),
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
      toStandardSchemaV1(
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
      toStandardSchemaV1(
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
                toStandardSchemaV1(
                  Type.Object({
                    directdebits: Type.Optional(
                      Type.Array(
                        Type.Object({
                          amount: Type.Optional(
                            Type.Integer({ description: 'Value of the payment', examples: [100] }),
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
                          dateCreated: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description:
                                'Date the direct debit was created. Milliseconds since the epoch (1970).',
                              examples: ['2016-12-15T22:56:05.937Z'],
                            }),
                          ),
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
                          isDDIC: Type.Optional(
                            Type.Boolean({
                              description:
                                'DDIC is a Direct Debit Indemnity Claim (i.e.a refund). If if the DD is requested to be refunded it is marked isDDIC true.',
                              examples: [false],
                            }),
                          ),
                          lastUpdated: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description:
                                'Date the direct debit was last updated. Milliseconds since the epoch (1970).',
                              examples: ['2016-12-15T22:56:05.937Z'],
                            }),
                          ),
                          mandateUUid: Type.Optional(
                            Type.String({
                              description: 'The UUID for the mandate',
                              examples: ['f171b143-e3eb-47de-85a6-1c1f1108c701'],
                            }),
                          ),
                          originatorAlias: Type.Optional(
                            Type.String({
                              description: 'The Alias of the party who sets up the direct debit.',
                              examples: ['Three'],
                            }),
                          ),
                          originatorName: Type.Optional(
                            Type.String({
                              description: 'The creator of the party who sets up the direct debit.',
                              examples: ['Vodafone PLC'],
                            }),
                          ),
                          originatorReference: Type.Optional(
                            Type.String({
                              description: 'Set by party who sets up the direct debit.',
                              examples: ['VODA-123456'],
                            }),
                          ),
                          schemeRejectReason: Type.Optional(
                            Type.String({
                              description: 'Reason why rejected',
                              examples: ['eg. Instruction cancelled by payer'],
                            }),
                          ),
                          schemeRejectReasonCode: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('0'),
                                Type.Literal('1'),
                                Type.Literal('2'),
                                Type.Literal('3'),
                                Type.Literal('4'),
                                Type.Literal('5'),
                                Type.Literal('6'),
                                Type.Literal('7'),
                                Type.Literal('8'),
                                Type.Literal('9'),
                                Type.Literal('A'),
                                Type.Literal('B'),
                              ],
                              {
                                description:
                                  'The reject code returned by the bank indicating an issue with the direct debit. Each ARRUD code represents a rejection reason.',
                                examples: ['for BACS (ARUDD) 0|1|2|3|5|6|7|8|9|A|B'],
                              },
                            ),
                          ),
                          status: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('RECIEVED'),
                                Type.Literal('REJECT_REQUESTED'),
                                Type.Literal('REJECT_READY_FOR_PROCESSING'),
                                Type.Literal('REJECT_RECORD_IN_PROGRESS'),
                                Type.Literal('REJECT_RECORDED'),
                                Type.Literal('REJECT_FILE_CREATED'),
                                Type.Literal('REJECT_FILE_SENT'),
                                Type.Literal('COLLECTED'),
                                Type.Literal('REFUND_REQUESTED'),
                                Type.Literal('REFUND_RECORD_IN_PROGRESS'),
                                Type.Literal('REFUND_RECORDED'),
                                Type.Literal('REFUND_FILE_CREATED'),
                                Type.Literal('REFUND_FILE_SENT'),
                              ],
                              {
                                description:
                                  "The statuses of the direct debit payments associated with the mandate.\n* 'RECIEVED' - Direct Debit has been recieved\n* 'REJECT_REQUESTED' - The direct debit has a rejected request associated with it\n* 'REJECT_READY_FOR_PROCESSING' \n* 'REJECT_RECORD_IN_PROGRESS'\n* 'REJECT_RECORDED'\n* 'REJECT_FILE_CREATED'\n* 'REJECT_FILE_SENT'\n* 'COLLECTED' - Direct debit collected\n* 'REFUND_REQUESTED' - Refund requested on direct debit\n* 'REFUND_RECORD_IN_PROGRESS' - Refund in progress on direct debit\n* 'REFUND_RECORDED'\n* 'REFUND_FILE_CREATED'\n* 'REFUND_FILE_SENT' \n",
                                examples: ['RECIEVED'],
                              },
                            ),
                          ),
                          targetIcan: Type.Optional(
                            Type.Integer({
                              description:
                                'The ican of your fire account that the money was taken from',
                              examples: [42],
                            }),
                          ),
                          targetPayeeId: Type.Optional(
                            Type.Integer({
                              description: 'The payee that was created when the DD was processed',
                              examples: [12],
                            }),
                          ),
                          type: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('FIRST_COLLECTION'),
                                Type.Literal('ONGOING_COLLECTION'),
                                Type.Literal('REPRESENTED_COLLECTION'),
                                Type.Literal('FINAL_COLLECTION'),
                              ],
                              {
                                description: 'The type of the direct debit.',
                                examples: ['FIRST_COLLECTION'],
                              },
                            ),
                          ),
                        }),
                      ),
                    ),
                    total: Type.Optional(
                      Type.Integer({ description: 'Number of direct debits found', examples: [1] }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: 'Retrieve all direct debit payments associated with a direct debit mandate.',
        },
      },
      summary: 'Get all DD payments associated with a direct debit mandate',
      tags: ['Direct Debits'],
    }),
    validator('query', toStandardSchemaV1(Type.Object({ mandateUuid: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    amount: Type.Optional(
                      Type.Integer({ description: 'Value of the payment', examples: [100] }),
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
                    dateCreated: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description:
                          'Date the direct debit was created. Milliseconds since the epoch (1970).',
                        examples: ['2016-12-15T22:56:05.937Z'],
                      }),
                    ),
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
                    isDDIC: Type.Optional(
                      Type.Boolean({
                        description:
                          'DDIC is a Direct Debit Indemnity Claim (i.e.a refund). If if the DD is requested to be refunded it is marked isDDIC true.',
                        examples: [false],
                      }),
                    ),
                    lastUpdated: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description:
                          'Date the direct debit was last updated. Milliseconds since the epoch (1970).',
                        examples: ['2016-12-15T22:56:05.937Z'],
                      }),
                    ),
                    mandateUUid: Type.Optional(
                      Type.String({
                        description: 'The UUID for the mandate',
                        examples: ['f171b143-e3eb-47de-85a6-1c1f1108c701'],
                      }),
                    ),
                    originatorAlias: Type.Optional(
                      Type.String({
                        description: 'The Alias of the party who sets up the direct debit.',
                        examples: ['Three'],
                      }),
                    ),
                    originatorName: Type.Optional(
                      Type.String({
                        description: 'The creator of the party who sets up the direct debit.',
                        examples: ['Vodafone PLC'],
                      }),
                    ),
                    originatorReference: Type.Optional(
                      Type.String({
                        description: 'Set by party who sets up the direct debit.',
                        examples: ['VODA-123456'],
                      }),
                    ),
                    schemeRejectReason: Type.Optional(
                      Type.String({
                        description: 'Reason why rejected',
                        examples: ['eg. Instruction cancelled by payer'],
                      }),
                    ),
                    schemeRejectReasonCode: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('0'),
                          Type.Literal('1'),
                          Type.Literal('2'),
                          Type.Literal('3'),
                          Type.Literal('4'),
                          Type.Literal('5'),
                          Type.Literal('6'),
                          Type.Literal('7'),
                          Type.Literal('8'),
                          Type.Literal('9'),
                          Type.Literal('A'),
                          Type.Literal('B'),
                        ],
                        {
                          description:
                            'The reject code returned by the bank indicating an issue with the direct debit. Each ARRUD code represents a rejection reason.',
                          examples: ['for BACS (ARUDD) 0|1|2|3|5|6|7|8|9|A|B'],
                        },
                      ),
                    ),
                    status: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('RECIEVED'),
                          Type.Literal('REJECT_REQUESTED'),
                          Type.Literal('REJECT_READY_FOR_PROCESSING'),
                          Type.Literal('REJECT_RECORD_IN_PROGRESS'),
                          Type.Literal('REJECT_RECORDED'),
                          Type.Literal('REJECT_FILE_CREATED'),
                          Type.Literal('REJECT_FILE_SENT'),
                          Type.Literal('COLLECTED'),
                          Type.Literal('REFUND_REQUESTED'),
                          Type.Literal('REFUND_RECORD_IN_PROGRESS'),
                          Type.Literal('REFUND_RECORDED'),
                          Type.Literal('REFUND_FILE_CREATED'),
                          Type.Literal('REFUND_FILE_SENT'),
                        ],
                        {
                          description:
                            "The statuses of the direct debit payments associated with the mandate.\n* 'RECIEVED' - Direct Debit has been recieved\n* 'REJECT_REQUESTED' - The direct debit has a rejected request associated with it\n* 'REJECT_READY_FOR_PROCESSING' \n* 'REJECT_RECORD_IN_PROGRESS'\n* 'REJECT_RECORDED'\n* 'REJECT_FILE_CREATED'\n* 'REJECT_FILE_SENT'\n* 'COLLECTED' - Direct debit collected\n* 'REFUND_REQUESTED' - Refund requested on direct debit\n* 'REFUND_RECORD_IN_PROGRESS' - Refund in progress on direct debit\n* 'REFUND_RECORDED'\n* 'REFUND_FILE_CREATED'\n* 'REFUND_FILE_SENT' \n",
                          examples: ['RECIEVED'],
                        },
                      ),
                    ),
                    targetIcan: Type.Optional(
                      Type.Integer({
                        description: 'The ican of your fire account that the money was taken from',
                        examples: [42],
                      }),
                    ),
                    targetPayeeId: Type.Optional(
                      Type.Integer({
                        description: 'The payee that was created when the DD was processed',
                        examples: [12],
                      }),
                    ),
                    type: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('FIRST_COLLECTION'),
                          Type.Literal('ONGOING_COLLECTION'),
                          Type.Literal('REPRESENTED_COLLECTION'),
                          Type.Literal('FINAL_COLLECTION'),
                        ],
                        {
                          description: 'The type of the direct debit.',
                          examples: ['FIRST_COLLECTION'],
                        },
                      ),
                    ),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          directDebitUuid: Type.String({
            description: 'The uuid of the direct debit to retrieve.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          directDebitUuid: Type.String({
            description: 'The uuid of the direct debit to retrieve.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    mandates: Type.Optional(
                      Type.Array(
                        Type.Object({
                          alias: Type.Optional(
                            Type.String({
                              description: 'The name of the alias',
                              examples: ['Vodaphone'],
                            }),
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
                          dateCancelled: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description:
                                'Date the direct debit was canceled. Milliseconds since the epoch (1970).',
                              examples: ['2016-12-15T22:56:05.937Z'],
                            }),
                          ),
                          dateCompleted: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description:
                                'Date the direct debit was completed. Milliseconds since the epoch (1970).',
                              examples: ['2016-12-15T22:56:05.937Z'],
                            }),
                          ),
                          dateCreated: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description:
                                'Date the direct debit was created. Milliseconds since the epoch (1970).',
                              examples: ['2016-12-15T22:56:05.937Z'],
                            }),
                          ),
                          fireRejectionReason: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('ACCOUNT_DOES_NOT_ACCEPT_DIRECT_DEBITS'),
                                Type.Literal('DDIC'),
                                Type.Literal('ACCOUNT_NOT_FOUND'),
                                Type.Literal('ACCOUNT_NOT_LIVE'),
                                Type.Literal('CUSTOMER_NOT_FOUND'),
                                Type.Literal('BUSINESS_NOT_LIVE'),
                                Type.Literal('BUSINESS_NOT_FULL'),
                                Type.Literal('PERSONAL_USER_NOT_LIVE'),
                                Type.Literal('PERSONAL_USER_NOT_FULL'),
                                Type.Literal('MANDATE_ALREADY_EXISTS'),
                                Type.Literal('MANDATE_WITH_DIFERENT_ACCOUNT'),
                                Type.Literal('NULL_MANDATE_REFERENCE'),
                                Type.Literal('INVALID_ACCOUNT_CURRENCY'),
                                Type.Literal('INVALID_MANDATE_REFERENCE'),
                                Type.Literal('REQUESTED_BY_CUSTOMER_VIA_SUPPORT'),
                                Type.Literal('CUSTOMER_ACCOUNT_CLOSED'),
                                Type.Literal('CUSTOMER_DECEASED'),
                                Type.Literal('ACCOUNT_TRANSFERRED'),
                                Type.Literal('MANDATE_NOT_FOUND'),
                                Type.Literal('ACCOUNT_TRANSFERRED_TO_DIFFERENT_ACCOUNT'),
                                Type.Literal('INVALID_ACCOUNT_TYPE'),
                                Type.Literal('MANDATE_EXPIRED'),
                                Type.Literal('MANDATE_CANCELLED'),
                                Type.Literal('REQUESTED_BY_CUSTOMER'),
                              ],
                              {
                                description: 'Rejection reason if transaction is rejected',
                                examples: ['ACCOUNT_DOES_NOT_ACCEPT_DIRECT_DEBITS'],
                              },
                            ),
                          ),
                          lastUpdated: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description:
                                'Date the direct debit was last updated. Milliseconds since the epoch (1970).',
                              examples: ['2016-12-15T22:56:05.937Z'],
                            }),
                          ),
                          latestDirectDebitAmount: Type.Optional(
                            Type.Integer({
                              description: 'The value of largest direct debit collected',
                              examples: [2],
                            }),
                          ),
                          latestDirectDebitDate: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description: 'The date of latest direct debit collected',
                              examples: ['2016-12-15T22:56:05.937Z'],
                            }),
                          ),
                          mandateReference: Type.Optional(
                            Type.String({
                              description: 'the reference of the mandate',
                              examples: ['CRZ-102190123'],
                            }),
                          ),
                          mandateUuid: Type.Optional(
                            Type.String({
                              description: 'The UUID for the mandate',
                              examples: ['28d627c3-1889-44c8-ae59-6f6b20239260'],
                            }),
                          ),
                          numberOfDirectDebitCollected: Type.Optional(
                            Type.Integer({
                              description: 'The number of direct debits collected',
                              examples: [2],
                            }),
                          ),
                          originatorAlias: Type.Optional(
                            Type.String({
                              description: 'The name of the alias',
                              examples: ['Vodaphone PLC'],
                            }),
                          ),
                          originatorLogoUrlLarge: Type.Optional(
                            Type.String({
                              description: 'Logo url from party who sets up the direct debit.',
                              examples: ['originatorLogoLarge'],
                            }),
                          ),
                          originatorLogoUrlSmall: Type.Optional(
                            Type.String({
                              description: 'Logo url from party who sets up the direct debit.',
                              examples: ['originatorLogoSmall'],
                            }),
                          ),
                          originatorName: Type.Optional(
                            Type.String({
                              description: 'The creator of the party who sets up the direct debit.',
                              examples: ['Vodafone PLC'],
                            }),
                          ),
                          originatorReference: Type.Optional(
                            Type.String({
                              description: 'Set by party who sets up the direct debit.',
                              examples: ['VODA-123456'],
                            }),
                          ),
                          schemeCancelReason: Type.Optional(
                            Type.String({
                              description: 'Reason for cancelation',
                              examples: ['e.g. Instruction cancelled by payer'],
                            }),
                          ),
                          schemeCancelReasonCode: Type.Optional(
                            Type.String({
                              description:
                                'The cancelation code returned by the bank indicating an issue with the direct debit. Each ARRUD code represents a rejection reason.',
                              examples: ['For BACS (ADDACS) - 0|1|2|3|B|C|D|E|R'],
                            }),
                          ),
                          status: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('CREATED'),
                                Type.Literal('LIVE'),
                                Type.Literal('REJECT_REQUESTED'),
                                Type.Literal('REJECT_RECORD_IN_PROGRESS'),
                                Type.Literal('REJECT_RECORDED'),
                                Type.Literal('REJECT_FILE_CREATED'),
                                Type.Literal('REJECT_FILE_SENT'),
                                Type.Literal('CANCEL_REQUESTED'),
                                Type.Literal('CANCEL_RECORD_IN_PROGRESS'),
                                Type.Literal('CANCEL_RECORDED'),
                                Type.Literal('CANCEL_FILE_CREATED'),
                                Type.Literal('CANCEL_FILE_SENT'),
                                Type.Literal('COMPLETE'),
                                Type.Literal('DORMANT'),
                              ],
                              {
                                description:
                                  "The status of the mandate.\n* 'CREATED'\n* 'LIVE'\n* 'REJECT_REQUESTED'\n* 'REJECT_RECORD_IN_PROGRESS'\n* 'REJECT_RECORDED'\n* 'REJECT_FILE_CREATED'\n* 'REJECT_FILE_SENT'\n* 'CANCEL_REQUESTED'\n* 'CANCEL_RECORD_IN_PROGRESS'\n* 'CANCEL_RECORDED'\n* 'CANCEL_FILE_CREATED'\n* 'CANCEL_FILE_SENT'\n* 'COMPLETE'\n* 'DORMANT'\n",
                                examples: ['RECIEVED'],
                              },
                            ),
                          ),
                          targetIcan: Type.Optional(
                            Type.Integer({
                              description:
                                'Identifier for the fire.com account (assigned by fire.com)',
                              examples: [1],
                            }),
                          ),
                          valueOfDirectDebitCollected: Type.Optional(
                            Type.Integer({
                              description: 'The value of direct debits collected',
                              examples: [2],
                            }),
                          ),
                        }),
                      ),
                    ),
                    total: Type.Optional(
                      Type.Integer({ description: 'Number of direct debits found', examples: [1] }),
                    ),
                  }),
                ),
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
                toStandardSchemaV1(
                  Type.Object({
                    alias: Type.Optional(
                      Type.String({
                        description: 'The name of the alias',
                        examples: ['Vodaphone'],
                      }),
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
                    dateCancelled: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description:
                          'Date the direct debit was canceled. Milliseconds since the epoch (1970).',
                        examples: ['2016-12-15T22:56:05.937Z'],
                      }),
                    ),
                    dateCompleted: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description:
                          'Date the direct debit was completed. Milliseconds since the epoch (1970).',
                        examples: ['2016-12-15T22:56:05.937Z'],
                      }),
                    ),
                    dateCreated: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description:
                          'Date the direct debit was created. Milliseconds since the epoch (1970).',
                        examples: ['2016-12-15T22:56:05.937Z'],
                      }),
                    ),
                    fireRejectionReason: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('ACCOUNT_DOES_NOT_ACCEPT_DIRECT_DEBITS'),
                          Type.Literal('DDIC'),
                          Type.Literal('ACCOUNT_NOT_FOUND'),
                          Type.Literal('ACCOUNT_NOT_LIVE'),
                          Type.Literal('CUSTOMER_NOT_FOUND'),
                          Type.Literal('BUSINESS_NOT_LIVE'),
                          Type.Literal('BUSINESS_NOT_FULL'),
                          Type.Literal('PERSONAL_USER_NOT_LIVE'),
                          Type.Literal('PERSONAL_USER_NOT_FULL'),
                          Type.Literal('MANDATE_ALREADY_EXISTS'),
                          Type.Literal('MANDATE_WITH_DIFERENT_ACCOUNT'),
                          Type.Literal('NULL_MANDATE_REFERENCE'),
                          Type.Literal('INVALID_ACCOUNT_CURRENCY'),
                          Type.Literal('INVALID_MANDATE_REFERENCE'),
                          Type.Literal('REQUESTED_BY_CUSTOMER_VIA_SUPPORT'),
                          Type.Literal('CUSTOMER_ACCOUNT_CLOSED'),
                          Type.Literal('CUSTOMER_DECEASED'),
                          Type.Literal('ACCOUNT_TRANSFERRED'),
                          Type.Literal('MANDATE_NOT_FOUND'),
                          Type.Literal('ACCOUNT_TRANSFERRED_TO_DIFFERENT_ACCOUNT'),
                          Type.Literal('INVALID_ACCOUNT_TYPE'),
                          Type.Literal('MANDATE_EXPIRED'),
                          Type.Literal('MANDATE_CANCELLED'),
                          Type.Literal('REQUESTED_BY_CUSTOMER'),
                        ],
                        {
                          description: 'Rejection reason if transaction is rejected',
                          examples: ['ACCOUNT_DOES_NOT_ACCEPT_DIRECT_DEBITS'],
                        },
                      ),
                    ),
                    lastUpdated: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description:
                          'Date the direct debit was last updated. Milliseconds since the epoch (1970).',
                        examples: ['2016-12-15T22:56:05.937Z'],
                      }),
                    ),
                    latestDirectDebitAmount: Type.Optional(
                      Type.Integer({
                        description: 'The value of largest direct debit collected',
                        examples: [2],
                      }),
                    ),
                    latestDirectDebitDate: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description: 'The date of latest direct debit collected',
                        examples: ['2016-12-15T22:56:05.937Z'],
                      }),
                    ),
                    mandateReference: Type.Optional(
                      Type.String({
                        description: 'the reference of the mandate',
                        examples: ['CRZ-102190123'],
                      }),
                    ),
                    mandateUuid: Type.Optional(
                      Type.String({
                        description: 'The UUID for the mandate',
                        examples: ['28d627c3-1889-44c8-ae59-6f6b20239260'],
                      }),
                    ),
                    numberOfDirectDebitCollected: Type.Optional(
                      Type.Integer({
                        description: 'The number of direct debits collected',
                        examples: [2],
                      }),
                    ),
                    originatorAlias: Type.Optional(
                      Type.String({
                        description: 'The name of the alias',
                        examples: ['Vodaphone PLC'],
                      }),
                    ),
                    originatorLogoUrlLarge: Type.Optional(
                      Type.String({
                        description: 'Logo url from party who sets up the direct debit.',
                        examples: ['originatorLogoLarge'],
                      }),
                    ),
                    originatorLogoUrlSmall: Type.Optional(
                      Type.String({
                        description: 'Logo url from party who sets up the direct debit.',
                        examples: ['originatorLogoSmall'],
                      }),
                    ),
                    originatorName: Type.Optional(
                      Type.String({
                        description: 'The creator of the party who sets up the direct debit.',
                        examples: ['Vodafone PLC'],
                      }),
                    ),
                    originatorReference: Type.Optional(
                      Type.String({
                        description: 'Set by party who sets up the direct debit.',
                        examples: ['VODA-123456'],
                      }),
                    ),
                    schemeCancelReason: Type.Optional(
                      Type.String({
                        description: 'Reason for cancelation',
                        examples: ['e.g. Instruction cancelled by payer'],
                      }),
                    ),
                    schemeCancelReasonCode: Type.Optional(
                      Type.String({
                        description:
                          'The cancelation code returned by the bank indicating an issue with the direct debit. Each ARRUD code represents a rejection reason.',
                        examples: ['For BACS (ADDACS) - 0|1|2|3|B|C|D|E|R'],
                      }),
                    ),
                    status: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('CREATED'),
                          Type.Literal('LIVE'),
                          Type.Literal('REJECT_REQUESTED'),
                          Type.Literal('REJECT_RECORD_IN_PROGRESS'),
                          Type.Literal('REJECT_RECORDED'),
                          Type.Literal('REJECT_FILE_CREATED'),
                          Type.Literal('REJECT_FILE_SENT'),
                          Type.Literal('CANCEL_REQUESTED'),
                          Type.Literal('CANCEL_RECORD_IN_PROGRESS'),
                          Type.Literal('CANCEL_RECORDED'),
                          Type.Literal('CANCEL_FILE_CREATED'),
                          Type.Literal('CANCEL_FILE_SENT'),
                          Type.Literal('COMPLETE'),
                          Type.Literal('DORMANT'),
                        ],
                        {
                          description:
                            "The status of the mandate.\n* 'CREATED'\n* 'LIVE'\n* 'REJECT_REQUESTED'\n* 'REJECT_RECORD_IN_PROGRESS'\n* 'REJECT_RECORDED'\n* 'REJECT_FILE_CREATED'\n* 'REJECT_FILE_SENT'\n* 'CANCEL_REQUESTED'\n* 'CANCEL_RECORD_IN_PROGRESS'\n* 'CANCEL_RECORDED'\n* 'CANCEL_FILE_CREATED'\n* 'CANCEL_FILE_SENT'\n* 'COMPLETE'\n* 'DORMANT'\n",
                          examples: ['RECIEVED'],
                        },
                      ),
                    ),
                    targetIcan: Type.Optional(
                      Type.Integer({
                        description: 'Identifier for the fire.com account (assigned by fire.com)',
                        examples: [1],
                      }),
                    ),
                    valueOfDirectDebitCollected: Type.Optional(
                      Type.Integer({
                        description: 'The value of direct debits collected',
                        examples: [2],
                      }),
                    ),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          mandateUuid: Type.String({
            description: 'The uuid of the mandate to retrieve.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          mandateUuid: Type.String({
            description: 'The uuid of the mandate to update.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          mandateUuid: Type.String({
            description: 'The uuid of the mandate to activate.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          mandateUuid: Type.String({
            description: 'The uuid of the mandate to cancel.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    fundingSources: Type.Optional(
                      Type.Array(
                        Type.Object({
                          accountHolderName: Type.Optional(
                            Type.String({
                              description: 'The name on the payee bank account.',
                              examples: ['Joe Bloggs'],
                            }),
                          ),
                          accountName: Type.Optional(
                            Type.String({
                              description:
                                'The alias attributed to the payee, usually set by the user when creating the payee.',
                              examples: ['Joe'],
                            }),
                          ),
                          accountNumber: Type.Optional(
                            Type.String({
                              description: 'The Account Number of the account if currency is GBP.',
                              examples: ['12345678'],
                            }),
                          ),
                          bic: Type.Optional(
                            Type.String({
                              description: 'The BIC of the account if currency is EUR.',
                              examples: ['BOFIIE2DXXX'],
                            }),
                          ),
                          createdBy: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('CUSTOMER'),
                                Type.Literal('LODGEMENT'),
                                Type.Literal('DIRECT DEBIT'),
                                Type.Literal('OPEN BANKING'),
                                Type.Literal('FIRE OPEN PAYMENT'),
                                Type.Literal('FIRE DIRECT'),
                              ],
                              {
                                description: 'The creation source of the payee.',
                                examples: ['CUSTOMER'],
                              },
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
                          dateCreated: Type.Optional(
                            Type.String({
                              format: 'date-time',
                              description: 'The date the payee was created. ISO Date Time.',
                              examples: ['2019-08-22T07:48:56.460Z'],
                            }),
                          ),
                          iban: Type.Optional(
                            Type.String({
                              description: 'The IBAN of the account if currency is EUR.',
                              examples: ['IE86BOFI90535211111111'],
                            }),
                          ),
                          id: Type.Optional(
                            Type.Integer({
                              description:
                                'Identifier for the fire.com payee bank account (assigned by fire.com).',
                              examples: [742],
                            }),
                          ),
                          nsc: Type.Optional(
                            Type.String({
                              description: 'The Sort Code of the account if currency is GBP.',
                              examples: ['998822'],
                            }),
                          ),
                          status: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('CREATED'),
                                Type.Literal('LIVE'),
                                Type.Literal('CLOSED'),
                                Type.Literal('ARCHIVED'),
                              ],
                              {
                                description:
                                  "The status of the payee. Only payees in LIVE status can be selected as a destination account for an outgoing payment.\n  * 'CREATED' - The payee has been set-up via Bank Transfer Received, Direct Debit, or Open Banking. This payee must be converted to LIVE status to select as a destination account for an outgoing payment.\n  * 'LIVE' - The payee can be selected as a destination account for an outgoing payment.\n  * 'CLOSED'\n  * 'ARCHIVED' - The payee has been deleted and must be added again to be selected as a destination account for an outgoing payment.\n",
                                examples: ['LIVE'],
                              },
                            ),
                          ),
                        }),
                      ),
                    ),
                    total: Type.Optional(
                      Type.Integer({
                        description: 'The total number of payees in the list.',
                        examples: [1],
                      }),
                    ),
                  }),
                ),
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
                toStandardSchemaV1(
                  Type.Object({
                    code: Type.Optional(
                      Type.String({
                        minLength: 8,
                        maxLength: 8,
                        description:
                          'The code for this request. Create a URL in this format: `https://payments.fire.com/{code}` and share to your customers.\n',
                        examples: ['1234abcd'],
                      }),
                    ),
                    type: Type.Optional(
                      Type.Literal('OTHER', {
                        description: 'The type of Fire Open Payment that was created.',
                      }),
                    ),
                  }),
                ),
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
      toStandardSchemaV1(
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
                toStandardSchemaV1(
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
                    description: Type.Optional(
                      Type.String({
                        description:
                          'A public facing description of the request. This will be shown to the user when they tap or scan the request.',
                        examples: ['Gym Fees Oct 2020'],
                      }),
                    ),
                    expiry: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description:
                          'This is the expiry of the payment request. After this time, the payment cannot be paid.',
                        examples: ['2024-10-22T07:48:56.460Z'],
                      }),
                    ),
                    icanTo: Type.Optional(
                      Type.Integer({
                        description:
                          'The ican of the account to collect the funds into. Must be one of your fire.com Accounts.',
                        examples: [42],
                      }),
                    ),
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
                    myRef: Type.Optional(
                      Type.String({
                        description: 'An internal description of the request.',
                        examples: ['Fees'],
                      }),
                    ),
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
                          Type.String({
                            description: 'Delivery address city',
                            examples: ['London'],
                          }),
                        ),
                        deliveryCountry: Type.Optional(
                          Type.String({
                            description: '2-digit code for the country',
                            examples: ['GB'],
                          }),
                        ),
                        deliveryPostCode: Type.Optional(
                          Type.String({
                            description: 'Delivery address post code',
                            examples: ['EC15155'],
                          }),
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
                    paymentRequestCode: Type.Optional(
                      Type.String({
                        minLength: 8,
                        maxLength: 8,
                        description:
                          'The code that was returned when you created the payment request.',
                        examples: ['1234abcd'],
                      }),
                    ),
                    paymentUuid: Type.Optional(
                      Type.String({
                        description: 'A unique id for the transaction.',
                        examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
                      }),
                    ),
                    returnUrl: Type.Optional(
                      Type.String({
                        description:
                          'The merchant return URL where the customer will be re-directed to with the result of the transaction.',
                        examples: ['https://example.com/callback'],
                      }),
                    ),
                    status: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('AWAITING_AUTHORISATION'),
                          Type.Literal('AUTHORISED'),
                          Type.Literal('AWAITING_MULTI_AUTHORISATION'),
                          Type.Literal('NOT_AUTHORISED'),
                          Type.Literal('PAID'),
                          Type.Literal('REJECTED'),
                          Type.Literal('ACCEPTED'),
                          Type.Literal('RECEIVED'),
                        ],
                        { description: 'The status of the transaction' },
                      ),
                    ),
                    transactionType: Type.Optional(
                      Type.Union([Type.Literal('REFUND_REQUEST'), Type.Literal('PAYMENT')], {
                        description: 'The type of payment request payment',
                      }),
                    ),
                    type: Type.Optional(
                      Type.Literal('OTHER', {
                        description: 'The type of Fire Open Payment that was created',
                      }),
                    ),
                    webhookUrl: Type.Optional(
                      Type.String({
                        description:
                          'A URL to be called in the background with the details of the payment after the payment is complete',
                        examples: ['https://example.com/webhook'],
                      }),
                    ),
                  }),
                ),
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
      toStandardSchemaV1(
        Type.Object({
          paymentUuid: Type.String({
            description: 'The unique id for the transaction.',
            examples: ['4ADFB67A-0F5B-4A9A-9D74-34437250045C'],
          }),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    emailAddress: Type.Optional(
                      Type.String({
                        description: 'email address for user',
                        examples: ['user@example.com'],
                      }),
                    ),
                    firstName: Type.Optional(
                      Type.String({ description: 'User first name', examples: ['Colm'] }),
                    ),
                    id: Type.Optional(
                      Type.Integer({ description: 'The User ID for this User', examples: [14059] }),
                    ),
                    lastName: Type.Optional(
                      Type.String({ description: 'User second name', examples: ['User'] }),
                    ),
                    lastlogin: Type.Optional(
                      Type.String({
                        description: 'Timestamp on when user last logged in.',
                        examples: ['2012-01-20T11:21:35.000Z'],
                      }),
                    ),
                    mobileApplicationDetails: Type.Optional(
                      Type.Object({
                        OS: Type.Optional(
                          Type.Union(
                            [Type.Literal('Android'), Type.Literal('IOS'), Type.Literal('OTHER')],
                            { description: 'Operating system of device.' },
                          ),
                        ),
                        businessUserId: Type.Optional(
                          Type.Integer({ description: 'Business user ID', examples: ['14059'] }),
                        ),
                        clientID: Type.Optional(
                          Type.String({
                            description: 'Client ID of user.',
                            examples: ['EBB10F29-A653-4DBA-9C8C-BA79F72F78B0'],
                          }),
                        ),
                        deviceName: Type.Optional(
                          Type.Union(
                            [
                              Type.Literal('iPhone'),
                              Type.Literal('Android'),
                              Type.Literal('Other'),
                            ],
                            { description: 'type of device.' },
                          ),
                        ),
                        deviceOSVersion: Type.Optional(
                          Type.String({
                            description: 'OS version for device.',
                            examples: ['14.4'],
                          }),
                        ),
                        mobileApplicationId: Type.Optional(
                          Type.Integer({
                            description: 'Mobile application id for user.',
                            examples: ['18967'],
                          }),
                        ),
                        status: Type.Optional(
                          Type.Union(
                            [
                              Type.Literal('LIVE'),
                              Type.Literal('CLOSED'),
                              Type.Literal('LOCKED'),
                              Type.Literal('SMS_SENT'),
                            ],
                            { description: 'Status of user' },
                          ),
                        ),
                      }),
                    ),
                    mobileNumber: Type.Optional(
                      Type.String({
                        description: 'User mobile number',
                        examples: ['+353871234567'],
                      }),
                    ),
                    role: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('ADMIN'),
                          Type.Literal('FULL_USER'),
                          Type.Literal('READ_ONLY'),
                          Type.Literal('CARD_ONLY'),
                        ],
                        { description: 'User role' },
                      ),
                    ),
                    status: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('LIVE'),
                          Type.Literal('CLOSED'),
                          Type.Literal('FROZEN'),
                          Type.Literal('INVITE_SENT'),
                          Type.Literal('SMS_CODE_SENT'),
                        ],
                        { description: 'Status of user' },
                      ),
                    ),
                    userCvl: Type.Optional(
                      Type.String({
                        description: 'Users Cvl type ID (shows up when status is LIVE)',
                        examples: ['FULL'],
                      }),
                    ),
                  }),
                ),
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
      toStandardSchemaV1(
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      emailAddress: Type.Optional(
                        Type.String({
                          description: 'email address for user',
                          examples: ['user@example.com'],
                        }),
                      ),
                      firstName: Type.Optional(
                        Type.String({ description: 'User first name', examples: ['Colm'] }),
                      ),
                      id: Type.Optional(
                        Type.Integer({
                          description: 'The User ID for this User',
                          examples: [14059],
                        }),
                      ),
                      lastName: Type.Optional(
                        Type.String({ description: 'User second name', examples: ['User'] }),
                      ),
                      lastlogin: Type.Optional(
                        Type.String({
                          description: 'Timestamp on when user last logged in.',
                          examples: ['2012-01-20T11:21:35.000Z'],
                        }),
                      ),
                      mobileApplicationDetails: Type.Optional(
                        Type.Object({
                          OS: Type.Optional(
                            Type.Union(
                              [Type.Literal('Android'), Type.Literal('IOS'), Type.Literal('OTHER')],
                              { description: 'Operating system of device.' },
                            ),
                          ),
                          businessUserId: Type.Optional(
                            Type.Integer({ description: 'Business user ID', examples: ['14059'] }),
                          ),
                          clientID: Type.Optional(
                            Type.String({
                              description: 'Client ID of user.',
                              examples: ['EBB10F29-A653-4DBA-9C8C-BA79F72F78B0'],
                            }),
                          ),
                          deviceName: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('iPhone'),
                                Type.Literal('Android'),
                                Type.Literal('Other'),
                              ],
                              { description: 'type of device.' },
                            ),
                          ),
                          deviceOSVersion: Type.Optional(
                            Type.String({
                              description: 'OS version for device.',
                              examples: ['14.4'],
                            }),
                          ),
                          mobileApplicationId: Type.Optional(
                            Type.Integer({
                              description: 'Mobile application id for user.',
                              examples: ['18967'],
                            }),
                          ),
                          status: Type.Optional(
                            Type.Union(
                              [
                                Type.Literal('LIVE'),
                                Type.Literal('CLOSED'),
                                Type.Literal('LOCKED'),
                                Type.Literal('SMS_SENT'),
                              ],
                              { description: 'Status of user' },
                            ),
                          ),
                        }),
                      ),
                      mobileNumber: Type.Optional(
                        Type.String({
                          description: 'User mobile number',
                          examples: ['+353871234567'],
                        }),
                      ),
                      role: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal('ADMIN'),
                            Type.Literal('FULL_USER'),
                            Type.Literal('READ_ONLY'),
                            Type.Literal('CARD_ONLY'),
                          ],
                          { description: 'User role' },
                        ),
                      ),
                      status: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal('LIVE'),
                            Type.Literal('CLOSED'),
                            Type.Literal('FROZEN'),
                            Type.Literal('INVITE_SENT'),
                            Type.Literal('SMS_CODE_SENT'),
                          ],
                          { description: 'Status of user' },
                        ),
                      ),
                      userCvl: Type.Optional(
                        Type.String({
                          description: 'Users Cvl type ID (shows up when status is LIVE)',
                          examples: ['FULL'],
                        }),
                      ),
                    }),
                  ),
                ),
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
