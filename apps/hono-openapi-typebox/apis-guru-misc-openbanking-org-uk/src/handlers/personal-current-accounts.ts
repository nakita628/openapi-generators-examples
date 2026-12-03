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

export const personalCurrentAccountsHandler = new Hono()
  .get(
    '/personal-current-accounts',
    describeRoute({
      description: 'Gets a list of all `Personal Current Account` objects.',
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
                            AccessChannels: Type.Array(
                              Type.Union(
                                [
                                  Type.Literal('ATM'),
                                  Type.Literal('Branch'),
                                  Type.Literal('BusinessCommercialCentre'),
                                  Type.Literal('CallCentre'),
                                  Type.Literal('MobileApps'),
                                  Type.Literal('MobileBanking'),
                                  Type.Literal('Online'),
                                  Type.Literal('Phone'),
                                  Type.Literal('Post'),
                                  Type.Literal('PostOffice'),
                                  Type.Literal('RelationshipManager'),
                                  Type.Literal('Text'),
                                ],
                                { description: 'Channel' },
                              ),
                              {
                                minItems: 1,
                                description: 'Ways to interact with the bank when managing account',
                              },
                            ),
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
                            CAPricing: Type.Array(
                              Type.Object(
                                {
                                  CAPricingItem: Type.Object(
                                    {
                                      DateOfChange: Type.Optional(
                                        Type.String({
                                          pattern:
                                            '^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$',
                                          description:
                                            'Date of the change if it refers to future terms',
                                        }),
                                      ),
                                      ExchangeRateAdjustment: Type.Optional(
                                        Type.String({
                                          pattern: '^-?\\d{1,3}\\.\\d{1,4}$',
                                          description:
                                            'The margin added, by certain card issuers, to the scheme rate in order to arrive at the exchange rate qouted as the reference exchange rate to the cardholder',
                                        }),
                                      ),
                                      LengthPromotionalInDays: Type.Optional(
                                        Type.Integer({
                                          description:
                                            'Describes the length if only a duration is given instead of a date',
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
                                    { additionalProperties: false, description: 'Card Pricing' },
                                  ),
                                  ProductState: Type.Union(
                                    [
                                      Type.Literal('FutureMultipleTerms'),
                                      Type.Literal('Promotional'),
                                      Type.Literal('Regular'),
                                    ],
                                    {
                                      description:
                                        'Describes if the offering is promotional or a description of a future state.',
                                    },
                                  ),
                                },
                                { additionalProperties: false, description: 'Card Price' },
                              ),
                              { minItems: 1 },
                            ),
                            CardNotes: Type.Optional(
                              Type.String({
                                description:
                                  'Optional additional notes to supplement the card details',
                              }),
                            ),
                            CardType: Type.Array(
                              Type.Union(
                                [
                                  Type.Literal('BasicCard'),
                                  Type.Literal('BusinessQuickLodgeCard'),
                                  Type.Literal('Cashcard'),
                                  Type.Literal('ContactlessCashcard'),
                                  Type.Literal('ContactlessDebitMastercard'),
                                  Type.Literal('ContactlessDebitVisa'),
                                  Type.Literal('DebitMastercard'),
                                  Type.Literal('VisaDebit'),
                                  Type.Literal('DepositCard'),
                                  Type.Literal('OperatorCard'),
                                  Type.Literal('POCACard'),
                                ],
                                { description: 'Indicates the card scheme' },
                              ),
                              { minItems: 1, description: 'Card Type available' },
                            ),
                            CardWithdrawalLimit: Type.String({
                              pattern: '^-?\\d{1,10}\\.\\d{1,2}$',
                              description:
                                'The daily Limit that a customer can get via the ATM. This describes the default limit rather than the maximum',
                            }),
                            ChequeBookAvailable: Type.Boolean({
                              description: 'Can a chequebook be issued',
                            }),
                            Contactless: Type.Boolean({
                              description: 'Does the card issued have contactless facility',
                            }),
                            CreditInterest: Type.Object(
                              {
                                CreditCharged: Type.Boolean({
                                  description:
                                    'Is credit paid to the account. The answer will be the condition of all other fields to be filled',
                                }),
                                CreditInterestGroup: Type.Optional(
                                  Type.Array(
                                    Type.Object(
                                      {
                                        CreditInterestItem: Type.Object(
                                          {
                                            CalculationFrequency: Type.Optional(
                                              Type.Union(
                                                [
                                                  Type.Literal('Daily'),
                                                  Type.Literal('Weekly'),
                                                  Type.Literal('Monthly'),
                                                  Type.Literal('Quarterly'),
                                                  Type.Literal('Half-Yearly'),
                                                  Type.Literal('Yearly'),
                                                  Type.Literal('Overnight'),
                                                ],
                                                {
                                                  description:
                                                    'How often is interest applied to account',
                                                },
                                              ),
                                            ),
                                            CalculationMethod: Type.Optional(
                                              Type.Union(
                                                [
                                                  Type.Literal('Banded'),
                                                  Type.Literal('Tiered'),
                                                  Type.Literal('Whole'),
                                                ],
                                                { description: 'Method for interest calculation' },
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
                                            EndDate: Type.Optional(
                                              Type.String({
                                                pattern:
                                                  '^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$',
                                                description:
                                                  'If interest is charged on a specific date range as end date (often used for promotion)',
                                              }),
                                            ),
                                            FixedInterestLength: Type.Optional(
                                              Type.Integer({
                                                description: 'Fixed interest length in days',
                                              }),
                                            ),
                                            InterestNotes: Type.Optional(
                                              Type.String({
                                                description:
                                                  'Additional notes to supplement the interest details',
                                              }),
                                            ),
                                            InterestRateType: Type.Optional(
                                              Type.Union(
                                                [Type.Literal('Fixed'), Type.Literal('Variable')],
                                                {
                                                  description: 'Credit Interest Payment Rate Type',
                                                },
                                              ),
                                            ),
                                            InterestTiers: Type.Optional(
                                              Type.Array(
                                                Type.Object(
                                                  {
                                                    APRAERRate: Type.Optional(
                                                      Type.String({
                                                        pattern: '^-?\\d{1,3}\\.\\d{1,4}$',
                                                        description:
                                                          'AER or APR Rate for comparison',
                                                      }),
                                                    ),
                                                    DailyChargeForMaximum: Type.Optional(
                                                      Type.String({
                                                        pattern: '^-?\\d{1,10}\\.\\d{1,2}$',
                                                        description:
                                                          'Special charge on tiered overdraft',
                                                      }),
                                                    ),
                                                    DailyChargeForMinimum: Type.Optional(
                                                      Type.String({
                                                        pattern: '^-?\\d{1,10}\\.\\d{1,2}$',
                                                        description:
                                                          'Special charge on tiered overdraft',
                                                      }),
                                                    ),
                                                    InterestTier: Type.Optional(
                                                      Type.String({
                                                        description: 'Identifier for the tier',
                                                      }),
                                                    ),
                                                    Rate: Type.Optional(
                                                      Type.String({
                                                        pattern: '^-?\\d{1,3}\\.\\d{1,4}$',
                                                        description:
                                                          'Rate being paid by the bank (gross)',
                                                      }),
                                                    ),
                                                    RateComparisonType: Type.Optional(
                                                      Type.Union(
                                                        [
                                                          Type.Literal('APR'),
                                                          Type.Literal('AER'),
                                                          Type.Literal('Gross'),
                                                          Type.Literal('Net'),
                                                          Type.Literal('RepApr'),
                                                        ],
                                                        { description: 'Rate Comparison Type' },
                                                      ),
                                                    ),
                                                    TierValueMaximum: Type.Optional(
                                                      Type.String({
                                                        minLength: 1,
                                                        maxLength: 15,
                                                        description: 'Max Value of interst tier',
                                                      }),
                                                    ),
                                                    TierValueMinimum: Type.Optional(
                                                      Type.String({
                                                        pattern: '^-?\\d{1,10}\\.\\d{1,2}$',
                                                        description: 'Lower value of interest tier',
                                                      }),
                                                    ),
                                                  },
                                                  {
                                                    additionalProperties: false,
                                                    description: 'Credit Interest Tiers',
                                                  },
                                                ),
                                              ),
                                            ),
                                            LengthPromotionalInDays: Type.Optional(
                                              Type.Integer({
                                                description:
                                                  'Describes the length if only a duration is given instead of a date',
                                              }),
                                            ),
                                            PaymentMethod: Type.Optional(
                                              Type.Union(
                                                [
                                                  Type.Literal('Compound'),
                                                  Type.Literal('PayAway'),
                                                  Type.Literal('SelfCredit'),
                                                  Type.Literal('SimpleInterest'),
                                                ],
                                                {
                                                  description:
                                                    'Credit Interest Payment Method Code',
                                                },
                                              ),
                                            ),
                                            StartDate: Type.Optional(
                                              Type.String({
                                                pattern:
                                                  '^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$',
                                                description:
                                                  'If interest is charged on a specific date range as start date (often used for promotion)',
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
                                            description: 'Credit Interest item',
                                          },
                                        ),
                                        InterestTierSubType: Type.Optional(
                                          Type.Union(
                                            [
                                              Type.Literal('FutureMultipleTerms'),
                                              Type.Literal('Promotional'),
                                              Type.Literal('Regular'),
                                            ],
                                            {
                                              description:
                                                'Describes if the offering is promotional, regular or a description of a future state',
                                            },
                                          ),
                                        ),
                                      },
                                      {
                                        additionalProperties: false,
                                        description: 'Credit Interest Group',
                                      },
                                    ),
                                  ),
                                ),
                              },
                              { additionalProperties: false, description: 'Credit Interest' },
                            ),
                            CreditScoringPartOfAccountOpeningForGettingAnAccount: Type.Boolean({
                              description:
                                'Indicates whether a credit check performed on an inquiry to open an account is submitted',
                            }),
                            CreditScoringPartOfAccountOpeningForIDVerification: Type.Optional(
                              Type.Boolean({
                                description:
                                  'Indicates whether a credit check is used to check the address of a potential new account holder',
                              }),
                            ),
                            CreditScoringPartOfAccountOpeningIDVerificationIsAHardOrSoftCreditScore:
                              Type.Optional(
                                Type.Array(
                                  Type.Union([Type.Literal('Hard'), Type.Literal('Soft')], {
                                    description: 'Indicates the type of scoring',
                                  }),
                                ),
                              ),
                            CreditScoringPartOfAccountOpeningIDVerificationText: Type.Optional(
                              Type.Array(Type.String(), {
                                description: 'Details on the specific credit scoring',
                              }),
                            ),
                            CreditScoringPartOfAccountOpeningIsAHardOrSoftCreditScore:
                              Type.Optional(
                                Type.Array(
                                  Type.Union([Type.Literal('Hard'), Type.Literal('Soft')], {
                                    description: 'Indicates the type of scoring',
                                  }),
                                  { description: 'Describes the type of credit scoring' },
                                ),
                              ),
                            CreditScoringPartOfAccountOpeningText: Type.Optional(
                              Type.String({
                                description: 'Details on the specific credit scoring',
                              }),
                            ),
                            Currency: Type.Array(
                              Type.String({
                                pattern: '[A-Z]{3}',
                                description: 'Active or Historic Currency Code',
                              }),
                              {
                                minItems: 1,
                                description: 'Currency of the Account. Default to GBP at present',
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
                            Feature: Type.Optional(
                              Type.Array(
                                Type.Object(
                                  {
                                    DateOfChange: Type.Optional(
                                      Type.String({
                                        pattern:
                                          '^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$',
                                        description:
                                          'Date of the change if it refers to future terms',
                                      }),
                                    ),
                                    ExistingFeature: Type.Boolean({
                                      description: 'Indicates whether the account has any feature',
                                    }),
                                    FeatureDetails: Type.Optional(
                                      Type.Array(
                                        Type.Object(
                                          {
                                            CriteriaType: Type.Optional(
                                              Type.String({
                                                description:
                                                  'Criteria that is required in order to be eligible for the feature',
                                              }),
                                            ),
                                            DateOfChange: Type.Optional(
                                              Type.String({
                                                pattern:
                                                  '^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$',
                                                description:
                                                  'Date of the change if it refers to future terms',
                                              }),
                                            ),
                                            FeatureDescription: Type.Optional(
                                              Type.String({
                                                description:
                                                  'A textual explanation of what the feature',
                                              }),
                                            ),
                                            FeatureName: Type.Optional(
                                              Type.String({
                                                description: 'The name of the feature',
                                              }),
                                            ),
                                            FeatureSubType: Type.Optional(
                                              Type.Union(
                                                [
                                                  Type.Literal('FutureMultipleTerms'),
                                                  Type.Literal('Promotional'),
                                                  Type.Literal('Regular'),
                                                ],
                                                { description: '' },
                                              ),
                                            ),
                                            FeatureType: Type.Optional(
                                              Type.String({
                                                description:
                                                  'Type that represents the nature of the feature',
                                              }),
                                            ),
                                            FeatureValue: Type.Optional(
                                              Type.String({
                                                description:
                                                  'The value or values permissible for a specific feature for an individual product representing a product characteristic',
                                              }),
                                            ),
                                            LengthPromotionalInDays: Type.Optional(
                                              Type.Integer({
                                                description:
                                                  'Describes the length if only a duration is given instead of a date',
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
                                          { description: 'Feature Details' },
                                        ),
                                        { description: 'Feature details' },
                                      ),
                                    ),
                                    LengthPromotionalInDays: Type.Optional(
                                      Type.Integer({
                                        description:
                                          'Describes the length if only a duration is given instead of a date',
                                      }),
                                    ),
                                    ProductState: Type.Optional(
                                      Type.Union(
                                        [
                                          Type.Literal('FutureMultipleTerms'),
                                          Type.Literal('Promotional'),
                                          Type.Literal('Regular'),
                                        ],
                                        {
                                          description:
                                            'Describes if the offering is promotional or a description of a future state.',
                                        },
                                      ),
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
                                  { description: 'Account Features' },
                                ),
                              ),
                            ),
                            FeesAndCharges: Type.Array(
                              Type.Object(
                                {
                                  Fees: Type.Object(
                                    {
                                      DateOfChange: Type.Optional(
                                        Type.String({
                                          pattern:
                                            '^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$',
                                          description:
                                            'Date of the change if it refers to future terms',
                                        }),
                                      ),
                                      FeeDetails: Type.Array(
                                        Type.Object(
                                          {
                                            FeeDetail: Type.Object(
                                              {
                                                DateOfChange: Type.Optional(
                                                  Type.String({
                                                    pattern:
                                                      '^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$',
                                                    description:
                                                      'Date of the change if it refers to future terms',
                                                  }),
                                                ),
                                                FeeSubDetails: Type.Object(
                                                  {
                                                    FeeAmount: Type.Optional(
                                                      Type.String({
                                                        pattern: '^-?\\d{1,10}\\.\\d{1,2}$',
                                                        description: 'Fee in GBP',
                                                      }),
                                                    ),
                                                    FeeFrequency: Type.Union(
                                                      [
                                                        Type.Literal('AcademicTerm'),
                                                        Type.Literal('AccountClosing'),
                                                        Type.Literal('AccountOpening'),
                                                        Type.Literal('AtTimeOfLoanRepayment'),
                                                        Type.Literal('ChargingPeriod'),
                                                        Type.Literal('Daily'),
                                                        Type.Literal('EveryFiveBusinessDays'),
                                                        Type.Literal('Item'),
                                                        Type.Literal('Monthly'),
                                                        Type.Literal('OnAccountAnniversary'),
                                                        Type.Literal('PerHour'),
                                                        Type.Literal('PerOccurrence'),
                                                        Type.Literal('PerSheet'),
                                                        Type.Literal('PerTransactionAmount'),
                                                        Type.Literal('PerTransactionPercentage'),
                                                        Type.Literal('Quarterly'),
                                                        Type.Literal('SixMonthly'),
                                                        Type.Literal('StartOfLoan'),
                                                        Type.Literal('StatementMonthly'),
                                                        Type.Literal('Weekly'),
                                                        Type.Literal('Yearly'),
                                                      ],
                                                      {
                                                        description:
                                                          'Triggering frequency of the fee',
                                                      },
                                                    ),
                                                    FeeHigherTier: Type.Optional(
                                                      Type.Integer({
                                                        description:
                                                          'Higher occurrence / range boundary e.g. For returned cheques this could be 10, which means the first 10 returned cheque fits into this range',
                                                      }),
                                                    ),
                                                    FeeLowerTier: Type.Optional(
                                                      Type.Integer({
                                                        description:
                                                          'Lower occurrence / range boundary e.g. For returned cheques this could be 0, which means the first returned cheque fits into this range',
                                                      }),
                                                    ),
                                                    FeeMax: Type.Optional(
                                                      Type.String({
                                                        pattern: '^-?\\d{1,10}\\.\\d{1,2}$',
                                                        description: 'Fee in GBP',
                                                      }),
                                                    ),
                                                    FeeMin: Type.Optional(
                                                      Type.String({
                                                        pattern: '^-?\\d{1,10}\\.\\d{1,2}$',
                                                        description: 'Fee in GBP',
                                                      }),
                                                    ),
                                                    FeeRate: Type.Optional(
                                                      Type.String({
                                                        pattern: '^-?\\d{1,3}\\.\\d{1,4}$',
                                                        description: '% Rate',
                                                      }),
                                                    ),
                                                    FeesAndChargesNotes: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Supplementary information for fees and charges',
                                                      }),
                                                    ),
                                                    Negotiable: Type.Boolean({
                                                      description:
                                                        'Indicates that this Fee Rate or Fee Amount is negotiable based on risk or other factor',
                                                    }),
                                                    RepresentativeRate: Type.Optional(
                                                      Type.String({
                                                        pattern: '^-?\\d{1,3}\\.\\d{1,4}$',
                                                        description: 'Representative Rate',
                                                      }),
                                                    ),
                                                  },
                                                  {
                                                    additionalProperties: false,
                                                    description: 'Fee Sub Details',
                                                  },
                                                ),
                                                FeeType: Type.Union(
                                                  [
                                                    Type.Literal('Other'),
                                                    Type.Literal('ATMDonation'),
                                                    Type.Literal('ATMDeposATMPaidIn'),
                                                    Type.Literal('ReportCertBalance'),
                                                    Type.Literal('ATMAbroadConVisaCredit'),
                                                    Type.Literal('ATMAbroadConVisaDebit'),
                                                    Type.Literal('ATMCardnetEnvIn'),
                                                    Type.Literal('ATMCashGroupATMCreditCard'),
                                                    Type.Literal('ATMCashNonGroupATMCredittcard'),
                                                    Type.Literal('ATMCashGroupATMDebitCard'),
                                                    Type.Literal('ATMCashNonGroupATMDebitcard'),
                                                    Type.Literal('ATMConGroupATM'),
                                                    Type.Literal('ATMAbroad'),
                                                    Type.Literal('ATMForeignCashDebCard'),
                                                    Type.Literal('ATMAbroadGoldVisaDebit'),
                                                    Type.Literal('ATMSpainCashCard'),
                                                    Type.Literal('ATMSpainDebitCard'),
                                                    Type.Literal('ATMSpainConversionDebitCard'),
                                                    Type.Literal('ATMSpainConversionCashCard'),
                                                    Type.Literal('ATMNonSterlingWithdrawal'),
                                                    Type.Literal('ATMAbroadVisaCredit'),
                                                    Type.Literal('ATMAbroadVisaDebit'),
                                                    Type.Literal('ATMAbroadConVisaGoldDebit'),
                                                    Type.Literal('ATMWidthdrawCash'),
                                                    Type.Literal('BACSOnLineAncilliary'),
                                                    Type.Literal('BACSBatch'),
                                                    Type.Literal('BACSOnLineFile'),
                                                    Type.Literal('BACSFileItem'),
                                                    Type.Literal('BACSOnLineSetup '),
                                                    Type.Literal('BACSItem'),
                                                    Type.Literal('BACSItemInterbranch'),
                                                    Type.Literal('BACSBulkBatch'),
                                                    Type.Literal('BACSOnLineOverlimit'),
                                                    Type.Literal('BACSOnLinePayment'),
                                                    Type.Literal('BACSRecallItem'),
                                                    Type.Literal('BACSOnLineService'),
                                                    Type.Literal('BACSBulkInternet'),
                                                    Type.Literal('BACSTELDirDebSmartCard'),
                                                    Type.Literal('BACSTELDirDebWebInit'),
                                                    Type.Literal('BACSTELirDebWebInit'),
                                                    Type.Literal('BACSTELDirDebOverlimit'),
                                                    Type.Literal('BACSTELDirDebPayment'),
                                                    Type.Literal('BACSTELDirDebService'),
                                                    Type.Literal('BACSTELDirDebAncilliary'),
                                                    Type.Literal('BACSDirectItemProfile'),
                                                    Type.Literal('BACSTELAncilliary'),
                                                    Type.Literal('BACSTELSmartCard'),
                                                    Type.Literal('BACSTELFile'),
                                                    Type.Literal('BACSTELSetup '),
                                                    Type.Literal('BACSTELOverlimit'),
                                                    Type.Literal('BACSTELPayment'),
                                                    Type.Literal('BACSTELService'),
                                                    Type.Literal('CHAPSOutBranch'),
                                                    Type.Literal('CHAPSCancellation'),
                                                    Type.Literal('CHAPSOutOnlineDepositAcc'),
                                                    Type.Literal('CHAPSIn'),
                                                    Type.Literal('CHAPSOutInterBank'),
                                                    Type.Literal('CHAPSInterBank'),
                                                    Type.Literal('CHAPSOutPost'),
                                                    Type.Literal('CHAPSOutInterBranch'),
                                                    Type.Literal('CHAPSOut'),
                                                    Type.Literal('CHAPSOutOnline'),
                                                    Type.Literal('CHAPSandForeignPay'),
                                                    Type.Literal('CHAPSOutManual'),
                                                    Type.Literal('CardCardReplacement'),
                                                    Type.Literal('DraftsCounter'),
                                                    Type.Literal('DraftsBankers'),
                                                    Type.Literal('DraftsIntlPayableAbroad'),
                                                    Type.Literal('DraftsLostStolen'),
                                                    Type.Literal('CardPersonalisedCard'),
                                                    Type.Literal('DraftsIntlStoppedCancelled'),
                                                    Type.Literal('EuroChqXLess'),
                                                    Type.Literal('EuroChqXPlus'),
                                                    Type.Literal('FPSOutFutureDated'),
                                                    Type.Literal('FPSOutImmediate'),
                                                    Type.Literal('FPSOut'),
                                                    Type.Literal('FPSOutOwn'),
                                                    Type.Literal('FPSInBranch'),
                                                    Type.Literal('FPSUKPayUrgent'),
                                                    Type.Literal('LegalArticlesReport'),
                                                    Type.Literal('LegalSealing'),
                                                    Type.Literal('LegalBondAndGuarantee'),
                                                    Type.Literal('LegalCourtOrder'),
                                                    Type.Literal('LegalCoSearch'),
                                                    Type.Literal('LegalDepositAssignment'),
                                                    Type.Literal('LegalGuaranteePrep'),
                                                    Type.Literal('LegalLifePolicyPrepCo'),
                                                    Type.Literal('LegalLifePolicyPrepPersonal'),
                                                    Type.Literal('LegalPriorityPariPassu'),
                                                    Type.Literal('LegalSubordinationAgreement'),
                                                    Type.Literal('DirDebDirectDebitAdmin'),
                                                    Type.Literal('DirDebDirectDebitCancel'),
                                                    Type.Literal('IntlPayBIBForeignLimit'),
                                                    Type.Literal('IntlPayCreditTransCust'),
                                                    Type.Literal('IntlPayCreditTransNonCust'),
                                                    Type.Literal('IntlPayUrgentPaymentForeign'),
                                                    Type.Literal('IntlPayExpressMoneyMover'),
                                                    Type.Literal('IntlPayEEAPayUrgent'),
                                                    Type.Literal('IntlPayIrishPayUrgent'),
                                                    Type.Literal('IntlPayEEAPay'),
                                                    Type.Literal('IntlPayForeignIn1CPlus'),
                                                    Type.Literal('IntlPayForeignPaymentInUKAcc'),
                                                    Type.Literal('IntlPayForeignCharge'),
                                                    Type.Literal('IntlPayForeignCancellation'),
                                                    Type.Literal('IntlPayForeignStandardEUEuroBIC'),
                                                    Type.Literal('IntlPayFXFeeRate'),
                                                    Type.Literal('IntlPayForeignInternet'),
                                                    Type.Literal('IntlPayForeign'),
                                                    Type.Literal('IntlPayForeignInbound'),
                                                    Type.Literal('IntlPayFXPaymentOut'),
                                                    Type.Literal('IntlPayForeignInSub1C'),
                                                    Type.Literal('IntlPayFXRate'),
                                                    Type.Literal(
                                                      'IntlPayForeignStandardEUEuroNoBIC',
                                                    ),
                                                    Type.Literal('IntlPayFXPaymentOutIR'),
                                                    Type.Literal('IntlPayFXFee'),
                                                    Type.Literal('IntlPayPurchaseNonSterling'),
                                                    Type.Literal('IntlPayPostPaymentForeign'),
                                                    Type.Literal('IntlPayPurchaseRateNonSterling'),
                                                    Type.Literal('IntlPayPaymentTracing'),
                                                    Type.Literal('IntlPayStandardMoneyMover'),
                                                    Type.Literal('IntlPayMT101Transaction'),
                                                    Type.Literal('IntlPayTransNonSterling'),
                                                    Type.Literal('IntlPayTransRateNonSterling'),
                                                    Type.Literal('IntlPayForeignUrgentEUEuroBIC'),
                                                    Type.Literal('IntlPayForeignUrgentEUEuroNoBIC'),
                                                    Type.Literal('IntlPayUrgentPaymentGroup'),
                                                    Type.Literal('IntlPayUrgentPaymentUK'),
                                                    Type.Literal('IntlPayUSAPayUrgent'),
                                                    Type.Literal('IntlPayCurrencyPurchase'),
                                                    Type.Literal('IntlPayWorldpayPayment'),
                                                    Type.Literal('IntlPayCurrencyWithdraw'),
                                                    Type.Literal('InvPayBankDetailsWrong'),
                                                    Type.Literal('InvPayForeignBCNR'),
                                                    Type.Literal('InvPayForeignRecall'),
                                                    Type.Literal('InvGeneralInq'),
                                                    Type.Literal('InvOldInstruction'),
                                                    Type.Literal('InvPayPaymentRecall'),
                                                    Type.Literal('InvPayReturnDebitXVLess'),
                                                    Type.Literal('InvPayReturnDebitXVPlus'),
                                                    Type.Literal('InvPayStopPayment'),
                                                    Type.Literal('InvPayStandingOrdUnpaid'),
                                                    Type.Literal('SafeKeepAccess'),
                                                    Type.Literal('SafeKeepDeedMedium'),
                                                    Type.Literal('SafeKeepingEnvelope'),
                                                    Type.Literal('SafeKeepingInspection'),
                                                    Type.Literal('SafeKeepingLargeItem'),
                                                    Type.Literal('SafeKeepMultipleItems'),
                                                    Type.Literal('SafeKeepingParcel'),
                                                    Type.Literal('SafeKeepDeedSmall'),
                                                    Type.Literal('SafeKeepOneItem'),
                                                    Type.Literal('SafeKeepSafeCustody'),
                                                    Type.Literal('LoanArrangementFeePC'),
                                                    Type.Literal('LoanArrangement'),
                                                    Type.Literal('LoanEarlyRepayment'),
                                                    Type.Literal('LoanLatePayment'),
                                                    Type.Literal('LoanSMEUnsecuredLoan'),
                                                    Type.Literal('LoanTieredArrangement'),
                                                    Type.Literal('NightSafeNightSafeBankOpen'),
                                                    Type.Literal('NightSafeCreditSub5K'),
                                                    Type.Literal('NightSafeNightSafe'),
                                                    Type.Literal('NightSafeNightSafePaidIn'),
                                                    Type.Literal('OverdraftAnnualReview'),
                                                    Type.Literal('OverdraftTempOverdraft'),
                                                    Type.Literal('OverdraftUnauthorisedBorrowing'),
                                                    Type.Literal('POPostOfficeCounterCredit'),
                                                    Type.Literal('POPostOfficeCashCredit'),
                                                    Type.Literal('POPostOfficeCashOut'),
                                                    Type.Literal('POPostOfficeWithdrawal'),
                                                    Type.Literal('ChqBookTheftLossAllStopped'),
                                                    Type.Literal('ChqIssuedCurrencyAcc'),
                                                    Type.Literal('ChqCopy'),
                                                    Type.Literal('ChqDraft'),
                                                    Type.Literal('ChqIn'),
                                                    Type.Literal('ChqDraftSterling'),
                                                    Type.Literal('ChqOutIssued'),
                                                    Type.Literal('ChqSpecialChqPresentation'),
                                                    Type.Literal('ChqCounterCheque'),
                                                    Type.Literal('ChqChequeswithStatement'),
                                                    Type.Literal('ChqStopped'),
                                                    Type.Literal('ChqTrans'),
                                                    Type.Literal('ChqDraftFX'),
                                                    Type.Literal('ChqForeignCourier'),
                                                    Type.Literal('ChqForeignNegTenThou'),
                                                    Type.Literal('ChqForeignNegHundred'),
                                                    Type.Literal('ChequeForeignBankDivi'),
                                                    Type.Literal('ChqForeignNegFiftyThou'),
                                                    Type.Literal('ChqPensionCheque'),
                                                    Type.Literal('ChequeForeignOtherDivi'),
                                                    Type.Literal('ChqForeignNegFiveThou'),
                                                    Type.Literal('ChqForeignNegMax'),
                                                    Type.Literal('ChqForeignGBPMMDPlus'),
                                                    Type.Literal('ChqGiftCheque'),
                                                    Type.Literal('ChqCounterLodgement'),
                                                    Type.Literal('ChqCashDropLodgement'),
                                                    Type.Literal('ChqChequePhotocopy'),
                                                    Type.Literal('ChqPostOfficeCredit'),
                                                    Type.Literal('ChqPostOfficeChequeCollected'),
                                                    Type.Literal('ChqChequeRetrieval'),
                                                    Type.Literal('ChqReconcilliationPerTrans'),
                                                    Type.Literal('ChqSpecialPresentationCount'),
                                                    Type.Literal('ChqSpecialPresentationPTT'),
                                                    Type.Literal('ChqUnpaidCharge'),
                                                    Type.Literal('ChqUnpaidTransIn'),
                                                    Type.Literal('ChqUnpaidTransOut'),
                                                    Type.Literal('ChqUnpaidCheque'),
                                                    Type.Literal('ReportAuditLetter'),
                                                    Type.Literal('ReportFAXAdviceAdditional'),
                                                    Type.Literal('ReportTelAdviceAdditional'),
                                                    Type.Literal('ReportCreditHistory'),
                                                    Type.Literal('ReportCertInterestDuplicate'),
                                                    Type.Literal('ReportCertInterest'),
                                                    Type.Literal(
                                                      'ReportCreditHistoryAdditionalInYear',
                                                    ),
                                                    Type.Literal('ReportForeignStatusEnqElec'),
                                                    Type.Literal('ReportForeignStatusEnq'),
                                                    Type.Literal('ReportCashBackorInterestAnal'),
                                                    Type.Literal('ReportStatementChqDaily'),
                                                    Type.Literal('ReportStatementChqFortnightly'),
                                                    Type.Literal('ReportStatementChqMonthly'),
                                                    Type.Literal('ReportStatementChqWeekly'),
                                                    Type.Literal('ReportStatementAndDiviChq'),
                                                    Type.Literal('ReportReference'),
                                                    Type.Literal('ReportReferralItem'),
                                                    Type.Literal('ReportStatementByATM'),
                                                    Type.Literal('ReportStatementByBranch'),
                                                    Type.Literal('ReportStatementCopyRegular'),
                                                    Type.Literal('ReportStatusEnquiry'),
                                                    Type.Literal('ReportStatementFrequent'),
                                                    Type.Literal('ReportStatementMonthly'),
                                                    Type.Literal('ReportStatementCopy1'),
                                                    Type.Literal('ReportStatementToBranch'),
                                                    Type.Literal(
                                                      'ReportSMSTextMiniStatementorAlert',
                                                    ),
                                                    Type.Literal('ReportStatementFortnightly'),
                                                    Type.Literal('ReportSMSTextMiniStatementWoM'),
                                                    Type.Literal('ReportSMSTextAlertBalance'),
                                                    Type.Literal('ReportSMSTextAlert'),
                                                    Type.Literal('ReportTaxCert'),
                                                    Type.Literal('ReportWeeklyStatement'),
                                                    Type.Literal('ReportTextMessageBanking'),
                                                    Type.Literal('SEPACancellation'),
                                                    Type.Literal('SEPABranch'),
                                                    Type.Literal('SEPACredit'),
                                                    Type.Literal('SEPADirectDebit'),
                                                    Type.Literal('SEPAIn'),
                                                    Type.Literal('SEPAEuro'),
                                                    Type.Literal('SEPAOut'),
                                                    Type.Literal('SEPAUnpaid'),
                                                    Type.Literal('SEPAWinbitsAnnual Service'),
                                                    Type.Literal('SEPAWinbitsTransaction'),
                                                    Type.Literal('TransBillPaymentBranch'),
                                                    Type.Literal('TransBillCollect'),
                                                    Type.Literal('TransTelephoneBillPayment'),
                                                    Type.Literal('TransBankPayment'),
                                                    Type.Literal('TransBillPaymentTelephone'),
                                                    Type.Literal('TransCorrespondentBankFee'),
                                                    Type.Literal('TransCreditTransferUKDifferent'),
                                                    Type.Literal('TransCreditTransferUKSame'),
                                                    Type.Literal('TransCredit'),
                                                    Type.Literal('TransCreditTransfer'),
                                                    Type.Literal('TransBranchCredit'),
                                                    Type.Literal('TransDebit'),
                                                    Type.Literal('TransDebCardDeb'),
                                                    Type.Literal('TransUKDirDeb'),
                                                    Type.Literal('TransManualDeb'),
                                                    Type.Literal('TransBuyForeignWithGBP'),
                                                    Type.Literal('TransGoodValueReq'),
                                                    Type.Literal('TransSWIFTOutUKForeign'),
                                                    Type.Literal('TransInconpleteInstruction'),
                                                    Type.Literal('TransManualEntries'),
                                                    Type.Literal('TransManualTrans'),
                                                    Type.Literal('TransNonSterling'),
                                                    Type.Literal('TransPOSSaleForeign'),
                                                    Type.Literal('TransPriPaymentPost'),
                                                    Type.Literal('TransPOSSaleUK'),
                                                    Type.Literal('TransReturnPayment'),
                                                    Type.Literal('TransReconciliationPerTrans'),
                                                    Type.Literal('TransStandingOrdAdmin'),
                                                    Type.Literal('TransStandingOrd'),
                                                    Type.Literal('TransStandingOrdManPay'),
                                                    Type.Literal('TransTravellersChqOtherBank'),
                                                    Type.Literal(
                                                      'TransTelBusiPriPaymentForeignToUKAcc',
                                                    ),
                                                    Type.Literal('TransTeleItem'),
                                                    Type.Literal('TransTelBusiPriPaymentToGrpAcc'),
                                                    Type.Literal('TransTravellersChqRate'),
                                                    Type.Literal('TransTransferExGroup'),
                                                    Type.Literal('TransUnauthorisedPaidTrans'),
                                                    Type.Literal('TransUrgentPaymentPostal'),
                                                    Type.Literal('TransUnpaidTrans'),
                                                    Type.Literal(
                                                      'TransTelBusiPriPaymentToNonGrpAcc',
                                                    ),
                                                    Type.Literal('TransSWIFTOutNonEEASterling'),
                                                    Type.Literal('AutoAutoCredit'),
                                                    Type.Literal('AutoAutomatedEntries'),
                                                    Type.Literal('AutoAutoCreditPhoneInet'),
                                                    Type.Literal('AutoAutomatedTrans'),
                                                    Type.Literal('AutoDebitCardCommercial'),
                                                    Type.Literal('AutoFPSAutoCredit'),
                                                    Type.Literal('VisaConvertAbroadForeign'),
                                                    Type.Literal('VisaBureauDeChange'),
                                                    Type.Literal('VisaTravellersChqorCurrency'),
                                                    Type.Literal('OnlineInternetBillPayment'),
                                                    Type.Literal('OnlineBusinessOnlineEuroPayment'),
                                                    Type.Literal(
                                                      'OnlineBusinessOnlineUrgentEuroPayment',
                                                    ),
                                                    Type.Literal(
                                                      'OnlineBusinessOnlineForeignPayment',
                                                    ),
                                                    Type.Literal('OnlineInterbankTransfer'),
                                                    Type.Literal('OnlineInterbankPerTransfer'),
                                                    Type.Literal('OnlineInterbranchTransfer'),
                                                    Type.Literal('OnlineInterbranchPerTransfer'),
                                                    Type.Literal('OnlineSubscriptionMonthly'),
                                                    Type.Literal('OnlineBankingPayment'),
                                                    Type.Literal('OnlineBankingSubscription'),
                                                    Type.Literal('OnlinePOSSale'),
                                                    Type.Literal('OnlinePersonalCustAncillarys'),
                                                    Type.Literal('OnlinePersonalCustService'),
                                                    Type.Literal('OnlinePersonalCustOverlimits'),
                                                    Type.Literal('OnlineReplacementCardReader'),
                                                    Type.Literal('OnlinePersonalCustSetUp'),
                                                    Type.Literal('OnlinePersonalCustTransaction'),
                                                    Type.Literal('OnlinePaymentinGBPtoUK'),
                                                    Type.Literal('OnlineUrgentPayment'),
                                                    Type.Literal('OnlinePaymentinUSDtoUS'),
                                                    Type.Literal('OnlineBulkDirectDebSterling'),
                                                    Type.Literal('ForeignChqSent'),
                                                    Type.Literal('ForeignChqSelf'),
                                                    Type.Literal('ForeignChqEncashment'),
                                                    Type.Literal('ForeignFXInwardsCust'),
                                                    Type.Literal('ForeignFXTransfersROI'),
                                                    Type.Literal('ForeignFXForwardTrans'),
                                                    Type.Literal('ForeignFXTransfersBOI'),
                                                    Type.Literal('ForeignExMaintenance'),
                                                    Type.Literal('ForeignFXInwardsNonCust'),
                                                    Type.Literal('ForeignFXOutwards'),
                                                    Type.Literal('ForeignPurchase'),
                                                    Type.Literal('ForeignStatusRep'),
                                                    Type.Literal('ForeignChqDraft'),
                                                    Type.Literal('ForeignChqCLess'),
                                                    Type.Literal('ForeignChqMLess'),
                                                    Type.Literal('ForeignChqOther'),
                                                    Type.Literal('ForeignChqMPlus'),
                                                    Type.Literal('ForeignChqCCC'),
                                                    Type.Literal('ServiceCAccountFee'),
                                                    Type.Literal('ServiceCAccountFeeMonthly'),
                                                    Type.Literal('ServiceCAccountFeeQuarterly'),
                                                    Type.Literal('ServiceCBalanceHandling'),
                                                    Type.Literal('ServiceCFixedTariff'),
                                                    Type.Literal('ServiceCBusiDepAccBreakage'),
                                                    Type.Literal('ServiceCMonitorDaily'),
                                                    Type.Literal('ServiceCManagementFee'),
                                                    Type.Literal('ServiceCMinimumMonthlyFee'),
                                                    Type.Literal('ServiceCMonitorMonthly'),
                                                    Type.Literal('ServiceCMonitorWeekly'),
                                                    Type.Literal('ServiceCSecurityFee'),
                                                    Type.Literal('ServiceCMT940AccountFirst'),
                                                    Type.Literal('ServiceCMT940AccountSubsequent'),
                                                    Type.Literal('ServiceCOther'),
                                                    Type.Literal('CounterCoinHandling'),
                                                    Type.Literal('CounterCashIn'),
                                                    Type.Literal('CounterCashInNotUs'),
                                                    Type.Literal('CounterCashOut'),
                                                    Type.Literal('CounterCashX'),
                                                    Type.Literal('CounterForeignCashMax'),
                                                    Type.Literal('CounterForeignNoteHandling'),
                                                    Type.Literal('CounterForeignCashOut'),
                                                    Type.Literal('CounterCashFeeRate'),
                                                    Type.Literal('CounterForeignCashOutTx'),
                                                    Type.Literal('CounterCounterLodgement'),
                                                    Type.Literal('CounterCashDropLodgement'),
                                                    Type.Literal('CounterNotesLodged'),
                                                    Type.Literal('CounterNotesOut'),
                                                    Type.Literal('CounterCashInOwn'),
                                                    Type.Literal('CounterPaidTrans'),
                                                    Type.Literal('CounterCashFeePercent'),
                                                  ],
                                                  { description: 'A description of the Fee type' },
                                                ),
                                                LengthPromotionalInDays: Type.Optional(
                                                  Type.Integer({
                                                    description:
                                                      'Describes the length if only a duration is given instead of a date',
                                                  }),
                                                ),
                                                Other: Type.Optional(
                                                  Type.String({
                                                    description: 'Describe other fee type',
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
                                                description: 'Fee Detail',
                                              },
                                            ),
                                            FeeSubType: Type.Union(
                                              [
                                                Type.Literal('FutureMultipleTerms'),
                                                Type.Literal('Promotional'),
                                                Type.Literal('Regular'),
                                              ],
                                              { description: 'Fee Sub Type code' },
                                            ),
                                          },
                                          {
                                            additionalProperties: false,
                                            description: 'Fee Details',
                                          },
                                        ),
                                        { minItems: 1 },
                                      ),
                                      FeeHigherTier: Type.Optional(
                                        Type.Integer({
                                          description:
                                            'Higher occurrence / range boundary e.g. For returned cheques this could be 10, which means the first 10 returned cheque fits into this range',
                                        }),
                                      ),
                                      FeeLowerTier: Type.Optional(
                                        Type.Integer({
                                          description:
                                            'Lower occurrence / range boundary e.g.. For returned cheques this could be 0, which means the first returned cheque fits into this range',
                                        }),
                                      ),
                                      LengthPromotionalInDays: Type.Optional(
                                        Type.Integer({
                                          description:
                                            'Describes the length if only a duration is given instead of a date',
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
                                    { additionalProperties: false, description: 'Fees' },
                                  ),
                                  ProductState: Type.Union(
                                    [
                                      Type.Literal('FutureMultipleTerms'),
                                      Type.Literal('Promotional'),
                                      Type.Literal('Regular'),
                                    ],
                                    {
                                      description:
                                        'Describes if the offering is promotional or a description of a future state.',
                                    },
                                  ),
                                },
                                { additionalProperties: false, description: 'Fees And Charges' },
                              ),
                              { minItems: 1 },
                            ),
                            InternationalPaymentsSupported: Type.Boolean({
                              description:
                                'Indicates that the account supports international payments',
                            }),
                            MaximumMonthlyCharge: Type.Optional(
                              Type.String({
                                pattern: '^-?\\d{1,10}\\.\\d{1,2}$',
                                description: 'The maximum Relevant Charges that could accrue',
                              }),
                            ),
                            MobileWallet: Type.Optional(
                              Type.Array(
                                Type.Union(
                                  [
                                    Type.Literal('AndroidPay'),
                                    Type.Literal('ApplePay'),
                                    Type.Literal('IssuerMobileApp'),
                                    Type.Literal('MobileBankingApp'),
                                    Type.Literal('Other'),
                                    Type.Literal('PayM'),
                                    Type.Literal('SamsungPay'),
                                    Type.Literal('VodafoneWallet'),
                                  ],
                                  {
                                    description:
                                      'Mobile wallet supported by this product. A mobile wallet being any electronic device that allows an individual to make electronic commerce transactions',
                                  },
                                ),
                                {
                                  description:
                                    'Mobile wallet supported by this product. A mobile wallet being any electronic device that allows an individual to make electronic commerce transactions',
                                },
                              ),
                            ),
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
                            Overdraft: Type.Optional(
                              Type.Array(
                                Type.Object(
                                  {
                                    DateOfChange: Type.Optional(
                                      Type.String({
                                        pattern:
                                          '^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$',
                                        description:
                                          'Date of the change if it refers to future terms',
                                      }),
                                    ),
                                    FeeChargeNegotiableIndicator: Type.Optional(
                                      Type.Union([Type.Literal('No'), Type.Literal('Yes')], {
                                        description: 'Fee Charge negotiable Indicator',
                                      }),
                                    ),
                                    FeesAndCharges: Type.Optional(
                                      Type.Array(
                                        Type.Object(
                                          {
                                            FeeChargeAmount: Type.Optional(
                                              Type.String({
                                                pattern: '^-?\\d{1,10}\\.\\d{1,2}$',
                                                description: 'Charge applied to tier',
                                              }),
                                            ),
                                            FeeChargeApplicationFrequency: Type.Optional(
                                              Type.Union(
                                                [
                                                  Type.Literal('AcademicTerm'),
                                                  Type.Literal('Daily'),
                                                  Type.Literal('Weekly'),
                                                  Type.Literal('Monthly'),
                                                  Type.Literal('Quarterly'),
                                                  Type.Literal('Half-Yearly'),
                                                  Type.Literal('Yearly'),
                                                  Type.Literal('Overnight'),
                                                  Type.Literal('Other'),
                                                ],
                                                {
                                                  description:
                                                    'Frequency with which the rate, or amount is charged',
                                                },
                                              ),
                                            ),
                                            FeeChargeCalculationFrequency: Type.Optional(
                                              Type.Union(
                                                [
                                                  Type.Literal('AcademicTerm'),
                                                  Type.Literal('Daily'),
                                                  Type.Literal('Weekly'),
                                                  Type.Literal('Monthly'),
                                                  Type.Literal('Quarterly'),
                                                  Type.Literal('Half-Yearly'),
                                                  Type.Literal('Yearly'),
                                                  Type.Literal('Overnight'),
                                                  Type.Literal('Other'),
                                                ],
                                                {
                                                  description:
                                                    'Frequency with which the rate, or amount is calculated',
                                                },
                                              ),
                                            ),
                                            FeeChargeOtherApplicationFrequency: Type.Optional(
                                              Type.Object(
                                                {
                                                  Code: Type.Optional(
                                                    Type.String({
                                                      minLength: 4,
                                                      maxLength: 4,
                                                      description:
                                                        "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                                    }),
                                                  ),
                                                  Description: Type.Optional(
                                                    Type.String({
                                                      description:
                                                        "Description for 'Other' code set value applicable to specified attribute",
                                                    }),
                                                  ),
                                                  Name: Type.Optional(
                                                    Type.String({
                                                      minLength: 1,
                                                      maxLength: 256,
                                                      description:
                                                        "Name of 'Other' code set value applicable to specified attribute",
                                                    }),
                                                  ),
                                                },
                                                {
                                                  additionalProperties: false,
                                                  description: 'Other Code Type',
                                                },
                                              ),
                                            ),
                                            FeeChargeOtherCalculationFrequency: Type.Optional(
                                              Type.Object(
                                                {
                                                  Code: Type.Optional(
                                                    Type.String({
                                                      minLength: 4,
                                                      maxLength: 4,
                                                      description:
                                                        "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                                    }),
                                                  ),
                                                  Description: Type.Optional(
                                                    Type.String({
                                                      description:
                                                        "Description for 'Other' code set value applicable to specified attribute",
                                                    }),
                                                  ),
                                                  Name: Type.Optional(
                                                    Type.String({
                                                      minLength: 1,
                                                      maxLength: 256,
                                                      description:
                                                        "Name of 'Other' code set value applicable to specified attribute",
                                                    }),
                                                  ),
                                                },
                                                {
                                                  additionalProperties: false,
                                                  description: 'Other Code Type',
                                                },
                                              ),
                                            ),
                                            FeeChargeOtherType: Type.Optional(
                                              Type.Object(
                                                {
                                                  Code: Type.Optional(
                                                    Type.String({
                                                      minLength: 4,
                                                      maxLength: 4,
                                                      description:
                                                        "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                                    }),
                                                  ),
                                                  Description: Type.Optional(
                                                    Type.String({
                                                      description:
                                                        "Description for 'Other' code set value applicable to specified attribute",
                                                    }),
                                                  ),
                                                  Name: Type.Optional(
                                                    Type.String({
                                                      minLength: 1,
                                                      maxLength: 256,
                                                      description:
                                                        "Name of 'Other' code set value applicable to specified attribute",
                                                    }),
                                                  ),
                                                },
                                                {
                                                  additionalProperties: false,
                                                  description: 'Other Code Type',
                                                },
                                              ),
                                            ),
                                            FeeChargeRate: Type.Optional(
                                              Type.String({
                                                pattern: '^-?\\d{1,3}\\.\\d{1,4}$',
                                                description: 'Fee charge rate applied to tier',
                                              }),
                                            ),
                                            FeeChargeRateOtherType: Type.Optional(
                                              Type.Object(
                                                {
                                                  Code: Type.Optional(
                                                    Type.String({
                                                      minLength: 4,
                                                      maxLength: 4,
                                                      description:
                                                        "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                                    }),
                                                  ),
                                                  Description: Type.Optional(
                                                    Type.String({
                                                      description:
                                                        "Description for 'Other' code set value applicable to specified attribute",
                                                    }),
                                                  ),
                                                  Name: Type.Optional(
                                                    Type.String({
                                                      minLength: 1,
                                                      maxLength: 256,
                                                      description:
                                                        "Name of 'Other' code set value applicable to specified attribute",
                                                    }),
                                                  ),
                                                },
                                                {
                                                  additionalProperties: false,
                                                  description: 'Other Code Type',
                                                },
                                              ),
                                            ),
                                            FeeChargeRateType: Type.Optional(
                                              Type.Union(
                                                [
                                                  Type.Literal('Gross'),
                                                  Type.Literal('Net'),
                                                  Type.Literal('Other'),
                                                ],
                                                { description: 'Rate type other than EAR' },
                                              ),
                                            ),
                                            FeeChargeType: Type.Union(
                                              [
                                                Type.Literal('Periodic'),
                                                Type.Literal('Minimum'),
                                                Type.Literal('Maximum'),
                                                Type.Literal('Setup'),
                                                Type.Literal('Review'),
                                                Type.Literal('Renewal'),
                                                Type.Literal('MinimumSetup'),
                                                Type.Literal('MaximumSetup'),
                                                Type.Literal('Total'),
                                                Type.Literal('Item'),
                                                Type.Literal('EmergencyLending'),
                                                Type.Literal('Other'),
                                              ],
                                              { description: 'Type of fee or charge' },
                                            ),
                                          },
                                          {
                                            additionalProperties: false,
                                            description: 'Overdraft Fees Charges',
                                          },
                                        ),
                                      ),
                                    ),
                                    LengthPromotionalInDays: Type.Optional(
                                      Type.Integer({
                                        description:
                                          'Describes the length if only a duration is given instead of a date',
                                      }),
                                    ),
                                    MaximumMonthlyOverdraftCharge: Type.Optional(
                                      Type.String({
                                        pattern: '^-?\\d{1,10}\\.\\d{1,2}$',
                                        description:
                                          'Maximum Monthly Charge (MMC) for Overdraft fee and charges.',
                                      }),
                                    ),
                                    Notes: Type.Optional(
                                      Type.String({ description: 'Notes on the overdraft' }),
                                    ),
                                    OverdraftProductState: Type.Optional(
                                      Type.Union(
                                        [
                                          Type.Literal('FutureMultipleTerms'),
                                          Type.Literal('Promotional'),
                                          Type.Literal('Regular'),
                                        ],
                                        {
                                          description:
                                            'Describes if the offering is promotional or a description of a future state.',
                                        },
                                      ),
                                    ),
                                    OverdraftTierBandSet: Type.Optional(
                                      Type.Array(
                                        Type.Object(
                                          {
                                            ArrangementOtherType: Type.Optional(
                                              Type.Object(
                                                {
                                                  Code: Type.Optional(
                                                    Type.String({
                                                      minLength: 4,
                                                      maxLength: 4,
                                                      description:
                                                        "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                                    }),
                                                  ),
                                                  Description: Type.Optional(
                                                    Type.String({
                                                      description:
                                                        "Description for 'Other' code set value applicable to specified attribute",
                                                    }),
                                                  ),
                                                  Name: Type.Optional(
                                                    Type.String({
                                                      minLength: 1,
                                                      maxLength: 256,
                                                      description:
                                                        "Name of 'Other' code set value applicable to specified attribute",
                                                    }),
                                                  ),
                                                },
                                                {
                                                  additionalProperties: false,
                                                  description: 'Other Code Type',
                                                },
                                              ),
                                            ),
                                            ArrangementType: Type.Union(
                                              [
                                                Type.Literal('Unarranged'),
                                                Type.Literal('Arranged'),
                                                Type.Literal('Other'),
                                              ],
                                              {
                                                description:
                                                  'Defines the arrangement of the overdraft',
                                              },
                                            ),
                                            BufferAmount: Type.Optional(
                                              Type.String({
                                                pattern: '^-?\\d{1,10}\\.\\d{1,2}$',
                                                description:
                                                  'Amount on overdraft that is prearranged',
                                              }),
                                            ),
                                            CMADefinedIndicator: Type.Boolean({
                                              description:
                                                'describes that the tiers and bands are set by the CMA order, as opposed to be set by the banks',
                                            }),
                                            EAR: Type.Optional(
                                              Type.String({
                                                pattern: '^-?\\d{1,3}\\.\\d{1,4}$',
                                                description: 'EAR of the Overdraft Set',
                                              }),
                                            ),
                                            FeesAndCharges: Type.Optional(
                                              Type.Array(
                                                Type.Object(
                                                  {
                                                    FeeChargeAmount: Type.Optional(
                                                      Type.String({
                                                        pattern: '^-?\\d{1,10}\\.\\d{1,2}$',
                                                        description: 'Charge applied to tier',
                                                      }),
                                                    ),
                                                    FeeChargeApplicationFrequency: Type.Optional(
                                                      Type.Union(
                                                        [
                                                          Type.Literal('AcademicTerm'),
                                                          Type.Literal('Daily'),
                                                          Type.Literal('Weekly'),
                                                          Type.Literal('Monthly'),
                                                          Type.Literal('Quarterly'),
                                                          Type.Literal('Half-Yearly'),
                                                          Type.Literal('Yearly'),
                                                          Type.Literal('Overnight'),
                                                          Type.Literal('Other'),
                                                        ],
                                                        {
                                                          description:
                                                            'Frequency with which the rate, or amount is charged',
                                                        },
                                                      ),
                                                    ),
                                                    FeeChargeCalculationFrequency: Type.Optional(
                                                      Type.Union(
                                                        [
                                                          Type.Literal('AcademicTerm'),
                                                          Type.Literal('Daily'),
                                                          Type.Literal('Weekly'),
                                                          Type.Literal('Monthly'),
                                                          Type.Literal('Quarterly'),
                                                          Type.Literal('Half-Yearly'),
                                                          Type.Literal('Yearly'),
                                                          Type.Literal('Overnight'),
                                                          Type.Literal('Other'),
                                                        ],
                                                        {
                                                          description:
                                                            'Frequency with which the rate, or amount is calculated',
                                                        },
                                                      ),
                                                    ),
                                                    FeeChargeOtherApplicationFrequency:
                                                      Type.Optional(
                                                        Type.Object(
                                                          {
                                                            Code: Type.Optional(
                                                              Type.String({
                                                                minLength: 4,
                                                                maxLength: 4,
                                                                description:
                                                                  "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                                              }),
                                                            ),
                                                            Description: Type.Optional(
                                                              Type.String({
                                                                description:
                                                                  "Description for 'Other' code set value applicable to specified attribute",
                                                              }),
                                                            ),
                                                            Name: Type.Optional(
                                                              Type.String({
                                                                minLength: 1,
                                                                maxLength: 256,
                                                                description:
                                                                  "Name of 'Other' code set value applicable to specified attribute",
                                                              }),
                                                            ),
                                                          },
                                                          {
                                                            additionalProperties: false,
                                                            description: 'Other Code Type',
                                                          },
                                                        ),
                                                      ),
                                                    FeeChargeOtherCalculationFrequency:
                                                      Type.Optional(
                                                        Type.Object(
                                                          {
                                                            Code: Type.Optional(
                                                              Type.String({
                                                                minLength: 4,
                                                                maxLength: 4,
                                                                description:
                                                                  "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                                              }),
                                                            ),
                                                            Description: Type.Optional(
                                                              Type.String({
                                                                description:
                                                                  "Description for 'Other' code set value applicable to specified attribute",
                                                              }),
                                                            ),
                                                            Name: Type.Optional(
                                                              Type.String({
                                                                minLength: 1,
                                                                maxLength: 256,
                                                                description:
                                                                  "Name of 'Other' code set value applicable to specified attribute",
                                                              }),
                                                            ),
                                                          },
                                                          {
                                                            additionalProperties: false,
                                                            description: 'Other Code Type',
                                                          },
                                                        ),
                                                      ),
                                                    FeeChargeOtherType: Type.Optional(
                                                      Type.Object(
                                                        {
                                                          Code: Type.Optional(
                                                            Type.String({
                                                              minLength: 4,
                                                              maxLength: 4,
                                                              description:
                                                                "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                                            }),
                                                          ),
                                                          Description: Type.Optional(
                                                            Type.String({
                                                              description:
                                                                "Description for 'Other' code set value applicable to specified attribute",
                                                            }),
                                                          ),
                                                          Name: Type.Optional(
                                                            Type.String({
                                                              minLength: 1,
                                                              maxLength: 256,
                                                              description:
                                                                "Name of 'Other' code set value applicable to specified attribute",
                                                            }),
                                                          ),
                                                        },
                                                        {
                                                          additionalProperties: false,
                                                          description: 'Other Code Type',
                                                        },
                                                      ),
                                                    ),
                                                    FeeChargeRate: Type.Optional(
                                                      Type.String({
                                                        pattern: '^-?\\d{1,3}\\.\\d{1,4}$',
                                                        description:
                                                          'Fee charge rate applied to tier',
                                                      }),
                                                    ),
                                                    FeeChargeRateOtherType: Type.Optional(
                                                      Type.Object(
                                                        {
                                                          Code: Type.Optional(
                                                            Type.String({
                                                              minLength: 4,
                                                              maxLength: 4,
                                                              description:
                                                                "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                                            }),
                                                          ),
                                                          Description: Type.Optional(
                                                            Type.String({
                                                              description:
                                                                "Description for 'Other' code set value applicable to specified attribute",
                                                            }),
                                                          ),
                                                          Name: Type.Optional(
                                                            Type.String({
                                                              minLength: 1,
                                                              maxLength: 256,
                                                              description:
                                                                "Name of 'Other' code set value applicable to specified attribute",
                                                            }),
                                                          ),
                                                        },
                                                        {
                                                          additionalProperties: false,
                                                          description: 'Other Code Type',
                                                        },
                                                      ),
                                                    ),
                                                    FeeChargeRateType: Type.Optional(
                                                      Type.Union(
                                                        [
                                                          Type.Literal('Gross'),
                                                          Type.Literal('Net'),
                                                          Type.Literal('Other'),
                                                        ],
                                                        { description: 'Rate type other than EAR' },
                                                      ),
                                                    ),
                                                    FeeChargeType: Type.Union(
                                                      [
                                                        Type.Literal('Periodic'),
                                                        Type.Literal('Minimum'),
                                                        Type.Literal('Maximum'),
                                                        Type.Literal('Setup'),
                                                        Type.Literal('Review'),
                                                        Type.Literal('Renewal'),
                                                        Type.Literal('MinimumSetup'),
                                                        Type.Literal('MaximumSetup'),
                                                        Type.Literal('Total'),
                                                        Type.Literal('Item'),
                                                        Type.Literal('EmergencyLending'),
                                                        Type.Literal('Other'),
                                                      ],
                                                      { description: 'Type of fee or charge' },
                                                    ),
                                                  },
                                                  {
                                                    additionalProperties: false,
                                                    description: 'Overdraft Fees Charges',
                                                  },
                                                ),
                                                { description: 'Type of fee or charge' },
                                              ),
                                            ),
                                            Notes: Type.Optional(
                                              Type.String({
                                                description: 'Notes on the Overdraft',
                                              }),
                                            ),
                                            OverdraftTierBand: Type.Optional(
                                              Type.Array(
                                                Type.Object(
                                                  {
                                                    EAR: Type.Optional(
                                                      Type.String({
                                                        pattern: '^-?\\d{1,3}\\.\\d{1,4}$',
                                                        description: 'EAR of the Tier',
                                                      }),
                                                    ),
                                                    FeesAndCharges: Type.Optional(
                                                      Type.Array(
                                                        Type.Object(
                                                          {
                                                            FeeChargeAmount: Type.Optional(
                                                              Type.String({
                                                                pattern: '^-?\\d{1,10}\\.\\d{1,2}$',
                                                                description:
                                                                  'Charge applied to tier',
                                                              }),
                                                            ),
                                                            FeeChargeApplicationFrequency:
                                                              Type.Optional(
                                                                Type.Union(
                                                                  [
                                                                    Type.Literal('AcademicTerm'),
                                                                    Type.Literal('Daily'),
                                                                    Type.Literal('Weekly'),
                                                                    Type.Literal('Monthly'),
                                                                    Type.Literal('Quarterly'),
                                                                    Type.Literal('Half-Yearly'),
                                                                    Type.Literal('Yearly'),
                                                                    Type.Literal('Overnight'),
                                                                    Type.Literal('Other'),
                                                                  ],
                                                                  {
                                                                    description:
                                                                      'Frequency with which the rate, or amount is charged',
                                                                  },
                                                                ),
                                                              ),
                                                            FeeChargeCalculationFrequency:
                                                              Type.Optional(
                                                                Type.Union(
                                                                  [
                                                                    Type.Literal('AcademicTerm'),
                                                                    Type.Literal('Daily'),
                                                                    Type.Literal('Weekly'),
                                                                    Type.Literal('Monthly'),
                                                                    Type.Literal('Quarterly'),
                                                                    Type.Literal('Half-Yearly'),
                                                                    Type.Literal('Yearly'),
                                                                    Type.Literal('Overnight'),
                                                                    Type.Literal('Other'),
                                                                  ],
                                                                  {
                                                                    description:
                                                                      'Frequency with which the rate, or amount is calculated',
                                                                  },
                                                                ),
                                                              ),
                                                            FeeChargeOtherApplicationFrequency:
                                                              Type.Optional(
                                                                Type.Object(
                                                                  {
                                                                    Code: Type.Optional(
                                                                      Type.String({
                                                                        minLength: 4,
                                                                        maxLength: 4,
                                                                        description:
                                                                          "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                                                      }),
                                                                    ),
                                                                    Description: Type.Optional(
                                                                      Type.String({
                                                                        description:
                                                                          "Description for 'Other' code set value applicable to specified attribute",
                                                                      }),
                                                                    ),
                                                                    Name: Type.Optional(
                                                                      Type.String({
                                                                        minLength: 1,
                                                                        maxLength: 256,
                                                                        description:
                                                                          "Name of 'Other' code set value applicable to specified attribute",
                                                                      }),
                                                                    ),
                                                                  },
                                                                  {
                                                                    additionalProperties: false,
                                                                    description: 'Other Code Type',
                                                                  },
                                                                ),
                                                              ),
                                                            FeeChargeOtherCalculationFrequency:
                                                              Type.Optional(
                                                                Type.Object(
                                                                  {
                                                                    Code: Type.Optional(
                                                                      Type.String({
                                                                        minLength: 4,
                                                                        maxLength: 4,
                                                                        description:
                                                                          "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                                                      }),
                                                                    ),
                                                                    Description: Type.Optional(
                                                                      Type.String({
                                                                        description:
                                                                          "Description for 'Other' code set value applicable to specified attribute",
                                                                      }),
                                                                    ),
                                                                    Name: Type.Optional(
                                                                      Type.String({
                                                                        minLength: 1,
                                                                        maxLength: 256,
                                                                        description:
                                                                          "Name of 'Other' code set value applicable to specified attribute",
                                                                      }),
                                                                    ),
                                                                  },
                                                                  {
                                                                    additionalProperties: false,
                                                                    description: 'Other Code Type',
                                                                  },
                                                                ),
                                                              ),
                                                            FeeChargeOtherType: Type.Optional(
                                                              Type.Object(
                                                                {
                                                                  Code: Type.Optional(
                                                                    Type.String({
                                                                      minLength: 4,
                                                                      maxLength: 4,
                                                                      description:
                                                                        "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                                                    }),
                                                                  ),
                                                                  Description: Type.Optional(
                                                                    Type.String({
                                                                      description:
                                                                        "Description for 'Other' code set value applicable to specified attribute",
                                                                    }),
                                                                  ),
                                                                  Name: Type.Optional(
                                                                    Type.String({
                                                                      minLength: 1,
                                                                      maxLength: 256,
                                                                      description:
                                                                        "Name of 'Other' code set value applicable to specified attribute",
                                                                    }),
                                                                  ),
                                                                },
                                                                {
                                                                  additionalProperties: false,
                                                                  description: 'Other Code Type',
                                                                },
                                                              ),
                                                            ),
                                                            FeeChargeRate: Type.Optional(
                                                              Type.String({
                                                                pattern: '^-?\\d{1,3}\\.\\d{1,4}$',
                                                                description:
                                                                  'Fee charge rate applied to tier',
                                                              }),
                                                            ),
                                                            FeeChargeRateOtherType: Type.Optional(
                                                              Type.Object(
                                                                {
                                                                  Code: Type.Optional(
                                                                    Type.String({
                                                                      minLength: 4,
                                                                      maxLength: 4,
                                                                      description:
                                                                        "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                                                    }),
                                                                  ),
                                                                  Description: Type.Optional(
                                                                    Type.String({
                                                                      description:
                                                                        "Description for 'Other' code set value applicable to specified attribute",
                                                                    }),
                                                                  ),
                                                                  Name: Type.Optional(
                                                                    Type.String({
                                                                      minLength: 1,
                                                                      maxLength: 256,
                                                                      description:
                                                                        "Name of 'Other' code set value applicable to specified attribute",
                                                                    }),
                                                                  ),
                                                                },
                                                                {
                                                                  additionalProperties: false,
                                                                  description: 'Other Code Type',
                                                                },
                                                              ),
                                                            ),
                                                            FeeChargeRateType: Type.Optional(
                                                              Type.Union(
                                                                [
                                                                  Type.Literal('Gross'),
                                                                  Type.Literal('Net'),
                                                                  Type.Literal('Other'),
                                                                ],
                                                                {
                                                                  description:
                                                                    'Rate type other than EAR',
                                                                },
                                                              ),
                                                            ),
                                                            FeeChargeType: Type.Union(
                                                              [
                                                                Type.Literal('Periodic'),
                                                                Type.Literal('Minimum'),
                                                                Type.Literal('Maximum'),
                                                                Type.Literal('Setup'),
                                                                Type.Literal('Review'),
                                                                Type.Literal('Renewal'),
                                                                Type.Literal('MinimumSetup'),
                                                                Type.Literal('MaximumSetup'),
                                                                Type.Literal('Total'),
                                                                Type.Literal('Item'),
                                                                Type.Literal('EmergencyLending'),
                                                                Type.Literal('Other'),
                                                              ],
                                                              {
                                                                description:
                                                                  'Type of fee or charge',
                                                              },
                                                            ),
                                                          },
                                                          {
                                                            additionalProperties: false,
                                                            description: 'Overdraft Fees Charges',
                                                          },
                                                        ),
                                                        { uniqueItems: true },
                                                      ),
                                                    ),
                                                    Notes: Type.Optional(
                                                      Type.String({
                                                        description: 'Notes on the Overdraft',
                                                      }),
                                                    ),
                                                    TierBandIdentification: Type.Optional(
                                                      Type.String({
                                                        description:
                                                          'Identification of the tier or band',
                                                      }),
                                                    ),
                                                    TierValueMaximum: Type.String({
                                                      minLength: 1,
                                                      maxLength: 15,
                                                      description: 'Maximum value of the tier',
                                                    }),
                                                    TierValueMinimum: Type.String({
                                                      pattern: '^-?\\d{1,10}\\.\\d{1,2}$',
                                                      description: 'Minimum value of the tier',
                                                    }),
                                                  },
                                                  {
                                                    additionalProperties: false,
                                                    description: 'Tiers',
                                                  },
                                                ),
                                              ),
                                            ),
                                            TierBandSetIdentification: Type.Optional(
                                              Type.String({
                                                description:
                                                  'Identification of the set of tiers or bands',
                                              }),
                                            ),
                                          },
                                          {
                                            additionalProperties: false,
                                            description: 'Tier Bandset',
                                          },
                                        ),
                                        { description: 'Overdraft Tier Band Set' },
                                      ),
                                    ),
                                    OverdraftType: Type.Optional(
                                      Type.Union(
                                        [Type.Literal('Committed'), Type.Literal('OnDemand')],
                                        {
                                          description:
                                            'Defines if the overdraft facility is committed ',
                                        },
                                      ),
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
                                    Term: Type.Optional(
                                      Type.String({
                                        description:
                                          'The duration of the overdraft, if it is non permanent',
                                      }),
                                    ),
                                  },
                                  { additionalProperties: false, description: 'Overdraft' },
                                ),
                              ),
                            ),
                            OverdraftOffered: Type.Boolean({
                              description:
                                'Indicates whether an overdraft offered for this account',
                            }),
                            ProductDescription: Type.String({
                              description:
                                'Description of the product provided by the parent organisation',
                            }),
                            ProductIdentifier: Type.String({
                              description:
                                'Identifier within the parent organisation for the product. Must be unique in the organisation',
                            }),
                            ProductName: Type.Optional(
                              Type.String({
                                description:
                                  'The name of the product used for marketing purposes from a customer perspective. i.e. what the customer would recognise',
                              }),
                            ),
                            ProductSegment: Type.Array(
                              Type.Union(
                                [
                                  Type.Literal('Basic'),
                                  Type.Literal('Business'),
                                  Type.Literal('General'),
                                  Type.Literal('Graduate'),
                                  Type.Literal('International'),
                                  Type.Literal('Packaged'),
                                  Type.Literal('Personal'),
                                  Type.Literal('Premium'),
                                  Type.Literal('Reward'),
                                  Type.Literal('SME'),
                                  Type.Literal('Student'),
                                  Type.Literal('YoungAdult'),
                                  Type.Literal('Youth'),
                                ],
                                {
                                  description:
                                    'Marketing or industry segment that the product is designed for',
                                },
                              ),
                              { minItems: 1 },
                            ),
                            ProductType: Type.Literal('PCA', {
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
                                'URL provided by the parent organisation which redirects to the current T&Cs',
                            }),
                          },
                          { description: 'Personal Current Account' },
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
          description: 'Successful response with a list of `Personal Current Account` data',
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
      tags: ['PCA'],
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
    '/personal-current-accounts',
    describeRoute({
      description: 'Gets header information on the current set of `Personal Current Account` data',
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
      tags: ['PCA'],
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
