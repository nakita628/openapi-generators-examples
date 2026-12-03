import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      data: Type.Array(
                        Type.Object(
                          {
                            Benefits: Type.Object(
                              {
                                Benefit: Type.Boolean({
                                  description: 'Describe  one or more benefits if they exist',
                                }),
                                BenefitGroup: Type.Optional(
                                  Type.Array(
                                    Type.Object(
                                      {
                                        BenefitItem: Type.Object(
                                          {
                                            BenefitDetail: Type.Optional(
                                              Type.Array(
                                                Type.Object(
                                                  {
                                                    BenefitDescription: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'A textual explanation of what the benefit is',
                                                      }),
                                                    ),
                                                    BenefitID: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Unique benefit identifier per organisation',
                                                      }),
                                                    ),
                                                    BenefitName: Type.Optional(
                                                      Type.String({
                                                        description: 'The name of the benefit',
                                                      }),
                                                    ),
                                                    BenefitType: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Type that represents the nature of the benefit',
                                                      }),
                                                    ),
                                                    BenefitValue: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'The value or values permissible for a specific benefit for an individual product representing a product characteristic',
                                                      }),
                                                    ),
                                                    Counter: Type.Optional(
                                                      Type.Integer({
                                                        description:
                                                          'Counter for the criteria (e.g. number of DD)',
                                                      }),
                                                    ),
                                                    CriteriaType: Type.Optional(
                                                      Type.Array(
                                                        Type.Union(
                                                          [
                                                            Type.Literal('CashDeposit'),
                                                            Type.Literal('Deposit'),
                                                            Type.Literal('DirectDebit'),
                                                            Type.Literal('InitialDeposit'),
                                                            Type.Literal('InternetLogon'),
                                                            Type.Literal('MobileLogon'),
                                                            Type.Literal('RegularDeposit'),
                                                          ],
                                                          {
                                                            description:
                                                              'Criteria that is required in order to be eligible for the Benefit',
                                                          },
                                                        ),
                                                      ),
                                                    ),
                                                    DefaultToAccounts: Type.Optional(
                                                      Type.Boolean({
                                                        description:
                                                          'Is the benefit part of the default account',
                                                      }),
                                                    ),
                                                    MaximumCriteria: Type.Optional(
                                                      Type.String({
                                                        pattern: '^-?\\d{1,10}\\.\\d{1,2}$',
                                                        description:
                                                          'Maximum amount for the criteria',
                                                      }),
                                                    ),
                                                    MinimumCriteria: Type.Optional(
                                                      Type.String({
                                                        pattern: '^-?\\d{1,10}\\.\\d{1,2}$',
                                                        description:
                                                          'Minimum amount for the criteria',
                                                      }),
                                                    ),
                                                    PromotionEndDate: Type.Optional(
                                                      Type.String({
                                                        pattern:
                                                          '^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$',
                                                        description:
                                                          'If the benefit is temporal the end date is when the benefit is no longer applicable',
                                                      }),
                                                    ),
                                                    PromotionStartDate: Type.Optional(
                                                      Type.String({
                                                        pattern:
                                                          '^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$',
                                                        description:
                                                          'If the benefit is temporal the start date is when the benefit comes into effect',
                                                      }),
                                                    ),
                                                  },
                                                  {
                                                    additionalProperties: false,
                                                    description: 'Benefit detail',
                                                  },
                                                ),
                                              ),
                                            ),
                                            DateOfChange: Type.Optional(
                                              Type.String({
                                                pattern:
                                                  '^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$',
                                                description:
                                                  'Date of the change if it refers to future terms',
                                              }),
                                            ),
                                            LengthPromotionalInDays: Type.Optional(
                                              Type.Integer({
                                                description:
                                                  'Describes the length if only a duration is given instead of a date in days',
                                              }),
                                            ),
                                            StartPromotionOrFutureTerms: Type.Optional(
                                              Type.String({
                                                pattern:
                                                  '^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$',
                                                description: 'Describes the start date',
                                              }),
                                            ),
                                            StopPromotionOrFutureTerms: Type.Optional(
                                              Type.String({
                                                pattern:
                                                  '^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$',
                                                description: 'Describes the end date',
                                              }),
                                            ),
                                          },
                                          {
                                            additionalProperties: false,
                                            description: 'Benefit Item',
                                          },
                                        ),
                                        BenefitSubType: Type.Optional(
                                          Type.Union(
                                            [
                                              Type.Literal('FutureMultipleTerms'),
                                              Type.Literal('Promotional'),
                                              Type.Literal('Regular'),
                                            ],
                                            { description: 'Benefit Subtype Code' },
                                          ),
                                        ),
                                      },
                                      {
                                        additionalProperties: false,
                                        description: 'Benefit Interest Group',
                                      },
                                    ),
                                  ),
                                ),
                              },
                              { additionalProperties: false, description: 'Benefit' },
                            ),
                            Description: Type.String({ description: 'Product description' }),
                            Details: Type.Object(
                              {
                                CCSubType: Type.Union(
                                  [
                                    Type.Literal('FutureMultipleTerms'),
                                    Type.Literal('Promotional'),
                                    Type.Literal('Regular'),
                                  ],
                                  { description: 'CCC Subtype Code' },
                                ),
                                CommercialCreditCardItem: Type.Object(
                                  {
                                    APRRate: Type.String({
                                      pattern: '^-?\\d{1,3}\\.\\d{1,4}$',
                                      description: 'Annual Percentage Rate',
                                    }),
                                    AbilityToSetIndividualLimits: Type.Optional(
                                      Type.Boolean({
                                        description:
                                          'The ability to set separate limts on different cards in one account',
                                      }),
                                    ),
                                    AccessToOnlineDataReportingTool: Type.Boolean({
                                      description:
                                        'Describes whether the account have access to an online tool for reprting on expenditure',
                                    }),
                                    AllocationofRepayment: Type.Optional(
                                      Type.String({
                                        description: 'Allocation rules for repayment',
                                      }),
                                    ),
                                    AnnualAccountFeeType: Type.Optional(
                                      Type.String({
                                        description:
                                          'Details on annual account fee, such as non payable when there is a turnover above a certain sum',
                                      }),
                                    ),
                                    AnnualFeeAmount: Type.String({
                                      pattern: '^-?\\d{1,10}\\.\\d{1,2}$',
                                      description: 'Standard fee on the card',
                                    }),
                                    BalanceTransferInterestRatePeriod: Type.Optional(
                                      Type.Union(
                                        [Type.Literal('Annual'), Type.Literal('Monthly')],
                                        {
                                          description:
                                            'The period used to define the specific interest rate for balance transfers',
                                        },
                                      ),
                                    ),
                                    BalanceTransferRate: Type.Optional(
                                      Type.String({
                                        pattern: '^-?\\d{1,3}\\.\\d{1,4}$',
                                        description: 'Balance transfer rate',
                                      }),
                                    ),
                                    CardScheme: Type.Union(
                                      [
                                        Type.Literal('Cashcard'),
                                        Type.Literal('CreditMastercard'),
                                        Type.Literal('CreditVisa'),
                                      ],
                                      { description: 'Card Scheme Code' },
                                    ),
                                    CashAdvanceRate: Type.String({
                                      pattern: '^-?\\d{1,3}\\.\\d{1,4}$',
                                      description: 'Cash advance rate',
                                    }),
                                    CashWithdrawalsAllowed: Type.Boolean({
                                      description: 'Describes whether cash withdrawals are allowed',
                                    }),
                                    CashbackPercent: Type.Optional(
                                      Type.String({
                                        pattern: '^-?\\d{1,3}\\.\\d{1,4}$',
                                        description: 'Percent of cashback on amount spend',
                                      }),
                                    ),
                                    ChequeFeePercent: Type.Optional(
                                      Type.String({
                                        pattern: '^-?\\d{1,3}\\.\\d{1,4}$',
                                        description: 'Percentage fee on convenience cheques',
                                      }),
                                    ),
                                    ConvenienceCheque: Type.Boolean({
                                      description:
                                        'Describes whether the card account allow convenience cheques',
                                    }),
                                    DateOfChange: Type.Optional(
                                      Type.String({
                                        pattern:
                                          '^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$',
                                        description:
                                          'Date of the change if it refers to future terms',
                                      }),
                                    ),
                                    DaysInterestFreeCreditIfPaymentFull: Type.Integer({
                                      description:
                                        'Describes how many interest free days are given if the card is fully paid at each term',
                                    }),
                                    ExchangeRateAdjustment: Type.String({
                                      pattern: '^-?\\d{1,3}\\.\\d{1,4}$',
                                      description:
                                        'The margin added, by certain card issuers, to the scheme rate in order to arrive at the exchange rate qouted as the reference exchange rate to the cardholder',
                                    }),
                                    FeesOnCheque: Type.Optional(
                                      Type.String({
                                        pattern: '^-?\\d{1,10}\\.\\d{1,2}$',
                                        description: 'Percentage fee on a convenince cheques',
                                      }),
                                    ),
                                    ForeignCashFee: Type.Optional(
                                      Type.String({
                                        pattern: '^-?\\d{1,10}\\.\\d{1,2}$',
                                        description:
                                          'Additional card fee applied to sterling cash withdrawal made abroad',
                                      }),
                                    ),
                                    ForeignCashFeeRate: Type.Optional(
                                      Type.String({
                                        pattern: '^-?\\d{1,3}\\.\\d{1,4}$',
                                        description:
                                          'Additional card fee rate applied to sterling cash withdrawal made abroad',
                                      }),
                                    ),
                                    ForeignPurchaseFee: Type.Optional(
                                      Type.String({
                                        pattern: '^-?\\d{1,10}\\.\\d{1,2}$',
                                        description:
                                          'Additional card fee applied to sterling retail transactions made abroad',
                                      }),
                                    ),
                                    ForeignPurchaseFeeRate: Type.Optional(
                                      Type.String({
                                        pattern: '^-?\\d{1,3}\\.\\d{1,4}$',
                                        description:
                                          'Additional card fee rate applied to sterling retail transactions made abroad',
                                      }),
                                    ),
                                    IssuingEmergencyCardsFees: Type.String({
                                      pattern: '^-?\\d{1,10}\\.\\d{1,2}$',
                                      description: 'Amount payable for issuing an emergency card',
                                    }),
                                    LengthPromotionalInDays: Type.Optional(
                                      Type.Integer({
                                        description:
                                          'Describes the length if only a duration is given instead of a date',
                                      }),
                                    ),
                                    MaximumNumberOfCardsPermitted: Type.Optional(
                                      Type.Integer({
                                        description: 'The maximum numbers of cards per account',
                                      }),
                                    ),
                                    MinimumCreditLimit: Type.String({
                                      pattern: '^-?\\d{1,10}\\.\\d{1,2}$',
                                      description: 'Minimum £500, maximum subject to status',
                                    }),
                                    MinimumLendingAmount: Type.Optional(
                                      Type.String({
                                        pattern: '^-?\\d{1,10}\\.\\d{1,2}$',
                                        description: 'The minimum lending available',
                                      }),
                                    ),
                                    MinimumRepaymentAmount: Type.Optional(
                                      Type.String({
                                        pattern: '^-?\\d{1,10}\\.\\d{1,2}$',
                                        description: 'Minimum repayment amount',
                                      }),
                                    ),
                                    MinimumRepaymentPercentage: Type.Optional(
                                      Type.String({
                                        pattern: '^-?\\d{1,3}\\.\\d{1,4}$',
                                        description: 'Minimum repayment as percentage',
                                      }),
                                    ),
                                    NonSterlingCashFee: Type.Optional(
                                      Type.String({
                                        pattern: '^-?\\d{1,10}\\.\\d{1,2}$',
                                        description:
                                          'An additional fee applied to certain card cash withdrawals. This fee also applies to cash near fees such as gambling',
                                      }),
                                    ),
                                    NonSterlingCashFeeRate: Type.Optional(
                                      Type.String({
                                        pattern: '^-?\\d{1,3}\\.\\d{1,4}$',
                                        description:
                                          'An additional fee rate applied to certain card cash withdrawals. This fee also applies to cash near fees such as gambling',
                                      }),
                                    ),
                                    NonSterlingPurchaseFee: Type.Optional(
                                      Type.String({
                                        pattern: '^-?\\d{1,10}\\.\\d{1,2}$',
                                        description:
                                          'An additional fee applied to certain card retail transactions',
                                      }),
                                    ),
                                    NonSterlingPurchaseFeeRate: Type.Optional(
                                      Type.String({
                                        pattern: '^-?\\d{1,3}\\.\\d{1,4}$',
                                        description:
                                          'An additional fee rate applied to certain card retail transactions',
                                      }),
                                    ),
                                    NonSterlingTransactionFee: Type.Optional(
                                      Type.String({
                                        pattern: '^-?\\d{1,10}\\.\\d{1,2}$',
                                        description:
                                          'A fee applied to all non-Sterling card transactions',
                                      }),
                                    ),
                                    NonSterlingTransactionFeeRate: Type.Optional(
                                      Type.String({
                                        pattern: '^-?\\d{1,3}\\.\\d{1,4}$',
                                        description:
                                          'A fee rate applied to all non-Sterling card transactions',
                                      }),
                                    ),
                                    OverLimitFee: Type.Optional(
                                      Type.String({
                                        pattern: '^-?\\d{1,10}\\.\\d{1,2}$',
                                        description:
                                          'Fee applicable if the card was credited over its limit',
                                      }),
                                    ),
                                    PaymentDaysAfterStatement: Type.Integer({
                                      description:
                                        'How many days after statement is the payment expected',
                                    }),
                                    PaymentSchemeExchangeFee: Type.Optional(
                                      Type.String({
                                        pattern: '^-?\\d{1,10}\\.\\d{1,2}$',
                                        description:
                                          'Any payment network fee applied to some or all non-sterling transactions that the card issuer recover directly from the cardholder',
                                      }),
                                    ),
                                    PaymentSchemeExchangeFeeRate: Type.Optional(
                                      Type.String({
                                        pattern: '^-?\\d{1,3}\\.\\d{1,4}$',
                                        description:
                                          'Any payment network fee rate applied to some or all non-sterling transactions that the card issuer recover directly from the cardholder',
                                      }),
                                    ),
                                    PaymentSchemeExchangeRate: Type.Optional(
                                      Type.String({
                                        pattern: '^-?\\d{1,3}\\.\\d{1,4}$',
                                        description:
                                          'The base exchange rate used in settlement of the transaction between issuer and scheme',
                                      }),
                                    ),
                                    PurchaseRate: Type.String({
                                      pattern: '^-?\\d{1,3}\\.\\d{1,4}$',
                                      description: 'Purchase rate',
                                    }),
                                    RepaymentFrequency: Type.Union(
                                      [
                                        Type.Literal('Daily'),
                                        Type.Literal('Flexible'),
                                        Type.Literal('Fortnightly'),
                                        Type.Literal('HalfYearly'),
                                        Type.Literal('Monthly'),
                                        Type.Literal('Quarterly'),
                                        Type.Literal('Weekly'),
                                        Type.Literal('Yearly'),
                                      ],
                                      { description: 'Repayment frequency' },
                                    ),
                                    RepaymentNotes: Type.Optional(
                                      Type.String({ description: 'Additional notes' }),
                                    ),
                                    StartPromotionOrFutureTerms: Type.Optional(
                                      Type.String({
                                        pattern:
                                          '^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$',
                                        description: 'Describes the start date',
                                      }),
                                    ),
                                    StatementAtAccountLevel: Type.Boolean({
                                      description:
                                        'Describes whether there is a statement at account level',
                                    }),
                                    StatementAtPersonalLevel: Type.Boolean({
                                      description:
                                        'Describes whether there is a statement at card level',
                                    }),
                                    StopPromotionOrFutureTerms: Type.Optional(
                                      Type.String({
                                        pattern:
                                          '^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$',
                                        description: 'Describes the end date',
                                      }),
                                    ),
                                  },
                                  {
                                    additionalProperties: false,
                                    description: 'Commercial Credit Card Item ',
                                  },
                                ),
                              },
                              {
                                additionalProperties: false,
                                description: 'Commercial Credit Card Group ',
                              },
                            ),
                            Eligibility: Type.Object(
                              {
                                AgeRestricted: Type.Boolean({
                                  description:
                                    "Indicates a customer's age is part of eligibility criteria",
                                }),
                                AnnualBusinessTurnover: Type.Optional(
                                  Type.String({
                                    pattern: '^-?\\d{1,10}\\.\\d{1,2}$',
                                    description: 'Annual Business Turnover',
                                  }),
                                ),
                                AnnualBusinessTurnoverCurrency: Type.Optional(
                                  Type.String({
                                    pattern: '[A-Z]{3}',
                                    description: 'Annual Business Turnover Currency',
                                  }),
                                ),
                                Description: Type.String({
                                  description: 'One paragraph detailing the eligibility',
                                }),
                                EligibilityName: Type.Optional(
                                  Type.String({
                                    description:
                                      'Free text description, denotes non standard eligibilities not included in the code list',
                                  }),
                                ),
                                EligibilityNotes: Type.Optional(
                                  Type.String({
                                    description:
                                      'Optional additional notes to supplement the eligibility conditions. Only used for very specific conditions',
                                  }),
                                ),
                                EligibilityType: Type.Optional(
                                  Type.Union(
                                    [
                                      Type.Literal('AnyBusinessCustomer'),
                                      Type.Literal('BusinessOnly'),
                                      Type.Literal('CreditCard'),
                                      Type.Literal('CreditScoring'),
                                      Type.Literal('EmailAddress'),
                                      Type.Literal('ExistingCustomers'),
                                      Type.Literal('IdAndV'),
                                      Type.Literal('Mortgage'),
                                      Type.Literal('NoArrearsOnLoan'),
                                      Type.Literal('NoCustomerInArrears'),
                                      Type.Literal('NoOverOverdraftThirtyDays'),
                                      Type.Literal('NoSoleUkAccountOrBankrupt'),
                                      Type.Literal('NTB'),
                                      Type.Literal('NTBBusiness'),
                                      Type.Literal('SoleStudentAccount'),
                                      Type.Literal('SoleUkAccount'),
                                      Type.Literal('StudentsOnly'),
                                      Type.Literal('TwoMonthsOfCourseStart'),
                                      Type.Literal('UCASFulltimeTwoYears'),
                                    ],
                                    { description: 'Eligibility type' },
                                  ),
                                ),
                                IncomeCondition: Type.Optional(
                                  Type.String({
                                    description:
                                      'Stipulates any particular definition of income that applies to the income eligibility and/or method by which income must paid into the account (eg Salary DD)',
                                  }),
                                ),
                                IncomeTurnoverRelated: Type.Boolean({
                                  description: 'Indicates if eligibility linked to income',
                                }),
                                MarketingEligibility: Type.Optional(
                                  Type.Array(
                                    Type.Union(
                                      [
                                        Type.Literal('ExistingCustomers'),
                                        Type.Literal('NewCustomersOnly'),
                                        Type.Literal('SwitchersOnly'),
                                        Type.Literal('StartUp'),
                                      ],
                                      { description: 'Specific eligibility for marketing' },
                                    ),
                                    { uniqueItems: true },
                                  ),
                                ),
                                MaxNumberOfAccounts: Type.Optional(
                                  Type.String({
                                    description:
                                      'Maximum number of the same prodcut the customer may hold',
                                  }),
                                ),
                                MaximumAge: Type.Optional(
                                  Type.Integer({
                                    description:
                                      'Maximum age, in years, allowed to hold the account',
                                  }),
                                ),
                                MaximumAgeToOpen: Type.Optional(
                                  Type.Integer({
                                    description: 'Maximum age, in years, to open an account',
                                  }),
                                ),
                                MaximumOpeningAmount: Type.Optional(
                                  Type.Boolean({
                                    description: 'A maximum amount to be deposited at opening',
                                  }),
                                ),
                                MinIncomeTurnoverPaidIntoAccount: Type.Optional(
                                  Type.Integer({
                                    description:
                                      'Minimum Income Amount required to paid into the account',
                                  }),
                                ),
                                MinimumAge: Type.Optional(
                                  Type.Integer({
                                    description:
                                      'Minimum age, in years, required to hold an account',
                                  }),
                                ),
                                MinimumDeposit: Type.Optional(
                                  Type.Boolean({
                                    description: 'A minimum deposit required to hold this account',
                                  }),
                                ),
                                MinimumIncomeFrequency: Type.Optional(
                                  Type.Union(
                                    [
                                      Type.Literal('AcademicTerm'),
                                      Type.Literal('HalfYearly'),
                                      Type.Literal('Monthly'),
                                      Type.Literal('Quarterly'),
                                      Type.Literal('Weekly'),
                                      Type.Literal('Yearly'),
                                    ],
                                    {
                                      description:
                                        'The frequency that the minimum mentioned before is deposited in the account. Yearly is very important for premium accounts',
                                    },
                                  ),
                                ),
                                MinimumIncomeTurnoverAmount: Type.Optional(
                                  Type.String({
                                    pattern: '^-?\\d{1,10}\\.\\d{1,2}$',
                                    description:
                                      'Minimum income / Turnover required to hold the product',
                                  }),
                                ),
                                MinimumIncomeTurnoverCurrency: Type.Optional(
                                  Type.String({
                                    pattern: '[A-Z]{3}',
                                    description: 'Minimum income / Turnover Currency',
                                  }),
                                ),
                                MinimumOperatingBalance: Type.Optional(
                                  Type.String({
                                    pattern: '^-?\\d{1,10}\\.\\d{1,2}$',
                                    description: 'Minimum Operating Balance',
                                  }),
                                ),
                                MinimumOperatingBalanceCurrency: Type.Optional(
                                  Type.String({
                                    pattern: '[A-Z]{3}',
                                    description: 'Minimum Operating Balance currency',
                                  }),
                                ),
                                MinimumOperatingBalanceExists: Type.Optional(
                                  Type.Boolean({
                                    description: 'Is there a Minimum Operating Balance?',
                                  }),
                                ),
                                OpeningDepositMaximumAmount: Type.Optional(
                                  Type.String({
                                    pattern: '^-?\\d{1,10}\\.\\d{1,2}$',
                                    description: 'Maximum Amount to be depositing at opening',
                                  }),
                                ),
                                OpeningDepositMaximumCurrency: Type.Optional(
                                  Type.String({
                                    pattern: '[A-Z]{3}',
                                    description:
                                      'The currency of the Minimum Amount to be depositing at opening',
                                  }),
                                ),
                                OpeningDepositMinimum: Type.Optional(
                                  Type.String({
                                    pattern: '^-?\\d{1,10}\\.\\d{1,2}$',
                                    description: 'Minimum Amount to be held on account',
                                  }),
                                ),
                                OpeningDepositMinimumCurrency: Type.Optional(
                                  Type.String({
                                    pattern: '[A-Z]{3}',
                                    description:
                                      'The currency of the Minimum Amount to be depositing at opening',
                                  }),
                                ),
                                OtherFinancialHoldingRequired: Type.Boolean({
                                  description:
                                    'Indicates that it is necessary to hold another product with the bank in order to be eligible for this product or feature',
                                }),
                                PreviousBankruptcy: Type.Boolean({
                                  description:
                                    'Describes if a previous bankruptcy / insolvency disqualfies for this account Details in ELI-280',
                                }),
                                ResidencyRestricted: Type.Boolean({
                                  description:
                                    "Indicates a customer's residency forms part of the eligibility criteria",
                                }),
                                ResidencyRestrictedRegion: Type.Optional(
                                  Type.Union(
                                    [
                                      Type.Literal('UK'),
                                      Type.Literal('EEA'),
                                      Type.Literal('EU'),
                                      Type.Literal('EFTA'),
                                      Type.Literal('GB - ENG'),
                                      Type.Literal('GB - NIR'),
                                      Type.Literal('GB - SCT'),
                                      Type.Literal('GB - WLS'),
                                      Type.Literal('IRL'),
                                    ],
                                    {
                                      description:
                                        'Indicates a customer must be current resident of a geographic area/country',
                                    },
                                  ),
                                ),
                                SingleJointIncome: Type.Optional(
                                  Type.Union(
                                    [
                                      Type.Literal('Joint'),
                                      Type.Literal('SoleIncome'),
                                      Type.Literal('SoleOrJoint'),
                                      Type.Literal('Turnover'),
                                    ],
                                    {
                                      description:
                                        'Minimum Income Source. For certain products a minimum income is required. This can be mandated as to the single income or to a joint income. This field describes this',
                                    },
                                  ),
                                ),
                                ThirdSectorOrganisations: Type.Boolean({
                                  description:
                                    'Is the product available to operate as a Clubs or Societies account?',
                                }),
                              },
                              { additionalProperties: false, description: 'Eligibility' },
                            ),
                            KeyFeatures: Type.String({ description: 'Product key features' }),
                            Organisation: Type.Object(
                              {
                                Brand: Type.Object(
                                  {
                                    TrademarkID: Type.String({
                                      minLength: 1,
                                      maxLength: 35,
                                      description:
                                        'The trademark number that has been registered with the Intellectual Property Office. Note: The 2 letter IPO prefix should be omitted',
                                    }),
                                    TrademarkIPOCode: Type.Union(
                                      [Type.Literal('UK'), Type.Literal('EU')],
                                      {
                                        description:
                                          'The Intellectual Property Office (IPO) is the official body responsible for intellectual property (IP) rights including patents, designs, trademarks and copyright. (Code: UK or EU only)',
                                      },
                                    ),
                                  },
                                  { additionalProperties: false, description: 'Brand' },
                                ),
                                ParentOrganisation: Type.Object(
                                  {
                                    BIC: Type.Optional(
                                      Type.String({
                                        pattern: '[A-Z]{6}[A-Z2-9][A-NP-Z0-9]([A-Z0-9]{3})?',
                                        description: 'The BIC from the organisation',
                                      }),
                                    ),
                                    LEI: Type.Optional(
                                      Type.String({
                                        pattern: '^[A-Z0-9]{18,18}[0-9]{2,2}$',
                                        description: 'The LEI ID of the organisation',
                                      }),
                                    ),
                                    OrganisationName: Type.Object(
                                      {
                                        LegalName: Type.String({
                                          minLength: 1,
                                          maxLength: 35,
                                          description: 'Legal Name of the organisation',
                                        }),
                                      },
                                      {
                                        additionalProperties: false,
                                        description: 'Organisation Name',
                                      },
                                    ),
                                  },
                                  {
                                    additionalProperties: false,
                                    description: 'Parent organisation',
                                  },
                                ),
                              },
                              { additionalProperties: false, description: 'Organisation' },
                            ),
                            OtherKeyFeatures: Type.Optional(
                              Type.String({ description: 'Additional Features of the card' }),
                            ),
                            PaymentHoliday: Type.Boolean({
                              description: 'Indicates whether a payment holiday is possible',
                            }),
                            PaymentHolidayDescription: Type.Optional(
                              Type.String({
                                description:
                                  'Detailed description on the payment holiday if available',
                              }),
                            ),
                            ProductIdentifier: Type.String({
                              description:
                                'Identifier within the parent organisation for the product. Must be unique in the organisation',
                            }),
                            ProductName: Type.String({
                              description: 'Name of the Commercial Credit Card',
                            }),
                            ProductSegment: Type.Optional(
                              Type.Array(
                                Type.Union(
                                  [
                                    Type.Literal('Cashback'),
                                    Type.Literal('Corporate'),
                                    Type.Literal('General'),
                                    Type.Literal('Reward'),
                                    Type.Literal('SME'),
                                  ],
                                  {
                                    description:
                                      'Marketing or industry segment that the product is designed for',
                                  },
                                ),
                                {
                                  description:
                                    'Marketing or industry segment that the product is designed for',
                                },
                              ),
                            ),
                            ProductType: Type.Literal('CommercialCreditCards', {
                              description: 'Descriptive code for the product category',
                            }),
                            ProductURL: Type.Array(Type.String({ format: 'uri' }), {
                              minItems: 1,
                              description:
                                'URL provided by the organisation which redirects to the product (on live products only). There might be more than one product at a given URL',
                            }),
                            TsandCs: Type.Array(Type.String(), {
                              minItems: 1,
                              description:
                                'URL provided by the parent organisation which redirects to the current T&Cs. Only applies on live products',
                            }),
                          },
                          { additionalProperties: false, description: 'Commercial Credit Card' },
                        ),
                      ),
                      meta: Type.Object(
                        {
                          Agreement: Type.Literal(
                            'Use of the APIs and any related data will be subject to the terms of the Open Licence and subject to terms and conditions',
                          ),
                          LastUpdated: Type.String({ format: 'date-time' }),
                          License: Type.Literal('https://www.openbanking.org.uk/open-licence', {
                            description: 'Open Banking License',
                          }),
                          TermsOfUse: Type.Literal('https://www.openbanking.org.uk/terms', {
                            description: 'Open Banking Terms of Use',
                          }),
                          TotalResults: Type.Integer(),
                        },
                        { additionalProperties: false },
                      ),
                    },
                    { additionalProperties: false },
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      description: Type.Literal(
                        'You have sent a request which could not be understood.',
                      ),
                      status: Type.Literal('400'),
                      title: Type.Literal('Bad request'),
                    },
                    { additionalProperties: false },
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      description: Type.Literal(
                        'Your client has failed to submit a request, and a timeout has occurred.',
                      ),
                      status: Type.Literal('408'),
                      title: Type.Literal('Client timeout'),
                    },
                    { additionalProperties: false },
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      description: Type.Literal(
                        'You have requested this resource too often. Slow down.',
                      ),
                      status: Type.Literal('429'),
                      title: Type.Literal('Too many requests'),
                    },
                    { additionalProperties: false },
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      description: Type.Literal(
                        'An error occurred on the server. No further information is available.',
                      ),
                      status: Type.Literal('500'),
                      title: Type.Literal('Internal server error'),
                    },
                    { additionalProperties: false },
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      description: Type.Literal('The service is temporarily unavailable.'),
                      status: Type.Literal('503'),
                      title: Type.Literal('Service temporarily unavailable'),
                    },
                    { additionalProperties: false },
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
                toStandardSchemaV1(
                  Type.Object(
                    {
                      description: Type.String({
                        description: 'Further details describing the error',
                      }),
                      status: Type.String({
                        description: 'This corresponds to the HTTP status code',
                      }),
                      title: Type.String({ description: 'A short title of the type of error' }),
                    },
                    { additionalProperties: false },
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
      toStandardSchemaV1(
        Type.Object({
          'if-modified-since': Type.Optional(Type.String()),
          'if-none-match': Type.Optional(Type.String()),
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
              schema: resolver(toStandardSchemaV1(Type.Object({}))),
            },
          },
          description: 'No response',
        },
      },
      tags: ['CCC'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'if-modified-since': Type.Optional(Type.String()),
          'if-none-match': Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
