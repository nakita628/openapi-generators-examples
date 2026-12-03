import { t, type UnwrapSchema } from 'elysia'

export const V1Model = {
  getAccountsResponse200: t.Object(
    {
      accounts: t.Optional(
        t.Array(
          t.Object(
            {
              balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 23950,
                  description:
                    'the balance of the account (in minor currency units - pence, cent etc. 434050 == 4,340.50 GBP for a GBP account).',
                }),
              ),
              cbic: t.Optional(
                t.String({
                  example: 'CPAYIE2D',
                  description: 'the BIC of the account (provided if currency is EUR).',
                }),
              ),
              ccan: t.Optional(
                t.String({
                  example: '11111111',
                  description: 'the Account Number of the account.',
                }),
              ),
              ciban: t.Optional(
                t.String({
                  example: 'IE54CPAY99119911111111',
                  description: 'the IBAN of the account (provided if currency is EUR).',
                }),
              ),
              cnsc: t.Optional(
                t.String({ example: '232221', description: 'the Sort Code of the account.' }),
              ),
              colour: t.Optional(
                t.String({ example: 'ORANGE', description: 'Internal Use', deprecated: true }),
              ),
              currency: t.Optional(
                t.Object(
                  {
                    code: t.Optional(
                      t.UnionEnum(['EUR', 'GBP'], {
                        description:
                          'The three letter code for the currency - either `EUR` or `GBP`.',
                        default: undefined,
                      }),
                    ),
                    description: t.Optional(
                      t.String({ example: 'Euro', description: 'The name of the currency' }),
                    ),
                  },
                  { title: 'currency', description: 'The currency.' },
                ),
              ),
              defaultAccount: t.Optional(
                t.Boolean({
                  example: true,
                  description:
                    'true if this is the default account for this currency. This will be the account that general fees are taken from (as opposed to per-transaction fees).',
                }),
              ),
              directDebitsAllowed: t.Optional(
                t.Boolean({
                  example: false,
                  description: 'Whether or not direct debits can be set up on this account.',
                }),
              ),
              fopOnly: t.Optional(
                t.Boolean({
                  example: false,
                  description:
                    'Indicates that this account is for collecting Fire Open Payments only. All other payments to this account will be returned.',
                }),
              ),
              ican: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 42,
                  description: 'identifier for the fire.com account (assigned by fire.com)',
                }),
              ),
              name: t.Optional(
                t.String({
                  example: 'Main Account',
                  description: 'the name the user gives to the account to help them identify it.',
                }),
              ),
              status: t.Optional(
                t.UnionEnum(['LIVE', 'BREXIT_MIGRATED'], {
                  description:
                    'Live accounts can be used as normal. Migrated accounts were used before Brexit and are read-only.',
                  default: undefined,
                }),
              ),
            },
            { title: 'Account' },
          ),
        ),
      ),
    },
    { title: 'accounts' },
  ),
  addAccountBody: t.Object(
    {
      acceptFeesAndCharges: t.Optional(
        t.Boolean({ description: 'a field to indicate you accept the fee for a new account' }),
      ),
      accountName: t.Optional(
        t.String({
          maxLength: 50,
          example: 'Operating Account',
          description: 'Name to give the new account',
        }),
      ),
      currency: t.Optional(
        t.UnionEnum(['EUR', 'GBP'], {
          description: 'The currency of the new account',
          default: undefined,
        }),
      ),
    },
    { title: 'newAccount' },
  ),
  addAccountResponse201: t.Object(
    {
      balance: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 23950,
          description:
            'the balance of the account (in minor currency units - pence, cent etc. 434050 == 4,340.50 GBP for a GBP account).',
        }),
      ),
      cbic: t.Optional(
        t.String({
          example: 'CPAYIE2D',
          description: 'the BIC of the account (provided if currency is EUR).',
        }),
      ),
      ccan: t.Optional(
        t.String({ example: '11111111', description: 'the Account Number of the account.' }),
      ),
      ciban: t.Optional(
        t.String({
          example: 'IE54CPAY99119911111111',
          description: 'the IBAN of the account (provided if currency is EUR).',
        }),
      ),
      cnsc: t.Optional(
        t.String({ example: '232221', description: 'the Sort Code of the account.' }),
      ),
      colour: t.Optional(
        t.String({ example: 'ORANGE', description: 'Internal Use', deprecated: true }),
      ),
      currency: t.Optional(
        t.Object(
          {
            code: t.Optional(
              t.UnionEnum(['EUR', 'GBP'], {
                description: 'The three letter code for the currency - either `EUR` or `GBP`.',
                default: undefined,
              }),
            ),
            description: t.Optional(
              t.String({ example: 'Euro', description: 'The name of the currency' }),
            ),
          },
          { title: 'currency', description: 'The currency.' },
        ),
      ),
      defaultAccount: t.Optional(
        t.Boolean({
          example: true,
          description:
            'true if this is the default account for this currency. This will be the account that general fees are taken from (as opposed to per-transaction fees).',
        }),
      ),
      directDebitsAllowed: t.Optional(
        t.Boolean({
          example: false,
          description: 'Whether or not direct debits can be set up on this account.',
        }),
      ),
      fopOnly: t.Optional(
        t.Boolean({
          example: false,
          description:
            'Indicates that this account is for collecting Fire Open Payments only. All other payments to this account will be returned.',
        }),
      ),
      ican: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 42,
          description: 'identifier for the fire.com account (assigned by fire.com)',
        }),
      ),
      name: t.Optional(
        t.String({
          example: 'Main Account',
          description: 'the name the user gives to the account to help them identify it.',
        }),
      ),
      status: t.Optional(
        t.UnionEnum(['LIVE', 'BREXIT_MIGRATED'], {
          description:
            'Live accounts can be used as normal. Migrated accounts were used before Brexit and are read-only.',
          default: undefined,
        }),
      ),
    },
    { title: 'Account' },
  ),
  getAccountByIdParams: t.Object({
    ican: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The ican of the account to retrieve',
    }),
  }),
  getAccountByIdResponse200: t.Object(
    {
      balance: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 23950,
          description:
            'the balance of the account (in minor currency units - pence, cent etc. 434050 == 4,340.50 GBP for a GBP account).',
        }),
      ),
      cbic: t.Optional(
        t.String({
          example: 'CPAYIE2D',
          description: 'the BIC of the account (provided if currency is EUR).',
        }),
      ),
      ccan: t.Optional(
        t.String({ example: '11111111', description: 'the Account Number of the account.' }),
      ),
      ciban: t.Optional(
        t.String({
          example: 'IE54CPAY99119911111111',
          description: 'the IBAN of the account (provided if currency is EUR).',
        }),
      ),
      cnsc: t.Optional(
        t.String({ example: '232221', description: 'the Sort Code of the account.' }),
      ),
      colour: t.Optional(
        t.String({ example: 'ORANGE', description: 'Internal Use', deprecated: true }),
      ),
      currency: t.Optional(
        t.Object(
          {
            code: t.Optional(
              t.UnionEnum(['EUR', 'GBP'], {
                description: 'The three letter code for the currency - either `EUR` or `GBP`.',
                default: undefined,
              }),
            ),
            description: t.Optional(
              t.String({ example: 'Euro', description: 'The name of the currency' }),
            ),
          },
          { title: 'currency', description: 'The currency.' },
        ),
      ),
      defaultAccount: t.Optional(
        t.Boolean({
          example: true,
          description:
            'true if this is the default account for this currency. This will be the account that general fees are taken from (as opposed to per-transaction fees).',
        }),
      ),
      directDebitsAllowed: t.Optional(
        t.Boolean({
          example: false,
          description: 'Whether or not direct debits can be set up on this account.',
        }),
      ),
      fopOnly: t.Optional(
        t.Boolean({
          example: false,
          description:
            'Indicates that this account is for collecting Fire Open Payments only. All other payments to this account will be returned.',
        }),
      ),
      ican: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 42,
          description: 'identifier for the fire.com account (assigned by fire.com)',
        }),
      ),
      name: t.Optional(
        t.String({
          example: 'Main Account',
          description: 'the name the user gives to the account to help them identify it.',
        }),
      ),
      status: t.Optional(
        t.UnionEnum(['LIVE', 'BREXIT_MIGRATED'], {
          description:
            'Live accounts can be used as normal. Migrated accounts were used before Brexit and are read-only.',
          default: undefined,
        }),
      ),
    },
    { title: 'Account' },
  ),
  getTransactionsByIdv1Params: t.Object({
    ican: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The ican of the account to retrieve',
    }),
  }),
  getTransactionsByIdv1Query: t.Object({
    limit: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The number of records to return. Defaults to 10 - max is 200.',
    }),
    offset: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
    }),
  }),
  getTransactionsByIdv1Response200: t.Object(
    {
      dateRangeTo: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1547744156603,
          description: 'milisecond timestamp of date range to value.',
        }),
      ),
      total: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'The total number of card transactions in the list.',
        }),
      ),
      transactions: t.Optional(
        t.Array(
          t.Object(
            {
              amountAfterCharges: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 5000,
                  description:
                    'Net amount lodged or taken from the account after fees and charges were applied.',
                }),
              ),
              amountBeforeCharges: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 5000,
                  description: 'Amount of the transaction before the fees and taxes were applied.',
                }),
              ),
              balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 8500,
                  description:
                    'the balance of the account (in minor currency units - pence, cent etc. 434050 == 4,340.50 GBP for a GBP account).',
                }),
              ),
              batchItemDetails: t.Optional(
                t.Object(
                  {
                    batchItemPublicUuid: t.Optional(
                      t.String({
                        example: 'F2AF3F2B-4406-4199-B249-B354F2CC6019',
                        description: 'The UUID for this item in the batch.',
                      }),
                    ),
                    batchName: t.Optional(
                      t.String({
                        example: 'Payroll 2022-11',
                        description: 'The optional name given to the batch at creation time.',
                      }),
                    ),
                    batchPublicUuid: t.Optional(
                      t.String({
                        example: 'F2AF3F2B-4406-4199-B249-B354F2CC6019',
                        description: 'The UUID for this batch.',
                      }),
                    ),
                    jobNumber: t.Optional(
                      t.String({
                        example: '2018-01-PR',
                        description:
                          'The optional job number given to the batch to link it to your own system.',
                      }),
                    ),
                  },
                  {
                    title: 'batchItemDetails',
                    description:
                      'Details of the batch run if this transaction was part of a batch.',
                  },
                ),
              ),
              card: t.Optional(
                t.Object(
                  {
                    alias: t.Optional(t.String()),
                    cardId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
                    embossBusinessName: t.Optional(t.String()),
                    embossCardName: t.Optional(t.String()),
                    expiryDate: t.Optional(t.Date()),
                    maskedPan: t.Optional(t.String()),
                    provider: t.Optional(t.String()),
                  },
                  { title: 'relatedCard', description: 'Details of the card used (if applicable)' },
                ),
              ),
              currency: t.Optional(
                t.Object(
                  {
                    code: t.Optional(
                      t.UnionEnum(['EUR', 'GBP'], {
                        description:
                          'The three letter code for the currency - either `EUR` or `GBP`.',
                        default: undefined,
                      }),
                    ),
                    description: t.Optional(
                      t.String({ example: 'Euro', description: 'The name of the currency' }),
                    ),
                  },
                  { title: 'currency', description: 'The currency.' },
                ),
              ),
              date: t.Optional(
                t.Date({
                  example: '2021-04-13T11:06:32.437Z',
                  description: 'Date of the transaction',
                }),
              ),
              dateAcknowledged: t.Optional(t.Date({ example: '2021-04-13T11:06:32.437Z' })),
              directDebitDetails: t.Optional(
                t.Object(
                  {
                    directDebitReference: t.Optional(
                      t.String({
                        example: 'VODA-ABC453-1',
                        description: 'The direct debit reference.',
                      }),
                    ),
                    directDebitUuid: t.Optional(
                      t.String({
                        example: '42de0705-e3f1-44fa-8c41-79973eb80eb2',
                        description: 'The UUID for the direct debit payment',
                      }),
                    ),
                    mandateReference: t.Optional(
                      t.String({
                        example: 'CRZ-102190123',
                        description: 'the reference of the mandate',
                      }),
                    ),
                    mandateUUid: t.Optional(
                      t.String({
                        example: 'f171b143-e3eb-47de-85a6-1c1f1108c701',
                        description: 'The UUID for the mandate',
                      }),
                    ),
                    mandateUuid: t.Optional(
                      t.String({
                        example: '28d627c3-1889-44c8-ae59-6f6b20239260',
                        description: 'The UUID for the mandate',
                      }),
                    ),
                    originatorAlias: t.Optional(
                      t.String({
                        example: 'Three',
                        description: 'The Alias of the party who sets up the direct debit.',
                      }),
                    ),
                    originatorLogoUrlLarge: t.Optional(
                      t.String({
                        example:
                          'https://s3-eu-west-1.amazonaws.com/live-fire-assets/prod/49dc9a01-8261-4d98-bebf-c3842c2d3c5d-small.png',
                        description:
                          'URL pointing to a large version of the Originator Logo (if available)',
                      }),
                    ),
                    originatorLogoUrlSmall: t.Optional(
                      t.String({
                        example:
                          'https://s3-eu-west-1.amazonaws.com/live-fire-assets/prod/49dc9a01-8261-4d98-bebf-c3842c2d3c5d-small.png',
                        description:
                          'URL pointing to a small version of the Originator Logo (if available)',
                      }),
                    ),
                    originatorName: t.Optional(
                      t.String({
                        example: 'Vodafone PLC',
                        description: 'The creator of the party who sets up the direct debit.',
                      }),
                    ),
                    originatorReference: t.Optional(
                      t.String({
                        example: 'VODA-123456',
                        description: 'Set by party who sets up the direct debit.',
                      }),
                    ),
                  },
                  {
                    title: 'directDebitDetails',
                    description: 'Details of the direct debit (if applicable)',
                  },
                ),
              ),
              eventUuid: t.Optional(
                t.String({
                  example: '42de0705-e3f1-44fa-8c41-79973eb80eb2',
                  description: 'An internal Fire reference for the transaction (UUID)',
                }),
              ),
              feeAmount: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: 'The amount of the fee, if any.',
                }),
              ),
              fxTradeDetails: t.Optional(
                t.Object(
                  {
                    buyAmount: t.Optional(
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        example: 359,
                        description: 'amount of buyCurrency being bought',
                      }),
                    ),
                    buyCurrency: t.Optional(
                      t.String({ example: 'GBP', description: 'currency which is being bought' }),
                    ),
                    fixedSide: t.Optional(
                      t.String({ example: 'SELL', description: 'type of trade - BUY or SELL' }),
                    ),
                    provider: t.Optional(
                      t.String({
                        example: 'TCC',
                        description: 'The FX provider used to make the trade.',
                      }),
                    ),
                    rate4d: t.Optional(
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        example: 7180,
                        description: 'exchange rate',
                      }),
                    ),
                    sellAmount: t.Optional(
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        example: 500,
                        description: 'amount of sellCurrency being sold',
                      }),
                    ),
                    sellCurrency: t.Optional(
                      t.String({ example: 'EUR', description: 'currency which is being sold' }),
                    ),
                  },
                  { title: 'fxTrade', description: 'Details of the FX trade (if applicable)' },
                ),
              ),
              ican: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 1951,
                  description:
                    'identifier for the fire.com account (assigned by fire.com) This field is only used in the condensed version.',
                }),
              ),
              myRef: t.Optional(
                t.String({
                  example: 'Transfer to main account',
                  description: 'The comment/reference on the transaction',
                }),
              ),
              paymentRequestPublicCode: t.Optional(
                t.String({
                  example: '1abcdefg',
                  description:
                    '(FOP payments only) The FOP Payment Code that was used to make this payment.',
                }),
              ),
              proprietarySchemeDetails: t.Optional(
                t.Array(
                  t.Object({
                    data: t.Optional(
                      t.String({
                        example:
                          'remittanceInfoUnstructured^FIRE440286865OD1|instructionId^O223151336499079',
                        description:
                          'the scheme proprietary data - key pairs separated by | and key/values separated by ^',
                      }),
                    ),
                    type: t.Optional(
                      t.String({
                        example: 'SCT',
                        description:
                          'the type of proprietary scheme - SCT for SEPA, FPS for Faster Payments etc.',
                      }),
                    ),
                  }),
                  {
                    title: 'proprietarySchemeDetails',
                    description:
                      'Extra details about the transaction based on the scheme used to make the payment.',
                  },
                ),
              ),
              refId: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 26774,
                  description: 'The id of the transaction.',
                }),
              ),
              relatedParty: t.Optional(
                t.Union(
                  [
                    t.Object(
                      {
                        account: t.Optional(
                          t.Object({
                            accountNumber: t.Optional(
                              t.String({
                                example: '11111111',
                                description: 'the Account Number of the account.',
                              }),
                            ),
                            alias: t.Optional(
                              t.String({
                                example: 'Main Account',
                                description:
                                  'the name the user gives to the account to help them identify it.',
                              }),
                            ),
                            bic: t.Optional(
                              t.String({
                                example: 'CPAYIE2D',
                                description:
                                  'the BIC of the account (provided if currency is EUR).',
                              }),
                            ),
                            iban: t.Optional(
                              t.String({
                                example: 'IE54CPAY99119911111111',
                                description:
                                  'the IBAN of the account (provided if currency is EUR).',
                              }),
                            ),
                            id: t.Optional(
                              t.Integer({
                                format: 'int64',
                                maximum: 9007199254740991,
                                example: 42,
                                description:
                                  'identifier for the fire.com account (assigned by fire.com)',
                              }),
                            ),
                            nsc: t.Optional(
                              t.String({
                                example: '232221',
                                description: 'the Sort Code of the account.',
                              }),
                            ),
                          }),
                        ),
                        type: t.Optional(t.Literal('FIRE_ACCOUNT')),
                      },
                      { title: 'relatedPartyFireAccount' },
                    ),
                    t.Object(
                      {
                        account: t.Optional(
                          t.Object({
                            accountNumber: t.Optional(
                              t.String({
                                example: '11111111',
                                description: 'the Account Number of the account.',
                              }),
                            ),
                            alias: t.Optional(
                              t.String({
                                example: 'Main Account',
                                description:
                                  'the name the user gives to the account to help them identify it.',
                              }),
                            ),
                            bic: t.Optional(
                              t.String({
                                example: 'CPAYIE2D',
                                description:
                                  'the BIC of the account (provided if currency is EUR).',
                              }),
                            ),
                            iban: t.Optional(
                              t.String({
                                example: 'IE54CPAY99119911111111',
                                description:
                                  'the IBAN of the account (provided if currency is EUR).',
                              }),
                            ),
                            id: t.Optional(
                              t.Integer({ format: 'int64', maximum: 9007199254740991 }),
                            ),
                            nsc: t.Optional(
                              t.String({
                                example: '232221',
                                description: 'the Sort Code of the account.',
                              }),
                            ),
                          }),
                        ),
                        type: t.Optional(t.Literal('EXTERNAL_ACCOUNT')),
                      },
                      { title: 'relatedPartyExternalAccount' },
                    ),
                    t.Object(
                      {
                        account: t.Optional(
                          t.Object({
                            accountNumber: t.Optional(
                              t.String({
                                example: '00000000',
                                description:
                                  'The account number of the Withdrawl account in reference',
                              }),
                            ),
                            alias: t.Optional(
                              t.String({
                                example: 'Smyth and Co.',
                                description: 'The Alias name of the Withdrawl account in reference',
                              }),
                            ),
                            bic: t.Optional(
                              t.String({
                                example: 'CPAYIE2D',
                                description: 'The BIC of the Withdrawl account in reference',
                              }),
                            ),
                            iban: t.Optional(
                              t.String({
                                example: 'IE76CPAY99119900000000',
                                description: 'The BIC of the Withdrawl account in reference',
                              }),
                            ),
                            id: t.Optional(
                              t.Integer({
                                format: 'int64',
                                maximum: 9007199254740991,
                                example: 123,
                                description: 'The ID number of the Withdrawl account in reference',
                              }),
                            ),
                            nsc: t.Optional(
                              t.String({
                                example: '991199',
                                description:
                                  '(Conditional) Provide this field if using Mode 2 and the payee account is in GBP.',
                              }),
                            ),
                          }),
                        ),
                        type: t.Optional(t.Literal('WITHDRAWAL_ACCOUNT')),
                      },
                      { title: 'relatedPartyPayee' },
                    ),
                    t.Object(
                      {
                        cardMerchant: t.Optional(
                          t.Object({
                            acquirerIdDe32: t.Optional(t.String({ example: 6011329 })),
                            additionalAmtDe54: t.Optional(t.String()),
                            additionalDataDe124: t.Optional(t.String()),
                            additionalDataDe48: t.Optional(t.String({ example: '010X610500000' })),
                            authCodeDe38: t.Optional(t.String({ example: '177449' })),
                            authorisedByGps: t.Optional(t.String({ example: 'N' })),
                            avsResult: t.Optional(t.String({ example: 'N' })),
                            billAmt: t.Optional(
                              t.Integer({
                                format: 'int64',
                                maximum: 9007199254740991,
                                example: -1000,
                              }),
                            ),
                            billCcy: t.Optional(t.String({ example: '978' })),
                            expiryDate: t.Optional(t.String()),
                            mccCode: t.Optional(t.String({ example: '5521' })),
                            merchIdDe42: t.Optional(t.String({ example: 13152429 })),
                            merchNameDe43: t.Optional(t.String({ example: 'ABC Coffee Shop' })),
                            mtId: t.Optional(t.String({ example: '0100' })),
                            posDataDe22: t.Optional(t.String({ example: '051' })),
                            posDataDe61: t.Optional(t.String({ example: 1000030037299999 })),
                            posTermnlDe41: t.Optional(t.String({ example: '80266721' })),
                            procCode: t.Optional(t.String({ example: '000000' })),
                            recordDataDe120: t.Optional(t.String()),
                            respCodeDe39: t.Optional(t.String({ example: '00' })),
                            retRefNoDe37: t.Optional(t.String({ example: 10900006720 })),
                            statusCode: t.Optional(t.String({ example: '00' })),
                            token: t.Optional(t.String({ example: '976307363' })),
                            txnAmt4d: t.Optional(
                              t.Integer({
                                format: 'int64',
                                maximum: 9007199254740991,
                                example: 1000,
                              }),
                            ),
                            txnCcy: t.Optional(t.String({ example: '978' })),
                            txnCtry: t.Optional(t.String({ example: 'IRL' })),
                            txnDesc: t.Optional(t.String({ example: 'ABC Coffee Shop' })),
                            txnStatCode: t.Optional(t.String({ example: 'A' })),
                            txnType: t.Optional(t.String({ example: 'A' })),
                          }),
                        ),
                        type: t.Optional(
                          t.UnionEnum(['CARD_MERCHANT', 'CARD_ATM'], { default: undefined }),
                        ),
                      },
                      { title: 'relatedPartyCardPayment' },
                    ),
                  ],
                  {
                    title: 'relatedParty',
                    description: 'Details of the related third party involved in the transaction.',
                  },
                ),
              ),
              taxAmount: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description:
                    'The amount of the tax, if any (e.g. Stamp duty for ATM transactions)',
                }),
              ),
              txnId: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 30157,
                  description:
                    'The id of this side of the transaction (each transaction has two sides - a to and a from). This is used to get the details of the transaction.',
                }),
              ),
              type: t.Optional(
                t.String({
                  example: 'WITHDRAWAL',
                  description:
                    'The type of the transaction:\n* `LODGEMENT` - Bank Transfer received\n* `PIS_LODGEMENT` - Fire Open Payments Lodgement received\n* `MANUAL_TRANSFER` - Manual Transfer to\n* `WITHDRAWAL` - Bank Transfer sent\n* `REVERSAL` - Credit Reversal\n* `DIRECT_DEBIT` - A direct debit.\n* `DIRECT_DEBIT_REPRESENTED` - A Direct Debit that was requested again after initially failing.\n* `DIRECT_DEBIT_REFUND` - A refund of a Direct debit.\n* `INTERNAL_TRANSFER_TO` - Internal Transfer sent (between two of my accounts of the same currency)\n* `INTERNAL_TRANSFER_FROM` - Internal Transfer received (between two of my accounts of the same currency)\n* `WITHDRAWAL_RETURNED` - Bank Transfer sent returned\n* `LODGEMENT_REVERSED` - Bank Transfer received returned\n* `FX_INTERNAL_TRANSFER_FROM` - FX Internal Transfer received (between two of my accounts of different currency)\n* `FX_INTERNAL_TRANSFER_TO` - FX Internal Transfer sent (between two of my accounts of different currency)\n* `CREATE_CARD` - The fee taken when a debit card is issued.\n* `ADD_ACCOUNT` - The fee taken when an account is created.\n* `CREATE_ADDITIONAL_USER` - The fee taken when an additional user is created.       \n* `CARD_POS_CONTACT_DEBIT` - Card used in store; read by magnetic stripe or pin\n* `CARD_POS_CONTACT_CREDIT` - Card used in store; read by magnetic stripe or pin\n* `CARD_POS_CONTACTLESS_DEBIT` - Card used in store; read by NFC\n* `CARD_POS_CONTACTLESS_CREDIT` - Card used in store; read by NFC\n* `CARD_ECOMMERCE_DEBIT` - Card used on the internet\n* `CARD_ECOMMERCE_CREDIT` - Card used on the internet\n* `CARD_ATM_DEBIT` - Card used in an ATM\n* `CARD_ATM_CREDIT` - Card used in an ATM\n* `CARD_INTERNATIONAL_POS_CONTACT_DEBIT` - Card used in store in non-processing currency; read by magnetic stripe or pin\n* `CARD_INTERNATIONAL_POS_CONTACT_CREDIT` - Card used in store in non-processing currency; read by magnetic stripe or pin\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT` - Card used in store in non-processing currency; read by NFC\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT` - Card used in store in non-processing currency; read by NFC\n* `CARD_INTERNATIONAL_ECOMMERCE_DEBIT\t` - Card used on the internet in non-processing currency\n* `CARD_INTERNATIONAL_ECOMMERCE_CREDIT` - Card used on the internet in non-processing currency\n* `CARD_INTERNATIONAL_ATM_DEBIT` - Card used in an ATM in non-processing currency\n* `CARD_INTERNATIONAL_ATM_CREDIT` - Card used in an ATM in non-processing currency\n* `CARD_POS_CONTACT_DEBIT_REVERSAL` - Card used in store; read by magnetic stripe or pin - reversed\n* `CARD_POS_CONTACT_CREDIT_REVERSAL` - Card used in store; read by magnetic stripe or pin - reversed\n* `CARD_POS_CONTACTLESS_DEBIT_REVERSAL` - Card used in store; read by NFC - reversed\n* `CARD_POS_CONTACTLESS_CREDIT_REVERSAL` - Card used in store; read by NFC - reversed\n* `CARD_ECOMMERCE_DEBIT_REVERSAL\t` - Card used on the internet - reversed\n* `CARD_ECOMMERCE_CREDIT_REVERSAL` - Card used on the internet - reversed\n* `CARD_ATM_DEBIT_REVERSAL` - Card used in an ATM - reversed\n* `CARD_ATM_CREDIT_REVERSAL` - Card used in an ATM - reversed\n* `CARD_INTERNATIONAL_POS_CONTACT_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by magnetic stripe or pin - reversed\n* `CARD_INTERNATIONAL_POS_CONTACT_CREDIT_REVERSAL` - Card used in store in non-processing currency; read by magnetic stripe or pin - reversed\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT_REVERSAL` - One or more of the transaction types above. This field can be repeated multiple times to allow for multiple transaction types.\n* `CARD_INTERNATIONAL_ECOMMERCE_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_ECOMMERCE_CREDIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_ATM_DEBIT_REVERSAL` - Card used on the internet in non-processing currency - reversed\n* `CARD_INTERNATIONAL_ATM_CREDIT_REVERSAL` - Card used on the internet in non-processing currency - reversed\n',
                }),
              ),
              yourRef: t.Optional(
                t.String({
                  example: 'From John Smith',
                  description:
                    'The comment/reference on the transaction that appears on the recipients statement. Only for withdrawals',
                }),
              ),
            },
            { title: 'transaction' },
          ),
        ),
      ),
    },
    { title: 'cardTransactionsv1' },
  ),
  getTransactionsFilteredByIdParams: t.Object({
    ican: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The ican of the account to retrieve',
    }),
  }),
  getTransactionsFilteredByIdQuery: t.Object({
    dateRangeFrom: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'A millisecond epoch time specifying the date range start date.',
    }),
    dateRangeTo: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'A millisecond epoch time specifying the date range end date.',
    }),
    searchKeyword: t.String({
      description: 'Search term to filter by from the reference field (`myRef`).',
    }),
    transactionTypes: t.Array(t.String(), {
      description:
        'One or more of the transaction types above. This field can be repeated multiple times to allow for multiple transaction types.',
    }),
    offset: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description:
        'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
    }),
  }),
  getTransactionsFilteredByIdResponse200: t.Object(
    {
      dateRangeTo: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1547744156603,
          description: 'milisecond timestamp of date range to value.',
        }),
      ),
      total: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'The total number of card transactions in the list.',
        }),
      ),
      transactions: t.Optional(
        t.Array(
          t.Object(
            {
              amountAfterCharges: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 5000,
                  description:
                    'Net amount lodged or taken from the account after fees and charges were applied.',
                }),
              ),
              amountBeforeCharges: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 5000,
                  description: 'Amount of the transaction before the fees and taxes were applied.',
                }),
              ),
              balance: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 8500,
                  description:
                    'the balance of the account (in minor currency units - pence, cent etc. 434050 == 4,340.50 GBP for a GBP account).',
                }),
              ),
              batchItemDetails: t.Optional(
                t.Object(
                  {
                    batchItemPublicUuid: t.Optional(
                      t.String({
                        example: 'F2AF3F2B-4406-4199-B249-B354F2CC6019',
                        description: 'The UUID for this item in the batch.',
                      }),
                    ),
                    batchName: t.Optional(
                      t.String({
                        example: 'Payroll 2022-11',
                        description: 'The optional name given to the batch at creation time.',
                      }),
                    ),
                    batchPublicUuid: t.Optional(
                      t.String({
                        example: 'F2AF3F2B-4406-4199-B249-B354F2CC6019',
                        description: 'The UUID for this batch.',
                      }),
                    ),
                    jobNumber: t.Optional(
                      t.String({
                        example: '2018-01-PR',
                        description:
                          'The optional job number given to the batch to link it to your own system.',
                      }),
                    ),
                  },
                  {
                    title: 'batchItemDetails',
                    description:
                      'Details of the batch run if this transaction was part of a batch.',
                  },
                ),
              ),
              card: t.Optional(
                t.Object(
                  {
                    alias: t.Optional(t.String()),
                    cardId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
                    embossBusinessName: t.Optional(t.String()),
                    embossCardName: t.Optional(t.String()),
                    expiryDate: t.Optional(t.Date()),
                    maskedPan: t.Optional(t.String()),
                    provider: t.Optional(t.String()),
                  },
                  { title: 'relatedCard', description: 'Details of the card used (if applicable)' },
                ),
              ),
              currency: t.Optional(
                t.Object(
                  {
                    code: t.Optional(
                      t.UnionEnum(['EUR', 'GBP'], {
                        description:
                          'The three letter code for the currency - either `EUR` or `GBP`.',
                        default: undefined,
                      }),
                    ),
                    description: t.Optional(
                      t.String({ example: 'Euro', description: 'The name of the currency' }),
                    ),
                  },
                  { title: 'currency', description: 'The currency.' },
                ),
              ),
              date: t.Optional(
                t.Date({
                  example: '2021-04-13T11:06:32.437Z',
                  description: 'Date of the transaction',
                }),
              ),
              dateAcknowledged: t.Optional(t.Date({ example: '2021-04-13T11:06:32.437Z' })),
              directDebitDetails: t.Optional(
                t.Object(
                  {
                    directDebitReference: t.Optional(
                      t.String({
                        example: 'VODA-ABC453-1',
                        description: 'The direct debit reference.',
                      }),
                    ),
                    directDebitUuid: t.Optional(
                      t.String({
                        example: '42de0705-e3f1-44fa-8c41-79973eb80eb2',
                        description: 'The UUID for the direct debit payment',
                      }),
                    ),
                    mandateReference: t.Optional(
                      t.String({
                        example: 'CRZ-102190123',
                        description: 'the reference of the mandate',
                      }),
                    ),
                    mandateUUid: t.Optional(
                      t.String({
                        example: 'f171b143-e3eb-47de-85a6-1c1f1108c701',
                        description: 'The UUID for the mandate',
                      }),
                    ),
                    mandateUuid: t.Optional(
                      t.String({
                        example: '28d627c3-1889-44c8-ae59-6f6b20239260',
                        description: 'The UUID for the mandate',
                      }),
                    ),
                    originatorAlias: t.Optional(
                      t.String({
                        example: 'Three',
                        description: 'The Alias of the party who sets up the direct debit.',
                      }),
                    ),
                    originatorLogoUrlLarge: t.Optional(
                      t.String({
                        example:
                          'https://s3-eu-west-1.amazonaws.com/live-fire-assets/prod/49dc9a01-8261-4d98-bebf-c3842c2d3c5d-small.png',
                        description:
                          'URL pointing to a large version of the Originator Logo (if available)',
                      }),
                    ),
                    originatorLogoUrlSmall: t.Optional(
                      t.String({
                        example:
                          'https://s3-eu-west-1.amazonaws.com/live-fire-assets/prod/49dc9a01-8261-4d98-bebf-c3842c2d3c5d-small.png',
                        description:
                          'URL pointing to a small version of the Originator Logo (if available)',
                      }),
                    ),
                    originatorName: t.Optional(
                      t.String({
                        example: 'Vodafone PLC',
                        description: 'The creator of the party who sets up the direct debit.',
                      }),
                    ),
                    originatorReference: t.Optional(
                      t.String({
                        example: 'VODA-123456',
                        description: 'Set by party who sets up the direct debit.',
                      }),
                    ),
                  },
                  {
                    title: 'directDebitDetails',
                    description: 'Details of the direct debit (if applicable)',
                  },
                ),
              ),
              eventUuid: t.Optional(
                t.String({
                  example: '42de0705-e3f1-44fa-8c41-79973eb80eb2',
                  description: 'An internal Fire reference for the transaction (UUID)',
                }),
              ),
              feeAmount: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: 'The amount of the fee, if any.',
                }),
              ),
              fxTradeDetails: t.Optional(
                t.Object(
                  {
                    buyAmount: t.Optional(
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        example: 359,
                        description: 'amount of buyCurrency being bought',
                      }),
                    ),
                    buyCurrency: t.Optional(
                      t.String({ example: 'GBP', description: 'currency which is being bought' }),
                    ),
                    fixedSide: t.Optional(
                      t.String({ example: 'SELL', description: 'type of trade - BUY or SELL' }),
                    ),
                    provider: t.Optional(
                      t.String({
                        example: 'TCC',
                        description: 'The FX provider used to make the trade.',
                      }),
                    ),
                    rate4d: t.Optional(
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        example: 7180,
                        description: 'exchange rate',
                      }),
                    ),
                    sellAmount: t.Optional(
                      t.Integer({
                        format: 'int64',
                        maximum: 9007199254740991,
                        example: 500,
                        description: 'amount of sellCurrency being sold',
                      }),
                    ),
                    sellCurrency: t.Optional(
                      t.String({ example: 'EUR', description: 'currency which is being sold' }),
                    ),
                  },
                  { title: 'fxTrade', description: 'Details of the FX trade (if applicable)' },
                ),
              ),
              ican: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 1951,
                  description:
                    'identifier for the fire.com account (assigned by fire.com) This field is only used in the condensed version.',
                }),
              ),
              myRef: t.Optional(
                t.String({
                  example: 'Transfer to main account',
                  description: 'The comment/reference on the transaction',
                }),
              ),
              paymentRequestPublicCode: t.Optional(
                t.String({
                  example: '1abcdefg',
                  description:
                    '(FOP payments only) The FOP Payment Code that was used to make this payment.',
                }),
              ),
              proprietarySchemeDetails: t.Optional(
                t.Array(
                  t.Object({
                    data: t.Optional(
                      t.String({
                        example:
                          'remittanceInfoUnstructured^FIRE440286865OD1|instructionId^O223151336499079',
                        description:
                          'the scheme proprietary data - key pairs separated by | and key/values separated by ^',
                      }),
                    ),
                    type: t.Optional(
                      t.String({
                        example: 'SCT',
                        description:
                          'the type of proprietary scheme - SCT for SEPA, FPS for Faster Payments etc.',
                      }),
                    ),
                  }),
                  {
                    title: 'proprietarySchemeDetails',
                    description:
                      'Extra details about the transaction based on the scheme used to make the payment.',
                  },
                ),
              ),
              refId: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 26774,
                  description: 'The id of the transaction.',
                }),
              ),
              relatedParty: t.Optional(
                t.Union(
                  [
                    t.Object(
                      {
                        account: t.Optional(
                          t.Object({
                            accountNumber: t.Optional(
                              t.String({
                                example: '11111111',
                                description: 'the Account Number of the account.',
                              }),
                            ),
                            alias: t.Optional(
                              t.String({
                                example: 'Main Account',
                                description:
                                  'the name the user gives to the account to help them identify it.',
                              }),
                            ),
                            bic: t.Optional(
                              t.String({
                                example: 'CPAYIE2D',
                                description:
                                  'the BIC of the account (provided if currency is EUR).',
                              }),
                            ),
                            iban: t.Optional(
                              t.String({
                                example: 'IE54CPAY99119911111111',
                                description:
                                  'the IBAN of the account (provided if currency is EUR).',
                              }),
                            ),
                            id: t.Optional(
                              t.Integer({
                                format: 'int64',
                                maximum: 9007199254740991,
                                example: 42,
                                description:
                                  'identifier for the fire.com account (assigned by fire.com)',
                              }),
                            ),
                            nsc: t.Optional(
                              t.String({
                                example: '232221',
                                description: 'the Sort Code of the account.',
                              }),
                            ),
                          }),
                        ),
                        type: t.Optional(t.Literal('FIRE_ACCOUNT')),
                      },
                      { title: 'relatedPartyFireAccount' },
                    ),
                    t.Object(
                      {
                        account: t.Optional(
                          t.Object({
                            accountNumber: t.Optional(
                              t.String({
                                example: '11111111',
                                description: 'the Account Number of the account.',
                              }),
                            ),
                            alias: t.Optional(
                              t.String({
                                example: 'Main Account',
                                description:
                                  'the name the user gives to the account to help them identify it.',
                              }),
                            ),
                            bic: t.Optional(
                              t.String({
                                example: 'CPAYIE2D',
                                description:
                                  'the BIC of the account (provided if currency is EUR).',
                              }),
                            ),
                            iban: t.Optional(
                              t.String({
                                example: 'IE54CPAY99119911111111',
                                description:
                                  'the IBAN of the account (provided if currency is EUR).',
                              }),
                            ),
                            id: t.Optional(
                              t.Integer({ format: 'int64', maximum: 9007199254740991 }),
                            ),
                            nsc: t.Optional(
                              t.String({
                                example: '232221',
                                description: 'the Sort Code of the account.',
                              }),
                            ),
                          }),
                        ),
                        type: t.Optional(t.Literal('EXTERNAL_ACCOUNT')),
                      },
                      { title: 'relatedPartyExternalAccount' },
                    ),
                    t.Object(
                      {
                        account: t.Optional(
                          t.Object({
                            accountNumber: t.Optional(
                              t.String({
                                example: '00000000',
                                description:
                                  'The account number of the Withdrawl account in reference',
                              }),
                            ),
                            alias: t.Optional(
                              t.String({
                                example: 'Smyth and Co.',
                                description: 'The Alias name of the Withdrawl account in reference',
                              }),
                            ),
                            bic: t.Optional(
                              t.String({
                                example: 'CPAYIE2D',
                                description: 'The BIC of the Withdrawl account in reference',
                              }),
                            ),
                            iban: t.Optional(
                              t.String({
                                example: 'IE76CPAY99119900000000',
                                description: 'The BIC of the Withdrawl account in reference',
                              }),
                            ),
                            id: t.Optional(
                              t.Integer({
                                format: 'int64',
                                maximum: 9007199254740991,
                                example: 123,
                                description: 'The ID number of the Withdrawl account in reference',
                              }),
                            ),
                            nsc: t.Optional(
                              t.String({
                                example: '991199',
                                description:
                                  '(Conditional) Provide this field if using Mode 2 and the payee account is in GBP.',
                              }),
                            ),
                          }),
                        ),
                        type: t.Optional(t.Literal('WITHDRAWAL_ACCOUNT')),
                      },
                      { title: 'relatedPartyPayee' },
                    ),
                    t.Object(
                      {
                        cardMerchant: t.Optional(
                          t.Object({
                            acquirerIdDe32: t.Optional(t.String({ example: 6011329 })),
                            additionalAmtDe54: t.Optional(t.String()),
                            additionalDataDe124: t.Optional(t.String()),
                            additionalDataDe48: t.Optional(t.String({ example: '010X610500000' })),
                            authCodeDe38: t.Optional(t.String({ example: '177449' })),
                            authorisedByGps: t.Optional(t.String({ example: 'N' })),
                            avsResult: t.Optional(t.String({ example: 'N' })),
                            billAmt: t.Optional(
                              t.Integer({
                                format: 'int64',
                                maximum: 9007199254740991,
                                example: -1000,
                              }),
                            ),
                            billCcy: t.Optional(t.String({ example: '978' })),
                            expiryDate: t.Optional(t.String()),
                            mccCode: t.Optional(t.String({ example: '5521' })),
                            merchIdDe42: t.Optional(t.String({ example: 13152429 })),
                            merchNameDe43: t.Optional(t.String({ example: 'ABC Coffee Shop' })),
                            mtId: t.Optional(t.String({ example: '0100' })),
                            posDataDe22: t.Optional(t.String({ example: '051' })),
                            posDataDe61: t.Optional(t.String({ example: 1000030037299999 })),
                            posTermnlDe41: t.Optional(t.String({ example: '80266721' })),
                            procCode: t.Optional(t.String({ example: '000000' })),
                            recordDataDe120: t.Optional(t.String()),
                            respCodeDe39: t.Optional(t.String({ example: '00' })),
                            retRefNoDe37: t.Optional(t.String({ example: 10900006720 })),
                            statusCode: t.Optional(t.String({ example: '00' })),
                            token: t.Optional(t.String({ example: '976307363' })),
                            txnAmt4d: t.Optional(
                              t.Integer({
                                format: 'int64',
                                maximum: 9007199254740991,
                                example: 1000,
                              }),
                            ),
                            txnCcy: t.Optional(t.String({ example: '978' })),
                            txnCtry: t.Optional(t.String({ example: 'IRL' })),
                            txnDesc: t.Optional(t.String({ example: 'ABC Coffee Shop' })),
                            txnStatCode: t.Optional(t.String({ example: 'A' })),
                            txnType: t.Optional(t.String({ example: 'A' })),
                          }),
                        ),
                        type: t.Optional(
                          t.UnionEnum(['CARD_MERCHANT', 'CARD_ATM'], { default: undefined }),
                        ),
                      },
                      { title: 'relatedPartyCardPayment' },
                    ),
                  ],
                  {
                    title: 'relatedParty',
                    description: 'Details of the related third party involved in the transaction.',
                  },
                ),
              ),
              taxAmount: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description:
                    'The amount of the tax, if any (e.g. Stamp duty for ATM transactions)',
                }),
              ),
              txnId: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 30157,
                  description:
                    'The id of this side of the transaction (each transaction has two sides - a to and a from). This is used to get the details of the transaction.',
                }),
              ),
              type: t.Optional(
                t.String({
                  example: 'WITHDRAWAL',
                  description:
                    'The type of the transaction:\n* `LODGEMENT` - Bank Transfer received\n* `PIS_LODGEMENT` - Fire Open Payments Lodgement received\n* `MANUAL_TRANSFER` - Manual Transfer to\n* `WITHDRAWAL` - Bank Transfer sent\n* `REVERSAL` - Credit Reversal\n* `DIRECT_DEBIT` - A direct debit.\n* `DIRECT_DEBIT_REPRESENTED` - A Direct Debit that was requested again after initially failing.\n* `DIRECT_DEBIT_REFUND` - A refund of a Direct debit.\n* `INTERNAL_TRANSFER_TO` - Internal Transfer sent (between two of my accounts of the same currency)\n* `INTERNAL_TRANSFER_FROM` - Internal Transfer received (between two of my accounts of the same currency)\n* `WITHDRAWAL_RETURNED` - Bank Transfer sent returned\n* `LODGEMENT_REVERSED` - Bank Transfer received returned\n* `FX_INTERNAL_TRANSFER_FROM` - FX Internal Transfer received (between two of my accounts of different currency)\n* `FX_INTERNAL_TRANSFER_TO` - FX Internal Transfer sent (between two of my accounts of different currency)\n* `CREATE_CARD` - The fee taken when a debit card is issued.\n* `ADD_ACCOUNT` - The fee taken when an account is created.\n* `CREATE_ADDITIONAL_USER` - The fee taken when an additional user is created.       \n* `CARD_POS_CONTACT_DEBIT` - Card used in store; read by magnetic stripe or pin\n* `CARD_POS_CONTACT_CREDIT` - Card used in store; read by magnetic stripe or pin\n* `CARD_POS_CONTACTLESS_DEBIT` - Card used in store; read by NFC\n* `CARD_POS_CONTACTLESS_CREDIT` - Card used in store; read by NFC\n* `CARD_ECOMMERCE_DEBIT` - Card used on the internet\n* `CARD_ECOMMERCE_CREDIT` - Card used on the internet\n* `CARD_ATM_DEBIT` - Card used in an ATM\n* `CARD_ATM_CREDIT` - Card used in an ATM\n* `CARD_INTERNATIONAL_POS_CONTACT_DEBIT` - Card used in store in non-processing currency; read by magnetic stripe or pin\n* `CARD_INTERNATIONAL_POS_CONTACT_CREDIT` - Card used in store in non-processing currency; read by magnetic stripe or pin\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT` - Card used in store in non-processing currency; read by NFC\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT` - Card used in store in non-processing currency; read by NFC\n* `CARD_INTERNATIONAL_ECOMMERCE_DEBIT\t` - Card used on the internet in non-processing currency\n* `CARD_INTERNATIONAL_ECOMMERCE_CREDIT` - Card used on the internet in non-processing currency\n* `CARD_INTERNATIONAL_ATM_DEBIT` - Card used in an ATM in non-processing currency\n* `CARD_INTERNATIONAL_ATM_CREDIT` - Card used in an ATM in non-processing currency\n* `CARD_POS_CONTACT_DEBIT_REVERSAL` - Card used in store; read by magnetic stripe or pin - reversed\n* `CARD_POS_CONTACT_CREDIT_REVERSAL` - Card used in store; read by magnetic stripe or pin - reversed\n* `CARD_POS_CONTACTLESS_DEBIT_REVERSAL` - Card used in store; read by NFC - reversed\n* `CARD_POS_CONTACTLESS_CREDIT_REVERSAL` - Card used in store; read by NFC - reversed\n* `CARD_ECOMMERCE_DEBIT_REVERSAL\t` - Card used on the internet - reversed\n* `CARD_ECOMMERCE_CREDIT_REVERSAL` - Card used on the internet - reversed\n* `CARD_ATM_DEBIT_REVERSAL` - Card used in an ATM - reversed\n* `CARD_ATM_CREDIT_REVERSAL` - Card used in an ATM - reversed\n* `CARD_INTERNATIONAL_POS_CONTACT_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by magnetic stripe or pin - reversed\n* `CARD_INTERNATIONAL_POS_CONTACT_CREDIT_REVERSAL` - Card used in store in non-processing currency; read by magnetic stripe or pin - reversed\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT_REVERSAL` - One or more of the transaction types above. This field can be repeated multiple times to allow for multiple transaction types.\n* `CARD_INTERNATIONAL_ECOMMERCE_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_ECOMMERCE_CREDIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_ATM_DEBIT_REVERSAL` - Card used on the internet in non-processing currency - reversed\n* `CARD_INTERNATIONAL_ATM_CREDIT_REVERSAL` - Card used on the internet in non-processing currency - reversed\n',
                }),
              ),
              yourRef: t.Optional(
                t.String({
                  example: 'From John Smith',
                  description:
                    'The comment/reference on the transaction that appears on the recipients statement. Only for withdrawals',
                }),
              ),
            },
            { title: 'transaction' },
          ),
        ),
      ),
    },
    { title: 'cardTransactionsv1' },
  ),
  createApiApplicationBody: t.Object(
    {
      applicationName: t.Optional(
        t.String({
          example: 'Batch Processing API',
          description: 'A name for the API Application to help you identify it',
        }),
      ),
      enabled: t.Optional(
        t.Boolean({
          example: true,
          description: 'Whether or not this API Application can be used',
        }),
      ),
      expiry: t.Optional(
        t.Date({
          example: '2019-08-22T07:48:56.460Z',
          description: 'The date that this API Application can no longer be used.',
        }),
      ),
      ican: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            'The ICAN of one of your Fire accounts. Restrict this API Application to a certan account.',
        }),
      ),
      numberOfPayeeApprovalsRequired: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'Number of approvals required to create a payee in a batch',
        }),
      ),
      numberOfPaymentApprovalsRequired: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'Number of approvals required to process a payment in a batch',
        }),
      ),
      permissions: t.Optional(
        t.Array(t.String(), {
          example: ['PERM_BUSINESS_POST_PAYMENT_REQUEST', 'PERM_BUSINESS_GET_ASPSPS'],
          description: 'The list of permissions required',
        }),
      ),
    },
    { title: 'newApiApplication' },
  ),
  createApiApplicationResponse200: t.Object(
    {
      applicationId: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 45345,
          description: 'The ID of the API Application',
        }),
      ),
      clientId: t.Optional(
        t.String({
          example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
          description: 'The Client ID of the new API Application',
        }),
      ),
      clientKey: t.Optional(
        t.String({
          example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
          description: 'The Client Key of the new API Application',
        }),
      ),
      enabled: t.Optional(
        t.Boolean({
          example: true,
          description: 'Whether or not this API Application can be used',
        }),
      ),
      expiry: t.Optional(
        t.Date({
          example: '2019-08-22T07:48:56.460Z',
          description: 'The date that this API Application can no longer be used.',
        }),
      ),
      ican: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description:
            'The ICAN of one of your Fire accounts. Restrict this API Application to a certan account.',
        }),
      ),
      numberOfPayeeApprovalsRequired: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'Number of approvals required to create a payee in a batch',
        }),
      ),
      numberOfPaymentApprovalsRequired: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'Number of approvals required to process a payment in a batch',
        }),
      ),
      refreshToken: t.Optional(
        t.String({
          example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
          description: 'The Refresh Token of the new API Application',
        }),
      ),
    },
    { title: 'apiApplication' },
  ),
  authenticateBody: t.Object(
    {
      clientId: t.Optional(
        t.String({
          example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
          description: 'The Client ID for this API Application',
        }),
      ),
      clientSecret: t.Optional(
        t.String({
          example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
          description:
            'The SHA256 hash of the nonce above and the app’s Client Key. The Client Key will only be shown to you when you create the app, so don’t forget to save it somewhere safe. SECRET=( `/bin/echo -n $NONCE$CLIENT_KEY | sha256sum` ).',
        }),
      ),
      grantType: t.Optional(
        t.Literal('AccessToken', {
          description:
            'Always `AccessToken`. (This will change to `refresh_token` in a future release.)',
        }),
      ),
      nonce: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 728345638475,
          description:
            'A random non-repeating number used as a salt for the `clientSecret` below. The simplest nonce is a unix time.',
        }),
      ),
      refreshToken: t.Optional(
        t.String({
          example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
          description: 'The Refresh Token for this API Application',
        }),
      ),
    },
    { title: 'authentication' },
  ),
  authenticateResponse200: t.Object(
    {
      accessToken: t.Optional(
        t.String({
          example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
          description: 'The App Bearer Access Token you can use in further API calls.',
        }),
      ),
      apiApplicationId: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 433,
          description: 'The ID of the application you are using.',
        }),
      ),
      businessId: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 248,
          description: 'The business ID for the business.',
        }),
      ),
      expiry: t.Optional(
        t.Date({
          example: '2020-10-22T07:48:56.460Z',
          description: 'The expiry date and time for this token (ISO-8601).',
        }),
      ),
      permissions: t.Optional(
        t.Array(t.String(), {
          example: ['PERM_BUSINESSES_GET_ACCOUNTS', 'PERM_BUSINESSES_GET_ACCOUNT_TRANSACTIONS'],
          description:
            'The permissions assigned to the Access Token as an array of strings. This provides information on what API access it is allowed. See the section on Scope below.',
        }),
      ),
    },
    { title: 'accessToken' },
  ),
  getListOfAspspsQuery: t.Object({ currency: t.Optional(t.String()) }),
  getListOfAspspsResponse200: t.Object(
    {
      aspsps: t.Optional(
        t.Array(
          t.Object(
            {
              alias: t.Optional(
                t.String({ example: 'Demo Bank', description: 'The name of the ASPSP / bank.' }),
              ),
              aspspUuid: t.Optional(
                t.String({
                  example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
                  description: 'The UUID associated with the ASPSP / bank.',
                }),
              ),
              country: t.Optional(
                t.Object(
                  {
                    code: t.Optional(
                      t.String({
                        example: 'GB',
                        description: 'The 2-letter code for the country - e.g. `IE`, `GP`...',
                      }),
                    ),
                    description: t.Optional(
                      t.String({
                        example: 'United Kingdom',
                        description: 'The name of the country',
                      }),
                    ),
                  },
                  { title: 'country' },
                ),
              ),
              currency: t.Optional(
                t.Object(
                  {
                    code: t.Optional(
                      t.UnionEnum(['EUR', 'GBP'], {
                        description:
                          'The three letter code for the currency - either `EUR` or `GBP`.',
                        default: undefined,
                      }),
                    ),
                    description: t.Optional(
                      t.String({ example: 'Euro', description: 'The name of the currency' }),
                    ),
                  },
                  { title: 'currency', description: 'The currency.' },
                ),
              ),
              dateCreated: t.Optional(
                t.Date({
                  example: '2019-08-22T07:48:56.460Z',
                  description: 'The date the ASPSP / bank was created.',
                }),
              ),
              lastUpdated: t.Optional(
                t.Date({
                  example: '2019-08-22T07:48:56.460Z',
                  description: 'The date the ASPSP / bank was last updated.',
                }),
              ),
              logoUrl: t.Optional(
                t.String({
                  example: 'https://assets.fire.com/pisp/demo.svg',
                  description: "A link to the ASPSP / bank's logo in SVG format.",
                }),
              ),
            },
            { title: 'aspsp' },
          ),
        ),
      ),
      total: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 10,
          description: 'The total number of ASPSPs in the list.',
        }),
      ),
    },
    { title: 'aspsps' },
  ),
  getBatchesQuery: t.Object({
    batchStatus: t.Optional(
      t.UnionEnum(['SUBMITTED', 'REMOVED', 'SUCCEEDED', 'FAILED'], {
        example: 'SUBMITTED',
        description: 'The status of the batch if internal transfer.',
        default: undefined,
      }),
    ),
    batchTypes: t.Optional(
      t.UnionEnum(['INTERNAL_TRANSFER', 'BANK_TRANSFER', 'NEW_PAYEE'], {
        example: 'INTERNAL_TRANSFER',
        description: 'The type of the batch. Can be one of the 3 listed enums.',
        default: undefined,
      }),
    ),
    orderBy: t.Optional(
      t.Literal('DATE', {
        example: 'DATE',
        description: 'You can order the batches by date. No other options at this time',
      }),
    ),
    order: t.Optional(
      t.UnionEnum(['DESC', 'ASC'], {
        example: 'DESC',
        description: 'You can order the batches by ascending or descending order.',
        default: undefined,
      }),
    ),
  }),
  getBatchesResponse200: t.Object(
    {
      items: t.Optional(
        t.Array(
          t.Object(
            {
              amount: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 10000,
                  description: 'The amount of funds to send. In cent or pence',
                }),
              ),
              amountAfterCharges: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 10000,
                  description: 'The amount of the transfer after fees and taxes. in pence or cent.',
                }),
              ),
              batchItemUuid: t.Optional(
                t.String({
                  example: 'F2AF3F2B-4406-4199-B249-B354F2CC6019',
                  description: 'A UUID for this item.',
                }),
              ),
              dateCreated: t.Optional(
                t.Date({
                  example: '2021-04-04T10:48:53.540Z',
                  description:
                    'The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z',
                }),
              ),
              feeAmount: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: 'The fee charged by fire.com for the payment. In pence or cent.',
                }),
              ),
              icanFrom: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2150,
                  description: 'The Fire account ID of the source account.',
                }),
              ),
              icanTo: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 1002,
                  description:
                    'The Fire account ID for the fire.com account the funds are sent to.',
                }),
              ),
              lastUpdated: t.Optional(
                t.Date({
                  example: '2021-04-04T10:48:53.540Z',
                  description:
                    'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
                }),
              ),
              ref: t.Optional(
                t.String({
                  example: 'Testing a transfer via batch',
                  description: 'The reference on the transaction.',
                }),
              ),
              refId: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 123782,
                  description:
                    'The ID of the resulting payment in your account. Can be used to retrieve the transaction using the https://api.fire.com/business/v1/accounts/{accountId}/transactions/{refId} endpoint.',
                }),
              ),
              result: t.Optional(
                t.Object(
                  {
                    code: t.Optional(
                      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 500001 }),
                    ),
                    message: t.Optional(t.String({ example: 'SUCCESS' })),
                  },
                  { description: 'The outcome of the attempted transaction.' },
                ),
              ),
              status: t.Optional(
                t.UnionEnum(['SUBMITTED', 'REMOVED', 'SUCCEEDED', 'FAILED'], {
                  example: 'SUCCEEDED',
                  description: 'status of the batch if internal trasnfer',
                  default: undefined,
                }),
              ),
              taxAmount: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description:
                    'Any taxes/duty collected by fire.com for this payments (e.g. stamp duty etc). In pence or cent.',
                }),
              ),
            },
            { title: 'batchItem' },
          ),
        ),
      ),
      total: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1,
          description: 'total number of batches returned',
        }),
      ),
    },
    { title: 'batchItems' },
  ),
  createBatchPaymentBody: t.Object(
    {
      batchName: t.Optional(
        t.String({
          example: 'January 2018 Payroll',
          description: 'An optional name you give to the batch at creation time.',
        }),
      ),
      callbackUrl: t.Optional(
        t.String({
          example: 'https://my.webserver.com/cb/payroll',
          description: 'An optional POST URL that all events for this batch will be sent to.',
        }),
      ),
      currency: t.Optional(t.String({ example: 'EUR', description: 'GBP or EUR' })),
      jobNumber: t.Optional(
        t.String({
          example: '2022-01-PR',
          description:
            'An optional job number you can give to the batch to help link it to your own system.',
        }),
      ),
      type: t.Optional(
        t.UnionEnum(['BANK_TRANSFER', 'INTERNAL_TRANSFER'], {
          description: 'The type of the batch - can be one of the listed 3',
          default: undefined,
        }),
      ),
    },
    { title: 'newBatch' },
  ),
  createBatchPaymentResponse200: t.Object(
    {
      batchUuid: t.Optional(
        t.String({
          example: 'F2AF3F2B-4406-4199-B249-B354F2CC6019',
          description: 'A UUID for this item.',
        }),
      ),
    },
    { title: 'newBatchResponse' },
  ),
  getDetailsSingleBatchParams: t.Object({
    batchUuid: t.String({
      example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
      description: 'The uuid of the batch.',
    }),
  }),
  getDetailsSingleBatchResponse200: t.Object(
    {
      batchName: t.Optional(
        t.String({
          example: 'January 2018 Payroll',
          description: 'An optional name you give to the batch at creation time',
        }),
      ),
      batchUuid: t.Optional(
        t.String({
          example: 'F2AF3F2B-4406-4199-B249-B354F2CC6019',
          description: 'A UUID for this item.',
        }),
      ),
      callbackUrl: t.Optional(
        t.String({
          example: 'https://my.webserver.com/cb/payroll',
          description: 'An optional POST URL that all events for this batch will be sent to.',
        }),
      ),
      currency: t.Optional(
        t.String({
          example: 'EUR',
          description: 'All payments in the batch must be the same currency - either EUR or GBP',
        }),
      ),
      dateCreated: t.Optional(
        t.Date({
          example: '2021-04-04T10:48:53.540Z',
          description:
            'The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z',
        }),
      ),
      jobNumber: t.Optional(
        t.String({
          example: '2018-01-PR',
          description:
            'An optional job number you can give to the batch to help link it to your own system.',
        }),
      ),
      lastUpdated: t.Optional(
        t.Date({
          example: '2021-04-04T10:48:53.540Z',
          description:
            'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
        }),
      ),
      numberOfItemsFailed: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 0,
          description:
            'Once processed, a count of the number of items that didn’t process successfully.',
        }),
      ),
      numberOfItemsSubmitted: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1,
          description: 'A count of the number of items in the batch',
        }),
      ),
      numberOfItemsSucceeded: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1,
          description:
            'Once processed, a count of the number of items that processed successfully.',
        }),
      ),
      sourceName: t.Optional(
        t.String({
          example: 'Payment API',
          description:
            'A string describing where the batch originated - for instance the name of the API token that was used, or showing that the batch was automatically created by fire.com (in the case of a new payee batch).',
        }),
      ),
      status: t.Optional(
        t.UnionEnum(
          [
            'PENDING_APPROVAL',
            'REJECTED',
            'COMPLETE',
            'OPEN',
            'CANCELLED',
            'PENDING_PARENT_BATCH_APPROVAL',
            'READY_FOR_PROCESSING',
            'PROCESSING',
          ],
          { example: 'COMPLETE', description: 'status of the batch object', default: undefined },
        ),
      ),
      type: t.Optional(
        t.UnionEnum(['INTERNAL_TRANSFER', 'BANK_TRANSFER', 'NEW_PAYEE'], {
          description: 'The type of the batch - can be one of the listed 3',
          default: undefined,
        }),
      ),
      valueOfItemsFailed: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 0,
          description:
            'Once processed, a sum of the value of items that didn’t process successfully. Specified in pence or cent.',
        }),
      ),
      valueOfItemsSubmitted: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 10000,
          description: 'A sum of the value of items in the batch. Specified in pence or cent.',
        }),
      ),
      valueOfItemsSucceeded: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 10000,
          description:
            'Once processed, a sum of the value of items that processed successfully. Specified in pence or cent.',
        }),
      ),
    },
    { title: 'batch' },
  ),
  submitBatchParams: t.Object({
    batchUuid: t.String({
      example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
      description: 'The uuid of the batch.',
    }),
  }),
  cancelBatchPaymentParams: t.Object({
    batchUuid: t.String({
      example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
      description: 'The uuid of the batch.',
    }),
  }),
  getListofApproversForBatchParams: t.Object({
    batchUuid: t.String({
      example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
      description: 'The uuid of the batch.',
    }),
  }),
  getListofApproversForBatchResponse200: t.Object(
    {
      approvals: t.Optional(
        t.Array(
          t.Object({
            emailAddress: t.Optional(
              t.String({ example: 'jane.doe@example.com', description: 'User email address' }),
            ),
            firstName: t.Optional(t.String({ example: 'Jane' })),
            lastName: t.Optional(t.String({ example: 'Doe' })),
            lastUpdated: t.Optional(
              t.Date({
                example: '2021-04-04T10:48:53.540Z',
                description:
                  'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
              }),
            ),
            mobileNumber: t.Optional(t.String({ example: 353871234567 })),
            status: t.Optional(t.String({ example: 'PENDING_APPROVAL' })),
            userId: t.Optional(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                example: 3138,
                description: 'User id assigned by fire.com',
              }),
            ),
          }),
        ),
      ),
    },
    { title: 'batchApprovers' },
  ),
  getItemsBatchBankTransferParams: t.Object({
    batchUuid: t.String({
      example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
      description: 'The uuid of the batch.',
    }),
  }),
  getItemsBatchBankTransferQuery: t.Object({
    offset: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: '0',
        description:
          'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: '10',
        description: 'The number of records to return. Defaults to 10 - max is 200.',
      }),
    ),
  }),
  getItemsBatchBankTransferResponse200: t.Object(
    {
      items: t.Optional(
        t.Array(
          t.Object(
            {
              amount: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 10000,
                  description: 'The amount of funds to send. In cent or pence',
                }),
              ),
              amountAfterCharges: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 10000,
                  description: 'The amount of the transfer after fees and taxes. in pence or cent.',
                }),
              ),
              batchItemUuid: t.Optional(
                t.String({
                  example: 'F2AF3F2B-4406-4199-B249-B354F2CC6019',
                  description: 'A UUID for this item.',
                }),
              ),
              dateCreated: t.Optional(
                t.Date({
                  example: '2021-04-04T10:48:53.540Z',
                  description:
                    'The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z',
                }),
              ),
              feeAmount: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: 'The fee charged by fire.com for the payment. In pence or cent.',
                }),
              ),
              icanFrom: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2150,
                  description: 'The Fire account ID of the source account.',
                }),
              ),
              icanTo: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 1002,
                  description:
                    'The Fire account ID for the fire.com account the funds are sent to.',
                }),
              ),
              lastUpdated: t.Optional(
                t.Date({
                  example: '2021-04-04T10:48:53.540Z',
                  description:
                    'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
                }),
              ),
              ref: t.Optional(
                t.String({
                  example: 'Testing a transfer via batch',
                  description: 'The reference on the transaction.',
                }),
              ),
              refId: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 123782,
                  description:
                    'The ID of the resulting payment in your account. Can be used to retrieve the transaction using the https://api.fire.com/business/v1/accounts/{accountId}/transactions/{refId} endpoint.',
                }),
              ),
              result: t.Optional(
                t.Object(
                  {
                    code: t.Optional(
                      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 500001 }),
                    ),
                    message: t.Optional(t.String({ example: 'SUCCESS' })),
                  },
                  { description: 'The outcome of the attempted transaction.' },
                ),
              ),
              status: t.Optional(
                t.UnionEnum(['SUBMITTED', 'REMOVED', 'SUCCEEDED', 'FAILED'], {
                  example: 'SUCCEEDED',
                  description: 'status of the batch if internal trasnfer',
                  default: undefined,
                }),
              ),
              taxAmount: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description:
                    'Any taxes/duty collected by fire.com for this payments (e.g. stamp duty etc). In pence or cent.',
                }),
              ),
            },
            { title: 'batchItem' },
          ),
        ),
      ),
      total: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1,
          description: 'total number of batches returned',
        }),
      ),
    },
    { title: 'batchItems' },
  ),
  addBankTransferBatchPaymentParams: t.Object({
    batchUuid: t.String({
      example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
      description: 'The uuid of the batch.',
    }),
  }),
  addBankTransferBatchPaymentBody: t.Union([
    t.Object(
      {
        amount: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 500,
            description: 'The value of the transaction',
          }),
        ),
        destAccountHolderName: t.Optional(
          t.String({ example: 'John Smith', description: 'The destination account holder name' }),
        ),
        destAccountNumber: t.Optional(
          t.String({
            example: '12345678',
            description: 'The destination Account Number if a GBP bank transfer',
          }),
        ),
        destIban: t.Optional(
          t.String({
            example: 'IE00AIBK93123412341234',
            description: 'The destination IBAN if a Euro Bank transfer',
          }),
        ),
        destNsc: t.Optional(
          t.String({
            example: '123456',
            description: 'The destination Nsc if a GBP bank transfer',
          }),
        ),
        icanFrom: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 2001,
            description: 'The Fire account ID for the fire.com account the funds are taken from.',
          }),
        ),
        myRef: t.Optional(
          t.String({
            example: 'Payment to John Smith for Consultancy in device.',
            description:
              'The reference on the transaction for your records - not shown to the beneficiary.',
          }),
        ),
        payeeType: t.Optional(
          t.Literal('ACCOUNT_DETAILS', {
            example: 'ACCOUNT_DETAILS',
            description:
              'Use ACCOUNT_DETAILS if you are providing account numbers/sort codes/IBANs (Mode 2). Specify the account details in the destIban, destAccountHolderName, destNsc or destAccountNumber fields as appropriate.',
          }),
        ),
        yourRef: t.Optional(
          t.String({
            example: 'ACME LTD - INV 23434',
            description:
              'The reference on the transaction - displayed on the beneficiary bank statement.',
          }),
        ),
      },
      { title: 'batchItemBankTransferMode2' },
    ),
    t.Object(
      {
        amount: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 500,
            description: 'The value of the transaction',
          }),
        ),
        icanFrom: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 2001,
            description: 'The Fire account ID for the fire.com account the funds are taken from.',
          }),
        ),
        myRef: t.Optional(
          t.String({
            example: 'Payment to John Smith for Consultancy in device.',
            description:
              'The reference on the transaction for your records - not shown to the beneficiary.',
          }),
        ),
        payeeId: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 15002,
            description: 'The ID of the existing or automatically created payee',
          }),
        ),
        payeeType: t.Optional(
          t.Literal('PAYEE_ID', {
            example: 'PAYEE_ID',
            description: 'Use PAYEE_ID if you are paying existing approved payees (Mode 1).',
          }),
        ),
        yourRef: t.Optional(
          t.String({
            example: 'ACME LTD - INV 23434',
            description:
              'The reference on the transaction - displayed on the beneficiary bank statement.',
          }),
        ),
      },
      { title: 'batchItemBankTransferMode1' },
    ),
  ]),
  addBankTransferBatchPaymentResponse200: t.Object(
    {
      batchItemUuid: t.Optional(
        t.String({
          example: 'fba4a76a-ce51-4fc1-b562-98ec01299e4d',
          description:
            'A Batch Item UUID for this item. Note* Do not confuse this for BatchUuid when submitting a batch.',
        }),
      ),
    },
    { title: 'newBatchItemResponse' },
  ),
  deleteBankTransferBatchPaymentParams: t.Object({
    batchUuid: t.String({
      example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
      description: 'The uuid of the batch.',
    }),
    itemUuid: t.String({ description: 'The uuid of the item to remove.' }),
  }),
  getItemsBatchInternalTrasnferParams: t.Object({
    batchUuid: t.String({
      example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
      description: 'The uuid of the batch.',
    }),
  }),
  getItemsBatchInternalTrasnferQuery: t.Object({
    offset: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: '0',
        description:
          'The page offset. Defaults to 0. This is the record number that the returned list will start at. E.g. offset = 40 and limit = 20 will return records 40 to 59.',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: '10',
        description: 'The number of records to return. Defaults to 10 - max is 200.',
      }),
    ),
  }),
  getItemsBatchInternalTrasnferResponse200: t.Object(
    {
      items: t.Optional(
        t.Array(
          t.Object(
            {
              amount: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 10000,
                  description: 'The amount of funds to send. In cent or pence',
                }),
              ),
              amountAfterCharges: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 10000,
                  description: 'The amount of the transfer after fees and taxes. in pence or cent.',
                }),
              ),
              batchItemUuid: t.Optional(
                t.String({
                  example: 'F2AF3F2B-4406-4199-B249-B354F2CC6019',
                  description: 'A UUID for this item.',
                }),
              ),
              dateCreated: t.Optional(
                t.Date({
                  example: '2021-04-04T10:48:53.540Z',
                  description:
                    'The datestamp the batch was created - ISO format - e.g. 2018-04-04T00:53:21.910Z',
                }),
              ),
              feeAmount: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description: 'The fee charged by fire.com for the payment. In pence or cent.',
                }),
              ),
              icanFrom: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2150,
                  description: 'The Fire account ID of the source account.',
                }),
              ),
              icanTo: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 1002,
                  description:
                    'The Fire account ID for the fire.com account the funds are sent to.',
                }),
              ),
              lastUpdated: t.Optional(
                t.Date({
                  example: '2021-04-04T10:48:53.540Z',
                  description:
                    'The datestamp of the last action on this batch - ISO format - e.g. 2018-04-04T10:48:53.540Z',
                }),
              ),
              ref: t.Optional(
                t.String({
                  example: 'Testing a transfer via batch',
                  description: 'The reference on the transaction.',
                }),
              ),
              refId: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 123782,
                  description:
                    'The ID of the resulting payment in your account. Can be used to retrieve the transaction using the https://api.fire.com/business/v1/accounts/{accountId}/transactions/{refId} endpoint.',
                }),
              ),
              result: t.Optional(
                t.Object(
                  {
                    code: t.Optional(
                      t.Integer({ format: 'int64', maximum: 9007199254740991, example: 500001 }),
                    ),
                    message: t.Optional(t.String({ example: 'SUCCESS' })),
                  },
                  { description: 'The outcome of the attempted transaction.' },
                ),
              ),
              status: t.Optional(
                t.UnionEnum(['SUBMITTED', 'REMOVED', 'SUCCEEDED', 'FAILED'], {
                  example: 'SUCCEEDED',
                  description: 'status of the batch if internal trasnfer',
                  default: undefined,
                }),
              ),
              taxAmount: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 0,
                  description:
                    'Any taxes/duty collected by fire.com for this payments (e.g. stamp duty etc). In pence or cent.',
                }),
              ),
            },
            { title: 'batchItem' },
          ),
        ),
      ),
      total: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1,
          description: 'total number of batches returned',
        }),
      ),
    },
    { title: 'batchItems' },
  ),
  addInternalTransferBatchPaymentParams: t.Object({
    batchUuid: t.String({
      example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
      description: 'The uuid of the batch.',
    }),
  }),
  addInternalTransferBatchPaymentBody: t.Object(
    {
      amount: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 10000,
          description: 'amount of funds to be transfered',
        }),
      ),
      icanFrom: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 2001,
          description: 'The account ID for the fire.com account the funds are taken from',
        }),
      ),
      icanTo: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 3221,
          description: 'The account ID for the fire.com account the funds are directed to',
        }),
      ),
      ref: t.Optional(
        t.String({
          example: 'Moving funds to Operating Account',
          description: 'The reference on the transaction',
        }),
      ),
    },
    { title: 'batchItemInternalTransfer' },
  ),
  addInternalTransferBatchPaymentResponse200: t.Object(
    {
      batchItemUuid: t.Optional(
        t.String({
          example: 'fba4a76a-ce51-4fc1-b562-98ec01299e4d',
          description:
            'A Batch Item UUID for this item. Note* Do not confuse this for BatchUuid when submitting a batch.',
        }),
      ),
    },
    { title: 'newBatchItemResponse' },
  ),
  deleteInternalTransferBatchPaymentParams: t.Object({
    batchUuid: t.String({
      example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
      description: 'The uuid of the batch.',
    }),
    itemUuid: t.String({
      example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
      description: 'The uuid of the item to remove.',
    }),
  }),
  getListofCardsResponse200: t.Object(
    {
      cards: t.Optional(
        t.Array(
          t.Object(
            {
              blocked: t.Optional(
                t.Boolean({ example: false, description: 'Whether the card is blocked or not' }),
              ),
              cardId: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 51,
                  description: 'card id assigned by fire.com',
                }),
              ),
              dateCreated: t.Optional(
                t.Date({
                  example: '2017-01-19T16:38:15.803Z',
                  description: 'The date-time the card was created',
                }),
              ),
              emailAddress: t.Optional(
                t.String({ example: 'user@example.com', description: 'card user email address' }),
              ),
              eurIcan: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2150,
                  description: 'identifier for the eur fire.com account (assigned by fire.com)',
                }),
              ),
              expiryDate: t.Optional(
                t.Date({ example: '2019-01-31T00:00:00.000Z', description: 'card expiry date' }),
              ),
              firstName: t.Optional(
                t.String({ example: 'John', description: 'card user first name' }),
              ),
              gbpIcan: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2152,
                  description: 'identifier for the gbp fire.com account (assigned by fire.com)',
                }),
              ),
              lastName: t.Optional(
                t.String({ example: 'Doe', description: 'card user last name' }),
              ),
              maskedPan: t.Optional(
                t.String({ example: '537455******1111', description: 'card number (masked)' }),
              ),
              provider: t.Optional(
                t.Literal('MASTERCARD', { example: 'MASTERCARD', description: 'card provider' }),
              ),
              status: t.Optional(
                t.UnionEnum(['LIVE', 'CREATED_ACTIVE', 'CREATED_INACTIVE', 'DEACTIVATED'], {
                  example: 'LIVE',
                  description: 'card status',
                  default: undefined,
                }),
              ),
              statusReason: t.Optional(
                t.UnionEnum(['LOST_CARD', 'STOLEN_CARD', 'CARD_DESTROYED'], {
                  example: 'LOST_CARD',
                  description: 'reason for card status',
                  default: undefined,
                }),
              ),
              userId: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 3138,
                  description: 'card user id assigned by fire.com',
                }),
              ),
            },
            { title: 'card' },
          ),
        ),
      ),
    },
    { title: 'cards' },
  ),
  createNewCardBody: t.Object(
    {
      acceptFeesAndCharges: t.Optional(t.Boolean({ example: true })),
      addressType: t.Optional(
        t.UnionEnum(['HOME', 'BUSINESS'], { example: 'BUSINESS', default: undefined }),
      ),
      cardPin: t.Optional(t.String({ example: 5345 })),
      eurIcan: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 2150 })),
      gbpIcan: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 2152 })),
      userId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 3245 })),
    },
    { title: 'newCard' },
  ),
  createNewCardResponse200: t.Object(
    {
      cardId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, example: 51 })),
      expiryDate: t.Optional(t.Date({ example: '2019-01-31T00:00:00.000Z' })),
      maskedPan: t.Optional(t.String({ example: '537455******1111' })),
      status: t.Optional(
        t.UnionEnum(['CREATED_ACTIVE', 'CREATED_INACTIVE'], {
          example: 'CREATED_ACTIVE',
          default: undefined,
        }),
      ),
    },
    { title: 'newCardResponse' },
  ),
  blockCardParams: t.Object({
    cardId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The cardid of the card to block',
    }),
  }),
  getListofCardTransactionsParams: t.Object({
    cardId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The cardid of the card to retrieve the associated transactions',
    }),
  }),
  getListofCardTransactionsQuery: t.Object({
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of records to return',
      }),
    ),
    offset: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The page of records to return',
      }),
    ),
  }),
  getListofCardTransactionsResponse200: t.Array(
    t.Object(
      {
        dateRangeTo: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 1547744156603,
            description: 'milisecond timestamp of date range to value.',
          }),
        ),
        total: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            example: 1,
            description: 'The total number of card transactions in the list.',
          }),
        ),
        transactions: t.Optional(
          t.Array(
            t.Object(
              {
                amountAfterCharges: t.Optional(
                  t.Integer({
                    format: 'int64',
                    maximum: 9007199254740991,
                    example: 5000,
                    description:
                      'Net amount lodged or taken from the account after fees and charges were applied.',
                  }),
                ),
                amountBeforeCharges: t.Optional(
                  t.Integer({
                    format: 'int64',
                    maximum: 9007199254740991,
                    example: 5000,
                    description:
                      'Amount of the transaction before the fees and taxes were applied.',
                  }),
                ),
                balance: t.Optional(
                  t.Integer({
                    format: 'int64',
                    maximum: 9007199254740991,
                    example: 8500,
                    description:
                      'the balance of the account (in minor currency units - pence, cent etc. 434050 == 4,340.50 GBP for a GBP account).',
                  }),
                ),
                batchItemDetails: t.Optional(
                  t.Object(
                    {
                      batchItemPublicUuid: t.Optional(
                        t.String({
                          example: 'F2AF3F2B-4406-4199-B249-B354F2CC6019',
                          description: 'The UUID for this item in the batch.',
                        }),
                      ),
                      batchName: t.Optional(
                        t.String({
                          example: 'Payroll 2022-11',
                          description: 'The optional name given to the batch at creation time.',
                        }),
                      ),
                      batchPublicUuid: t.Optional(
                        t.String({
                          example: 'F2AF3F2B-4406-4199-B249-B354F2CC6019',
                          description: 'The UUID for this batch.',
                        }),
                      ),
                      jobNumber: t.Optional(
                        t.String({
                          example: '2018-01-PR',
                          description:
                            'The optional job number given to the batch to link it to your own system.',
                        }),
                      ),
                    },
                    {
                      title: 'batchItemDetails',
                      description:
                        'Details of the batch run if this transaction was part of a batch.',
                    },
                  ),
                ),
                card: t.Optional(
                  t.Object(
                    {
                      alias: t.Optional(t.String()),
                      cardId: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
                      embossBusinessName: t.Optional(t.String()),
                      embossCardName: t.Optional(t.String()),
                      expiryDate: t.Optional(t.Date()),
                      maskedPan: t.Optional(t.String()),
                      provider: t.Optional(t.String()),
                    },
                    {
                      title: 'relatedCard',
                      description: 'Details of the card used (if applicable)',
                    },
                  ),
                ),
                currency: t.Optional(
                  t.Object(
                    {
                      code: t.Optional(
                        t.UnionEnum(['EUR', 'GBP'], {
                          description:
                            'The three letter code for the currency - either `EUR` or `GBP`.',
                          default: undefined,
                        }),
                      ),
                      description: t.Optional(
                        t.String({ example: 'Euro', description: 'The name of the currency' }),
                      ),
                    },
                    { title: 'currency', description: 'The currency.' },
                  ),
                ),
                date: t.Optional(
                  t.Date({
                    example: '2021-04-13T11:06:32.437Z',
                    description: 'Date of the transaction',
                  }),
                ),
                dateAcknowledged: t.Optional(t.Date({ example: '2021-04-13T11:06:32.437Z' })),
                directDebitDetails: t.Optional(
                  t.Object(
                    {
                      directDebitReference: t.Optional(
                        t.String({
                          example: 'VODA-ABC453-1',
                          description: 'The direct debit reference.',
                        }),
                      ),
                      directDebitUuid: t.Optional(
                        t.String({
                          example: '42de0705-e3f1-44fa-8c41-79973eb80eb2',
                          description: 'The UUID for the direct debit payment',
                        }),
                      ),
                      mandateReference: t.Optional(
                        t.String({
                          example: 'CRZ-102190123',
                          description: 'the reference of the mandate',
                        }),
                      ),
                      mandateUUid: t.Optional(
                        t.String({
                          example: 'f171b143-e3eb-47de-85a6-1c1f1108c701',
                          description: 'The UUID for the mandate',
                        }),
                      ),
                      mandateUuid: t.Optional(
                        t.String({
                          example: '28d627c3-1889-44c8-ae59-6f6b20239260',
                          description: 'The UUID for the mandate',
                        }),
                      ),
                      originatorAlias: t.Optional(
                        t.String({
                          example: 'Three',
                          description: 'The Alias of the party who sets up the direct debit.',
                        }),
                      ),
                      originatorLogoUrlLarge: t.Optional(
                        t.String({
                          example:
                            'https://s3-eu-west-1.amazonaws.com/live-fire-assets/prod/49dc9a01-8261-4d98-bebf-c3842c2d3c5d-small.png',
                          description:
                            'URL pointing to a large version of the Originator Logo (if available)',
                        }),
                      ),
                      originatorLogoUrlSmall: t.Optional(
                        t.String({
                          example:
                            'https://s3-eu-west-1.amazonaws.com/live-fire-assets/prod/49dc9a01-8261-4d98-bebf-c3842c2d3c5d-small.png',
                          description:
                            'URL pointing to a small version of the Originator Logo (if available)',
                        }),
                      ),
                      originatorName: t.Optional(
                        t.String({
                          example: 'Vodafone PLC',
                          description: 'The creator of the party who sets up the direct debit.',
                        }),
                      ),
                      originatorReference: t.Optional(
                        t.String({
                          example: 'VODA-123456',
                          description: 'Set by party who sets up the direct debit.',
                        }),
                      ),
                    },
                    {
                      title: 'directDebitDetails',
                      description: 'Details of the direct debit (if applicable)',
                    },
                  ),
                ),
                eventUuid: t.Optional(
                  t.String({
                    example: '42de0705-e3f1-44fa-8c41-79973eb80eb2',
                    description: 'An internal Fire reference for the transaction (UUID)',
                  }),
                ),
                feeAmount: t.Optional(
                  t.Integer({
                    format: 'int64',
                    maximum: 9007199254740991,
                    example: 0,
                    description: 'The amount of the fee, if any.',
                  }),
                ),
                fxTradeDetails: t.Optional(
                  t.Object(
                    {
                      buyAmount: t.Optional(
                        t.Integer({
                          format: 'int64',
                          maximum: 9007199254740991,
                          example: 359,
                          description: 'amount of buyCurrency being bought',
                        }),
                      ),
                      buyCurrency: t.Optional(
                        t.String({ example: 'GBP', description: 'currency which is being bought' }),
                      ),
                      fixedSide: t.Optional(
                        t.String({ example: 'SELL', description: 'type of trade - BUY or SELL' }),
                      ),
                      provider: t.Optional(
                        t.String({
                          example: 'TCC',
                          description: 'The FX provider used to make the trade.',
                        }),
                      ),
                      rate4d: t.Optional(
                        t.Integer({
                          format: 'int64',
                          maximum: 9007199254740991,
                          example: 7180,
                          description: 'exchange rate',
                        }),
                      ),
                      sellAmount: t.Optional(
                        t.Integer({
                          format: 'int64',
                          maximum: 9007199254740991,
                          example: 500,
                          description: 'amount of sellCurrency being sold',
                        }),
                      ),
                      sellCurrency: t.Optional(
                        t.String({ example: 'EUR', description: 'currency which is being sold' }),
                      ),
                    },
                    { title: 'fxTrade', description: 'Details of the FX trade (if applicable)' },
                  ),
                ),
                ican: t.Optional(
                  t.Integer({
                    format: 'int64',
                    maximum: 9007199254740991,
                    example: 1951,
                    description:
                      'identifier for the fire.com account (assigned by fire.com) This field is only used in the condensed version.',
                  }),
                ),
                myRef: t.Optional(
                  t.String({
                    example: 'Transfer to main account',
                    description: 'The comment/reference on the transaction',
                  }),
                ),
                paymentRequestPublicCode: t.Optional(
                  t.String({
                    example: '1abcdefg',
                    description:
                      '(FOP payments only) The FOP Payment Code that was used to make this payment.',
                  }),
                ),
                proprietarySchemeDetails: t.Optional(
                  t.Array(
                    t.Object({
                      data: t.Optional(
                        t.String({
                          example:
                            'remittanceInfoUnstructured^FIRE440286865OD1|instructionId^O223151336499079',
                          description:
                            'the scheme proprietary data - key pairs separated by | and key/values separated by ^',
                        }),
                      ),
                      type: t.Optional(
                        t.String({
                          example: 'SCT',
                          description:
                            'the type of proprietary scheme - SCT for SEPA, FPS for Faster Payments etc.',
                        }),
                      ),
                    }),
                    {
                      title: 'proprietarySchemeDetails',
                      description:
                        'Extra details about the transaction based on the scheme used to make the payment.',
                    },
                  ),
                ),
                refId: t.Optional(
                  t.Integer({
                    format: 'int64',
                    maximum: 9007199254740991,
                    example: 26774,
                    description: 'The id of the transaction.',
                  }),
                ),
                relatedParty: t.Optional(
                  t.Union(
                    [
                      t.Object(
                        {
                          account: t.Optional(
                            t.Object({
                              accountNumber: t.Optional(
                                t.String({
                                  example: '11111111',
                                  description: 'the Account Number of the account.',
                                }),
                              ),
                              alias: t.Optional(
                                t.String({
                                  example: 'Main Account',
                                  description:
                                    'the name the user gives to the account to help them identify it.',
                                }),
                              ),
                              bic: t.Optional(
                                t.String({
                                  example: 'CPAYIE2D',
                                  description:
                                    'the BIC of the account (provided if currency is EUR).',
                                }),
                              ),
                              iban: t.Optional(
                                t.String({
                                  example: 'IE54CPAY99119911111111',
                                  description:
                                    'the IBAN of the account (provided if currency is EUR).',
                                }),
                              ),
                              id: t.Optional(
                                t.Integer({
                                  format: 'int64',
                                  maximum: 9007199254740991,
                                  example: 42,
                                  description:
                                    'identifier for the fire.com account (assigned by fire.com)',
                                }),
                              ),
                              nsc: t.Optional(
                                t.String({
                                  example: '232221',
                                  description: 'the Sort Code of the account.',
                                }),
                              ),
                            }),
                          ),
                          type: t.Optional(t.Literal('FIRE_ACCOUNT')),
                        },
                        { title: 'relatedPartyFireAccount' },
                      ),
                      t.Object(
                        {
                          account: t.Optional(
                            t.Object({
                              accountNumber: t.Optional(
                                t.String({
                                  example: '11111111',
                                  description: 'the Account Number of the account.',
                                }),
                              ),
                              alias: t.Optional(
                                t.String({
                                  example: 'Main Account',
                                  description:
                                    'the name the user gives to the account to help them identify it.',
                                }),
                              ),
                              bic: t.Optional(
                                t.String({
                                  example: 'CPAYIE2D',
                                  description:
                                    'the BIC of the account (provided if currency is EUR).',
                                }),
                              ),
                              iban: t.Optional(
                                t.String({
                                  example: 'IE54CPAY99119911111111',
                                  description:
                                    'the IBAN of the account (provided if currency is EUR).',
                                }),
                              ),
                              id: t.Optional(
                                t.Integer({ format: 'int64', maximum: 9007199254740991 }),
                              ),
                              nsc: t.Optional(
                                t.String({
                                  example: '232221',
                                  description: 'the Sort Code of the account.',
                                }),
                              ),
                            }),
                          ),
                          type: t.Optional(t.Literal('EXTERNAL_ACCOUNT')),
                        },
                        { title: 'relatedPartyExternalAccount' },
                      ),
                      t.Object(
                        {
                          account: t.Optional(
                            t.Object({
                              accountNumber: t.Optional(
                                t.String({
                                  example: '00000000',
                                  description:
                                    'The account number of the Withdrawl account in reference',
                                }),
                              ),
                              alias: t.Optional(
                                t.String({
                                  example: 'Smyth and Co.',
                                  description:
                                    'The Alias name of the Withdrawl account in reference',
                                }),
                              ),
                              bic: t.Optional(
                                t.String({
                                  example: 'CPAYIE2D',
                                  description: 'The BIC of the Withdrawl account in reference',
                                }),
                              ),
                              iban: t.Optional(
                                t.String({
                                  example: 'IE76CPAY99119900000000',
                                  description: 'The BIC of the Withdrawl account in reference',
                                }),
                              ),
                              id: t.Optional(
                                t.Integer({
                                  format: 'int64',
                                  maximum: 9007199254740991,
                                  example: 123,
                                  description:
                                    'The ID number of the Withdrawl account in reference',
                                }),
                              ),
                              nsc: t.Optional(
                                t.String({
                                  example: '991199',
                                  description:
                                    '(Conditional) Provide this field if using Mode 2 and the payee account is in GBP.',
                                }),
                              ),
                            }),
                          ),
                          type: t.Optional(t.Literal('WITHDRAWAL_ACCOUNT')),
                        },
                        { title: 'relatedPartyPayee' },
                      ),
                      t.Object(
                        {
                          cardMerchant: t.Optional(
                            t.Object({
                              acquirerIdDe32: t.Optional(t.String({ example: 6011329 })),
                              additionalAmtDe54: t.Optional(t.String()),
                              additionalDataDe124: t.Optional(t.String()),
                              additionalDataDe48: t.Optional(
                                t.String({ example: '010X610500000' }),
                              ),
                              authCodeDe38: t.Optional(t.String({ example: '177449' })),
                              authorisedByGps: t.Optional(t.String({ example: 'N' })),
                              avsResult: t.Optional(t.String({ example: 'N' })),
                              billAmt: t.Optional(
                                t.Integer({
                                  format: 'int64',
                                  maximum: 9007199254740991,
                                  example: -1000,
                                }),
                              ),
                              billCcy: t.Optional(t.String({ example: '978' })),
                              expiryDate: t.Optional(t.String()),
                              mccCode: t.Optional(t.String({ example: '5521' })),
                              merchIdDe42: t.Optional(t.String({ example: 13152429 })),
                              merchNameDe43: t.Optional(t.String({ example: 'ABC Coffee Shop' })),
                              mtId: t.Optional(t.String({ example: '0100' })),
                              posDataDe22: t.Optional(t.String({ example: '051' })),
                              posDataDe61: t.Optional(t.String({ example: 1000030037299999 })),
                              posTermnlDe41: t.Optional(t.String({ example: '80266721' })),
                              procCode: t.Optional(t.String({ example: '000000' })),
                              recordDataDe120: t.Optional(t.String()),
                              respCodeDe39: t.Optional(t.String({ example: '00' })),
                              retRefNoDe37: t.Optional(t.String({ example: 10900006720 })),
                              statusCode: t.Optional(t.String({ example: '00' })),
                              token: t.Optional(t.String({ example: '976307363' })),
                              txnAmt4d: t.Optional(
                                t.Integer({
                                  format: 'int64',
                                  maximum: 9007199254740991,
                                  example: 1000,
                                }),
                              ),
                              txnCcy: t.Optional(t.String({ example: '978' })),
                              txnCtry: t.Optional(t.String({ example: 'IRL' })),
                              txnDesc: t.Optional(t.String({ example: 'ABC Coffee Shop' })),
                              txnStatCode: t.Optional(t.String({ example: 'A' })),
                              txnType: t.Optional(t.String({ example: 'A' })),
                            }),
                          ),
                          type: t.Optional(
                            t.UnionEnum(['CARD_MERCHANT', 'CARD_ATM'], { default: undefined }),
                          ),
                        },
                        { title: 'relatedPartyCardPayment' },
                      ),
                    ],
                    {
                      title: 'relatedParty',
                      description:
                        'Details of the related third party involved in the transaction.',
                    },
                  ),
                ),
                taxAmount: t.Optional(
                  t.Integer({
                    format: 'int64',
                    maximum: 9007199254740991,
                    example: 0,
                    description:
                      'The amount of the tax, if any (e.g. Stamp duty for ATM transactions)',
                  }),
                ),
                txnId: t.Optional(
                  t.Integer({
                    format: 'int64',
                    maximum: 9007199254740991,
                    example: 30157,
                    description:
                      'The id of this side of the transaction (each transaction has two sides - a to and a from). This is used to get the details of the transaction.',
                  }),
                ),
                type: t.Optional(
                  t.String({
                    example: 'WITHDRAWAL',
                    description:
                      'The type of the transaction:\n* `LODGEMENT` - Bank Transfer received\n* `PIS_LODGEMENT` - Fire Open Payments Lodgement received\n* `MANUAL_TRANSFER` - Manual Transfer to\n* `WITHDRAWAL` - Bank Transfer sent\n* `REVERSAL` - Credit Reversal\n* `DIRECT_DEBIT` - A direct debit.\n* `DIRECT_DEBIT_REPRESENTED` - A Direct Debit that was requested again after initially failing.\n* `DIRECT_DEBIT_REFUND` - A refund of a Direct debit.\n* `INTERNAL_TRANSFER_TO` - Internal Transfer sent (between two of my accounts of the same currency)\n* `INTERNAL_TRANSFER_FROM` - Internal Transfer received (between two of my accounts of the same currency)\n* `WITHDRAWAL_RETURNED` - Bank Transfer sent returned\n* `LODGEMENT_REVERSED` - Bank Transfer received returned\n* `FX_INTERNAL_TRANSFER_FROM` - FX Internal Transfer received (between two of my accounts of different currency)\n* `FX_INTERNAL_TRANSFER_TO` - FX Internal Transfer sent (between two of my accounts of different currency)\n* `CREATE_CARD` - The fee taken when a debit card is issued.\n* `ADD_ACCOUNT` - The fee taken when an account is created.\n* `CREATE_ADDITIONAL_USER` - The fee taken when an additional user is created.       \n* `CARD_POS_CONTACT_DEBIT` - Card used in store; read by magnetic stripe or pin\n* `CARD_POS_CONTACT_CREDIT` - Card used in store; read by magnetic stripe or pin\n* `CARD_POS_CONTACTLESS_DEBIT` - Card used in store; read by NFC\n* `CARD_POS_CONTACTLESS_CREDIT` - Card used in store; read by NFC\n* `CARD_ECOMMERCE_DEBIT` - Card used on the internet\n* `CARD_ECOMMERCE_CREDIT` - Card used on the internet\n* `CARD_ATM_DEBIT` - Card used in an ATM\n* `CARD_ATM_CREDIT` - Card used in an ATM\n* `CARD_INTERNATIONAL_POS_CONTACT_DEBIT` - Card used in store in non-processing currency; read by magnetic stripe or pin\n* `CARD_INTERNATIONAL_POS_CONTACT_CREDIT` - Card used in store in non-processing currency; read by magnetic stripe or pin\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT` - Card used in store in non-processing currency; read by NFC\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT` - Card used in store in non-processing currency; read by NFC\n* `CARD_INTERNATIONAL_ECOMMERCE_DEBIT\t` - Card used on the internet in non-processing currency\n* `CARD_INTERNATIONAL_ECOMMERCE_CREDIT` - Card used on the internet in non-processing currency\n* `CARD_INTERNATIONAL_ATM_DEBIT` - Card used in an ATM in non-processing currency\n* `CARD_INTERNATIONAL_ATM_CREDIT` - Card used in an ATM in non-processing currency\n* `CARD_POS_CONTACT_DEBIT_REVERSAL` - Card used in store; read by magnetic stripe or pin - reversed\n* `CARD_POS_CONTACT_CREDIT_REVERSAL` - Card used in store; read by magnetic stripe or pin - reversed\n* `CARD_POS_CONTACTLESS_DEBIT_REVERSAL` - Card used in store; read by NFC - reversed\n* `CARD_POS_CONTACTLESS_CREDIT_REVERSAL` - Card used in store; read by NFC - reversed\n* `CARD_ECOMMERCE_DEBIT_REVERSAL\t` - Card used on the internet - reversed\n* `CARD_ECOMMERCE_CREDIT_REVERSAL` - Card used on the internet - reversed\n* `CARD_ATM_DEBIT_REVERSAL` - Card used in an ATM - reversed\n* `CARD_ATM_CREDIT_REVERSAL` - Card used in an ATM - reversed\n* `CARD_INTERNATIONAL_POS_CONTACT_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by magnetic stripe or pin - reversed\n* `CARD_INTERNATIONAL_POS_CONTACT_CREDIT_REVERSAL` - Card used in store in non-processing currency; read by magnetic stripe or pin - reversed\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT_REVERSAL` - One or more of the transaction types above. This field can be repeated multiple times to allow for multiple transaction types.\n* `CARD_INTERNATIONAL_ECOMMERCE_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_ECOMMERCE_CREDIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_ATM_DEBIT_REVERSAL` - Card used on the internet in non-processing currency - reversed\n* `CARD_INTERNATIONAL_ATM_CREDIT_REVERSAL` - Card used on the internet in non-processing currency - reversed\n',
                  }),
                ),
                yourRef: t.Optional(
                  t.String({
                    example: 'From John Smith',
                    description:
                      'The comment/reference on the transaction that appears on the recipients statement. Only for withdrawals',
                  }),
                ),
              },
              { title: 'transaction' },
            ),
          ),
        ),
      },
      { title: 'cardTransactionsv1' },
    ),
  ),
  unblockCardParams: t.Object({
    cardId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The cardid of the card to unblock',
    }),
  }),
  getDirectDebitsForMandateUuidQuery: t.Object({ mandateUuid: t.String() }),
  getDirectDebitsForMandateUuidResponse200: t.Object(
    {
      directdebits: t.Optional(
        t.Array(
          t.Object(
            {
              amount: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 100,
                  description: 'Value of the payment',
                }),
              ),
              currency: t.Optional(
                t.Object(
                  {
                    code: t.Optional(
                      t.UnionEnum(['EUR', 'GBP'], {
                        description:
                          'The three letter code for the currency - either `EUR` or `GBP`.',
                        default: undefined,
                      }),
                    ),
                    description: t.Optional(
                      t.String({ example: 'Euro', description: 'The name of the currency' }),
                    ),
                  },
                  { title: 'currency', description: 'The currency.' },
                ),
              ),
              dateCreated: t.Optional(
                t.Date({
                  example: '2016-12-15T22:56:05.937Z',
                  description:
                    'Date the direct debit was created. Milliseconds since the epoch (1970).',
                }),
              ),
              directDebitReference: t.Optional(
                t.String({ example: 'VODA-ABC453-1', description: 'The direct debit reference.' }),
              ),
              directDebitUuid: t.Optional(
                t.String({
                  example: '42de0705-e3f1-44fa-8c41-79973eb80eb2',
                  description: 'The UUID for the direct debit payment',
                }),
              ),
              isDDIC: t.Optional(
                t.Boolean({
                  example: false,
                  description:
                    'DDIC is a Direct Debit Indemnity Claim (i.e.a refund). If if the DD is requested to be refunded it is marked isDDIC true.',
                }),
              ),
              lastUpdated: t.Optional(
                t.Date({
                  example: '2016-12-15T22:56:05.937Z',
                  description:
                    'Date the direct debit was last updated. Milliseconds since the epoch (1970).',
                }),
              ),
              mandateUUid: t.Optional(
                t.String({
                  example: 'f171b143-e3eb-47de-85a6-1c1f1108c701',
                  description: 'The UUID for the mandate',
                }),
              ),
              originatorAlias: t.Optional(
                t.String({
                  example: 'Three',
                  description: 'The Alias of the party who sets up the direct debit.',
                }),
              ),
              originatorName: t.Optional(
                t.String({
                  example: 'Vodafone PLC',
                  description: 'The creator of the party who sets up the direct debit.',
                }),
              ),
              originatorReference: t.Optional(
                t.String({
                  example: 'VODA-123456',
                  description: 'Set by party who sets up the direct debit.',
                }),
              ),
              schemeRejectReason: t.Optional(
                t.String({
                  example: 'eg. Instruction cancelled by payer',
                  description: 'Reason why rejected',
                }),
              ),
              schemeRejectReasonCode: t.Optional(
                t.UnionEnum(['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'A', 'B'], {
                  example: 'for BACS (ARUDD) 0|1|2|3|5|6|7|8|9|A|B',
                  description:
                    'The reject code returned by the bank indicating an issue with the direct debit. Each ARRUD code represents a rejection reason.',
                  default: undefined,
                }),
              ),
              status: t.Optional(
                t.UnionEnum(
                  [
                    'RECIEVED',
                    'REJECT_REQUESTED',
                    'REJECT_READY_FOR_PROCESSING',
                    'REJECT_RECORD_IN_PROGRESS',
                    'REJECT_RECORDED',
                    'REJECT_FILE_CREATED',
                    'REJECT_FILE_SENT',
                    'COLLECTED',
                    'REFUND_REQUESTED',
                    'REFUND_RECORD_IN_PROGRESS',
                    'REFUND_RECORDED',
                    'REFUND_FILE_CREATED',
                    'REFUND_FILE_SENT',
                  ],
                  {
                    example: 'RECIEVED',
                    description:
                      "The statuses of the direct debit payments associated with the mandate.\n* 'RECIEVED' - Direct Debit has been recieved\n* 'REJECT_REQUESTED' - The direct debit has a rejected request associated with it\n* 'REJECT_READY_FOR_PROCESSING' \n* 'REJECT_RECORD_IN_PROGRESS'\n* 'REJECT_RECORDED'\n* 'REJECT_FILE_CREATED'\n* 'REJECT_FILE_SENT'\n* 'COLLECTED' - Direct debit collected\n* 'REFUND_REQUESTED' - Refund requested on direct debit\n* 'REFUND_RECORD_IN_PROGRESS' - Refund in progress on direct debit\n* 'REFUND_RECORDED'\n* 'REFUND_FILE_CREATED'\n* 'REFUND_FILE_SENT' \n",
                    default: undefined,
                  },
                ),
              ),
              targetIcan: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 42,
                  description: 'The ican of your fire account that the money was taken from',
                }),
              ),
              targetPayeeId: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 12,
                  description: 'The payee that was created when the DD was processed',
                }),
              ),
              type: t.Optional(
                t.UnionEnum(
                  [
                    'FIRST_COLLECTION',
                    'ONGOING_COLLECTION',
                    'REPRESENTED_COLLECTION',
                    'FINAL_COLLECTION',
                  ],
                  {
                    example: 'FIRST_COLLECTION',
                    description: 'The type of the direct debit.',
                    default: undefined,
                  },
                ),
              ),
            },
            { title: 'directDebit' },
          ),
        ),
      ),
      total: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1,
          description: 'Number of direct debits found',
        }),
      ),
    },
    { title: 'directDebits' },
  ),
  getDirectDebitByUuidParams: t.Object({
    directDebitUuid: t.String({
      example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
      description: 'The uuid of the direct debit to retrieve.',
    }),
  }),
  getDirectDebitByUuidResponse200: t.Object(
    {
      amount: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 100,
          description: 'Value of the payment',
        }),
      ),
      currency: t.Optional(
        t.Object(
          {
            code: t.Optional(
              t.UnionEnum(['EUR', 'GBP'], {
                description: 'The three letter code for the currency - either `EUR` or `GBP`.',
                default: undefined,
              }),
            ),
            description: t.Optional(
              t.String({ example: 'Euro', description: 'The name of the currency' }),
            ),
          },
          { title: 'currency', description: 'The currency.' },
        ),
      ),
      dateCreated: t.Optional(
        t.Date({
          example: '2016-12-15T22:56:05.937Z',
          description: 'Date the direct debit was created. Milliseconds since the epoch (1970).',
        }),
      ),
      directDebitReference: t.Optional(
        t.String({ example: 'VODA-ABC453-1', description: 'The direct debit reference.' }),
      ),
      directDebitUuid: t.Optional(
        t.String({
          example: '42de0705-e3f1-44fa-8c41-79973eb80eb2',
          description: 'The UUID for the direct debit payment',
        }),
      ),
      isDDIC: t.Optional(
        t.Boolean({
          example: false,
          description:
            'DDIC is a Direct Debit Indemnity Claim (i.e.a refund). If if the DD is requested to be refunded it is marked isDDIC true.',
        }),
      ),
      lastUpdated: t.Optional(
        t.Date({
          example: '2016-12-15T22:56:05.937Z',
          description:
            'Date the direct debit was last updated. Milliseconds since the epoch (1970).',
        }),
      ),
      mandateUUid: t.Optional(
        t.String({
          example: 'f171b143-e3eb-47de-85a6-1c1f1108c701',
          description: 'The UUID for the mandate',
        }),
      ),
      originatorAlias: t.Optional(
        t.String({
          example: 'Three',
          description: 'The Alias of the party who sets up the direct debit.',
        }),
      ),
      originatorName: t.Optional(
        t.String({
          example: 'Vodafone PLC',
          description: 'The creator of the party who sets up the direct debit.',
        }),
      ),
      originatorReference: t.Optional(
        t.String({
          example: 'VODA-123456',
          description: 'Set by party who sets up the direct debit.',
        }),
      ),
      schemeRejectReason: t.Optional(
        t.String({
          example: 'eg. Instruction cancelled by payer',
          description: 'Reason why rejected',
        }),
      ),
      schemeRejectReasonCode: t.Optional(
        t.UnionEnum(['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'A', 'B'], {
          example: 'for BACS (ARUDD) 0|1|2|3|5|6|7|8|9|A|B',
          description:
            'The reject code returned by the bank indicating an issue with the direct debit. Each ARRUD code represents a rejection reason.',
          default: undefined,
        }),
      ),
      status: t.Optional(
        t.UnionEnum(
          [
            'RECIEVED',
            'REJECT_REQUESTED',
            'REJECT_READY_FOR_PROCESSING',
            'REJECT_RECORD_IN_PROGRESS',
            'REJECT_RECORDED',
            'REJECT_FILE_CREATED',
            'REJECT_FILE_SENT',
            'COLLECTED',
            'REFUND_REQUESTED',
            'REFUND_RECORD_IN_PROGRESS',
            'REFUND_RECORDED',
            'REFUND_FILE_CREATED',
            'REFUND_FILE_SENT',
          ],
          {
            example: 'RECIEVED',
            description:
              "The statuses of the direct debit payments associated with the mandate.\n* 'RECIEVED' - Direct Debit has been recieved\n* 'REJECT_REQUESTED' - The direct debit has a rejected request associated with it\n* 'REJECT_READY_FOR_PROCESSING' \n* 'REJECT_RECORD_IN_PROGRESS'\n* 'REJECT_RECORDED'\n* 'REJECT_FILE_CREATED'\n* 'REJECT_FILE_SENT'\n* 'COLLECTED' - Direct debit collected\n* 'REFUND_REQUESTED' - Refund requested on direct debit\n* 'REFUND_RECORD_IN_PROGRESS' - Refund in progress on direct debit\n* 'REFUND_RECORDED'\n* 'REFUND_FILE_CREATED'\n* 'REFUND_FILE_SENT' \n",
            default: undefined,
          },
        ),
      ),
      targetIcan: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 42,
          description: 'The ican of your fire account that the money was taken from',
        }),
      ),
      targetPayeeId: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 12,
          description: 'The payee that was created when the DD was processed',
        }),
      ),
      type: t.Optional(
        t.UnionEnum(
          ['FIRST_COLLECTION', 'ONGOING_COLLECTION', 'REPRESENTED_COLLECTION', 'FINAL_COLLECTION'],
          {
            example: 'FIRST_COLLECTION',
            description: 'The type of the direct debit.',
            default: undefined,
          },
        ),
      ),
    },
    { title: 'directDebit' },
  ),
  rejectDirectDebitParams: t.Object({
    directDebitUuid: t.String({
      example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
      description: 'The uuid of the direct debit to retrieve.',
    }),
  }),
  getDirectDebitMandatesResponse200: t.Object(
    {
      mandates: t.Optional(
        t.Array(
          t.Object(
            {
              alias: t.Optional(
                t.String({ example: 'Vodaphone', description: 'The name of the alias' }),
              ),
              currency: t.Optional(
                t.Object(
                  {
                    code: t.Optional(
                      t.UnionEnum(['EUR', 'GBP'], {
                        description:
                          'The three letter code for the currency - either `EUR` or `GBP`.',
                        default: undefined,
                      }),
                    ),
                    description: t.Optional(
                      t.String({ example: 'Euro', description: 'The name of the currency' }),
                    ),
                  },
                  { title: 'currency', description: 'The currency.' },
                ),
              ),
              dateCancelled: t.Optional(
                t.Date({
                  example: '2016-12-15T22:56:05.937Z',
                  description:
                    'Date the direct debit was canceled. Milliseconds since the epoch (1970).',
                }),
              ),
              dateCompleted: t.Optional(
                t.Date({
                  example: '2016-12-15T22:56:05.937Z',
                  description:
                    'Date the direct debit was completed. Milliseconds since the epoch (1970).',
                }),
              ),
              dateCreated: t.Optional(
                t.Date({
                  example: '2016-12-15T22:56:05.937Z',
                  description:
                    'Date the direct debit was created. Milliseconds since the epoch (1970).',
                }),
              ),
              fireRejectionReason: t.Optional(
                t.UnionEnum(
                  [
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
                  ],
                  {
                    example: 'ACCOUNT_DOES_NOT_ACCEPT_DIRECT_DEBITS',
                    description: 'Rejection reason if transaction is rejected',
                    default: undefined,
                  },
                ),
              ),
              lastUpdated: t.Optional(
                t.Date({
                  example: '2016-12-15T22:56:05.937Z',
                  description:
                    'Date the direct debit was last updated. Milliseconds since the epoch (1970).',
                }),
              ),
              latestDirectDebitAmount: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2,
                  description: 'The value of largest direct debit collected',
                }),
              ),
              latestDirectDebitDate: t.Optional(
                t.Date({
                  example: '2016-12-15T22:56:05.937Z',
                  description: 'The date of latest direct debit collected',
                }),
              ),
              mandateReference: t.Optional(
                t.String({ example: 'CRZ-102190123', description: 'the reference of the mandate' }),
              ),
              mandateUuid: t.Optional(
                t.String({
                  example: '28d627c3-1889-44c8-ae59-6f6b20239260',
                  description: 'The UUID for the mandate',
                }),
              ),
              numberOfDirectDebitCollected: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2,
                  description: 'The number of direct debits collected',
                }),
              ),
              originatorAlias: t.Optional(
                t.String({ example: 'Vodaphone PLC', description: 'The name of the alias' }),
              ),
              originatorLogoUrlLarge: t.Optional(
                t.String({
                  example: 'originatorLogoLarge',
                  description: 'Logo url from party who sets up the direct debit.',
                }),
              ),
              originatorLogoUrlSmall: t.Optional(
                t.String({
                  example: 'originatorLogoSmall',
                  description: 'Logo url from party who sets up the direct debit.',
                }),
              ),
              originatorName: t.Optional(
                t.String({
                  example: 'Vodafone PLC',
                  description: 'The creator of the party who sets up the direct debit.',
                }),
              ),
              originatorReference: t.Optional(
                t.String({
                  example: 'VODA-123456',
                  description: 'Set by party who sets up the direct debit.',
                }),
              ),
              schemeCancelReason: t.Optional(
                t.String({
                  example: 'e.g. Instruction cancelled by payer',
                  description: 'Reason for cancelation',
                }),
              ),
              schemeCancelReasonCode: t.Optional(
                t.String({
                  example: 'For BACS (ADDACS) - 0|1|2|3|B|C|D|E|R',
                  description:
                    'The cancelation code returned by the bank indicating an issue with the direct debit. Each ARRUD code represents a rejection reason.',
                }),
              ),
              status: t.Optional(
                t.UnionEnum(
                  [
                    'CREATED',
                    'LIVE',
                    'REJECT_REQUESTED',
                    'REJECT_RECORD_IN_PROGRESS',
                    'REJECT_RECORDED',
                    'REJECT_FILE_CREATED',
                    'REJECT_FILE_SENT',
                    'CANCEL_REQUESTED',
                    'CANCEL_RECORD_IN_PROGRESS',
                    'CANCEL_RECORDED',
                    'CANCEL_FILE_CREATED',
                    'CANCEL_FILE_SENT',
                    'COMPLETE',
                    'DORMANT',
                  ],
                  {
                    example: 'RECIEVED',
                    description:
                      "The status of the mandate.\n* 'CREATED'\n* 'LIVE'\n* 'REJECT_REQUESTED'\n* 'REJECT_RECORD_IN_PROGRESS'\n* 'REJECT_RECORDED'\n* 'REJECT_FILE_CREATED'\n* 'REJECT_FILE_SENT'\n* 'CANCEL_REQUESTED'\n* 'CANCEL_RECORD_IN_PROGRESS'\n* 'CANCEL_RECORDED'\n* 'CANCEL_FILE_CREATED'\n* 'CANCEL_FILE_SENT'\n* 'COMPLETE'\n* 'DORMANT'\n",
                    default: undefined,
                  },
                ),
              ),
              targetIcan: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 1,
                  description: 'Identifier for the fire.com account (assigned by fire.com)',
                }),
              ),
              valueOfDirectDebitCollected: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 2,
                  description: 'The value of direct debits collected',
                }),
              ),
            },
            { title: 'mandate' },
          ),
        ),
      ),
      total: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1,
          description: 'Number of direct debits found',
        }),
      ),
    },
    { title: 'mandates' },
  ),
  getMandateParams: t.Object({
    mandateUuid: t.String({
      example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
      description: 'The uuid of the mandate to retrieve.',
    }),
  }),
  getMandateResponse200: t.Object(
    {
      alias: t.Optional(t.String({ example: 'Vodaphone', description: 'The name of the alias' })),
      currency: t.Optional(
        t.Object(
          {
            code: t.Optional(
              t.UnionEnum(['EUR', 'GBP'], {
                description: 'The three letter code for the currency - either `EUR` or `GBP`.',
                default: undefined,
              }),
            ),
            description: t.Optional(
              t.String({ example: 'Euro', description: 'The name of the currency' }),
            ),
          },
          { title: 'currency', description: 'The currency.' },
        ),
      ),
      dateCancelled: t.Optional(
        t.Date({
          example: '2016-12-15T22:56:05.937Z',
          description: 'Date the direct debit was canceled. Milliseconds since the epoch (1970).',
        }),
      ),
      dateCompleted: t.Optional(
        t.Date({
          example: '2016-12-15T22:56:05.937Z',
          description: 'Date the direct debit was completed. Milliseconds since the epoch (1970).',
        }),
      ),
      dateCreated: t.Optional(
        t.Date({
          example: '2016-12-15T22:56:05.937Z',
          description: 'Date the direct debit was created. Milliseconds since the epoch (1970).',
        }),
      ),
      fireRejectionReason: t.Optional(
        t.UnionEnum(
          [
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
          ],
          {
            example: 'ACCOUNT_DOES_NOT_ACCEPT_DIRECT_DEBITS',
            description: 'Rejection reason if transaction is rejected',
            default: undefined,
          },
        ),
      ),
      lastUpdated: t.Optional(
        t.Date({
          example: '2016-12-15T22:56:05.937Z',
          description:
            'Date the direct debit was last updated. Milliseconds since the epoch (1970).',
        }),
      ),
      latestDirectDebitAmount: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 2,
          description: 'The value of largest direct debit collected',
        }),
      ),
      latestDirectDebitDate: t.Optional(
        t.Date({
          example: '2016-12-15T22:56:05.937Z',
          description: 'The date of latest direct debit collected',
        }),
      ),
      mandateReference: t.Optional(
        t.String({ example: 'CRZ-102190123', description: 'the reference of the mandate' }),
      ),
      mandateUuid: t.Optional(
        t.String({
          example: '28d627c3-1889-44c8-ae59-6f6b20239260',
          description: 'The UUID for the mandate',
        }),
      ),
      numberOfDirectDebitCollected: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 2,
          description: 'The number of direct debits collected',
        }),
      ),
      originatorAlias: t.Optional(
        t.String({ example: 'Vodaphone PLC', description: 'The name of the alias' }),
      ),
      originatorLogoUrlLarge: t.Optional(
        t.String({
          example: 'originatorLogoLarge',
          description: 'Logo url from party who sets up the direct debit.',
        }),
      ),
      originatorLogoUrlSmall: t.Optional(
        t.String({
          example: 'originatorLogoSmall',
          description: 'Logo url from party who sets up the direct debit.',
        }),
      ),
      originatorName: t.Optional(
        t.String({
          example: 'Vodafone PLC',
          description: 'The creator of the party who sets up the direct debit.',
        }),
      ),
      originatorReference: t.Optional(
        t.String({
          example: 'VODA-123456',
          description: 'Set by party who sets up the direct debit.',
        }),
      ),
      schemeCancelReason: t.Optional(
        t.String({
          example: 'e.g. Instruction cancelled by payer',
          description: 'Reason for cancelation',
        }),
      ),
      schemeCancelReasonCode: t.Optional(
        t.String({
          example: 'For BACS (ADDACS) - 0|1|2|3|B|C|D|E|R',
          description:
            'The cancelation code returned by the bank indicating an issue with the direct debit. Each ARRUD code represents a rejection reason.',
        }),
      ),
      status: t.Optional(
        t.UnionEnum(
          [
            'CREATED',
            'LIVE',
            'REJECT_REQUESTED',
            'REJECT_RECORD_IN_PROGRESS',
            'REJECT_RECORDED',
            'REJECT_FILE_CREATED',
            'REJECT_FILE_SENT',
            'CANCEL_REQUESTED',
            'CANCEL_RECORD_IN_PROGRESS',
            'CANCEL_RECORDED',
            'CANCEL_FILE_CREATED',
            'CANCEL_FILE_SENT',
            'COMPLETE',
            'DORMANT',
          ],
          {
            example: 'RECIEVED',
            description:
              "The status of the mandate.\n* 'CREATED'\n* 'LIVE'\n* 'REJECT_REQUESTED'\n* 'REJECT_RECORD_IN_PROGRESS'\n* 'REJECT_RECORDED'\n* 'REJECT_FILE_CREATED'\n* 'REJECT_FILE_SENT'\n* 'CANCEL_REQUESTED'\n* 'CANCEL_RECORD_IN_PROGRESS'\n* 'CANCEL_RECORDED'\n* 'CANCEL_FILE_CREATED'\n* 'CANCEL_FILE_SENT'\n* 'COMPLETE'\n* 'DORMANT'\n",
            default: undefined,
          },
        ),
      ),
      targetIcan: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1,
          description: 'Identifier for the fire.com account (assigned by fire.com)',
        }),
      ),
      valueOfDirectDebitCollected: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 2,
          description: 'The value of direct debits collected',
        }),
      ),
    },
    { title: 'mandate' },
  ),
  updateMandateAliasParams: t.Object({
    mandateUuid: t.String({
      example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
      description: 'The uuid of the mandate to update.',
    }),
  }),
  activateMandateParams: t.Object({
    mandateUuid: t.String({
      example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
      description: 'The uuid of the mandate to activate.',
    }),
  }),
  cancelMandateByUuidParams: t.Object({
    mandateUuid: t.String({
      example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
      description: 'The uuid of the mandate to cancel.',
    }),
  }),
  getPayeesResponse200: t.Object(
    {
      fundingSources: t.Optional(
        t.Array(
          t.Object(
            {
              accountHolderName: t.Optional(
                t.String({
                  example: 'Joe Bloggs',
                  description: 'The name on the payee bank account.',
                }),
              ),
              accountName: t.Optional(
                t.String({
                  example: 'Joe',
                  description:
                    'The alias attributed to the payee, usually set by the user when creating the payee.',
                }),
              ),
              accountNumber: t.Optional(
                t.String({
                  example: '12345678',
                  description: 'The Account Number of the account if currency is GBP.',
                }),
              ),
              bic: t.Optional(
                t.String({
                  example: 'BOFIIE2DXXX',
                  description: 'The BIC of the account if currency is EUR.',
                }),
              ),
              createdBy: t.Optional(
                t.UnionEnum(
                  [
                    'CUSTOMER',
                    'LODGEMENT',
                    'DIRECT DEBIT',
                    'OPEN BANKING',
                    'FIRE OPEN PAYMENT',
                    'FIRE DIRECT',
                  ],
                  {
                    example: 'CUSTOMER',
                    description: 'The creation source of the payee.',
                    default: undefined,
                  },
                ),
              ),
              currency: t.Optional(
                t.Object(
                  {
                    code: t.Optional(
                      t.UnionEnum(['EUR', 'GBP'], {
                        description:
                          'The three letter code for the currency - either `EUR` or `GBP`.',
                        default: undefined,
                      }),
                    ),
                    description: t.Optional(
                      t.String({ example: 'Euro', description: 'The name of the currency' }),
                    ),
                  },
                  { title: 'currency', description: 'The currency.' },
                ),
              ),
              dateCreated: t.Optional(
                t.Date({
                  example: '2019-08-22T07:48:56.460Z',
                  description: 'The date the payee was created. ISO Date Time.',
                }),
              ),
              iban: t.Optional(
                t.String({
                  example: 'IE86BOFI90535211111111',
                  description: 'The IBAN of the account if currency is EUR.',
                }),
              ),
              id: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: 742,
                  description:
                    'Identifier for the fire.com payee bank account (assigned by fire.com).',
                }),
              ),
              nsc: t.Optional(
                t.String({
                  example: '998822',
                  description: 'The Sort Code of the account if currency is GBP.',
                }),
              ),
              status: t.Optional(
                t.UnionEnum(['CREATED', 'LIVE', 'CLOSED', 'ARCHIVED'], {
                  example: 'LIVE',
                  description:
                    "The status of the payee. Only payees in LIVE status can be selected as a destination account for an outgoing payment.\n  * 'CREATED' - The payee has been set-up via Bank Transfer Received, Direct Debit, or Open Banking. This payee must be converted to LIVE status to select as a destination account for an outgoing payment.\n  * 'LIVE' - The payee can be selected as a destination account for an outgoing payment.\n  * 'CLOSED'\n  * 'ARCHIVED' - The payee has been deleted and must be added again to be selected as a destination account for an outgoing payment.\n",
                  default: undefined,
                }),
              ),
            },
            { title: 'payee' },
          ),
        ),
      ),
      total: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description: 'The total number of payees in the list.',
        }),
      ),
    },
    { title: 'payeeBankAccounts' },
  ),
  newPaymentRequestBody: t.Object(
    {
      additionalFields: t.Optional(
        t.String({
          example: 'ORDER_ID|PRODUCT_ID|CUSTOMER_ID|CUSTOMER_NUMBER|COMMENT2',
          description:
            'These fields will be dispalyed to the payer when using the hosted option. You can choose to display any of `ORDER_ID`, `PRODUCT_ID`, `CUSTOMER_ID`, `CUSTOMER_NUMBER` and `COMMENT2` to the payer.',
        }),
      ),
      amount: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1000,
          description:
            'The requested amount to pay. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
        }),
      ),
      collectFields: t.Optional(
        t.String({
          example: 'ADDRESS|REFERENCE|COMMENT1',
          description:
            "For the hosted option, the payer will be asked to fill in these fields but they will not be mandatory. You can choose to collect any of the payer's `ADDRESS`, `REFERENCE` and/or `COMMENT1`. If you choose to collect these fields from the payer, you cannot set 'delivery’, 'variableReference’ or 'comment1’ fields respectively.",
        }),
      ),
      currency: t.UnionEnum(['EUR', 'GBP'], {
        description:
          'Either `EUR` or `GBP`, and must correspond to the currency of the account the funds are being lodged into in the `icanTo`.',
        default: undefined,
      }),
      description: t.String({
        example: 'Gym Fees Oct 2020',
        description:
          'A public facing description of the request. This will be shown to the user when they tap or scan the request.',
      }),
      expiry: t.Optional(
        t.Date({
          example: '2020-10-22T07:48:56.460Z',
          description:
            'This is the expiry of the payment request. After this time, the payment cannot be paid.',
        }),
      ),
      icanTo: t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 42,
        description:
          'The ican of the account to collect the funds into. Must be one of your fire.com Accounts.',
      }),
      mandatoryFields: t.Optional(
        t.String({
          example: 'ADDRESS|REFERENCE|COMMENT1',
          description:
            "For the hosted option, these fields will be madatory for the payer to fill in on the hosted payment page. You can choose to collect any the payer's `ADDRESS`, `REFERENCE` and/or `COMMENT1`. If you choose to collect these fields from the payer, you cannot set 'delivery’, 'variableReference’ or 'comment1’ fields respectively.",
        }),
      ),
      maxNumberPayments: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description:
            'The max number of people who can pay this request. Must be set to 1 for the ECOMMERCE_GOODS and ECOMMERCE_SERVICES types.',
        }),
      ),
      myRef: t.String({ example: 'Fees', description: 'An internal description of the request.' }),
      orderDetails: t.Optional(
        t.Object(
          {
            comment1: t.Optional(
              t.String({
                example: 'Additional comments about the transaction',
                description: 'This is your own comment for the transaction.',
              }),
            ),
            comment2: t.Optional(
              t.String({
                example: 'Additional comments about the transaction',
                description: 'This is your own comment for the transaction.',
              }),
            ),
            customerNumber: t.Optional(
              t.String({
                example: '123645',
                description:
                  'Use this field to store a customer number for the transaction (for example).',
              }),
            ),
            deliveryAddressLine1: t.Optional(
              t.String({
                example: '12 The Street',
                description: 'The first line of the delivery address.',
              }),
            ),
            deliveryAddressLine2: t.Optional(
              t.String({
                example: 'The Way',
                description: 'The second line of the delivery address.',
              }),
            ),
            deliveryCity: t.Optional(
              t.String({ example: 'London', description: 'Delivery address city' }),
            ),
            deliveryCountry: t.Optional(
              t.String({ example: 'GB', description: '2-digit code for the country' }),
            ),
            deliveryPostCode: t.Optional(
              t.String({ example: 'EC15155', description: 'Delivery address post code' }),
            ),
            merchantCustomerIdentification: t.Optional(
              t.String({
                example: 8303863544,
                description:
                  'This is a reference you use to uniquely identify each of your customers.',
              }),
            ),
            merchantNumber: t.Optional(
              t.String({
                example: '1234567',
                description: 'Your Merchant Number (if applicable).',
              }),
            ),
            orderId: t.Optional(
              t.String({
                example: '6c28a47d-4502-4111',
                description:
                  'Use this field to store the order id for the transaction. The Order Id cannot be set unless the `maxNumberPayments` is 1.',
              }),
            ),
            productId: t.Optional(
              t.String({
                example: 'ZFDAA-1221',
                description:
                  'Use this field to store a product id for the transaction (for example).',
              }),
            ),
            variableReference: t.Optional(
              t.String({
                example: 'John Doe',
                description:
                  'Use this field to store any other reference for the transaction (for example, a phone number).',
              }),
            ),
          },
          { title: 'orderDetails' },
        ),
      ),
      returnUrl: t.Optional(
        t.String({
          example: 'https://example.com/callback',
          description:
            'The merchant return URL where the customer will be re-directed to with the result of the transaction.',
        }),
      ),
      type: t.Literal('OTHER', { description: 'The type of Fire Open Payment that was created' }),
    },
    { title: 'newPaymentRequest' },
  ),
  newPaymentRequestResponse200: t.Object(
    {
      code: t.Optional(
        t.String({
          minLength: 8,
          maxLength: 8,
          example: '1234abcd',
          description:
            'The code for this request. Create a URL in this format: `https://payments.fire.com/{code}` and share to your customers.\n',
        }),
      ),
      type: t.Optional(
        t.Literal('OTHER', { description: 'The type of Fire Open Payment that was created.' }),
      ),
    },
    { title: 'newPaymentRequestResponse' },
  ),
  getPaymentDetailsParams: t.Object({
    paymentUuid: t.String({
      example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
      description: 'The unique id for the transaction.',
    }),
  }),
  getPaymentDetailsResponse200: t.Object(
    {
      additionalFields: t.Optional(
        t.String({
          example: 'ORDER_ID|PRODUCT_ID|CUSTOMER_ID|CUSTOMER_NUMBER|COMMENT2',
          description:
            'These fields will be dispalyed to the payer when using the hosted option. You can choose to display any of `ORDER_ID`, `PRODUCT_ID`, `CUSTOMER_ID`, `CUSTOMER_NUMBER` and `COMMENT2` to the payer.',
        }),
      ),
      amount: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 1000,
          description:
            'The requested amount to pay. Note the last two digits represent pennies/cents, (e.g., £1.00 = 100).',
        }),
      ),
      collectFields: t.Optional(
        t.String({
          example: 'ADDRESS|REFERENCE|COMMENT1',
          description:
            "For the hosted option, the payer will be asked to fill in these fields but they will not be mandatory. You can choose to collect any of the payer's `ADDRESS`, `REFERENCE` and/or `COMMENT1`. If you choose to collect these fields from the payer, you cannot set 'delivery’, 'variableReference’ or 'comment1’ fields respectively.",
        }),
      ),
      currency: t.Optional(
        t.Object(
          {
            code: t.Optional(
              t.UnionEnum(['EUR', 'GBP'], {
                description: 'The three letter code for the currency - either `EUR` or `GBP`.',
                default: undefined,
              }),
            ),
            description: t.Optional(
              t.String({ example: 'Euro', description: 'The name of the currency' }),
            ),
          },
          { title: 'currency', description: 'The currency.' },
        ),
      ),
      description: t.Optional(
        t.String({
          example: 'Gym Fees Oct 2020',
          description:
            'A public facing description of the request. This will be shown to the user when they tap or scan the request.',
        }),
      ),
      expiry: t.Optional(
        t.Date({
          example: '2024-10-22T07:48:56.460Z',
          description:
            'This is the expiry of the payment request. After this time, the payment cannot be paid.',
        }),
      ),
      icanTo: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 42,
          description:
            'The ican of the account to collect the funds into. Must be one of your fire.com Accounts.',
        }),
      ),
      mandatoryFields: t.Optional(
        t.String({
          example: 'ADDRESS|REFERENCE|COMMENT1',
          description:
            "For the hosted option, these fields will be madatory for the payer to fill in on the hosted payment page. You can choose to collect any the payer's `ADDRESS`, `REFERENCE` and/or `COMMENT1`. If you choose to collect these fields from the payer, you cannot set 'delivery’, 'variableReference’ or 'comment1’ fields respectively.",
        }),
      ),
      maxNumberPayments: t.Optional(
        t.Integer({
          maximum: 9007199254740991,
          example: 1,
          description:
            'The max number of people who can pay this request. Must be set to 1 for the ECOMMERCE_GOODS and ECOMMERCE_SERVICES types.',
        }),
      ),
      myRef: t.Optional(
        t.String({ example: 'Fees', description: 'An internal description of the request.' }),
      ),
      orderDetails: t.Optional(
        t.Object(
          {
            comment1: t.Optional(
              t.String({
                example: 'Additional comments about the transaction',
                description: 'This is your own comment for the transaction.',
              }),
            ),
            comment2: t.Optional(
              t.String({
                example: 'Additional comments about the transaction',
                description: 'This is your own comment for the transaction.',
              }),
            ),
            customerNumber: t.Optional(
              t.String({
                example: '123645',
                description:
                  'Use this field to store a customer number for the transaction (for example).',
              }),
            ),
            deliveryAddressLine1: t.Optional(
              t.String({
                example: '12 The Street',
                description: 'The first line of the delivery address.',
              }),
            ),
            deliveryAddressLine2: t.Optional(
              t.String({
                example: 'The Way',
                description: 'The second line of the delivery address.',
              }),
            ),
            deliveryCity: t.Optional(
              t.String({ example: 'London', description: 'Delivery address city' }),
            ),
            deliveryCountry: t.Optional(
              t.String({ example: 'GB', description: '2-digit code for the country' }),
            ),
            deliveryPostCode: t.Optional(
              t.String({ example: 'EC15155', description: 'Delivery address post code' }),
            ),
            merchantCustomerIdentification: t.Optional(
              t.String({
                example: 8303863544,
                description:
                  'This is a reference you use to uniquely identify each of your customers.',
              }),
            ),
            merchantNumber: t.Optional(
              t.String({
                example: '1234567',
                description: 'Your Merchant Number (if applicable).',
              }),
            ),
            orderId: t.Optional(
              t.String({
                example: '6c28a47d-4502-4111',
                description:
                  'Use this field to store the order id for the transaction. The Order Id cannot be set unless the `maxNumberPayments` is 1.',
              }),
            ),
            productId: t.Optional(
              t.String({
                example: 'ZFDAA-1221',
                description:
                  'Use this field to store a product id for the transaction (for example).',
              }),
            ),
            variableReference: t.Optional(
              t.String({
                example: 'John Doe',
                description:
                  'Use this field to store any other reference for the transaction (for example, a phone number).',
              }),
            ),
          },
          { title: 'orderDetails' },
        ),
      ),
      paymentRequestCode: t.Optional(
        t.String({
          minLength: 8,
          maxLength: 8,
          example: '1234abcd',
          description: 'The code that was returned when you created the payment request.',
        }),
      ),
      paymentUuid: t.Optional(
        t.String({
          example: '4ADFB67A-0F5B-4A9A-9D74-34437250045C',
          description: 'A unique id for the transaction.',
        }),
      ),
      returnUrl: t.Optional(
        t.String({
          example: 'https://example.com/callback',
          description:
            'The merchant return URL where the customer will be re-directed to with the result of the transaction.',
        }),
      ),
      status: t.Optional(
        t.UnionEnum(
          [
            'AWAITING_AUTHORISATION',
            'AUTHORISED',
            'AWAITING_MULTI_AUTHORISATION',
            'NOT_AUTHORISED',
            'PAID',
            'REJECTED',
            'ACCEPTED',
            'RECEIVED',
          ],
          { description: 'The status of the transaction', default: undefined },
        ),
      ),
      transactionType: t.Optional(
        t.UnionEnum(['REFUND_REQUEST', 'PAYMENT'], {
          description: 'The type of payment request payment',
          default: undefined,
        }),
      ),
      type: t.Optional(
        t.Literal('OTHER', { description: 'The type of Fire Open Payment that was created' }),
      ),
      webhookUrl: t.Optional(
        t.String({
          example: 'https://example.com/webhook',
          description:
            'A URL to be called in the background with the details of the payment after the payment is complete',
        }),
      ),
    },
    { title: 'paymentRequest' },
  ),
  getUserParams: t.Object({
    userId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: 14059,
      description: 'Lists a specific User',
    }),
  }),
  getUserResponse200: t.Object(
    {
      emailAddress: t.Optional(
        t.String({ example: 'user@example.com', description: 'email address for user' }),
      ),
      firstName: t.Optional(t.String({ example: 'Colm', description: 'User first name' })),
      id: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          example: 14059,
          description: 'The User ID for this User',
        }),
      ),
      lastName: t.Optional(t.String({ example: 'User', description: 'User second name' })),
      lastlogin: t.Optional(
        t.String({
          example: '2012-01-20T11:21:35.000Z',
          description: 'Timestamp on when user last logged in.',
        }),
      ),
      mobileApplicationDetails: t.Optional(
        t.Object(
          {
            OS: t.Optional(
              t.UnionEnum(['Android', 'IOS', 'OTHER'], {
                description: 'Operating system of device.',
                default: undefined,
              }),
            ),
            businessUserId: t.Optional(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                example: '14059',
                description: 'Business user ID',
              }),
            ),
            clientID: t.Optional(
              t.String({
                example: 'EBB10F29-A653-4DBA-9C8C-BA79F72F78B0',
                description: 'Client ID of user.',
              }),
            ),
            deviceName: t.Optional(
              t.UnionEnum(['iPhone', 'Android', 'Other'], {
                description: 'type of device.',
                default: undefined,
              }),
            ),
            deviceOSVersion: t.Optional(
              t.String({ example: '14.4', description: 'OS version for device.' }),
            ),
            mobileApplicationId: t.Optional(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                example: '18967',
                description: 'Mobile application id for user.',
              }),
            ),
            status: t.Optional(
              t.UnionEnum(['LIVE', 'CLOSED', 'LOCKED', 'SMS_SENT'], {
                description: 'Status of user',
                default: undefined,
              }),
            ),
          },
          { title: 'mobileApplication' },
        ),
      ),
      mobileNumber: t.Optional(
        t.String({ example: '+353871234567', description: 'User mobile number' }),
      ),
      role: t.Optional(
        t.UnionEnum(['ADMIN', 'FULL_USER', 'READ_ONLY', 'CARD_ONLY'], {
          description: 'User role',
          default: undefined,
        }),
      ),
      status: t.Optional(
        t.UnionEnum(['LIVE', 'CLOSED', 'FROZEN', 'INVITE_SENT', 'SMS_CODE_SENT'], {
          description: 'Status of user',
          default: undefined,
        }),
      ),
      userCvl: t.Optional(
        t.String({
          example: 'FULL',
          description: 'Users Cvl type ID (shows up when status is LIVE)',
        }),
      ),
    },
    { title: 'user' },
  ),
  getUsersResponse200: t.Array(
    t.Object(
      {
        emailAddress: t.Optional(
          t.String({ example: 'user@example.com', description: 'email address for user' }),
        ),
        firstName: t.Optional(t.String({ example: 'Colm', description: 'User first name' })),
        id: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 14059,
            description: 'The User ID for this User',
          }),
        ),
        lastName: t.Optional(t.String({ example: 'User', description: 'User second name' })),
        lastlogin: t.Optional(
          t.String({
            example: '2012-01-20T11:21:35.000Z',
            description: 'Timestamp on when user last logged in.',
          }),
        ),
        mobileApplicationDetails: t.Optional(
          t.Object(
            {
              OS: t.Optional(
                t.UnionEnum(['Android', 'IOS', 'OTHER'], {
                  description: 'Operating system of device.',
                  default: undefined,
                }),
              ),
              businessUserId: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: '14059',
                  description: 'Business user ID',
                }),
              ),
              clientID: t.Optional(
                t.String({
                  example: 'EBB10F29-A653-4DBA-9C8C-BA79F72F78B0',
                  description: 'Client ID of user.',
                }),
              ),
              deviceName: t.Optional(
                t.UnionEnum(['iPhone', 'Android', 'Other'], {
                  description: 'type of device.',
                  default: undefined,
                }),
              ),
              deviceOSVersion: t.Optional(
                t.String({ example: '14.4', description: 'OS version for device.' }),
              ),
              mobileApplicationId: t.Optional(
                t.Integer({
                  format: 'int64',
                  maximum: 9007199254740991,
                  example: '18967',
                  description: 'Mobile application id for user.',
                }),
              ),
              status: t.Optional(
                t.UnionEnum(['LIVE', 'CLOSED', 'LOCKED', 'SMS_SENT'], {
                  description: 'Status of user',
                  default: undefined,
                }),
              ),
            },
            { title: 'mobileApplication' },
          ),
        ),
        mobileNumber: t.Optional(
          t.String({ example: '+353871234567', description: 'User mobile number' }),
        ),
        role: t.Optional(
          t.UnionEnum(['ADMIN', 'FULL_USER', 'READ_ONLY', 'CARD_ONLY'], {
            description: 'User role',
            default: undefined,
          }),
        ),
        status: t.Optional(
          t.UnionEnum(['LIVE', 'CLOSED', 'FROZEN', 'INVITE_SENT', 'SMS_CODE_SENT'], {
            description: 'Status of user',
            default: undefined,
          }),
        ),
        userCvl: t.Optional(
          t.String({
            example: 'FULL',
            description: 'Users Cvl type ID (shows up when status is LIVE)',
          }),
        ),
      },
      { title: 'user' },
    ),
  ),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
