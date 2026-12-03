import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
              z.object({
                content: z
                  .array(
                    z.object({
                      amountAfterCharges: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({
                          description:
                            'Net amount lodged or taken from the account after fees and charges were applied.',
                          examples: [5000],
                        })
                        .exactOptional(),
                      amountBeforeCharges: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({
                          description:
                            'Amount of the transaction before the fees and taxes were applied.',
                          examples: [5000],
                        })
                        .exactOptional(),
                      balance: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({
                          description:
                            'the balance of the account (in minor currency units - pence, cent etc. 434050 == 4,340.50 GBP for a GBP account).',
                          examples: [8500],
                        })
                        .exactOptional(),
                      batchItemDetails: z
                        .object({
                          batchItemPublicUuid: z
                            .string()
                            .meta({
                              description: 'The UUID for this item in the batch.',
                              examples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'],
                            })
                            .exactOptional(),
                          batchName: z
                            .string()
                            .meta({
                              description: 'The optional name given to the batch at creation time.',
                              examples: ['Payroll 2022-11'],
                            })
                            .exactOptional(),
                          batchPublicUuid: z
                            .string()
                            .meta({
                              description: 'The UUID for this batch.',
                              examples: ['F2AF3F2B-4406-4199-B249-B354F2CC6019'],
                            })
                            .exactOptional(),
                          jobNumber: z
                            .string()
                            .meta({
                              description:
                                'The optional job number given to the batch to link it to your own system.',
                              examples: ['2018-01-PR'],
                            })
                            .exactOptional(),
                        })
                        .meta({
                          description:
                            'Details of the batch run if this transaction was part of a batch.',
                        })
                        .exactOptional(),
                      card: z
                        .object({
                          alias: z.string().exactOptional(),
                          cardId: z
                            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                            .transform((val) => BigInt(val))
                            .pipe(z.int64())
                            .exactOptional(),
                          embossBusinessName: z.string().exactOptional(),
                          embossCardName: z.string().exactOptional(),
                          expiryDate: z.iso.datetime({ offset: true }).exactOptional(),
                          maskedPan: z.string().exactOptional(),
                          provider: z.string().exactOptional(),
                        })
                        .meta({ description: 'Details of the card used (if applicable)' })
                        .exactOptional(),
                      currency: z
                        .object({
                          code: z
                            .enum(['EUR', 'GBP'])
                            .meta({
                              description:
                                'The three letter code for the currency - either `EUR` or `GBP`.',
                            })
                            .exactOptional(),
                          description: z
                            .string()
                            .meta({ description: 'The name of the currency', examples: ['Euro'] })
                            .exactOptional(),
                        })
                        .meta({ description: 'The currency.' })
                        .exactOptional(),
                      date: z.iso
                        .datetime({ offset: true })
                        .meta({
                          description: 'Date of the transaction',
                          examples: ['2021-04-13T11:06:32.437Z'],
                        })
                        .exactOptional(),
                      dateAcknowledged: z.iso
                        .datetime({ offset: true })
                        .meta({ examples: ['2021-04-13T11:06:32.437Z'] })
                        .exactOptional(),
                      directDebitDetails: z
                        .object({
                          directDebitReference: z
                            .string()
                            .meta({
                              description: 'The direct debit reference.',
                              examples: ['VODA-ABC453-1'],
                            })
                            .exactOptional(),
                          directDebitUuid: z
                            .string()
                            .meta({
                              description: 'The UUID for the direct debit payment',
                              examples: ['42de0705-e3f1-44fa-8c41-79973eb80eb2'],
                            })
                            .exactOptional(),
                          mandateReference: z
                            .string()
                            .meta({
                              description: 'the reference of the mandate',
                              examples: ['CRZ-102190123'],
                            })
                            .exactOptional(),
                          mandateUUid: z
                            .string()
                            .meta({
                              description: 'The UUID for the mandate',
                              examples: ['f171b143-e3eb-47de-85a6-1c1f1108c701'],
                            })
                            .exactOptional(),
                          mandateUuid: z
                            .string()
                            .meta({
                              description: 'The UUID for the mandate',
                              examples: ['28d627c3-1889-44c8-ae59-6f6b20239260'],
                            })
                            .exactOptional(),
                          originatorAlias: z
                            .string()
                            .meta({
                              description: 'The Alias of the party who sets up the direct debit.',
                              examples: ['Three'],
                            })
                            .exactOptional(),
                          originatorLogoUrlLarge: z
                            .string()
                            .meta({
                              description:
                                'URL pointing to a large version of the Originator Logo (if available)',
                              examples: [
                                'https://s3-eu-west-1.amazonaws.com/live-fire-assets/prod/49dc9a01-8261-4d98-bebf-c3842c2d3c5d-small.png',
                              ],
                            })
                            .exactOptional(),
                          originatorLogoUrlSmall: z
                            .string()
                            .meta({
                              description:
                                'URL pointing to a small version of the Originator Logo (if available)',
                              examples: [
                                'https://s3-eu-west-1.amazonaws.com/live-fire-assets/prod/49dc9a01-8261-4d98-bebf-c3842c2d3c5d-small.png',
                              ],
                            })
                            .exactOptional(),
                          originatorName: z
                            .string()
                            .meta({
                              description: 'The creator of the party who sets up the direct debit.',
                              examples: ['Vodafone PLC'],
                            })
                            .exactOptional(),
                          originatorReference: z
                            .string()
                            .meta({
                              description: 'Set by party who sets up the direct debit.',
                              examples: ['VODA-123456'],
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'Details of the direct debit (if applicable)' })
                        .exactOptional(),
                      eventUuid: z
                        .string()
                        .meta({
                          description: 'An internal Fire reference for the transaction (UUID)',
                          examples: ['42de0705-e3f1-44fa-8c41-79973eb80eb2'],
                        })
                        .exactOptional(),
                      feeAmount: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ description: 'The amount of the fee, if any.', examples: [0] })
                        .exactOptional(),
                      fxTradeDetails: z
                        .object({
                          buyAmount: z
                            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                            .transform((val) => BigInt(val))
                            .pipe(z.int64())
                            .meta({
                              description: 'amount of buyCurrency being bought',
                              examples: [359],
                            })
                            .exactOptional(),
                          buyCurrency: z
                            .string()
                            .meta({
                              description: 'currency which is being bought',
                              examples: ['GBP'],
                            })
                            .exactOptional(),
                          fixedSide: z
                            .string()
                            .meta({
                              description: 'type of trade - BUY or SELL',
                              examples: ['SELL'],
                            })
                            .exactOptional(),
                          provider: z
                            .string()
                            .meta({
                              description: 'The FX provider used to make the trade.',
                              examples: ['TCC'],
                            })
                            .exactOptional(),
                          rate4d: z
                            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                            .transform((val) => BigInt(val))
                            .pipe(z.int64())
                            .meta({ description: 'exchange rate', examples: [7180] })
                            .exactOptional(),
                          sellAmount: z
                            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                            .transform((val) => BigInt(val))
                            .pipe(z.int64())
                            .meta({
                              description: 'amount of sellCurrency being sold',
                              examples: [500],
                            })
                            .exactOptional(),
                          sellCurrency: z
                            .string()
                            .meta({
                              description: 'currency which is being sold',
                              examples: ['EUR'],
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'Details of the FX trade (if applicable)' })
                        .exactOptional(),
                      ican: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({
                          description:
                            'identifier for the fire.com account (assigned by fire.com) This field is only used in the condensed version.',
                          examples: [1951],
                        })
                        .exactOptional(),
                      myRef: z
                        .string()
                        .meta({
                          description: 'The comment/reference on the transaction',
                          examples: ['Transfer to main account'],
                        })
                        .exactOptional(),
                      paymentRequestPublicCode: z
                        .string()
                        .meta({
                          description:
                            '(FOP payments only) The FOP Payment Code that was used to make this payment.',
                          examples: ['1abcdefg'],
                        })
                        .exactOptional(),
                      proprietarySchemeDetails: z
                        .array(
                          z.object({
                            data: z
                              .string()
                              .meta({
                                description:
                                  'the scheme proprietary data - key pairs separated by | and key/values separated by ^',
                                examples: [
                                  'remittanceInfoUnstructured^FIRE440286865OD1|instructionId^O223151336499079',
                                ],
                              })
                              .exactOptional(),
                            type: z
                              .string()
                              .meta({
                                description:
                                  'the type of proprietary scheme - SCT for SEPA, FPS for Faster Payments etc.',
                                examples: ['SCT'],
                              })
                              .exactOptional(),
                          }),
                        )
                        .meta({
                          description:
                            'Extra details about the transaction based on the scheme used to make the payment.',
                        })
                        .exactOptional(),
                      refId: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({ description: 'The id of the transaction.', examples: [26774] })
                        .exactOptional(),
                      relatedParty: z
                        .xor([
                          z.object({
                            account: z
                              .object({
                                accountNumber: z
                                  .string()
                                  .meta({
                                    description: 'the Account Number of the account.',
                                    examples: ['11111111'],
                                  })
                                  .exactOptional(),
                                alias: z
                                  .string()
                                  .meta({
                                    description:
                                      'the name the user gives to the account to help them identify it.',
                                    examples: ['Main Account'],
                                  })
                                  .exactOptional(),
                                bic: z
                                  .string()
                                  .meta({
                                    description:
                                      'the BIC of the account (provided if currency is EUR).',
                                    examples: ['CPAYIE2D'],
                                  })
                                  .exactOptional(),
                                iban: z
                                  .string()
                                  .meta({
                                    description:
                                      'the IBAN of the account (provided if currency is EUR).',
                                    examples: ['IE54CPAY99119911111111'],
                                  })
                                  .exactOptional(),
                                id: z
                                  .union([
                                    z.bigint(),
                                    z.number().int(),
                                    z.string().regex(/^-?\d+$/),
                                  ])
                                  .transform((val) => BigInt(val))
                                  .pipe(z.int64())
                                  .meta({
                                    description:
                                      'identifier for the fire.com account (assigned by fire.com)',
                                    examples: [42],
                                  })
                                  .exactOptional(),
                                nsc: z
                                  .string()
                                  .meta({
                                    description: 'the Sort Code of the account.',
                                    examples: ['232221'],
                                  })
                                  .exactOptional(),
                              })
                              .exactOptional(),
                            type: z.literal('FIRE_ACCOUNT').exactOptional(),
                          }),
                          z.object({
                            account: z
                              .object({
                                accountNumber: z
                                  .string()
                                  .meta({
                                    description: 'the Account Number of the account.',
                                    examples: ['11111111'],
                                  })
                                  .exactOptional(),
                                alias: z
                                  .string()
                                  .meta({
                                    description:
                                      'the name the user gives to the account to help them identify it.',
                                    examples: ['Main Account'],
                                  })
                                  .exactOptional(),
                                bic: z
                                  .string()
                                  .meta({
                                    description:
                                      'the BIC of the account (provided if currency is EUR).',
                                    examples: ['CPAYIE2D'],
                                  })
                                  .exactOptional(),
                                iban: z
                                  .string()
                                  .meta({
                                    description:
                                      'the IBAN of the account (provided if currency is EUR).',
                                    examples: ['IE54CPAY99119911111111'],
                                  })
                                  .exactOptional(),
                                id: z
                                  .union([
                                    z.bigint(),
                                    z.number().int(),
                                    z.string().regex(/^-?\d+$/),
                                  ])
                                  .transform((val) => BigInt(val))
                                  .pipe(z.int64())
                                  .exactOptional(),
                                nsc: z
                                  .string()
                                  .meta({
                                    description: 'the Sort Code of the account.',
                                    examples: ['232221'],
                                  })
                                  .exactOptional(),
                              })
                              .exactOptional(),
                            type: z.literal('EXTERNAL_ACCOUNT').exactOptional(),
                          }),
                          z.object({
                            account: z
                              .object({
                                accountNumber: z
                                  .string()
                                  .meta({
                                    description:
                                      'The account number of the Withdrawl account in reference',
                                    examples: ['00000000'],
                                  })
                                  .exactOptional(),
                                alias: z
                                  .string()
                                  .meta({
                                    description:
                                      'The Alias name of the Withdrawl account in reference',
                                    examples: ['Smyth and Co.'],
                                  })
                                  .exactOptional(),
                                bic: z
                                  .string()
                                  .meta({
                                    description: 'The BIC of the Withdrawl account in reference',
                                    examples: ['CPAYIE2D'],
                                  })
                                  .exactOptional(),
                                iban: z
                                  .string()
                                  .meta({
                                    description: 'The BIC of the Withdrawl account in reference',
                                    examples: ['IE76CPAY99119900000000'],
                                  })
                                  .exactOptional(),
                                id: z
                                  .union([
                                    z.bigint(),
                                    z.number().int(),
                                    z.string().regex(/^-?\d+$/),
                                  ])
                                  .transform((val) => BigInt(val))
                                  .pipe(z.int64())
                                  .meta({
                                    description:
                                      'The ID number of the Withdrawl account in reference',
                                    examples: [123],
                                  })
                                  .exactOptional(),
                                nsc: z
                                  .string()
                                  .meta({
                                    description:
                                      '(Conditional) Provide this field if using Mode 2 and the payee account is in GBP.',
                                    examples: ['991199'],
                                  })
                                  .exactOptional(),
                              })
                              .exactOptional(),
                            type: z.literal('WITHDRAWAL_ACCOUNT').exactOptional(),
                          }),
                          z.object({
                            cardMerchant: z
                              .object({
                                acquirerIdDe32: z
                                  .string()
                                  .meta({ examples: [6011329] })
                                  .exactOptional(),
                                additionalAmtDe54: z.string().exactOptional(),
                                additionalDataDe124: z.string().exactOptional(),
                                additionalDataDe48: z
                                  .string()
                                  .meta({ examples: ['010X610500000'] })
                                  .exactOptional(),
                                authCodeDe38: z
                                  .string()
                                  .meta({ examples: ['177449'] })
                                  .exactOptional(),
                                authorisedByGps: z
                                  .string()
                                  .meta({ examples: ['N'] })
                                  .exactOptional(),
                                avsResult: z
                                  .string()
                                  .meta({ examples: ['N'] })
                                  .exactOptional(),
                                billAmt: z
                                  .union([
                                    z.bigint(),
                                    z.number().int(),
                                    z.string().regex(/^-?\d+$/),
                                  ])
                                  .transform((val) => BigInt(val))
                                  .pipe(z.int64())
                                  .meta({ examples: [-1000] })
                                  .exactOptional(),
                                billCcy: z
                                  .string()
                                  .meta({ examples: ['978'] })
                                  .exactOptional(),
                                expiryDate: z.string().exactOptional(),
                                mccCode: z
                                  .string()
                                  .meta({ examples: ['5521'] })
                                  .exactOptional(),
                                merchIdDe42: z
                                  .string()
                                  .meta({ examples: [13152429] })
                                  .exactOptional(),
                                merchNameDe43: z
                                  .string()
                                  .meta({ examples: ['ABC Coffee Shop'] })
                                  .exactOptional(),
                                mtId: z
                                  .string()
                                  .meta({ examples: ['0100'] })
                                  .exactOptional(),
                                posDataDe22: z
                                  .string()
                                  .meta({ examples: ['051'] })
                                  .exactOptional(),
                                posDataDe61: z
                                  .string()
                                  .meta({ examples: [1000030037299999] })
                                  .exactOptional(),
                                posTermnlDe41: z
                                  .string()
                                  .meta({ examples: ['80266721'] })
                                  .exactOptional(),
                                procCode: z
                                  .string()
                                  .meta({ examples: ['000000'] })
                                  .exactOptional(),
                                recordDataDe120: z.string().exactOptional(),
                                respCodeDe39: z
                                  .string()
                                  .meta({ examples: ['00'] })
                                  .exactOptional(),
                                retRefNoDe37: z
                                  .string()
                                  .meta({ examples: [10900006720] })
                                  .exactOptional(),
                                statusCode: z
                                  .string()
                                  .meta({ examples: ['00'] })
                                  .exactOptional(),
                                token: z
                                  .string()
                                  .meta({ examples: ['976307363'] })
                                  .exactOptional(),
                                txnAmt4d: z
                                  .union([
                                    z.bigint(),
                                    z.number().int(),
                                    z.string().regex(/^-?\d+$/),
                                  ])
                                  .transform((val) => BigInt(val))
                                  .pipe(z.int64())
                                  .meta({ examples: [1000] })
                                  .exactOptional(),
                                txnCcy: z
                                  .string()
                                  .meta({ examples: ['978'] })
                                  .exactOptional(),
                                txnCtry: z
                                  .string()
                                  .meta({ examples: ['IRL'] })
                                  .exactOptional(),
                                txnDesc: z
                                  .string()
                                  .meta({ examples: ['ABC Coffee Shop'] })
                                  .exactOptional(),
                                txnStatCode: z
                                  .string()
                                  .meta({ examples: ['A'] })
                                  .exactOptional(),
                                txnType: z
                                  .string()
                                  .meta({ examples: ['A'] })
                                  .exactOptional(),
                              })
                              .exactOptional(),
                            type: z.enum(['CARD_MERCHANT', 'CARD_ATM']).exactOptional(),
                          }),
                        ])
                        .meta({
                          description:
                            'Details of the related third party involved in the transaction.',
                        })
                        .exactOptional(),
                      taxAmount: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({
                          description:
                            'The amount of the tax, if any (e.g. Stamp duty for ATM transactions)',
                          examples: [0],
                        })
                        .exactOptional(),
                      txnId: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64())
                        .meta({
                          description:
                            'The id of this side of the transaction (each transaction has two sides - a to and a from). This is used to get the details of the transaction.',
                          examples: [30157],
                        })
                        .exactOptional(),
                      type: z
                        .string()
                        .meta({
                          description:
                            'The type of the transaction:\n* `LODGEMENT` - Bank Transfer received\n* `PIS_LODGEMENT` - Fire Open Payments Lodgement received\n* `MANUAL_TRANSFER` - Manual Transfer to\n* `WITHDRAWAL` - Bank Transfer sent\n* `REVERSAL` - Credit Reversal\n* `DIRECT_DEBIT` - A direct debit.\n* `DIRECT_DEBIT_REPRESENTED` - A Direct Debit that was requested again after initially failing.\n* `DIRECT_DEBIT_REFUND` - A refund of a Direct debit.\n* `INTERNAL_TRANSFER_TO` - Internal Transfer sent (between two of my accounts of the same currency)\n* `INTERNAL_TRANSFER_FROM` - Internal Transfer received (between two of my accounts of the same currency)\n* `WITHDRAWAL_RETURNED` - Bank Transfer sent returned\n* `LODGEMENT_REVERSED` - Bank Transfer received returned\n* `FX_INTERNAL_TRANSFER_FROM` - FX Internal Transfer received (between two of my accounts of different currency)\n* `FX_INTERNAL_TRANSFER_TO` - FX Internal Transfer sent (between two of my accounts of different currency)\n* `CREATE_CARD` - The fee taken when a debit card is issued.\n* `ADD_ACCOUNT` - The fee taken when an account is created.\n* `CREATE_ADDITIONAL_USER` - The fee taken when an additional user is created.       \n* `CARD_POS_CONTACT_DEBIT` - Card used in store; read by magnetic stripe or pin\n* `CARD_POS_CONTACT_CREDIT` - Card used in store; read by magnetic stripe or pin\n* `CARD_POS_CONTACTLESS_DEBIT` - Card used in store; read by NFC\n* `CARD_POS_CONTACTLESS_CREDIT` - Card used in store; read by NFC\n* `CARD_ECOMMERCE_DEBIT` - Card used on the internet\n* `CARD_ECOMMERCE_CREDIT` - Card used on the internet\n* `CARD_ATM_DEBIT` - Card used in an ATM\n* `CARD_ATM_CREDIT` - Card used in an ATM\n* `CARD_INTERNATIONAL_POS_CONTACT_DEBIT` - Card used in store in non-processing currency; read by magnetic stripe or pin\n* `CARD_INTERNATIONAL_POS_CONTACT_CREDIT` - Card used in store in non-processing currency; read by magnetic stripe or pin\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT` - Card used in store in non-processing currency; read by NFC\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT` - Card used in store in non-processing currency; read by NFC\n* `CARD_INTERNATIONAL_ECOMMERCE_DEBIT\t` - Card used on the internet in non-processing currency\n* `CARD_INTERNATIONAL_ECOMMERCE_CREDIT` - Card used on the internet in non-processing currency\n* `CARD_INTERNATIONAL_ATM_DEBIT` - Card used in an ATM in non-processing currency\n* `CARD_INTERNATIONAL_ATM_CREDIT` - Card used in an ATM in non-processing currency\n* `CARD_POS_CONTACT_DEBIT_REVERSAL` - Card used in store; read by magnetic stripe or pin - reversed\n* `CARD_POS_CONTACT_CREDIT_REVERSAL` - Card used in store; read by magnetic stripe or pin - reversed\n* `CARD_POS_CONTACTLESS_DEBIT_REVERSAL` - Card used in store; read by NFC - reversed\n* `CARD_POS_CONTACTLESS_CREDIT_REVERSAL` - Card used in store; read by NFC - reversed\n* `CARD_ECOMMERCE_DEBIT_REVERSAL\t` - Card used on the internet - reversed\n* `CARD_ECOMMERCE_CREDIT_REVERSAL` - Card used on the internet - reversed\n* `CARD_ATM_DEBIT_REVERSAL` - Card used in an ATM - reversed\n* `CARD_ATM_CREDIT_REVERSAL` - Card used in an ATM - reversed\n* `CARD_INTERNATIONAL_POS_CONTACT_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by magnetic stripe or pin - reversed\n* `CARD_INTERNATIONAL_POS_CONTACT_CREDIT_REVERSAL` - Card used in store in non-processing currency; read by magnetic stripe or pin - reversed\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_POS_CONTACTLESS_CREDIT_REVERSAL` - One or more of the transaction types above. This field can be repeated multiple times to allow for multiple transaction types.\n* `CARD_INTERNATIONAL_ECOMMERCE_DEBIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_ECOMMERCE_CREDIT_REVERSAL` - Card used in store in non-processing currency; read by NFC - reversed\n* `CARD_INTERNATIONAL_ATM_DEBIT_REVERSAL` - Card used on the internet in non-processing currency - reversed\n* `CARD_INTERNATIONAL_ATM_CREDIT_REVERSAL` - Card used on the internet in non-processing currency - reversed\n',
                          examples: ['WITHDRAWAL'],
                        })
                        .exactOptional(),
                      yourRef: z
                        .string()
                        .meta({
                          description:
                            'The comment/reference on the transaction that appears on the recipients statement. Only for withdrawals',
                          examples: ['From John Smith'],
                        })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
                links: z
                  .array(
                    z.object({
                      href: z
                        .string()
                        .meta({
                          description:
                            'https://api.fire.com/business/v3/accounts/1/transactions?startAfter=eyJpY2F',
                          examples: ['The URL of the linked page'],
                        })
                        .exactOptional(),
                      rel: z
                        .string()
                        .meta({
                          description:
                            'The relationship of this link to the current object - self, next, prev page.',
                          examples: ['self'],
                        })
                        .exactOptional(),
                    }),
                  )
                  .exactOptional(),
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
    z.object({
      ican: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ description: 'The ican of the account to retrieve' }),
    }),
  ),
  validator(
    'query',
    z.object({
      limit: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ description: 'The number of records to return. Defaults to 10 - max is 200.' })
        .exactOptional(),
      dateRangeFrom: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ description: 'A millisecond epoch time specifying the date range start date.' })
        .exactOptional(),
      dateRangeTo: z.coerce
        .bigint()
        .pipe(z.int64())
        .meta({ description: 'A millisecond epoch time specifying the date range end date.' })
        .exactOptional(),
      startAfter: z
        .string()
        .meta({
          description:
            'A pointer to the position in the resultset to start from. Used when paging through results using the linked pages.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
