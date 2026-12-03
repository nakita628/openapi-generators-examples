import { t, type UnwrapSchema } from 'elysia'

export const V3Model = {
  getTransactionsByIdv3Params: t.Object({
    ican: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'The ican of the account to retrieve',
    }),
  }),
  getTransactionsByIdv3Query: t.Object({
    limit: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'The number of records to return. Defaults to 10 - max is 200.',
      }),
    ),
    dateRangeFrom: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'A millisecond epoch time specifying the date range start date.',
      }),
    ),
    dateRangeTo: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'A millisecond epoch time specifying the date range end date.',
      }),
    ),
    startAfter: t.Optional(
      t.String({
        description:
          'A pointer to the position in the resultset to start from. Used when paging through results using the linked pages.',
      }),
    ),
  }),
  getTransactionsByIdv3Response200: t.Object(
    {
      content: t.Optional(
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
      links: t.Optional(
        t.Array(
          t.Object({
            href: t.Optional(
              t.String({
                example: 'The URL of the linked page',
                description:
                  'https://api.fire.com/business/v3/accounts/1/transactions?startAfter=eyJpY2F',
              }),
            ),
            rel: t.Optional(
              t.String({
                example: 'self',
                description:
                  'The relationship of this link to the current object - self, next, prev page.',
              }),
            ),
          }),
        ),
      ),
    },
    { title: 'cardTransactionsv3' },
  ),
} as const

export type V3Model = { [k in keyof typeof V3Model]: UnwrapSchema<(typeof V3Model)[k]> }
