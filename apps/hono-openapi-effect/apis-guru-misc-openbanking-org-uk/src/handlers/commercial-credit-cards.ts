import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const commercialCreditCardsHandler = new Hono()
  .get(
    '/commercial-credit-cards',
    describeRoute({
      description: 'Gets a list of all `Commerical Credit Card` objects.',
      responses: {
        '200': {
          content: {
            'application/prs.openbanking.opendata.v1.3+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      data: Schema.Array(
                        Schema.StructWithRest(
                          Schema.Struct({
                            Benefits: Schema.StructWithRest(
                              Schema.Struct({
                                Benefit: Schema.Boolean.annotate({
                                  description: 'Describe  one or more benefits if they exist',
                                }),
                                BenefitGroup: Schema.optionalKey(
                                  Schema.Array(
                                    Schema.StructWithRest(
                                      Schema.Struct({
                                        BenefitItem: Schema.StructWithRest(
                                          Schema.Struct({
                                            BenefitDetail: Schema.optionalKey(
                                              Schema.Array(
                                                Schema.StructWithRest(
                                                  Schema.Struct({
                                                    BenefitDescription: Schema.optionalKey(
                                                      Schema.String.annotate({
                                                        description:
                                                          'A textual explanation of what the benefit is',
                                                      }),
                                                    ),
                                                    BenefitID: Schema.optionalKey(
                                                      Schema.String.annotate({
                                                        description:
                                                          'Unique benefit identifier per organisation',
                                                      }),
                                                    ),
                                                    BenefitName: Schema.optionalKey(
                                                      Schema.String.annotate({
                                                        description: 'The name of the benefit',
                                                      }),
                                                    ),
                                                    BenefitType: Schema.optionalKey(
                                                      Schema.String.annotate({
                                                        description:
                                                          'Type that represents the nature of the benefit',
                                                      }),
                                                    ),
                                                    BenefitValue: Schema.optionalKey(
                                                      Schema.String.annotate({
                                                        description:
                                                          'The value or values permissible for a specific benefit for an individual product representing a product characteristic',
                                                      }),
                                                    ),
                                                    Counter: Schema.optionalKey(
                                                      Schema.Number.check(Schema.isInt()).annotate({
                                                        description:
                                                          'Counter for the criteria (e.g. number of DD)',
                                                      }),
                                                    ),
                                                    CriteriaType: Schema.optionalKey(
                                                      Schema.Array(
                                                        Schema.Literals([
                                                          'CashDeposit',
                                                          'Deposit',
                                                          'DirectDebit',
                                                          'InitialDeposit',
                                                          'InternetLogon',
                                                          'MobileLogon',
                                                          'RegularDeposit',
                                                        ]).annotate({
                                                          description:
                                                            'Criteria that is required in order to be eligible for the Benefit',
                                                        }),
                                                      ),
                                                    ),
                                                    DefaultToAccounts: Schema.optionalKey(
                                                      Schema.Boolean.annotate({
                                                        description:
                                                          'Is the benefit part of the default account',
                                                      }),
                                                    ),
                                                    MaximumCriteria: Schema.optionalKey(
                                                      Schema.String.check(
                                                        Schema.isPattern(/^-?\d{1,10}\.\d{1,2}$/),
                                                      ).annotate({
                                                        description:
                                                          'Maximum amount for the criteria',
                                                      }),
                                                    ),
                                                    MinimumCriteria: Schema.optionalKey(
                                                      Schema.String.check(
                                                        Schema.isPattern(/^-?\d{1,10}\.\d{1,2}$/),
                                                      ).annotate({
                                                        description:
                                                          'Minimum amount for the criteria',
                                                      }),
                                                    ),
                                                    PromotionEndDate: Schema.optionalKey(
                                                      Schema.String.check(
                                                        Schema.isPattern(
                                                          /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                                        ),
                                                      ).annotate({
                                                        description:
                                                          'If the benefit is temporal the end date is when the benefit is no longer applicable',
                                                      }),
                                                    ),
                                                    PromotionStartDate: Schema.optionalKey(
                                                      Schema.String.check(
                                                        Schema.isPattern(
                                                          /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                                        ),
                                                      ).annotate({
                                                        description:
                                                          'If the benefit is temporal the start date is when the benefit comes into effect',
                                                      }),
                                                    ),
                                                  }),
                                                  [Schema.Record(Schema.String, Schema.Unknown)],
                                                )
                                                  .check(
                                                    Schema.makeFilter((input) =>
                                                      Object.keys(input).every((key) =>
                                                        [
                                                          'BenefitDescription',
                                                          'BenefitID',
                                                          'BenefitName',
                                                          'BenefitType',
                                                          'BenefitValue',
                                                          'Counter',
                                                          'CriteriaType',
                                                          'DefaultToAccounts',
                                                          'MaximumCriteria',
                                                          'MinimumCriteria',
                                                          'PromotionEndDate',
                                                          'PromotionStartDate',
                                                        ].includes(key),
                                                      ),
                                                    ),
                                                  )
                                                  .annotate({ description: 'Benefit detail' }),
                                              ),
                                            ),
                                            DateOfChange: Schema.optionalKey(
                                              Schema.String.check(
                                                Schema.isPattern(
                                                  /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                                ),
                                              ).annotate({
                                                description:
                                                  'Date of the change if it refers to future terms',
                                              }),
                                            ),
                                            LengthPromotionalInDays: Schema.optionalKey(
                                              Schema.Number.check(Schema.isInt()).annotate({
                                                description:
                                                  'Describes the length if only a duration is given instead of a date in days',
                                              }),
                                            ),
                                            StartPromotionOrFutureTerms: Schema.optionalKey(
                                              Schema.String.check(
                                                Schema.isPattern(
                                                  /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                                ),
                                              ).annotate({
                                                description: 'Describes the start date',
                                              }),
                                            ),
                                            StopPromotionOrFutureTerms: Schema.optionalKey(
                                              Schema.String.check(
                                                Schema.isPattern(
                                                  /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                                ),
                                              ).annotate({ description: 'Describes the end date' }),
                                            ),
                                          }),
                                          [Schema.Record(Schema.String, Schema.Unknown)],
                                        )
                                          .check(
                                            Schema.makeFilter((input) =>
                                              Object.keys(input).every((key) =>
                                                [
                                                  'BenefitDetail',
                                                  'DateOfChange',
                                                  'LengthPromotionalInDays',
                                                  'StartPromotionOrFutureTerms',
                                                  'StopPromotionOrFutureTerms',
                                                ].includes(key),
                                              ),
                                            ),
                                          )
                                          .annotate({ description: 'Benefit Item' }),
                                        BenefitSubType: Schema.optionalKey(
                                          Schema.Literals([
                                            'FutureMultipleTerms',
                                            'Promotional',
                                            'Regular',
                                          ]).annotate({ description: 'Benefit Subtype Code' }),
                                        ),
                                      }),
                                      [Schema.Record(Schema.String, Schema.Unknown)],
                                    )
                                      .check(
                                        Schema.makeFilter((input) =>
                                          Object.keys(input).every((key) =>
                                            ['BenefitItem', 'BenefitSubType'].includes(key),
                                          ),
                                        ),
                                      )
                                      .annotate({ description: 'Benefit Interest Group' }),
                                  ),
                                ),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            )
                              .check(
                                Schema.makeFilter((input) =>
                                  Object.keys(input).every((key) =>
                                    ['Benefit', 'BenefitGroup'].includes(key),
                                  ),
                                ),
                              )
                              .annotate({ description: 'Benefit' }),
                            Description: Schema.String.annotate({
                              description: 'Product description',
                            }),
                            Details: Schema.StructWithRest(
                              Schema.Struct({
                                CCSubType: Schema.Literals([
                                  'FutureMultipleTerms',
                                  'Promotional',
                                  'Regular',
                                ]).annotate({ description: 'CCC Subtype Code' }),
                                CommercialCreditCardItem: Schema.StructWithRest(
                                  Schema.Struct({
                                    APRRate: Schema.String.check(
                                      Schema.isPattern(/^-?\d{1,3}\.\d{1,4}$/),
                                    ).annotate({ description: 'Annual Percentage Rate' }),
                                    AbilityToSetIndividualLimits: Schema.optionalKey(
                                      Schema.Boolean.annotate({
                                        description:
                                          'The ability to set separate limts on different cards in one account',
                                      }),
                                    ),
                                    AccessToOnlineDataReportingTool: Schema.Boolean.annotate({
                                      description:
                                        'Describes whether the account have access to an online tool for reprting on expenditure',
                                    }),
                                    AllocationofRepayment: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description: 'Allocation rules for repayment',
                                      }),
                                    ),
                                    AnnualAccountFeeType: Schema.optionalKey(
                                      Schema.String.annotate({
                                        description:
                                          'Details on annual account fee, such as non payable when there is a turnover above a certain sum',
                                      }),
                                    ),
                                    AnnualFeeAmount: Schema.String.check(
                                      Schema.isPattern(/^-?\d{1,10}\.\d{1,2}$/),
                                    ).annotate({ description: 'Standard fee on the card' }),
                                    BalanceTransferInterestRatePeriod: Schema.optionalKey(
                                      Schema.Literals(['Annual', 'Monthly']).annotate({
                                        description:
                                          'The period used to define the specific interest rate for balance transfers',
                                      }),
                                    ),
                                    BalanceTransferRate: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(/^-?\d{1,3}\.\d{1,4}$/),
                                      ).annotate({ description: 'Balance transfer rate' }),
                                    ),
                                    CardScheme: Schema.Literals([
                                      'Cashcard',
                                      'CreditMastercard',
                                      'CreditVisa',
                                    ]).annotate({ description: 'Card Scheme Code' }),
                                    CashAdvanceRate: Schema.String.check(
                                      Schema.isPattern(/^-?\d{1,3}\.\d{1,4}$/),
                                    ).annotate({ description: 'Cash advance rate' }),
                                    CashWithdrawalsAllowed: Schema.Boolean.annotate({
                                      description: 'Describes whether cash withdrawals are allowed',
                                    }),
                                    CashbackPercent: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(/^-?\d{1,3}\.\d{1,4}$/),
                                      ).annotate({
                                        description: 'Percent of cashback on amount spend',
                                      }),
                                    ),
                                    ChequeFeePercent: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(/^-?\d{1,3}\.\d{1,4}$/),
                                      ).annotate({
                                        description: 'Percentage fee on convenience cheques',
                                      }),
                                    ),
                                    ConvenienceCheque: Schema.Boolean.annotate({
                                      description:
                                        'Describes whether the card account allow convenience cheques',
                                    }),
                                    DateOfChange: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                        ),
                                      ).annotate({
                                        description:
                                          'Date of the change if it refers to future terms',
                                      }),
                                    ),
                                    DaysInterestFreeCreditIfPaymentFull: Schema.Number.check(
                                      Schema.isInt(),
                                    ).annotate({
                                      description:
                                        'Describes how many interest free days are given if the card is fully paid at each term',
                                    }),
                                    ExchangeRateAdjustment: Schema.String.check(
                                      Schema.isPattern(/^-?\d{1,3}\.\d{1,4}$/),
                                    ).annotate({
                                      description:
                                        'The margin added, by certain card issuers, to the scheme rate in order to arrive at the exchange rate qouted as the reference exchange rate to the cardholder',
                                    }),
                                    FeesOnCheque: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(/^-?\d{1,10}\.\d{1,2}$/),
                                      ).annotate({
                                        description: 'Percentage fee on a convenince cheques',
                                      }),
                                    ),
                                    ForeignCashFee: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(/^-?\d{1,10}\.\d{1,2}$/),
                                      ).annotate({
                                        description:
                                          'Additional card fee applied to sterling cash withdrawal made abroad',
                                      }),
                                    ),
                                    ForeignCashFeeRate: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(/^-?\d{1,3}\.\d{1,4}$/),
                                      ).annotate({
                                        description:
                                          'Additional card fee rate applied to sterling cash withdrawal made abroad',
                                      }),
                                    ),
                                    ForeignPurchaseFee: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(/^-?\d{1,10}\.\d{1,2}$/),
                                      ).annotate({
                                        description:
                                          'Additional card fee applied to sterling retail transactions made abroad',
                                      }),
                                    ),
                                    ForeignPurchaseFeeRate: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(/^-?\d{1,3}\.\d{1,4}$/),
                                      ).annotate({
                                        description:
                                          'Additional card fee rate applied to sterling retail transactions made abroad',
                                      }),
                                    ),
                                    IssuingEmergencyCardsFees: Schema.String.check(
                                      Schema.isPattern(/^-?\d{1,10}\.\d{1,2}$/),
                                    ).annotate({
                                      description: 'Amount payable for issuing an emergency card',
                                    }),
                                    LengthPromotionalInDays: Schema.optionalKey(
                                      Schema.Number.check(Schema.isInt()).annotate({
                                        description:
                                          'Describes the length if only a duration is given instead of a date',
                                      }),
                                    ),
                                    MaximumNumberOfCardsPermitted: Schema.optionalKey(
                                      Schema.Number.check(Schema.isInt()).annotate({
                                        description: 'The maximum numbers of cards per account',
                                      }),
                                    ),
                                    MinimumCreditLimit: Schema.String.check(
                                      Schema.isPattern(/^-?\d{1,10}\.\d{1,2}$/),
                                    ).annotate({
                                      description: 'Minimum £500, maximum subject to status',
                                    }),
                                    MinimumLendingAmount: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(/^-?\d{1,10}\.\d{1,2}$/),
                                      ).annotate({ description: 'The minimum lending available' }),
                                    ),
                                    MinimumRepaymentAmount: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(/^-?\d{1,10}\.\d{1,2}$/),
                                      ).annotate({ description: 'Minimum repayment amount' }),
                                    ),
                                    MinimumRepaymentPercentage: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(/^-?\d{1,3}\.\d{1,4}$/),
                                      ).annotate({
                                        description: 'Minimum repayment as percentage',
                                      }),
                                    ),
                                    NonSterlingCashFee: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(/^-?\d{1,10}\.\d{1,2}$/),
                                      ).annotate({
                                        description:
                                          'An additional fee applied to certain card cash withdrawals. This fee also applies to cash near fees such as gambling',
                                      }),
                                    ),
                                    NonSterlingCashFeeRate: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(/^-?\d{1,3}\.\d{1,4}$/),
                                      ).annotate({
                                        description:
                                          'An additional fee rate applied to certain card cash withdrawals. This fee also applies to cash near fees such as gambling',
                                      }),
                                    ),
                                    NonSterlingPurchaseFee: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(/^-?\d{1,10}\.\d{1,2}$/),
                                      ).annotate({
                                        description:
                                          'An additional fee applied to certain card retail transactions',
                                      }),
                                    ),
                                    NonSterlingPurchaseFeeRate: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(/^-?\d{1,3}\.\d{1,4}$/),
                                      ).annotate({
                                        description:
                                          'An additional fee rate applied to certain card retail transactions',
                                      }),
                                    ),
                                    NonSterlingTransactionFee: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(/^-?\d{1,10}\.\d{1,2}$/),
                                      ).annotate({
                                        description:
                                          'A fee applied to all non-Sterling card transactions',
                                      }),
                                    ),
                                    NonSterlingTransactionFeeRate: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(/^-?\d{1,3}\.\d{1,4}$/),
                                      ).annotate({
                                        description:
                                          'A fee rate applied to all non-Sterling card transactions',
                                      }),
                                    ),
                                    OverLimitFee: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(/^-?\d{1,10}\.\d{1,2}$/),
                                      ).annotate({
                                        description:
                                          'Fee applicable if the card was credited over its limit',
                                      }),
                                    ),
                                    PaymentDaysAfterStatement: Schema.Number.check(
                                      Schema.isInt(),
                                    ).annotate({
                                      description:
                                        'How many days after statement is the payment expected',
                                    }),
                                    PaymentSchemeExchangeFee: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(/^-?\d{1,10}\.\d{1,2}$/),
                                      ).annotate({
                                        description:
                                          'Any payment network fee applied to some or all non-sterling transactions that the card issuer recover directly from the cardholder',
                                      }),
                                    ),
                                    PaymentSchemeExchangeFeeRate: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(/^-?\d{1,3}\.\d{1,4}$/),
                                      ).annotate({
                                        description:
                                          'Any payment network fee rate applied to some or all non-sterling transactions that the card issuer recover directly from the cardholder',
                                      }),
                                    ),
                                    PaymentSchemeExchangeRate: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(/^-?\d{1,3}\.\d{1,4}$/),
                                      ).annotate({
                                        description:
                                          'The base exchange rate used in settlement of the transaction between issuer and scheme',
                                      }),
                                    ),
                                    PurchaseRate: Schema.String.check(
                                      Schema.isPattern(/^-?\d{1,3}\.\d{1,4}$/),
                                    ).annotate({ description: 'Purchase rate' }),
                                    RepaymentFrequency: Schema.Literals([
                                      'Daily',
                                      'Flexible',
                                      'Fortnightly',
                                      'HalfYearly',
                                      'Monthly',
                                      'Quarterly',
                                      'Weekly',
                                      'Yearly',
                                    ]).annotate({ description: 'Repayment frequency' }),
                                    RepaymentNotes: Schema.optionalKey(
                                      Schema.String.annotate({ description: 'Additional notes' }),
                                    ),
                                    StartPromotionOrFutureTerms: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                        ),
                                      ).annotate({ description: 'Describes the start date' }),
                                    ),
                                    StatementAtAccountLevel: Schema.Boolean.annotate({
                                      description:
                                        'Describes whether there is a statement at account level',
                                    }),
                                    StatementAtPersonalLevel: Schema.Boolean.annotate({
                                      description:
                                        'Describes whether there is a statement at card level',
                                    }),
                                    StopPromotionOrFutureTerms: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                        ),
                                      ).annotate({ description: 'Describes the end date' }),
                                    ),
                                  }),
                                  [Schema.Record(Schema.String, Schema.Unknown)],
                                )
                                  .check(
                                    Schema.makeFilter((input) =>
                                      Object.keys(input).every((key) =>
                                        [
                                          'APRRate',
                                          'AbilityToSetIndividualLimits',
                                          'AccessToOnlineDataReportingTool',
                                          'AllocationofRepayment',
                                          'AnnualAccountFeeType',
                                          'AnnualFeeAmount',
                                          'BalanceTransferInterestRatePeriod',
                                          'BalanceTransferRate',
                                          'CardScheme',
                                          'CashAdvanceRate',
                                          'CashWithdrawalsAllowed',
                                          'CashbackPercent',
                                          'ChequeFeePercent',
                                          'ConvenienceCheque',
                                          'DateOfChange',
                                          'DaysInterestFreeCreditIfPaymentFull',
                                          'ExchangeRateAdjustment',
                                          'FeesOnCheque',
                                          'ForeignCashFee',
                                          'ForeignCashFeeRate',
                                          'ForeignPurchaseFee',
                                          'ForeignPurchaseFeeRate',
                                          'IssuingEmergencyCardsFees',
                                          'LengthPromotionalInDays',
                                          'MaximumNumberOfCardsPermitted',
                                          'MinimumCreditLimit',
                                          'MinimumLendingAmount',
                                          'MinimumRepaymentAmount',
                                          'MinimumRepaymentPercentage',
                                          'NonSterlingCashFee',
                                          'NonSterlingCashFeeRate',
                                          'NonSterlingPurchaseFee',
                                          'NonSterlingPurchaseFeeRate',
                                          'NonSterlingTransactionFee',
                                          'NonSterlingTransactionFeeRate',
                                          'OverLimitFee',
                                          'PaymentDaysAfterStatement',
                                          'PaymentSchemeExchangeFee',
                                          'PaymentSchemeExchangeFeeRate',
                                          'PaymentSchemeExchangeRate',
                                          'PurchaseRate',
                                          'RepaymentFrequency',
                                          'RepaymentNotes',
                                          'StartPromotionOrFutureTerms',
                                          'StatementAtAccountLevel',
                                          'StatementAtPersonalLevel',
                                          'StopPromotionOrFutureTerms',
                                        ].includes(key),
                                      ),
                                    ),
                                  )
                                  .annotate({ description: 'Commercial Credit Card Item ' }),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            )
                              .check(
                                Schema.makeFilter((input) =>
                                  Object.keys(input).every((key) =>
                                    ['CCSubType', 'CommercialCreditCardItem'].includes(key),
                                  ),
                                ),
                              )
                              .annotate({ description: 'Commercial Credit Card Group ' }),
                            Eligibility: Schema.StructWithRest(
                              Schema.Struct({
                                AgeRestricted: Schema.Boolean.annotate({
                                  description:
                                    "Indicates a customer's age is part of eligibility criteria",
                                }),
                                AnnualBusinessTurnover: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isPattern(/^-?\d{1,10}\.\d{1,2}$/),
                                  ).annotate({ description: 'Annual Business Turnover' }),
                                ),
                                AnnualBusinessTurnoverCurrency: Schema.optionalKey(
                                  Schema.String.check(Schema.isPattern(/[A-Z]{3}/)).annotate({
                                    description: 'Annual Business Turnover Currency',
                                  }),
                                ),
                                Description: Schema.String.annotate({
                                  description: 'One paragraph detailing the eligibility',
                                }),
                                EligibilityName: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'Free text description, denotes non standard eligibilities not included in the code list',
                                  }),
                                ),
                                EligibilityNotes: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'Optional additional notes to supplement the eligibility conditions. Only used for very specific conditions',
                                  }),
                                ),
                                EligibilityType: Schema.optionalKey(
                                  Schema.Literals([
                                    'AnyBusinessCustomer',
                                    'BusinessOnly',
                                    'CreditCard',
                                    'CreditScoring',
                                    'EmailAddress',
                                    'ExistingCustomers',
                                    'IdAndV',
                                    'Mortgage',
                                    'NoArrearsOnLoan',
                                    'NoCustomerInArrears',
                                    'NoOverOverdraftThirtyDays',
                                    'NoSoleUkAccountOrBankrupt',
                                    'NTB',
                                    'NTBBusiness',
                                    'SoleStudentAccount',
                                    'SoleUkAccount',
                                    'StudentsOnly',
                                    'TwoMonthsOfCourseStart',
                                    'UCASFulltimeTwoYears',
                                  ]).annotate({ description: 'Eligibility type' }),
                                ),
                                IncomeCondition: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'Stipulates any particular definition of income that applies to the income eligibility and/or method by which income must paid into the account (eg Salary DD)',
                                  }),
                                ),
                                IncomeTurnoverRelated: Schema.Boolean.annotate({
                                  description: 'Indicates if eligibility linked to income',
                                }),
                                MarketingEligibility: Schema.optionalKey(
                                  Schema.Array(
                                    Schema.Literals([
                                      'ExistingCustomers',
                                      'NewCustomersOnly',
                                      'SwitchersOnly',
                                      'StartUp',
                                    ]).annotate({
                                      description: 'Specific eligibility for marketing',
                                    }),
                                  ).check(Schema.isUnique()),
                                ),
                                MaxNumberOfAccounts: Schema.optionalKey(
                                  Schema.String.annotate({
                                    description:
                                      'Maximum number of the same prodcut the customer may hold',
                                  }),
                                ),
                                MaximumAge: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    description:
                                      'Maximum age, in years, allowed to hold the account',
                                  }),
                                ),
                                MaximumAgeToOpen: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    description: 'Maximum age, in years, to open an account',
                                  }),
                                ),
                                MaximumOpeningAmount: Schema.optionalKey(
                                  Schema.Boolean.annotate({
                                    description: 'A maximum amount to be deposited at opening',
                                  }),
                                ),
                                MinIncomeTurnoverPaidIntoAccount: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    description:
                                      'Minimum Income Amount required to paid into the account',
                                  }),
                                ),
                                MinimumAge: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    description:
                                      'Minimum age, in years, required to hold an account',
                                  }),
                                ),
                                MinimumDeposit: Schema.optionalKey(
                                  Schema.Boolean.annotate({
                                    description: 'A minimum deposit required to hold this account',
                                  }),
                                ),
                                MinimumIncomeFrequency: Schema.optionalKey(
                                  Schema.Literals([
                                    'AcademicTerm',
                                    'HalfYearly',
                                    'Monthly',
                                    'Quarterly',
                                    'Weekly',
                                    'Yearly',
                                  ]).annotate({
                                    description:
                                      'The frequency that the minimum mentioned before is deposited in the account. Yearly is very important for premium accounts',
                                  }),
                                ),
                                MinimumIncomeTurnoverAmount: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isPattern(/^-?\d{1,10}\.\d{1,2}$/),
                                  ).annotate({
                                    description:
                                      'Minimum income / Turnover required to hold the product',
                                  }),
                                ),
                                MinimumIncomeTurnoverCurrency: Schema.optionalKey(
                                  Schema.String.check(Schema.isPattern(/[A-Z]{3}/)).annotate({
                                    description: 'Minimum income / Turnover Currency',
                                  }),
                                ),
                                MinimumOperatingBalance: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isPattern(/^-?\d{1,10}\.\d{1,2}$/),
                                  ).annotate({ description: 'Minimum Operating Balance' }),
                                ),
                                MinimumOperatingBalanceCurrency: Schema.optionalKey(
                                  Schema.String.check(Schema.isPattern(/[A-Z]{3}/)).annotate({
                                    description: 'Minimum Operating Balance currency',
                                  }),
                                ),
                                MinimumOperatingBalanceExists: Schema.optionalKey(
                                  Schema.Boolean.annotate({
                                    description: 'Is there a Minimum Operating Balance?',
                                  }),
                                ),
                                OpeningDepositMaximumAmount: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isPattern(/^-?\d{1,10}\.\d{1,2}$/),
                                  ).annotate({
                                    description: 'Maximum Amount to be depositing at opening',
                                  }),
                                ),
                                OpeningDepositMaximumCurrency: Schema.optionalKey(
                                  Schema.String.check(Schema.isPattern(/[A-Z]{3}/)).annotate({
                                    description:
                                      'The currency of the Minimum Amount to be depositing at opening',
                                  }),
                                ),
                                OpeningDepositMinimum: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isPattern(/^-?\d{1,10}\.\d{1,2}$/),
                                  ).annotate({
                                    description: 'Minimum Amount to be held on account',
                                  }),
                                ),
                                OpeningDepositMinimumCurrency: Schema.optionalKey(
                                  Schema.String.check(Schema.isPattern(/[A-Z]{3}/)).annotate({
                                    description:
                                      'The currency of the Minimum Amount to be depositing at opening',
                                  }),
                                ),
                                OtherFinancialHoldingRequired: Schema.Boolean.annotate({
                                  description:
                                    'Indicates that it is necessary to hold another product with the bank in order to be eligible for this product or feature',
                                }),
                                PreviousBankruptcy: Schema.Boolean.annotate({
                                  description:
                                    'Describes if a previous bankruptcy / insolvency disqualfies for this account Details in ELI-280',
                                }),
                                ResidencyRestricted: Schema.Boolean.annotate({
                                  description:
                                    "Indicates a customer's residency forms part of the eligibility criteria",
                                }),
                                ResidencyRestrictedRegion: Schema.optionalKey(
                                  Schema.Literals([
                                    'UK',
                                    'EEA',
                                    'EU',
                                    'EFTA',
                                    'GB - ENG',
                                    'GB - NIR',
                                    'GB - SCT',
                                    'GB - WLS',
                                    'IRL',
                                  ]).annotate({
                                    description:
                                      'Indicates a customer must be current resident of a geographic area/country',
                                  }),
                                ),
                                SingleJointIncome: Schema.optionalKey(
                                  Schema.Literals([
                                    'Joint',
                                    'SoleIncome',
                                    'SoleOrJoint',
                                    'Turnover',
                                  ]).annotate({
                                    description:
                                      'Minimum Income Source. For certain products a minimum income is required. This can be mandated as to the single income or to a joint income. This field describes this',
                                  }),
                                ),
                                ThirdSectorOrganisations: Schema.Boolean.annotate({
                                  description:
                                    'Is the product available to operate as a Clubs or Societies account?',
                                }),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            )
                              .check(
                                Schema.makeFilter((input) =>
                                  Object.keys(input).every((key) =>
                                    [
                                      'AgeRestricted',
                                      'AnnualBusinessTurnover',
                                      'AnnualBusinessTurnoverCurrency',
                                      'Description',
                                      'EligibilityName',
                                      'EligibilityNotes',
                                      'EligibilityType',
                                      'IncomeCondition',
                                      'IncomeTurnoverRelated',
                                      'MarketingEligibility',
                                      'MaxNumberOfAccounts',
                                      'MaximumAge',
                                      'MaximumAgeToOpen',
                                      'MaximumOpeningAmount',
                                      'MinIncomeTurnoverPaidIntoAccount',
                                      'MinimumAge',
                                      'MinimumDeposit',
                                      'MinimumIncomeFrequency',
                                      'MinimumIncomeTurnoverAmount',
                                      'MinimumIncomeTurnoverCurrency',
                                      'MinimumOperatingBalance',
                                      'MinimumOperatingBalanceCurrency',
                                      'MinimumOperatingBalanceExists',
                                      'OpeningDepositMaximumAmount',
                                      'OpeningDepositMaximumCurrency',
                                      'OpeningDepositMinimum',
                                      'OpeningDepositMinimumCurrency',
                                      'OtherFinancialHoldingRequired',
                                      'PreviousBankruptcy',
                                      'ResidencyRestricted',
                                      'ResidencyRestrictedRegion',
                                      'SingleJointIncome',
                                      'ThirdSectorOrganisations',
                                    ].includes(key),
                                  ),
                                ),
                              )
                              .annotate({ description: 'Eligibility' }),
                            KeyFeatures: Schema.String.annotate({
                              description: 'Product key features',
                            }),
                            Organisation: Schema.StructWithRest(
                              Schema.Struct({
                                Brand: Schema.StructWithRest(
                                  Schema.Struct({
                                    TrademarkID: Schema.String.check(
                                      Schema.makeFilter((input) => [...input].length >= 1, {
                                        expected: 'a string of at least 1 character',
                                      }),
                                      Schema.makeFilter((input) => [...input].length <= 35, {
                                        expected: 'a string of at most 35 characters',
                                      }),
                                    ).annotate({
                                      description:
                                        'The trademark number that has been registered with the Intellectual Property Office. Note: The 2 letter IPO prefix should be omitted',
                                    }),
                                    TrademarkIPOCode: Schema.Literals(['UK', 'EU']).annotate({
                                      description:
                                        'The Intellectual Property Office (IPO) is the official body responsible for intellectual property (IP) rights including patents, designs, trademarks and copyright. (Code: UK or EU only)',
                                    }),
                                  }),
                                  [Schema.Record(Schema.String, Schema.Unknown)],
                                )
                                  .check(
                                    Schema.makeFilter((input) =>
                                      Object.keys(input).every((key) =>
                                        ['TrademarkID', 'TrademarkIPOCode'].includes(key),
                                      ),
                                    ),
                                  )
                                  .annotate({ description: 'Brand' }),
                                ParentOrganisation: Schema.StructWithRest(
                                  Schema.Struct({
                                    BIC: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /[A-Z]{6}[A-Z2-9][A-NP-Z0-9]([A-Z0-9]{3})?/,
                                        ),
                                      ).annotate({ description: 'The BIC from the organisation' }),
                                    ),
                                    LEI: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(/^[A-Z0-9]{18,18}[0-9]{2,2}$/),
                                      ).annotate({ description: 'The LEI ID of the organisation' }),
                                    ),
                                    OrganisationName: Schema.StructWithRest(
                                      Schema.Struct({
                                        LegalName: Schema.String.check(
                                          Schema.makeFilter((input) => [...input].length >= 1, {
                                            expected: 'a string of at least 1 character',
                                          }),
                                          Schema.makeFilter((input) => [...input].length <= 35, {
                                            expected: 'a string of at most 35 characters',
                                          }),
                                        ).annotate({
                                          description: 'Legal Name of the organisation',
                                        }),
                                      }),
                                      [Schema.Record(Schema.String, Schema.Unknown)],
                                    )
                                      .check(
                                        Schema.makeFilter((input) =>
                                          Object.keys(input).every((key) =>
                                            ['LegalName'].includes(key),
                                          ),
                                        ),
                                      )
                                      .annotate({ description: 'Organisation Name' }),
                                  }),
                                  [Schema.Record(Schema.String, Schema.Unknown)],
                                )
                                  .check(
                                    Schema.makeFilter((input) =>
                                      Object.keys(input).every((key) =>
                                        ['BIC', 'LEI', 'OrganisationName'].includes(key),
                                      ),
                                    ),
                                  )
                                  .annotate({ description: 'Parent organisation' }),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            )
                              .check(
                                Schema.makeFilter((input) =>
                                  Object.keys(input).every((key) =>
                                    ['Brand', 'ParentOrganisation'].includes(key),
                                  ),
                                ),
                              )
                              .annotate({ description: 'Organisation' }),
                            OtherKeyFeatures: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Additional Features of the card',
                              }),
                            ),
                            PaymentHoliday: Schema.Boolean.annotate({
                              description: 'Indicates whether a payment holiday is possible',
                            }),
                            PaymentHolidayDescription: Schema.optionalKey(
                              Schema.String.annotate({
                                description:
                                  'Detailed description on the payment holiday if available',
                              }),
                            ),
                            ProductIdentifier: Schema.String.annotate({
                              description:
                                'Identifier within the parent organisation for the product. Must be unique in the organisation',
                            }),
                            ProductName: Schema.String.annotate({
                              description: 'Name of the Commercial Credit Card',
                            }),
                            ProductSegment: Schema.optionalKey(
                              Schema.Array(
                                Schema.Literals([
                                  'Cashback',
                                  'Corporate',
                                  'General',
                                  'Reward',
                                  'SME',
                                ]).annotate({
                                  description:
                                    'Marketing or industry segment that the product is designed for',
                                }),
                              ).annotate({
                                description:
                                  'Marketing or industry segment that the product is designed for',
                              }),
                            ),
                            ProductType: Schema.Literal('CommercialCreditCards').annotate({
                              description: 'Descriptive code for the product category',
                            }),
                            ProductURL: Schema.Array(
                              Schema.String.check(
                                Schema.makeFilter((input) => URL.canParse(input)),
                              ),
                            )
                              .check(Schema.isMinLength(1))
                              .annotate({
                                description:
                                  'URL provided by the organisation which redirects to the product (on live products only). There might be more than one product at a given URL',
                              }),
                            TsandCs: Schema.Array(Schema.String)
                              .check(Schema.isMinLength(1))
                              .annotate({
                                description:
                                  'URL provided by the parent organisation which redirects to the current T&Cs. Only applies on live products',
                              }),
                          }),
                          [Schema.Record(Schema.String, Schema.Unknown)],
                        )
                          .check(
                            Schema.makeFilter((input) =>
                              Object.keys(input).every((key) =>
                                [
                                  'Benefits',
                                  'Description',
                                  'Details',
                                  'Eligibility',
                                  'KeyFeatures',
                                  'Organisation',
                                  'OtherKeyFeatures',
                                  'PaymentHoliday',
                                  'PaymentHolidayDescription',
                                  'ProductIdentifier',
                                  'ProductName',
                                  'ProductSegment',
                                  'ProductType',
                                  'ProductURL',
                                  'TsandCs',
                                ].includes(key),
                              ),
                            ),
                          )
                          .annotate({ description: 'Commercial Credit Card' }),
                      ),
                      meta: Schema.StructWithRest(
                        Schema.Struct({
                          Agreement: Schema.Literal(
                            'Use of the APIs and any related data will be subject to the terms of the Open Licence and subject to terms and conditions',
                          ),
                          LastUpdated: Schema.String.check(
                            Schema.isPattern(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          License: Schema.Literal(
                            'https://www.openbanking.org.uk/open-licence',
                          ).annotate({ description: 'Open Banking License' }),
                          TermsOfUse: Schema.Literal(
                            'https://www.openbanking.org.uk/terms',
                          ).annotate({ description: 'Open Banking Terms of Use' }),
                          TotalResults: Schema.Number.check(Schema.isInt()),
                        }),
                        [Schema.Record(Schema.String, Schema.Unknown)],
                      ).check(
                        Schema.makeFilter((input) =>
                          Object.keys(input).every((key) =>
                            [
                              'Agreement',
                              'LastUpdated',
                              'License',
                              'TermsOfUse',
                              'TotalResults',
                            ].includes(key),
                          ),
                        ),
                      ),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) => ['data', 'meta'].includes(key)),
                    ),
                  ),
                ),
              ),
            },
          },
          description: 'Successful response with a list of `Commercial Credit Card` data',
          headers: {
            'Cache-Control': {
              description: 'Describes how long this response can be cached',
              schema: { default: 'max-age=28800', type: 'string' },
            },
            Etag: {
              description: 'A unique ID identifying whether this resource has changed',
              schema: { type: 'string' },
            },
            'Strict-Transport-Security': {
              description: 'HTTPS strict transport security header',
              schema: { default: 'max-age=31536000', type: 'string' },
            },
            'X-Content-Type-Options': {
              description:
                'Ensures each page has a content type and prevents browsers from doing MIME type sniffing',
              schema: { default: 'nosniff', type: 'string' },
            },
            'X-Frame-Options': {
              description: 'Prevent this request from being loaded in any iframes',
              schema: { default: 'DENY', type: 'string' },
            },
          },
        },
        '400': {
          content: {
            'application/prs.openbanking.opendata.v1.3+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      description: Schema.Literal(
                        'You have sent a request which could not be understood.',
                      ),
                      status: Schema.Literal('400'),
                      title: Schema.Literal('Bad request'),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['description', 'status', 'title'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
          description: 'You have sent a request which could not be understood.',
          headers: {
            'Strict-Transport-Security': {
              description: 'HTTPS strict transport security header',
              schema: { type: 'string' },
            },
            'X-Content-Type-Options': {
              description:
                'Ensures each page has a content type and prevents browsers from doing MIME type sniffing',
              schema: { default: 'nosniff', type: 'string' },
            },
            'X-Frame-Options': {
              description: 'Prevent this request from being loaded in any iframes',
              schema: { default: 'DENY', type: 'string' },
            },
          },
        },
        '408': {
          content: {
            'application/prs.openbanking.opendata.v1.3+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      description: Schema.Literal(
                        'Your client has failed to submit a request, and a timeout has occurred.',
                      ),
                      status: Schema.Literal('408'),
                      title: Schema.Literal('Client timeout'),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['description', 'status', 'title'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
          description: 'Your client has failed to submit a request, and a timeout has occurred.',
          headers: {
            'Strict-Transport-Security': {
              description: 'HTTPS strict transport security header',
              schema: { type: 'string' },
            },
            'X-Content-Type-Options': {
              description:
                'Ensures each page has a content type and prevents browsers from doing MIME type sniffing',
              schema: { default: 'nosniff', type: 'string' },
            },
            'X-Frame-Options': {
              description: 'Prevent this request from being loaded in any iframes',
              schema: { default: 'DENY', type: 'string' },
            },
          },
        },
        '429': {
          content: {
            'application/prs.openbanking.opendata.v1.3+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      description: Schema.Literal(
                        'You have requested this resource too often. Slow down.',
                      ),
                      status: Schema.Literal('429'),
                      title: Schema.Literal('Too many requests'),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['description', 'status', 'title'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
          description: 'You have requested this resource too often. Slow down.',
          headers: {
            'Strict-Transport-Security': {
              description: 'HTTPS strict transport security header',
              schema: { type: 'string' },
            },
            'X-Content-Type-Options': {
              description:
                'Ensures each page has a content type and prevents browsers from doing MIME type sniffing',
              schema: { default: 'nosniff', type: 'string' },
            },
            'X-Frame-Options': {
              description: 'Prevent this request from being loaded in any iframes',
              schema: { default: 'DENY', type: 'string' },
            },
          },
        },
        '500': {
          content: {
            'application/prs.openbanking.opendata.v1.3+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      description: Schema.Literal(
                        'An error occurred on the server. No further information is available.',
                      ),
                      status: Schema.Literal('500'),
                      title: Schema.Literal('Internal server error'),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['description', 'status', 'title'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
          description: 'An error occurred on the server. No further information is available.',
          headers: {
            'Strict-Transport-Security': {
              description: 'HTTPS strict transport security header',
              schema: { type: 'string' },
            },
            'X-Content-Type-Options': {
              description:
                'Ensures each page has a content type and prevents browsers from doing MIME type sniffing',
              schema: { default: 'nosniff', type: 'string' },
            },
            'X-Frame-Options': {
              description: 'Prevent this request from being loaded in any iframes',
              schema: { default: 'DENY', type: 'string' },
            },
          },
        },
        '503': {
          content: {
            'application/prs.openbanking.opendata.v1.3+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      description: Schema.Literal('The service is temporarily unavailable.'),
                      status: Schema.Literal('503'),
                      title: Schema.Literal('Service temporarily unavailable'),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['description', 'status', 'title'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
          description: 'The service is temporarily unavailable.',
          headers: {
            'Strict-Transport-Security': {
              description: 'HTTPS strict transport security header',
              schema: { type: 'string' },
            },
            'X-Content-Type-Options': {
              description:
                'Ensures each page has a content type and prevents browsers from doing MIME type sniffing',
              schema: { default: 'nosniff', type: 'string' },
            },
            'X-Frame-Options': {
              description: 'Prevent this request from being loaded in any iframes',
              schema: { default: 'DENY', type: 'string' },
            },
          },
        },
        default: {
          content: {
            'application/prs.openbanking.opendata.v1.3+json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      description: Schema.String.annotate({
                        description: 'Further details describing the error',
                      }),
                      status: Schema.String.annotate({
                        description: 'This corresponds to the HTTP status code',
                      }),
                      title: Schema.String.annotate({
                        description: 'A short title of the type of error',
                      }),
                    }),
                    [Schema.Record(Schema.String, Schema.Unknown)],
                  ).check(
                    Schema.makeFilter((input) =>
                      Object.keys(input).every((key) =>
                        ['description', 'status', 'title'].includes(key),
                      ),
                    ),
                  ),
                ),
              ),
            },
          },
          description: 'A standard error response.',
          headers: {
            'Strict-Transport-Security': {
              description: 'HTTPS strict transport security header',
              schema: { type: 'string' },
            },
            'X-Content-Type-Options': {
              description:
                'Ensures each page has a content type and prevents browsers from doing MIME type sniffing',
              schema: { default: 'nosniff', type: 'string' },
            },
            'X-Frame-Options': {
              description: 'Prevent this request from being loaded in any iframes',
              schema: { default: 'DENY', type: 'string' },
            },
          },
        },
      },
      tags: ['CCC'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'if-modified-since': Schema.optionalKey(Schema.String),
          'if-none-match': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/commercial-credit-cards',
    describeRoute({
      description: 'Gets header information on the current set of `Commerical Credit Card` data',
      responses: {
        default: {
          content: {
            'application/prs.openbanking.opendata.v1.3+json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
            },
          },
          description: 'No response',
        },
      },
      tags: ['CCC'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'if-modified-since': Schema.optionalKey(Schema.String),
          'if-none-match': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
