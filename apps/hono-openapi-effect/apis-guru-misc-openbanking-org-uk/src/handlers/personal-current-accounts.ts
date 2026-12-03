import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'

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
                Schema.toStandardSchemaV1(
                  Schema.StructWithRest(
                    Schema.Struct({
                      data: Schema.Array(
                        Schema.Struct({
                          AccessChannels: Schema.Array(
                            Schema.Literals([
                              'ATM',
                              'Branch',
                              'BusinessCommercialCentre',
                              'CallCentre',
                              'MobileApps',
                              'MobileBanking',
                              'Online',
                              'Phone',
                              'Post',
                              'PostOffice',
                              'RelationshipManager',
                              'Text',
                            ]).annotate({ description: 'Channel' }),
                          )
                            .check(Schema.isMinLength(1))
                            .annotate({
                              description: 'Ways to interact with the bank when managing account',
                            }),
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
                                            ).annotate({ description: 'Describes the start date' }),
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
                          CAPricing: Schema.Array(
                            Schema.StructWithRest(
                              Schema.Struct({
                                CAPricingItem: Schema.StructWithRest(
                                  Schema.Struct({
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
                                    ExchangeRateAdjustment: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(/^-?\d{1,3}\.\d{1,4}$/),
                                      ).annotate({
                                        description:
                                          'The margin added, by certain card issuers, to the scheme rate in order to arrive at the exchange rate qouted as the reference exchange rate to the cardholder',
                                      }),
                                    ),
                                    LengthPromotionalInDays: Schema.optionalKey(
                                      Schema.Number.check(Schema.isInt()).annotate({
                                        description:
                                          'Describes the length if only a duration is given instead of a date',
                                      }),
                                    ),
                                    StartPromotionOrFutureTerms: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                        ),
                                      ).annotate({ description: 'Describes the start date' }),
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
                                          'DateOfChange',
                                          'ExchangeRateAdjustment',
                                          'LengthPromotionalInDays',
                                          'StartPromotionOrFutureTerms',
                                          'StopPromotionOrFutureTerms',
                                        ].includes(key),
                                      ),
                                    ),
                                  )
                                  .annotate({ description: 'Card Pricing' }),
                                ProductState: Schema.Literals([
                                  'FutureMultipleTerms',
                                  'Promotional',
                                  'Regular',
                                ]).annotate({
                                  description:
                                    'Describes if the offering is promotional or a description of a future state.',
                                }),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            )
                              .check(
                                Schema.makeFilter((input) =>
                                  Object.keys(input).every((key) =>
                                    ['CAPricingItem', 'ProductState'].includes(key),
                                  ),
                                ),
                              )
                              .annotate({ description: 'Card Price' }),
                          ).check(Schema.isMinLength(1)),
                          CardNotes: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Optional additional notes to supplement the card details',
                            }),
                          ),
                          CardType: Schema.Array(
                            Schema.Literals([
                              'BasicCard',
                              'BusinessQuickLodgeCard',
                              'Cashcard',
                              'ContactlessCashcard',
                              'ContactlessDebitMastercard',
                              'ContactlessDebitVisa',
                              'DebitMastercard',
                              'VisaDebit',
                              'DepositCard',
                              'OperatorCard',
                              'POCACard',
                            ]).annotate({ description: 'Indicates the card scheme' }),
                          )
                            .check(Schema.isMinLength(1))
                            .annotate({ description: 'Card Type available' }),
                          CardWithdrawalLimit: Schema.String.check(
                            Schema.isPattern(/^-?\d{1,10}\.\d{1,2}$/),
                          ).annotate({
                            description:
                              'The daily Limit that a customer can get via the ATM. This describes the default limit rather than the maximum',
                          }),
                          ChequeBookAvailable: Schema.Boolean.annotate({
                            description: 'Can a chequebook be issued',
                          }),
                          Contactless: Schema.Boolean.annotate({
                            description: 'Does the card issued have contactless facility',
                          }),
                          CreditInterest: Schema.StructWithRest(
                            Schema.Struct({
                              CreditCharged: Schema.Boolean.annotate({
                                description:
                                  'Is credit paid to the account. The answer will be the condition of all other fields to be filled',
                              }),
                              CreditInterestGroup: Schema.optionalKey(
                                Schema.Array(
                                  Schema.StructWithRest(
                                    Schema.Struct({
                                      CreditInterestItem: Schema.StructWithRest(
                                        Schema.Struct({
                                          CalculationFrequency: Schema.optionalKey(
                                            Schema.Literals([
                                              'Daily',
                                              'Weekly',
                                              'Monthly',
                                              'Quarterly',
                                              'Half-Yearly',
                                              'Yearly',
                                              'Overnight',
                                            ]).annotate({
                                              description:
                                                'How often is interest applied to account',
                                            }),
                                          ),
                                          CalculationMethod: Schema.optionalKey(
                                            Schema.Literals(['Banded', 'Tiered', 'Whole']).annotate(
                                              { description: 'Method for interest calculation' },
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
                                          EndDate: Schema.optionalKey(
                                            Schema.String.check(
                                              Schema.isPattern(
                                                /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                              ),
                                            ).annotate({
                                              description:
                                                'If interest is charged on a specific date range as end date (often used for promotion)',
                                            }),
                                          ),
                                          FixedInterestLength: Schema.optionalKey(
                                            Schema.Number.check(Schema.isInt()).annotate({
                                              description: 'Fixed interest length in days',
                                            }),
                                          ),
                                          InterestNotes: Schema.optionalKey(
                                            Schema.String.annotate({
                                              description:
                                                'Additional notes to supplement the interest details',
                                            }),
                                          ),
                                          InterestRateType: Schema.optionalKey(
                                            Schema.Literals(['Fixed', 'Variable']).annotate({
                                              description: 'Credit Interest Payment Rate Type',
                                            }),
                                          ),
                                          InterestTiers: Schema.optionalKey(
                                            Schema.Array(
                                              Schema.StructWithRest(
                                                Schema.Struct({
                                                  APRAERRate: Schema.optionalKey(
                                                    Schema.String.check(
                                                      Schema.isPattern(/^-?\d{1,3}\.\d{1,4}$/),
                                                    ).annotate({
                                                      description: 'AER or APR Rate for comparison',
                                                    }),
                                                  ),
                                                  DailyChargeForMaximum: Schema.optionalKey(
                                                    Schema.String.check(
                                                      Schema.isPattern(/^-?\d{1,10}\.\d{1,2}$/),
                                                    ).annotate({
                                                      description:
                                                        'Special charge on tiered overdraft',
                                                    }),
                                                  ),
                                                  DailyChargeForMinimum: Schema.optionalKey(
                                                    Schema.String.check(
                                                      Schema.isPattern(/^-?\d{1,10}\.\d{1,2}$/),
                                                    ).annotate({
                                                      description:
                                                        'Special charge on tiered overdraft',
                                                    }),
                                                  ),
                                                  InterestTier: Schema.optionalKey(
                                                    Schema.String.annotate({
                                                      description: 'Identifier for the tier',
                                                    }),
                                                  ),
                                                  Rate: Schema.optionalKey(
                                                    Schema.String.check(
                                                      Schema.isPattern(/^-?\d{1,3}\.\d{1,4}$/),
                                                    ).annotate({
                                                      description:
                                                        'Rate being paid by the bank (gross)',
                                                    }),
                                                  ),
                                                  RateComparisonType: Schema.optionalKey(
                                                    Schema.Literals([
                                                      'APR',
                                                      'AER',
                                                      'Gross',
                                                      'Net',
                                                      'RepApr',
                                                    ]).annotate({
                                                      description: 'Rate Comparison Type',
                                                    }),
                                                  ),
                                                  TierValueMaximum: Schema.optionalKey(
                                                    Schema.String.check(
                                                      Schema.makeFilter(
                                                        (input) => [...input].length >= 1,
                                                        {
                                                          expected:
                                                            'a string of at least 1 character',
                                                        },
                                                      ),
                                                      Schema.makeFilter(
                                                        (input) => [...input].length <= 15,
                                                        {
                                                          expected:
                                                            'a string of at most 15 characters',
                                                        },
                                                      ),
                                                    ).annotate({
                                                      description: 'Max Value of interst tier',
                                                    }),
                                                  ),
                                                  TierValueMinimum: Schema.optionalKey(
                                                    Schema.String.check(
                                                      Schema.isPattern(/^-?\d{1,10}\.\d{1,2}$/),
                                                    ).annotate({
                                                      description: 'Lower value of interest tier',
                                                    }),
                                                  ),
                                                }),
                                                [Schema.Record(Schema.String, Schema.Unknown)],
                                              )
                                                .check(
                                                  Schema.makeFilter((input) =>
                                                    Object.keys(input).every((key) =>
                                                      [
                                                        'APRAERRate',
                                                        'DailyChargeForMaximum',
                                                        'DailyChargeForMinimum',
                                                        'InterestTier',
                                                        'Rate',
                                                        'RateComparisonType',
                                                        'TierValueMaximum',
                                                        'TierValueMinimum',
                                                      ].includes(key),
                                                    ),
                                                  ),
                                                )
                                                .annotate({ description: 'Credit Interest Tiers' }),
                                            ),
                                          ),
                                          LengthPromotionalInDays: Schema.optionalKey(
                                            Schema.Number.check(Schema.isInt()).annotate({
                                              description:
                                                'Describes the length if only a duration is given instead of a date',
                                            }),
                                          ),
                                          PaymentMethod: Schema.optionalKey(
                                            Schema.Literals([
                                              'Compound',
                                              'PayAway',
                                              'SelfCredit',
                                              'SimpleInterest',
                                            ]).annotate({
                                              description: 'Credit Interest Payment Method Code',
                                            }),
                                          ),
                                          StartDate: Schema.optionalKey(
                                            Schema.String.check(
                                              Schema.isPattern(
                                                /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                              ),
                                            ).annotate({
                                              description:
                                                'If interest is charged on a specific date range as start date (often used for promotion)',
                                            }),
                                          ),
                                          StartPromotionOrFutureTerms: Schema.optionalKey(
                                            Schema.String.check(
                                              Schema.isPattern(
                                                /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                              ),
                                            ).annotate({ description: 'Describes the start date' }),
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
                                                'CalculationFrequency',
                                                'CalculationMethod',
                                                'DateOfChange',
                                                'EndDate',
                                                'FixedInterestLength',
                                                'InterestNotes',
                                                'InterestRateType',
                                                'InterestTiers',
                                                'LengthPromotionalInDays',
                                                'PaymentMethod',
                                                'StartDate',
                                                'StartPromotionOrFutureTerms',
                                                'StopPromotionOrFutureTerms',
                                              ].includes(key),
                                            ),
                                          ),
                                        )
                                        .annotate({ description: 'Credit Interest item' }),
                                      InterestTierSubType: Schema.optionalKey(
                                        Schema.Literals([
                                          'FutureMultipleTerms',
                                          'Promotional',
                                          'Regular',
                                        ]).annotate({
                                          description:
                                            'Describes if the offering is promotional, regular or a description of a future state',
                                        }),
                                      ),
                                    }),
                                    [Schema.Record(Schema.String, Schema.Unknown)],
                                  )
                                    .check(
                                      Schema.makeFilter((input) =>
                                        Object.keys(input).every((key) =>
                                          ['CreditInterestItem', 'InterestTierSubType'].includes(
                                            key,
                                          ),
                                        ),
                                      ),
                                    )
                                    .annotate({ description: 'Credit Interest Group' }),
                                ),
                              ),
                            }),
                            [Schema.Record(Schema.String, Schema.Unknown)],
                          )
                            .check(
                              Schema.makeFilter((input) =>
                                Object.keys(input).every((key) =>
                                  ['CreditCharged', 'CreditInterestGroup'].includes(key),
                                ),
                              ),
                            )
                            .annotate({ description: 'Credit Interest' }),
                          CreditScoringPartOfAccountOpeningForGettingAnAccount:
                            Schema.Boolean.annotate({
                              description:
                                'Indicates whether a credit check performed on an inquiry to open an account is submitted',
                            }),
                          CreditScoringPartOfAccountOpeningForIDVerification: Schema.optionalKey(
                            Schema.Boolean.annotate({
                              description:
                                'Indicates whether a credit check is used to check the address of a potential new account holder',
                            }),
                          ),
                          CreditScoringPartOfAccountOpeningIDVerificationIsAHardOrSoftCreditScore:
                            Schema.optionalKey(
                              Schema.Array(
                                Schema.Literals(['Hard', 'Soft']).annotate({
                                  description: 'Indicates the type of scoring',
                                }),
                              ),
                            ),
                          CreditScoringPartOfAccountOpeningIDVerificationText: Schema.optionalKey(
                            Schema.Array(Schema.String).annotate({
                              description: 'Details on the specific credit scoring',
                            }),
                          ),
                          CreditScoringPartOfAccountOpeningIsAHardOrSoftCreditScore:
                            Schema.optionalKey(
                              Schema.Array(
                                Schema.Literals(['Hard', 'Soft']).annotate({
                                  description: 'Indicates the type of scoring',
                                }),
                              ).annotate({ description: 'Describes the type of credit scoring' }),
                            ),
                          CreditScoringPartOfAccountOpeningText: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Details on the specific credit scoring',
                            }),
                          ),
                          Currency: Schema.Array(
                            Schema.String.check(Schema.isPattern(/[A-Z]{3}/)).annotate({
                              description: 'Active or Historic Currency Code',
                            }),
                          )
                            .check(Schema.isMinLength(1))
                            .annotate({
                              description: 'Currency of the Account. Default to GBP at present',
                            }),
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
                                  description: 'Maximum age, in years, allowed to hold the account',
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
                                  description: 'Minimum age, in years, required to hold an account',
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
                                ).annotate({ description: 'Minimum Amount to be held on account' }),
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
                          Feature: Schema.optionalKey(
                            Schema.Array(
                              Schema.Struct({
                                DateOfChange: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isPattern(
                                      /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                    ),
                                  ).annotate({
                                    description: 'Date of the change if it refers to future terms',
                                  }),
                                ),
                                ExistingFeature: Schema.Boolean.annotate({
                                  description: 'Indicates whether the account has any feature',
                                }),
                                FeatureDetails: Schema.optionalKey(
                                  Schema.Array(
                                    Schema.Struct({
                                      CriteriaType: Schema.optionalKey(
                                        Schema.String.annotate({
                                          description:
                                            'Criteria that is required in order to be eligible for the feature',
                                        }),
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
                                      FeatureDescription: Schema.optionalKey(
                                        Schema.String.annotate({
                                          description: 'A textual explanation of what the feature',
                                        }),
                                      ),
                                      FeatureName: Schema.optionalKey(
                                        Schema.String.annotate({
                                          description: 'The name of the feature',
                                        }),
                                      ),
                                      FeatureSubType: Schema.optionalKey(
                                        Schema.Literals([
                                          'FutureMultipleTerms',
                                          'Promotional',
                                          'Regular',
                                        ]).annotate({ description: '' }),
                                      ),
                                      FeatureType: Schema.optionalKey(
                                        Schema.String.annotate({
                                          description:
                                            'Type that represents the nature of the feature',
                                        }),
                                      ),
                                      FeatureValue: Schema.optionalKey(
                                        Schema.String.annotate({
                                          description:
                                            'The value or values permissible for a specific feature for an individual product representing a product characteristic',
                                        }),
                                      ),
                                      LengthPromotionalInDays: Schema.optionalKey(
                                        Schema.Number.check(Schema.isInt()).annotate({
                                          description:
                                            'Describes the length if only a duration is given instead of a date',
                                        }),
                                      ),
                                      StartPromotionOrFutureTerms: Schema.optionalKey(
                                        Schema.String.check(
                                          Schema.isPattern(
                                            /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                          ),
                                        ).annotate({ description: 'Describes the start date' }),
                                      ),
                                      StopPromotionOrFutureTerms: Schema.optionalKey(
                                        Schema.String.check(
                                          Schema.isPattern(
                                            /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                          ),
                                        ).annotate({ description: 'Describes the end date' }),
                                      ),
                                    }).annotate({ description: 'Feature Details' }),
                                  ).annotate({ description: 'Feature details' }),
                                ),
                                LengthPromotionalInDays: Schema.optionalKey(
                                  Schema.Number.check(Schema.isInt()).annotate({
                                    description:
                                      'Describes the length if only a duration is given instead of a date',
                                  }),
                                ),
                                ProductState: Schema.optionalKey(
                                  Schema.Literals([
                                    'FutureMultipleTerms',
                                    'Promotional',
                                    'Regular',
                                  ]).annotate({
                                    description:
                                      'Describes if the offering is promotional or a description of a future state.',
                                  }),
                                ),
                                StartPromotionOrFutureTerms: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isPattern(
                                      /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                    ),
                                  ).annotate({ description: 'Describes the start date' }),
                                ),
                                StopPromotionOrFutureTerms: Schema.optionalKey(
                                  Schema.String.check(
                                    Schema.isPattern(
                                      /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                    ),
                                  ).annotate({ description: 'Describes the end date' }),
                                ),
                              }).annotate({ description: 'Account Features' }),
                            ),
                          ),
                          FeesAndCharges: Schema.Array(
                            Schema.StructWithRest(
                              Schema.Struct({
                                Fees: Schema.StructWithRest(
                                  Schema.Struct({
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
                                    FeeDetails: Schema.Array(
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          FeeDetail: Schema.StructWithRest(
                                            Schema.Struct({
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
                                              FeeSubDetails: Schema.StructWithRest(
                                                Schema.Struct({
                                                  FeeAmount: Schema.optionalKey(
                                                    Schema.String.check(
                                                      Schema.isPattern(/^-?\d{1,10}\.\d{1,2}$/),
                                                    ).annotate({ description: 'Fee in GBP' }),
                                                  ),
                                                  FeeFrequency: Schema.Literals([
                                                    'AcademicTerm',
                                                    'AccountClosing',
                                                    'AccountOpening',
                                                    'AtTimeOfLoanRepayment',
                                                    'ChargingPeriod',
                                                    'Daily',
                                                    'EveryFiveBusinessDays',
                                                    'Item',
                                                    'Monthly',
                                                    'OnAccountAnniversary',
                                                    'PerHour',
                                                    'PerOccurrence',
                                                    'PerSheet',
                                                    'PerTransactionAmount',
                                                    'PerTransactionPercentage',
                                                    'Quarterly',
                                                    'SixMonthly',
                                                    'StartOfLoan',
                                                    'StatementMonthly',
                                                    'Weekly',
                                                    'Yearly',
                                                  ]).annotate({
                                                    description: 'Triggering frequency of the fee',
                                                  }),
                                                  FeeHigherTier: Schema.optionalKey(
                                                    Schema.Number.check(Schema.isInt()).annotate({
                                                      description:
                                                        'Higher occurrence / range boundary e.g. For returned cheques this could be 10, which means the first 10 returned cheque fits into this range',
                                                    }),
                                                  ),
                                                  FeeLowerTier: Schema.optionalKey(
                                                    Schema.Number.check(Schema.isInt()).annotate({
                                                      description:
                                                        'Lower occurrence / range boundary e.g. For returned cheques this could be 0, which means the first returned cheque fits into this range',
                                                    }),
                                                  ),
                                                  FeeMax: Schema.optionalKey(
                                                    Schema.String.check(
                                                      Schema.isPattern(/^-?\d{1,10}\.\d{1,2}$/),
                                                    ).annotate({ description: 'Fee in GBP' }),
                                                  ),
                                                  FeeMin: Schema.optionalKey(
                                                    Schema.String.check(
                                                      Schema.isPattern(/^-?\d{1,10}\.\d{1,2}$/),
                                                    ).annotate({ description: 'Fee in GBP' }),
                                                  ),
                                                  FeeRate: Schema.optionalKey(
                                                    Schema.String.check(
                                                      Schema.isPattern(/^-?\d{1,3}\.\d{1,4}$/),
                                                    ).annotate({ description: '% Rate' }),
                                                  ),
                                                  FeesAndChargesNotes: Schema.optionalKey(
                                                    Schema.String.annotate({
                                                      description:
                                                        'Supplementary information for fees and charges',
                                                    }),
                                                  ),
                                                  Negotiable: Schema.Boolean.annotate({
                                                    description:
                                                      'Indicates that this Fee Rate or Fee Amount is negotiable based on risk or other factor',
                                                  }),
                                                  RepresentativeRate: Schema.optionalKey(
                                                    Schema.String.check(
                                                      Schema.isPattern(/^-?\d{1,3}\.\d{1,4}$/),
                                                    ).annotate({
                                                      description: 'Representative Rate',
                                                    }),
                                                  ),
                                                }),
                                                [Schema.Record(Schema.String, Schema.Unknown)],
                                              )
                                                .check(
                                                  Schema.makeFilter((input) =>
                                                    Object.keys(input).every((key) =>
                                                      [
                                                        'FeeAmount',
                                                        'FeeFrequency',
                                                        'FeeHigherTier',
                                                        'FeeLowerTier',
                                                        'FeeMax',
                                                        'FeeMin',
                                                        'FeeRate',
                                                        'FeesAndChargesNotes',
                                                        'Negotiable',
                                                        'RepresentativeRate',
                                                      ].includes(key),
                                                    ),
                                                  ),
                                                )
                                                .annotate({ description: 'Fee Sub Details' }),
                                              FeeType: Schema.Literals([
                                                'Other',
                                                'ATMDonation',
                                                'ATMDeposATMPaidIn',
                                                'ReportCertBalance',
                                                'ATMAbroadConVisaCredit',
                                                'ATMAbroadConVisaDebit',
                                                'ATMCardnetEnvIn',
                                                'ATMCashGroupATMCreditCard',
                                                'ATMCashNonGroupATMCredittcard',
                                                'ATMCashGroupATMDebitCard',
                                                'ATMCashNonGroupATMDebitcard',
                                                'ATMConGroupATM',
                                                'ATMAbroad',
                                                'ATMForeignCashDebCard',
                                                'ATMAbroadGoldVisaDebit',
                                                'ATMSpainCashCard',
                                                'ATMSpainDebitCard',
                                                'ATMSpainConversionDebitCard',
                                                'ATMSpainConversionCashCard',
                                                'ATMNonSterlingWithdrawal',
                                                'ATMAbroadVisaCredit',
                                                'ATMAbroadVisaDebit',
                                                'ATMAbroadConVisaGoldDebit',
                                                'ATMWidthdrawCash',
                                                'BACSOnLineAncilliary',
                                                'BACSBatch',
                                                'BACSOnLineFile',
                                                'BACSFileItem',
                                                'BACSOnLineSetup ',
                                                'BACSItem',
                                                'BACSItemInterbranch',
                                                'BACSBulkBatch',
                                                'BACSOnLineOverlimit',
                                                'BACSOnLinePayment',
                                                'BACSRecallItem',
                                                'BACSOnLineService',
                                                'BACSBulkInternet',
                                                'BACSTELDirDebSmartCard',
                                                'BACSTELDirDebWebInit',
                                                'BACSTELirDebWebInit',
                                                'BACSTELDirDebOverlimit',
                                                'BACSTELDirDebPayment',
                                                'BACSTELDirDebService',
                                                'BACSTELDirDebAncilliary',
                                                'BACSDirectItemProfile',
                                                'BACSTELAncilliary',
                                                'BACSTELSmartCard',
                                                'BACSTELFile',
                                                'BACSTELSetup ',
                                                'BACSTELOverlimit',
                                                'BACSTELPayment',
                                                'BACSTELService',
                                                'CHAPSOutBranch',
                                                'CHAPSCancellation',
                                                'CHAPSOutOnlineDepositAcc',
                                                'CHAPSIn',
                                                'CHAPSOutInterBank',
                                                'CHAPSInterBank',
                                                'CHAPSOutPost',
                                                'CHAPSOutInterBranch',
                                                'CHAPSOut',
                                                'CHAPSOutOnline',
                                                'CHAPSandForeignPay',
                                                'CHAPSOutManual',
                                                'CardCardReplacement',
                                                'DraftsCounter',
                                                'DraftsBankers',
                                                'DraftsIntlPayableAbroad',
                                                'DraftsLostStolen',
                                                'CardPersonalisedCard',
                                                'DraftsIntlStoppedCancelled',
                                                'EuroChqXLess',
                                                'EuroChqXPlus',
                                                'FPSOutFutureDated',
                                                'FPSOutImmediate',
                                                'FPSOut',
                                                'FPSOutOwn',
                                                'FPSInBranch',
                                                'FPSUKPayUrgent',
                                                'LegalArticlesReport',
                                                'LegalSealing',
                                                'LegalBondAndGuarantee',
                                                'LegalCourtOrder',
                                                'LegalCoSearch',
                                                'LegalDepositAssignment',
                                                'LegalGuaranteePrep',
                                                'LegalLifePolicyPrepCo',
                                                'LegalLifePolicyPrepPersonal',
                                                'LegalPriorityPariPassu',
                                                'LegalSubordinationAgreement',
                                                'DirDebDirectDebitAdmin',
                                                'DirDebDirectDebitCancel',
                                                'IntlPayBIBForeignLimit',
                                                'IntlPayCreditTransCust',
                                                'IntlPayCreditTransNonCust',
                                                'IntlPayUrgentPaymentForeign',
                                                'IntlPayExpressMoneyMover',
                                                'IntlPayEEAPayUrgent',
                                                'IntlPayIrishPayUrgent',
                                                'IntlPayEEAPay',
                                                'IntlPayForeignIn1CPlus',
                                                'IntlPayForeignPaymentInUKAcc',
                                                'IntlPayForeignCharge',
                                                'IntlPayForeignCancellation',
                                                'IntlPayForeignStandardEUEuroBIC',
                                                'IntlPayFXFeeRate',
                                                'IntlPayForeignInternet',
                                                'IntlPayForeign',
                                                'IntlPayForeignInbound',
                                                'IntlPayFXPaymentOut',
                                                'IntlPayForeignInSub1C',
                                                'IntlPayFXRate',
                                                'IntlPayForeignStandardEUEuroNoBIC',
                                                'IntlPayFXPaymentOutIR',
                                                'IntlPayFXFee',
                                                'IntlPayPurchaseNonSterling',
                                                'IntlPayPostPaymentForeign',
                                                'IntlPayPurchaseRateNonSterling',
                                                'IntlPayPaymentTracing',
                                                'IntlPayStandardMoneyMover',
                                                'IntlPayMT101Transaction',
                                                'IntlPayTransNonSterling',
                                                'IntlPayTransRateNonSterling',
                                                'IntlPayForeignUrgentEUEuroBIC',
                                                'IntlPayForeignUrgentEUEuroNoBIC',
                                                'IntlPayUrgentPaymentGroup',
                                                'IntlPayUrgentPaymentUK',
                                                'IntlPayUSAPayUrgent',
                                                'IntlPayCurrencyPurchase',
                                                'IntlPayWorldpayPayment',
                                                'IntlPayCurrencyWithdraw',
                                                'InvPayBankDetailsWrong',
                                                'InvPayForeignBCNR',
                                                'InvPayForeignRecall',
                                                'InvGeneralInq',
                                                'InvOldInstruction',
                                                'InvPayPaymentRecall',
                                                'InvPayReturnDebitXVLess',
                                                'InvPayReturnDebitXVPlus',
                                                'InvPayStopPayment',
                                                'InvPayStandingOrdUnpaid',
                                                'SafeKeepAccess',
                                                'SafeKeepDeedMedium',
                                                'SafeKeepingEnvelope',
                                                'SafeKeepingInspection',
                                                'SafeKeepingLargeItem',
                                                'SafeKeepMultipleItems',
                                                'SafeKeepingParcel',
                                                'SafeKeepDeedSmall',
                                                'SafeKeepOneItem',
                                                'SafeKeepSafeCustody',
                                                'LoanArrangementFeePC',
                                                'LoanArrangement',
                                                'LoanEarlyRepayment',
                                                'LoanLatePayment',
                                                'LoanSMEUnsecuredLoan',
                                                'LoanTieredArrangement',
                                                'NightSafeNightSafeBankOpen',
                                                'NightSafeCreditSub5K',
                                                'NightSafeNightSafe',
                                                'NightSafeNightSafePaidIn',
                                                'OverdraftAnnualReview',
                                                'OverdraftTempOverdraft',
                                                'OverdraftUnauthorisedBorrowing',
                                                'POPostOfficeCounterCredit',
                                                'POPostOfficeCashCredit',
                                                'POPostOfficeCashOut',
                                                'POPostOfficeWithdrawal',
                                                'ChqBookTheftLossAllStopped',
                                                'ChqIssuedCurrencyAcc',
                                                'ChqCopy',
                                                'ChqDraft',
                                                'ChqIn',
                                                'ChqDraftSterling',
                                                'ChqOutIssued',
                                                'ChqSpecialChqPresentation',
                                                'ChqCounterCheque',
                                                'ChqChequeswithStatement',
                                                'ChqStopped',
                                                'ChqTrans',
                                                'ChqDraftFX',
                                                'ChqForeignCourier',
                                                'ChqForeignNegTenThou',
                                                'ChqForeignNegHundred',
                                                'ChequeForeignBankDivi',
                                                'ChqForeignNegFiftyThou',
                                                'ChqPensionCheque',
                                                'ChequeForeignOtherDivi',
                                                'ChqForeignNegFiveThou',
                                                'ChqForeignNegMax',
                                                'ChqForeignGBPMMDPlus',
                                                'ChqGiftCheque',
                                                'ChqCounterLodgement',
                                                'ChqCashDropLodgement',
                                                'ChqChequePhotocopy',
                                                'ChqPostOfficeCredit',
                                                'ChqPostOfficeChequeCollected',
                                                'ChqChequeRetrieval',
                                                'ChqReconcilliationPerTrans',
                                                'ChqSpecialPresentationCount',
                                                'ChqSpecialPresentationPTT',
                                                'ChqUnpaidCharge',
                                                'ChqUnpaidTransIn',
                                                'ChqUnpaidTransOut',
                                                'ChqUnpaidCheque',
                                                'ReportAuditLetter',
                                                'ReportFAXAdviceAdditional',
                                                'ReportTelAdviceAdditional',
                                                'ReportCreditHistory',
                                                'ReportCertInterestDuplicate',
                                                'ReportCertInterest',
                                                'ReportCreditHistoryAdditionalInYear',
                                                'ReportForeignStatusEnqElec',
                                                'ReportForeignStatusEnq',
                                                'ReportCashBackorInterestAnal',
                                                'ReportStatementChqDaily',
                                                'ReportStatementChqFortnightly',
                                                'ReportStatementChqMonthly',
                                                'ReportStatementChqWeekly',
                                                'ReportStatementAndDiviChq',
                                                'ReportReference',
                                                'ReportReferralItem',
                                                'ReportStatementByATM',
                                                'ReportStatementByBranch',
                                                'ReportStatementCopyRegular',
                                                'ReportStatusEnquiry',
                                                'ReportStatementFrequent',
                                                'ReportStatementMonthly',
                                                'ReportStatementCopy1',
                                                'ReportStatementToBranch',
                                                'ReportSMSTextMiniStatementorAlert',
                                                'ReportStatementFortnightly',
                                                'ReportSMSTextMiniStatementWoM',
                                                'ReportSMSTextAlertBalance',
                                                'ReportSMSTextAlert',
                                                'ReportTaxCert',
                                                'ReportWeeklyStatement',
                                                'ReportTextMessageBanking',
                                                'SEPACancellation',
                                                'SEPABranch',
                                                'SEPACredit',
                                                'SEPADirectDebit',
                                                'SEPAIn',
                                                'SEPAEuro',
                                                'SEPAOut',
                                                'SEPAUnpaid',
                                                'SEPAWinbitsAnnual Service',
                                                'SEPAWinbitsTransaction',
                                                'TransBillPaymentBranch',
                                                'TransBillCollect',
                                                'TransTelephoneBillPayment',
                                                'TransBankPayment',
                                                'TransBillPaymentTelephone',
                                                'TransCorrespondentBankFee',
                                                'TransCreditTransferUKDifferent',
                                                'TransCreditTransferUKSame',
                                                'TransCredit',
                                                'TransCreditTransfer',
                                                'TransBranchCredit',
                                                'TransDebit',
                                                'TransDebCardDeb',
                                                'TransUKDirDeb',
                                                'TransManualDeb',
                                                'TransBuyForeignWithGBP',
                                                'TransGoodValueReq',
                                                'TransSWIFTOutUKForeign',
                                                'TransInconpleteInstruction',
                                                'TransManualEntries',
                                                'TransManualTrans',
                                                'TransNonSterling',
                                                'TransPOSSaleForeign',
                                                'TransPriPaymentPost',
                                                'TransPOSSaleUK',
                                                'TransReturnPayment',
                                                'TransReconciliationPerTrans',
                                                'TransStandingOrdAdmin',
                                                'TransStandingOrd',
                                                'TransStandingOrdManPay',
                                                'TransTravellersChqOtherBank',
                                                'TransTelBusiPriPaymentForeignToUKAcc',
                                                'TransTeleItem',
                                                'TransTelBusiPriPaymentToGrpAcc',
                                                'TransTravellersChqRate',
                                                'TransTransferExGroup',
                                                'TransUnauthorisedPaidTrans',
                                                'TransUrgentPaymentPostal',
                                                'TransUnpaidTrans',
                                                'TransTelBusiPriPaymentToNonGrpAcc',
                                                'TransSWIFTOutNonEEASterling',
                                                'AutoAutoCredit',
                                                'AutoAutomatedEntries',
                                                'AutoAutoCreditPhoneInet',
                                                'AutoAutomatedTrans',
                                                'AutoDebitCardCommercial',
                                                'AutoFPSAutoCredit',
                                                'VisaConvertAbroadForeign',
                                                'VisaBureauDeChange',
                                                'VisaTravellersChqorCurrency',
                                                'OnlineInternetBillPayment',
                                                'OnlineBusinessOnlineEuroPayment',
                                                'OnlineBusinessOnlineUrgentEuroPayment',
                                                'OnlineBusinessOnlineForeignPayment',
                                                'OnlineInterbankTransfer',
                                                'OnlineInterbankPerTransfer',
                                                'OnlineInterbranchTransfer',
                                                'OnlineInterbranchPerTransfer',
                                                'OnlineSubscriptionMonthly',
                                                'OnlineBankingPayment',
                                                'OnlineBankingSubscription',
                                                'OnlinePOSSale',
                                                'OnlinePersonalCustAncillarys',
                                                'OnlinePersonalCustService',
                                                'OnlinePersonalCustOverlimits',
                                                'OnlineReplacementCardReader',
                                                'OnlinePersonalCustSetUp',
                                                'OnlinePersonalCustTransaction',
                                                'OnlinePaymentinGBPtoUK',
                                                'OnlineUrgentPayment',
                                                'OnlinePaymentinUSDtoUS',
                                                'OnlineBulkDirectDebSterling',
                                                'ForeignChqSent',
                                                'ForeignChqSelf',
                                                'ForeignChqEncashment',
                                                'ForeignFXInwardsCust',
                                                'ForeignFXTransfersROI',
                                                'ForeignFXForwardTrans',
                                                'ForeignFXTransfersBOI',
                                                'ForeignExMaintenance',
                                                'ForeignFXInwardsNonCust',
                                                'ForeignFXOutwards',
                                                'ForeignPurchase',
                                                'ForeignStatusRep',
                                                'ForeignChqDraft',
                                                'ForeignChqCLess',
                                                'ForeignChqMLess',
                                                'ForeignChqOther',
                                                'ForeignChqMPlus',
                                                'ForeignChqCCC',
                                                'ServiceCAccountFee',
                                                'ServiceCAccountFeeMonthly',
                                                'ServiceCAccountFeeQuarterly',
                                                'ServiceCBalanceHandling',
                                                'ServiceCFixedTariff',
                                                'ServiceCBusiDepAccBreakage',
                                                'ServiceCMonitorDaily',
                                                'ServiceCManagementFee',
                                                'ServiceCMinimumMonthlyFee',
                                                'ServiceCMonitorMonthly',
                                                'ServiceCMonitorWeekly',
                                                'ServiceCSecurityFee',
                                                'ServiceCMT940AccountFirst',
                                                'ServiceCMT940AccountSubsequent',
                                                'ServiceCOther',
                                                'CounterCoinHandling',
                                                'CounterCashIn',
                                                'CounterCashInNotUs',
                                                'CounterCashOut',
                                                'CounterCashX',
                                                'CounterForeignCashMax',
                                                'CounterForeignNoteHandling',
                                                'CounterForeignCashOut',
                                                'CounterCashFeeRate',
                                                'CounterForeignCashOutTx',
                                                'CounterCounterLodgement',
                                                'CounterCashDropLodgement',
                                                'CounterNotesLodged',
                                                'CounterNotesOut',
                                                'CounterCashInOwn',
                                                'CounterPaidTrans',
                                                'CounterCashFeePercent',
                                              ]).annotate({
                                                description: 'A description of the Fee type',
                                              }),
                                              LengthPromotionalInDays: Schema.optionalKey(
                                                Schema.Number.check(Schema.isInt()).annotate({
                                                  description:
                                                    'Describes the length if only a duration is given instead of a date',
                                                }),
                                              ),
                                              Other: Schema.optionalKey(
                                                Schema.String.annotate({
                                                  description: 'Describe other fee type',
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
                                                ).annotate({
                                                  description: 'Describes the end date',
                                                }),
                                              ),
                                            }),
                                            [Schema.Record(Schema.String, Schema.Unknown)],
                                          )
                                            .check(
                                              Schema.makeFilter((input) =>
                                                Object.keys(input).every((key) =>
                                                  [
                                                    'DateOfChange',
                                                    'FeeSubDetails',
                                                    'FeeType',
                                                    'LengthPromotionalInDays',
                                                    'Other',
                                                    'StartPromotionOrFutureTerms',
                                                    'StopPromotionOrFutureTerms',
                                                  ].includes(key),
                                                ),
                                              ),
                                            )
                                            .annotate({ description: 'Fee Detail' }),
                                          FeeSubType: Schema.Literals([
                                            'FutureMultipleTerms',
                                            'Promotional',
                                            'Regular',
                                          ]).annotate({ description: 'Fee Sub Type code' }),
                                        }),
                                        [Schema.Record(Schema.String, Schema.Unknown)],
                                      )
                                        .check(
                                          Schema.makeFilter((input) =>
                                            Object.keys(input).every((key) =>
                                              ['FeeDetail', 'FeeSubType'].includes(key),
                                            ),
                                          ),
                                        )
                                        .annotate({ description: 'Fee Details' }),
                                    ).check(Schema.isMinLength(1)),
                                    FeeHigherTier: Schema.optionalKey(
                                      Schema.Number.check(Schema.isInt()).annotate({
                                        description:
                                          'Higher occurrence / range boundary e.g. For returned cheques this could be 10, which means the first 10 returned cheque fits into this range',
                                      }),
                                    ),
                                    FeeLowerTier: Schema.optionalKey(
                                      Schema.Number.check(Schema.isInt()).annotate({
                                        description:
                                          'Lower occurrence / range boundary e.g.. For returned cheques this could be 0, which means the first returned cheque fits into this range',
                                      }),
                                    ),
                                    LengthPromotionalInDays: Schema.optionalKey(
                                      Schema.Number.check(Schema.isInt()).annotate({
                                        description:
                                          'Describes the length if only a duration is given instead of a date',
                                      }),
                                    ),
                                    StartPromotionOrFutureTerms: Schema.optionalKey(
                                      Schema.String.check(
                                        Schema.isPattern(
                                          /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                        ),
                                      ).annotate({ description: 'Describes the start date' }),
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
                                          'DateOfChange',
                                          'FeeDetails',
                                          'FeeHigherTier',
                                          'FeeLowerTier',
                                          'LengthPromotionalInDays',
                                          'StartPromotionOrFutureTerms',
                                          'StopPromotionOrFutureTerms',
                                        ].includes(key),
                                      ),
                                    ),
                                  )
                                  .annotate({ description: 'Fees' }),
                                ProductState: Schema.Literals([
                                  'FutureMultipleTerms',
                                  'Promotional',
                                  'Regular',
                                ]).annotate({
                                  description:
                                    'Describes if the offering is promotional or a description of a future state.',
                                }),
                              }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            )
                              .check(
                                Schema.makeFilter((input) =>
                                  Object.keys(input).every((key) =>
                                    ['Fees', 'ProductState'].includes(key),
                                  ),
                                ),
                              )
                              .annotate({ description: 'Fees And Charges' }),
                          ).check(Schema.isMinLength(1)),
                          InternationalPaymentsSupported: Schema.Boolean.annotate({
                            description:
                              'Indicates that the account supports international payments',
                          }),
                          MaximumMonthlyCharge: Schema.optionalKey(
                            Schema.String.check(Schema.isPattern(/^-?\d{1,10}\.\d{1,2}$/)).annotate(
                              { description: 'The maximum Relevant Charges that could accrue' },
                            ),
                          ),
                          MobileWallet: Schema.optionalKey(
                            Schema.Array(
                              Schema.Literals([
                                'AndroidPay',
                                'ApplePay',
                                'IssuerMobileApp',
                                'MobileBankingApp',
                                'Other',
                                'PayM',
                                'SamsungPay',
                                'VodafoneWallet',
                              ]).annotate({
                                description:
                                  'Mobile wallet supported by this product. A mobile wallet being any electronic device that allows an individual to make electronic commerce transactions',
                              }),
                            ).annotate({
                              description:
                                'Mobile wallet supported by this product. A mobile wallet being any electronic device that allows an individual to make electronic commerce transactions',
                            }),
                          ),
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
                                      Schema.isPattern(/[A-Z]{6}[A-Z2-9][A-NP-Z0-9]([A-Z0-9]{3})?/),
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
                                      ).annotate({ description: 'Legal Name of the organisation' }),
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
                          Overdraft: Schema.optionalKey(
                            Schema.Array(
                              Schema.StructWithRest(
                                Schema.Struct({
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
                                  FeeChargeNegotiableIndicator: Schema.optionalKey(
                                    Schema.Literals(['No', 'Yes']).annotate({
                                      description: 'Fee Charge negotiable Indicator',
                                    }),
                                  ),
                                  FeesAndCharges: Schema.optionalKey(
                                    Schema.Array(
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          FeeChargeAmount: Schema.optionalKey(
                                            Schema.String.check(
                                              Schema.isPattern(/^-?\d{1,10}\.\d{1,2}$/),
                                            ).annotate({ description: 'Charge applied to tier' }),
                                          ),
                                          FeeChargeApplicationFrequency: Schema.optionalKey(
                                            Schema.Literals([
                                              'AcademicTerm',
                                              'Daily',
                                              'Weekly',
                                              'Monthly',
                                              'Quarterly',
                                              'Half-Yearly',
                                              'Yearly',
                                              'Overnight',
                                              'Other',
                                            ]).annotate({
                                              description:
                                                'Frequency with which the rate, or amount is charged',
                                            }),
                                          ),
                                          FeeChargeCalculationFrequency: Schema.optionalKey(
                                            Schema.Literals([
                                              'AcademicTerm',
                                              'Daily',
                                              'Weekly',
                                              'Monthly',
                                              'Quarterly',
                                              'Half-Yearly',
                                              'Yearly',
                                              'Overnight',
                                              'Other',
                                            ]).annotate({
                                              description:
                                                'Frequency with which the rate, or amount is calculated',
                                            }),
                                          ),
                                          FeeChargeOtherApplicationFrequency: Schema.optionalKey(
                                            Schema.StructWithRest(
                                              Schema.Struct({
                                                Code: Schema.optionalKey(
                                                  Schema.String.check(
                                                    Schema.makeFilter(
                                                      (input) => [...input].length === 4,
                                                      { expected: 'a string of 4 characters' },
                                                    ),
                                                  ).annotate({
                                                    description:
                                                      "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                                  }),
                                                ),
                                                Description: Schema.optionalKey(
                                                  Schema.String.annotate({
                                                    description:
                                                      "Description for 'Other' code set value applicable to specified attribute",
                                                  }),
                                                ),
                                                Name: Schema.optionalKey(
                                                  Schema.String.check(
                                                    Schema.makeFilter(
                                                      (input) => [...input].length >= 1,
                                                      {
                                                        expected:
                                                          'a string of at least 1 character',
                                                      },
                                                    ),
                                                    Schema.makeFilter(
                                                      (input) => [...input].length <= 256,
                                                      {
                                                        expected:
                                                          'a string of at most 256 characters',
                                                      },
                                                    ),
                                                  ).annotate({
                                                    description:
                                                      "Name of 'Other' code set value applicable to specified attribute",
                                                  }),
                                                ),
                                              }),
                                              [Schema.Record(Schema.String, Schema.Unknown)],
                                            )
                                              .check(
                                                Schema.makeFilter((input) =>
                                                  Object.keys(input).every((key) =>
                                                    ['Code', 'Description', 'Name'].includes(key),
                                                  ),
                                                ),
                                              )
                                              .annotate({ description: 'Other Code Type' }),
                                          ),
                                          FeeChargeOtherCalculationFrequency: Schema.optionalKey(
                                            Schema.StructWithRest(
                                              Schema.Struct({
                                                Code: Schema.optionalKey(
                                                  Schema.String.check(
                                                    Schema.makeFilter(
                                                      (input) => [...input].length === 4,
                                                      { expected: 'a string of 4 characters' },
                                                    ),
                                                  ).annotate({
                                                    description:
                                                      "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                                  }),
                                                ),
                                                Description: Schema.optionalKey(
                                                  Schema.String.annotate({
                                                    description:
                                                      "Description for 'Other' code set value applicable to specified attribute",
                                                  }),
                                                ),
                                                Name: Schema.optionalKey(
                                                  Schema.String.check(
                                                    Schema.makeFilter(
                                                      (input) => [...input].length >= 1,
                                                      {
                                                        expected:
                                                          'a string of at least 1 character',
                                                      },
                                                    ),
                                                    Schema.makeFilter(
                                                      (input) => [...input].length <= 256,
                                                      {
                                                        expected:
                                                          'a string of at most 256 characters',
                                                      },
                                                    ),
                                                  ).annotate({
                                                    description:
                                                      "Name of 'Other' code set value applicable to specified attribute",
                                                  }),
                                                ),
                                              }),
                                              [Schema.Record(Schema.String, Schema.Unknown)],
                                            )
                                              .check(
                                                Schema.makeFilter((input) =>
                                                  Object.keys(input).every((key) =>
                                                    ['Code', 'Description', 'Name'].includes(key),
                                                  ),
                                                ),
                                              )
                                              .annotate({ description: 'Other Code Type' }),
                                          ),
                                          FeeChargeOtherType: Schema.optionalKey(
                                            Schema.StructWithRest(
                                              Schema.Struct({
                                                Code: Schema.optionalKey(
                                                  Schema.String.check(
                                                    Schema.makeFilter(
                                                      (input) => [...input].length === 4,
                                                      { expected: 'a string of 4 characters' },
                                                    ),
                                                  ).annotate({
                                                    description:
                                                      "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                                  }),
                                                ),
                                                Description: Schema.optionalKey(
                                                  Schema.String.annotate({
                                                    description:
                                                      "Description for 'Other' code set value applicable to specified attribute",
                                                  }),
                                                ),
                                                Name: Schema.optionalKey(
                                                  Schema.String.check(
                                                    Schema.makeFilter(
                                                      (input) => [...input].length >= 1,
                                                      {
                                                        expected:
                                                          'a string of at least 1 character',
                                                      },
                                                    ),
                                                    Schema.makeFilter(
                                                      (input) => [...input].length <= 256,
                                                      {
                                                        expected:
                                                          'a string of at most 256 characters',
                                                      },
                                                    ),
                                                  ).annotate({
                                                    description:
                                                      "Name of 'Other' code set value applicable to specified attribute",
                                                  }),
                                                ),
                                              }),
                                              [Schema.Record(Schema.String, Schema.Unknown)],
                                            )
                                              .check(
                                                Schema.makeFilter((input) =>
                                                  Object.keys(input).every((key) =>
                                                    ['Code', 'Description', 'Name'].includes(key),
                                                  ),
                                                ),
                                              )
                                              .annotate({ description: 'Other Code Type' }),
                                          ),
                                          FeeChargeRate: Schema.optionalKey(
                                            Schema.String.check(
                                              Schema.isPattern(/^-?\d{1,3}\.\d{1,4}$/),
                                            ).annotate({
                                              description: 'Fee charge rate applied to tier',
                                            }),
                                          ),
                                          FeeChargeRateOtherType: Schema.optionalKey(
                                            Schema.StructWithRest(
                                              Schema.Struct({
                                                Code: Schema.optionalKey(
                                                  Schema.String.check(
                                                    Schema.makeFilter(
                                                      (input) => [...input].length === 4,
                                                      { expected: 'a string of 4 characters' },
                                                    ),
                                                  ).annotate({
                                                    description:
                                                      "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                                  }),
                                                ),
                                                Description: Schema.optionalKey(
                                                  Schema.String.annotate({
                                                    description:
                                                      "Description for 'Other' code set value applicable to specified attribute",
                                                  }),
                                                ),
                                                Name: Schema.optionalKey(
                                                  Schema.String.check(
                                                    Schema.makeFilter(
                                                      (input) => [...input].length >= 1,
                                                      {
                                                        expected:
                                                          'a string of at least 1 character',
                                                      },
                                                    ),
                                                    Schema.makeFilter(
                                                      (input) => [...input].length <= 256,
                                                      {
                                                        expected:
                                                          'a string of at most 256 characters',
                                                      },
                                                    ),
                                                  ).annotate({
                                                    description:
                                                      "Name of 'Other' code set value applicable to specified attribute",
                                                  }),
                                                ),
                                              }),
                                              [Schema.Record(Schema.String, Schema.Unknown)],
                                            )
                                              .check(
                                                Schema.makeFilter((input) =>
                                                  Object.keys(input).every((key) =>
                                                    ['Code', 'Description', 'Name'].includes(key),
                                                  ),
                                                ),
                                              )
                                              .annotate({ description: 'Other Code Type' }),
                                          ),
                                          FeeChargeRateType: Schema.optionalKey(
                                            Schema.Literals(['Gross', 'Net', 'Other']).annotate({
                                              description: 'Rate type other than EAR',
                                            }),
                                          ),
                                          FeeChargeType: Schema.Literals([
                                            'Periodic',
                                            'Minimum',
                                            'Maximum',
                                            'Setup',
                                            'Review',
                                            'Renewal',
                                            'MinimumSetup',
                                            'MaximumSetup',
                                            'Total',
                                            'Item',
                                            'EmergencyLending',
                                            'Other',
                                          ]).annotate({ description: 'Type of fee or charge' }),
                                        }),
                                        [Schema.Record(Schema.String, Schema.Unknown)],
                                      )
                                        .check(
                                          Schema.makeFilter((input) =>
                                            Object.keys(input).every((key) =>
                                              [
                                                'FeeChargeAmount',
                                                'FeeChargeApplicationFrequency',
                                                'FeeChargeCalculationFrequency',
                                                'FeeChargeOtherApplicationFrequency',
                                                'FeeChargeOtherCalculationFrequency',
                                                'FeeChargeOtherType',
                                                'FeeChargeRate',
                                                'FeeChargeRateOtherType',
                                                'FeeChargeRateType',
                                                'FeeChargeType',
                                              ].includes(key),
                                            ),
                                          ),
                                        )
                                        .annotate({ description: 'Overdraft Fees Charges' }),
                                    ),
                                  ),
                                  LengthPromotionalInDays: Schema.optionalKey(
                                    Schema.Number.check(Schema.isInt()).annotate({
                                      description:
                                        'Describes the length if only a duration is given instead of a date',
                                    }),
                                  ),
                                  MaximumMonthlyOverdraftCharge: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(/^-?\d{1,10}\.\d{1,2}$/),
                                    ).annotate({
                                      description:
                                        'Maximum Monthly Charge (MMC) for Overdraft fee and charges.',
                                    }),
                                  ),
                                  Notes: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description: 'Notes on the overdraft',
                                    }),
                                  ),
                                  OverdraftProductState: Schema.optionalKey(
                                    Schema.Literals([
                                      'FutureMultipleTerms',
                                      'Promotional',
                                      'Regular',
                                    ]).annotate({
                                      description:
                                        'Describes if the offering is promotional or a description of a future state.',
                                    }),
                                  ),
                                  OverdraftTierBandSet: Schema.optionalKey(
                                    Schema.Array(
                                      Schema.StructWithRest(
                                        Schema.Struct({
                                          ArrangementOtherType: Schema.optionalKey(
                                            Schema.StructWithRest(
                                              Schema.Struct({
                                                Code: Schema.optionalKey(
                                                  Schema.String.check(
                                                    Schema.makeFilter(
                                                      (input) => [...input].length === 4,
                                                      { expected: 'a string of 4 characters' },
                                                    ),
                                                  ).annotate({
                                                    description:
                                                      "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                                  }),
                                                ),
                                                Description: Schema.optionalKey(
                                                  Schema.String.annotate({
                                                    description:
                                                      "Description for 'Other' code set value applicable to specified attribute",
                                                  }),
                                                ),
                                                Name: Schema.optionalKey(
                                                  Schema.String.check(
                                                    Schema.makeFilter(
                                                      (input) => [...input].length >= 1,
                                                      {
                                                        expected:
                                                          'a string of at least 1 character',
                                                      },
                                                    ),
                                                    Schema.makeFilter(
                                                      (input) => [...input].length <= 256,
                                                      {
                                                        expected:
                                                          'a string of at most 256 characters',
                                                      },
                                                    ),
                                                  ).annotate({
                                                    description:
                                                      "Name of 'Other' code set value applicable to specified attribute",
                                                  }),
                                                ),
                                              }),
                                              [Schema.Record(Schema.String, Schema.Unknown)],
                                            )
                                              .check(
                                                Schema.makeFilter((input) =>
                                                  Object.keys(input).every((key) =>
                                                    ['Code', 'Description', 'Name'].includes(key),
                                                  ),
                                                ),
                                              )
                                              .annotate({ description: 'Other Code Type' }),
                                          ),
                                          ArrangementType: Schema.Literals([
                                            'Unarranged',
                                            'Arranged',
                                            'Other',
                                          ]).annotate({
                                            description: 'Defines the arrangement of the overdraft',
                                          }),
                                          BufferAmount: Schema.optionalKey(
                                            Schema.String.check(
                                              Schema.isPattern(/^-?\d{1,10}\.\d{1,2}$/),
                                            ).annotate({
                                              description:
                                                'Amount on overdraft that is prearranged',
                                            }),
                                          ),
                                          CMADefinedIndicator: Schema.Boolean.annotate({
                                            description:
                                              'describes that the tiers and bands are set by the CMA order, as opposed to be set by the banks',
                                          }),
                                          EAR: Schema.optionalKey(
                                            Schema.String.check(
                                              Schema.isPattern(/^-?\d{1,3}\.\d{1,4}$/),
                                            ).annotate({ description: 'EAR of the Overdraft Set' }),
                                          ),
                                          FeesAndCharges: Schema.optionalKey(
                                            Schema.Array(
                                              Schema.StructWithRest(
                                                Schema.Struct({
                                                  FeeChargeAmount: Schema.optionalKey(
                                                    Schema.String.check(
                                                      Schema.isPattern(/^-?\d{1,10}\.\d{1,2}$/),
                                                    ).annotate({
                                                      description: 'Charge applied to tier',
                                                    }),
                                                  ),
                                                  FeeChargeApplicationFrequency: Schema.optionalKey(
                                                    Schema.Literals([
                                                      'AcademicTerm',
                                                      'Daily',
                                                      'Weekly',
                                                      'Monthly',
                                                      'Quarterly',
                                                      'Half-Yearly',
                                                      'Yearly',
                                                      'Overnight',
                                                      'Other',
                                                    ]).annotate({
                                                      description:
                                                        'Frequency with which the rate, or amount is charged',
                                                    }),
                                                  ),
                                                  FeeChargeCalculationFrequency: Schema.optionalKey(
                                                    Schema.Literals([
                                                      'AcademicTerm',
                                                      'Daily',
                                                      'Weekly',
                                                      'Monthly',
                                                      'Quarterly',
                                                      'Half-Yearly',
                                                      'Yearly',
                                                      'Overnight',
                                                      'Other',
                                                    ]).annotate({
                                                      description:
                                                        'Frequency with which the rate, or amount is calculated',
                                                    }),
                                                  ),
                                                  FeeChargeOtherApplicationFrequency:
                                                    Schema.optionalKey(
                                                      Schema.StructWithRest(
                                                        Schema.Struct({
                                                          Code: Schema.optionalKey(
                                                            Schema.String.check(
                                                              Schema.makeFilter(
                                                                (input) => [...input].length === 4,
                                                                {
                                                                  expected:
                                                                    'a string of 4 characters',
                                                                },
                                                              ),
                                                            ).annotate({
                                                              description:
                                                                "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                                            }),
                                                          ),
                                                          Description: Schema.optionalKey(
                                                            Schema.String.annotate({
                                                              description:
                                                                "Description for 'Other' code set value applicable to specified attribute",
                                                            }),
                                                          ),
                                                          Name: Schema.optionalKey(
                                                            Schema.String.check(
                                                              Schema.makeFilter(
                                                                (input) => [...input].length >= 1,
                                                                {
                                                                  expected:
                                                                    'a string of at least 1 character',
                                                                },
                                                              ),
                                                              Schema.makeFilter(
                                                                (input) => [...input].length <= 256,
                                                                {
                                                                  expected:
                                                                    'a string of at most 256 characters',
                                                                },
                                                              ),
                                                            ).annotate({
                                                              description:
                                                                "Name of 'Other' code set value applicable to specified attribute",
                                                            }),
                                                          ),
                                                        }),
                                                        [
                                                          Schema.Record(
                                                            Schema.String,
                                                            Schema.Unknown,
                                                          ),
                                                        ],
                                                      )
                                                        .check(
                                                          Schema.makeFilter((input) =>
                                                            Object.keys(input).every((key) =>
                                                              [
                                                                'Code',
                                                                'Description',
                                                                'Name',
                                                              ].includes(key),
                                                            ),
                                                          ),
                                                        )
                                                        .annotate({
                                                          description: 'Other Code Type',
                                                        }),
                                                    ),
                                                  FeeChargeOtherCalculationFrequency:
                                                    Schema.optionalKey(
                                                      Schema.StructWithRest(
                                                        Schema.Struct({
                                                          Code: Schema.optionalKey(
                                                            Schema.String.check(
                                                              Schema.makeFilter(
                                                                (input) => [...input].length === 4,
                                                                {
                                                                  expected:
                                                                    'a string of 4 characters',
                                                                },
                                                              ),
                                                            ).annotate({
                                                              description:
                                                                "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                                            }),
                                                          ),
                                                          Description: Schema.optionalKey(
                                                            Schema.String.annotate({
                                                              description:
                                                                "Description for 'Other' code set value applicable to specified attribute",
                                                            }),
                                                          ),
                                                          Name: Schema.optionalKey(
                                                            Schema.String.check(
                                                              Schema.makeFilter(
                                                                (input) => [...input].length >= 1,
                                                                {
                                                                  expected:
                                                                    'a string of at least 1 character',
                                                                },
                                                              ),
                                                              Schema.makeFilter(
                                                                (input) => [...input].length <= 256,
                                                                {
                                                                  expected:
                                                                    'a string of at most 256 characters',
                                                                },
                                                              ),
                                                            ).annotate({
                                                              description:
                                                                "Name of 'Other' code set value applicable to specified attribute",
                                                            }),
                                                          ),
                                                        }),
                                                        [
                                                          Schema.Record(
                                                            Schema.String,
                                                            Schema.Unknown,
                                                          ),
                                                        ],
                                                      )
                                                        .check(
                                                          Schema.makeFilter((input) =>
                                                            Object.keys(input).every((key) =>
                                                              [
                                                                'Code',
                                                                'Description',
                                                                'Name',
                                                              ].includes(key),
                                                            ),
                                                          ),
                                                        )
                                                        .annotate({
                                                          description: 'Other Code Type',
                                                        }),
                                                    ),
                                                  FeeChargeOtherType: Schema.optionalKey(
                                                    Schema.StructWithRest(
                                                      Schema.Struct({
                                                        Code: Schema.optionalKey(
                                                          Schema.String.check(
                                                            Schema.makeFilter(
                                                              (input) => [...input].length === 4,
                                                              {
                                                                expected:
                                                                  'a string of 4 characters',
                                                              },
                                                            ),
                                                          ).annotate({
                                                            description:
                                                              "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                                          }),
                                                        ),
                                                        Description: Schema.optionalKey(
                                                          Schema.String.annotate({
                                                            description:
                                                              "Description for 'Other' code set value applicable to specified attribute",
                                                          }),
                                                        ),
                                                        Name: Schema.optionalKey(
                                                          Schema.String.check(
                                                            Schema.makeFilter(
                                                              (input) => [...input].length >= 1,
                                                              {
                                                                expected:
                                                                  'a string of at least 1 character',
                                                              },
                                                            ),
                                                            Schema.makeFilter(
                                                              (input) => [...input].length <= 256,
                                                              {
                                                                expected:
                                                                  'a string of at most 256 characters',
                                                              },
                                                            ),
                                                          ).annotate({
                                                            description:
                                                              "Name of 'Other' code set value applicable to specified attribute",
                                                          }),
                                                        ),
                                                      }),
                                                      [
                                                        Schema.Record(
                                                          Schema.String,
                                                          Schema.Unknown,
                                                        ),
                                                      ],
                                                    )
                                                      .check(
                                                        Schema.makeFilter((input) =>
                                                          Object.keys(input).every((key) =>
                                                            [
                                                              'Code',
                                                              'Description',
                                                              'Name',
                                                            ].includes(key),
                                                          ),
                                                        ),
                                                      )
                                                      .annotate({ description: 'Other Code Type' }),
                                                  ),
                                                  FeeChargeRate: Schema.optionalKey(
                                                    Schema.String.check(
                                                      Schema.isPattern(/^-?\d{1,3}\.\d{1,4}$/),
                                                    ).annotate({
                                                      description:
                                                        'Fee charge rate applied to tier',
                                                    }),
                                                  ),
                                                  FeeChargeRateOtherType: Schema.optionalKey(
                                                    Schema.StructWithRest(
                                                      Schema.Struct({
                                                        Code: Schema.optionalKey(
                                                          Schema.String.check(
                                                            Schema.makeFilter(
                                                              (input) => [...input].length === 4,
                                                              {
                                                                expected:
                                                                  'a string of 4 characters',
                                                              },
                                                            ),
                                                          ).annotate({
                                                            description:
                                                              "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                                          }),
                                                        ),
                                                        Description: Schema.optionalKey(
                                                          Schema.String.annotate({
                                                            description:
                                                              "Description for 'Other' code set value applicable to specified attribute",
                                                          }),
                                                        ),
                                                        Name: Schema.optionalKey(
                                                          Schema.String.check(
                                                            Schema.makeFilter(
                                                              (input) => [...input].length >= 1,
                                                              {
                                                                expected:
                                                                  'a string of at least 1 character',
                                                              },
                                                            ),
                                                            Schema.makeFilter(
                                                              (input) => [...input].length <= 256,
                                                              {
                                                                expected:
                                                                  'a string of at most 256 characters',
                                                              },
                                                            ),
                                                          ).annotate({
                                                            description:
                                                              "Name of 'Other' code set value applicable to specified attribute",
                                                          }),
                                                        ),
                                                      }),
                                                      [
                                                        Schema.Record(
                                                          Schema.String,
                                                          Schema.Unknown,
                                                        ),
                                                      ],
                                                    )
                                                      .check(
                                                        Schema.makeFilter((input) =>
                                                          Object.keys(input).every((key) =>
                                                            [
                                                              'Code',
                                                              'Description',
                                                              'Name',
                                                            ].includes(key),
                                                          ),
                                                        ),
                                                      )
                                                      .annotate({ description: 'Other Code Type' }),
                                                  ),
                                                  FeeChargeRateType: Schema.optionalKey(
                                                    Schema.Literals([
                                                      'Gross',
                                                      'Net',
                                                      'Other',
                                                    ]).annotate({
                                                      description: 'Rate type other than EAR',
                                                    }),
                                                  ),
                                                  FeeChargeType: Schema.Literals([
                                                    'Periodic',
                                                    'Minimum',
                                                    'Maximum',
                                                    'Setup',
                                                    'Review',
                                                    'Renewal',
                                                    'MinimumSetup',
                                                    'MaximumSetup',
                                                    'Total',
                                                    'Item',
                                                    'EmergencyLending',
                                                    'Other',
                                                  ]).annotate({
                                                    description: 'Type of fee or charge',
                                                  }),
                                                }),
                                                [Schema.Record(Schema.String, Schema.Unknown)],
                                              )
                                                .check(
                                                  Schema.makeFilter((input) =>
                                                    Object.keys(input).every((key) =>
                                                      [
                                                        'FeeChargeAmount',
                                                        'FeeChargeApplicationFrequency',
                                                        'FeeChargeCalculationFrequency',
                                                        'FeeChargeOtherApplicationFrequency',
                                                        'FeeChargeOtherCalculationFrequency',
                                                        'FeeChargeOtherType',
                                                        'FeeChargeRate',
                                                        'FeeChargeRateOtherType',
                                                        'FeeChargeRateType',
                                                        'FeeChargeType',
                                                      ].includes(key),
                                                    ),
                                                  ),
                                                )
                                                .annotate({
                                                  description: 'Overdraft Fees Charges',
                                                }),
                                            ).annotate({ description: 'Type of fee or charge' }),
                                          ),
                                          Notes: Schema.optionalKey(
                                            Schema.String.annotate({
                                              description: 'Notes on the Overdraft',
                                            }),
                                          ),
                                          OverdraftTierBand: Schema.optionalKey(
                                            Schema.Array(
                                              Schema.StructWithRest(
                                                Schema.Struct({
                                                  EAR: Schema.optionalKey(
                                                    Schema.String.check(
                                                      Schema.isPattern(/^-?\d{1,3}\.\d{1,4}$/),
                                                    ).annotate({ description: 'EAR of the Tier' }),
                                                  ),
                                                  FeesAndCharges: Schema.optionalKey(
                                                    Schema.Array(
                                                      Schema.StructWithRest(
                                                        Schema.Struct({
                                                          FeeChargeAmount: Schema.optionalKey(
                                                            Schema.String.check(
                                                              Schema.isPattern(
                                                                /^-?\d{1,10}\.\d{1,2}$/,
                                                              ),
                                                            ).annotate({
                                                              description: 'Charge applied to tier',
                                                            }),
                                                          ),
                                                          FeeChargeApplicationFrequency:
                                                            Schema.optionalKey(
                                                              Schema.Literals([
                                                                'AcademicTerm',
                                                                'Daily',
                                                                'Weekly',
                                                                'Monthly',
                                                                'Quarterly',
                                                                'Half-Yearly',
                                                                'Yearly',
                                                                'Overnight',
                                                                'Other',
                                                              ]).annotate({
                                                                description:
                                                                  'Frequency with which the rate, or amount is charged',
                                                              }),
                                                            ),
                                                          FeeChargeCalculationFrequency:
                                                            Schema.optionalKey(
                                                              Schema.Literals([
                                                                'AcademicTerm',
                                                                'Daily',
                                                                'Weekly',
                                                                'Monthly',
                                                                'Quarterly',
                                                                'Half-Yearly',
                                                                'Yearly',
                                                                'Overnight',
                                                                'Other',
                                                              ]).annotate({
                                                                description:
                                                                  'Frequency with which the rate, or amount is calculated',
                                                              }),
                                                            ),
                                                          FeeChargeOtherApplicationFrequency:
                                                            Schema.optionalKey(
                                                              Schema.StructWithRest(
                                                                Schema.Struct({
                                                                  Code: Schema.optionalKey(
                                                                    Schema.String.check(
                                                                      Schema.makeFilter(
                                                                        (input) =>
                                                                          [...input].length === 4,
                                                                        {
                                                                          expected:
                                                                            'a string of 4 characters',
                                                                        },
                                                                      ),
                                                                    ).annotate({
                                                                      description:
                                                                        "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                                                    }),
                                                                  ),
                                                                  Description: Schema.optionalKey(
                                                                    Schema.String.annotate({
                                                                      description:
                                                                        "Description for 'Other' code set value applicable to specified attribute",
                                                                    }),
                                                                  ),
                                                                  Name: Schema.optionalKey(
                                                                    Schema.String.check(
                                                                      Schema.makeFilter(
                                                                        (input) =>
                                                                          [...input].length >= 1,
                                                                        {
                                                                          expected:
                                                                            'a string of at least 1 character',
                                                                        },
                                                                      ),
                                                                      Schema.makeFilter(
                                                                        (input) =>
                                                                          [...input].length <= 256,
                                                                        {
                                                                          expected:
                                                                            'a string of at most 256 characters',
                                                                        },
                                                                      ),
                                                                    ).annotate({
                                                                      description:
                                                                        "Name of 'Other' code set value applicable to specified attribute",
                                                                    }),
                                                                  ),
                                                                }),
                                                                [
                                                                  Schema.Record(
                                                                    Schema.String,
                                                                    Schema.Unknown,
                                                                  ),
                                                                ],
                                                              )
                                                                .check(
                                                                  Schema.makeFilter((input) =>
                                                                    Object.keys(input).every(
                                                                      (key) =>
                                                                        [
                                                                          'Code',
                                                                          'Description',
                                                                          'Name',
                                                                        ].includes(key),
                                                                    ),
                                                                  ),
                                                                )
                                                                .annotate({
                                                                  description: 'Other Code Type',
                                                                }),
                                                            ),
                                                          FeeChargeOtherCalculationFrequency:
                                                            Schema.optionalKey(
                                                              Schema.StructWithRest(
                                                                Schema.Struct({
                                                                  Code: Schema.optionalKey(
                                                                    Schema.String.check(
                                                                      Schema.makeFilter(
                                                                        (input) =>
                                                                          [...input].length === 4,
                                                                        {
                                                                          expected:
                                                                            'a string of 4 characters',
                                                                        },
                                                                      ),
                                                                    ).annotate({
                                                                      description:
                                                                        "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                                                    }),
                                                                  ),
                                                                  Description: Schema.optionalKey(
                                                                    Schema.String.annotate({
                                                                      description:
                                                                        "Description for 'Other' code set value applicable to specified attribute",
                                                                    }),
                                                                  ),
                                                                  Name: Schema.optionalKey(
                                                                    Schema.String.check(
                                                                      Schema.makeFilter(
                                                                        (input) =>
                                                                          [...input].length >= 1,
                                                                        {
                                                                          expected:
                                                                            'a string of at least 1 character',
                                                                        },
                                                                      ),
                                                                      Schema.makeFilter(
                                                                        (input) =>
                                                                          [...input].length <= 256,
                                                                        {
                                                                          expected:
                                                                            'a string of at most 256 characters',
                                                                        },
                                                                      ),
                                                                    ).annotate({
                                                                      description:
                                                                        "Name of 'Other' code set value applicable to specified attribute",
                                                                    }),
                                                                  ),
                                                                }),
                                                                [
                                                                  Schema.Record(
                                                                    Schema.String,
                                                                    Schema.Unknown,
                                                                  ),
                                                                ],
                                                              )
                                                                .check(
                                                                  Schema.makeFilter((input) =>
                                                                    Object.keys(input).every(
                                                                      (key) =>
                                                                        [
                                                                          'Code',
                                                                          'Description',
                                                                          'Name',
                                                                        ].includes(key),
                                                                    ),
                                                                  ),
                                                                )
                                                                .annotate({
                                                                  description: 'Other Code Type',
                                                                }),
                                                            ),
                                                          FeeChargeOtherType: Schema.optionalKey(
                                                            Schema.StructWithRest(
                                                              Schema.Struct({
                                                                Code: Schema.optionalKey(
                                                                  Schema.String.check(
                                                                    Schema.makeFilter(
                                                                      (input) =>
                                                                        [...input].length === 4,
                                                                      {
                                                                        expected:
                                                                          'a string of 4 characters',
                                                                      },
                                                                    ),
                                                                  ).annotate({
                                                                    description:
                                                                      "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                                                  }),
                                                                ),
                                                                Description: Schema.optionalKey(
                                                                  Schema.String.annotate({
                                                                    description:
                                                                      "Description for 'Other' code set value applicable to specified attribute",
                                                                  }),
                                                                ),
                                                                Name: Schema.optionalKey(
                                                                  Schema.String.check(
                                                                    Schema.makeFilter(
                                                                      (input) =>
                                                                        [...input].length >= 1,
                                                                      {
                                                                        expected:
                                                                          'a string of at least 1 character',
                                                                      },
                                                                    ),
                                                                    Schema.makeFilter(
                                                                      (input) =>
                                                                        [...input].length <= 256,
                                                                      {
                                                                        expected:
                                                                          'a string of at most 256 characters',
                                                                      },
                                                                    ),
                                                                  ).annotate({
                                                                    description:
                                                                      "Name of 'Other' code set value applicable to specified attribute",
                                                                  }),
                                                                ),
                                                              }),
                                                              [
                                                                Schema.Record(
                                                                  Schema.String,
                                                                  Schema.Unknown,
                                                                ),
                                                              ],
                                                            )
                                                              .check(
                                                                Schema.makeFilter((input) =>
                                                                  Object.keys(input).every((key) =>
                                                                    [
                                                                      'Code',
                                                                      'Description',
                                                                      'Name',
                                                                    ].includes(key),
                                                                  ),
                                                                ),
                                                              )
                                                              .annotate({
                                                                description: 'Other Code Type',
                                                              }),
                                                          ),
                                                          FeeChargeRate: Schema.optionalKey(
                                                            Schema.String.check(
                                                              Schema.isPattern(
                                                                /^-?\d{1,3}\.\d{1,4}$/,
                                                              ),
                                                            ).annotate({
                                                              description:
                                                                'Fee charge rate applied to tier',
                                                            }),
                                                          ),
                                                          FeeChargeRateOtherType:
                                                            Schema.optionalKey(
                                                              Schema.StructWithRest(
                                                                Schema.Struct({
                                                                  Code: Schema.optionalKey(
                                                                    Schema.String.check(
                                                                      Schema.makeFilter(
                                                                        (input) =>
                                                                          [...input].length === 4,
                                                                        {
                                                                          expected:
                                                                            'a string of 4 characters',
                                                                        },
                                                                      ),
                                                                    ).annotate({
                                                                      description:
                                                                        "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                                                    }),
                                                                  ),
                                                                  Description: Schema.optionalKey(
                                                                    Schema.String.annotate({
                                                                      description:
                                                                        "Description for 'Other' code set value applicable to specified attribute",
                                                                    }),
                                                                  ),
                                                                  Name: Schema.optionalKey(
                                                                    Schema.String.check(
                                                                      Schema.makeFilter(
                                                                        (input) =>
                                                                          [...input].length >= 1,
                                                                        {
                                                                          expected:
                                                                            'a string of at least 1 character',
                                                                        },
                                                                      ),
                                                                      Schema.makeFilter(
                                                                        (input) =>
                                                                          [...input].length <= 256,
                                                                        {
                                                                          expected:
                                                                            'a string of at most 256 characters',
                                                                        },
                                                                      ),
                                                                    ).annotate({
                                                                      description:
                                                                        "Name of 'Other' code set value applicable to specified attribute",
                                                                    }),
                                                                  ),
                                                                }),
                                                                [
                                                                  Schema.Record(
                                                                    Schema.String,
                                                                    Schema.Unknown,
                                                                  ),
                                                                ],
                                                              )
                                                                .check(
                                                                  Schema.makeFilter((input) =>
                                                                    Object.keys(input).every(
                                                                      (key) =>
                                                                        [
                                                                          'Code',
                                                                          'Description',
                                                                          'Name',
                                                                        ].includes(key),
                                                                    ),
                                                                  ),
                                                                )
                                                                .annotate({
                                                                  description: 'Other Code Type',
                                                                }),
                                                            ),
                                                          FeeChargeRateType: Schema.optionalKey(
                                                            Schema.Literals([
                                                              'Gross',
                                                              'Net',
                                                              'Other',
                                                            ]).annotate({
                                                              description:
                                                                'Rate type other than EAR',
                                                            }),
                                                          ),
                                                          FeeChargeType: Schema.Literals([
                                                            'Periodic',
                                                            'Minimum',
                                                            'Maximum',
                                                            'Setup',
                                                            'Review',
                                                            'Renewal',
                                                            'MinimumSetup',
                                                            'MaximumSetup',
                                                            'Total',
                                                            'Item',
                                                            'EmergencyLending',
                                                            'Other',
                                                          ]).annotate({
                                                            description: 'Type of fee or charge',
                                                          }),
                                                        }),
                                                        [
                                                          Schema.Record(
                                                            Schema.String,
                                                            Schema.Unknown,
                                                          ),
                                                        ],
                                                      )
                                                        .check(
                                                          Schema.makeFilter((input) =>
                                                            Object.keys(input).every((key) =>
                                                              [
                                                                'FeeChargeAmount',
                                                                'FeeChargeApplicationFrequency',
                                                                'FeeChargeCalculationFrequency',
                                                                'FeeChargeOtherApplicationFrequency',
                                                                'FeeChargeOtherCalculationFrequency',
                                                                'FeeChargeOtherType',
                                                                'FeeChargeRate',
                                                                'FeeChargeRateOtherType',
                                                                'FeeChargeRateType',
                                                                'FeeChargeType',
                                                              ].includes(key),
                                                            ),
                                                          ),
                                                        )
                                                        .annotate({
                                                          description: 'Overdraft Fees Charges',
                                                        }),
                                                    ).check(Schema.isUnique()),
                                                  ),
                                                  Notes: Schema.optionalKey(
                                                    Schema.String.annotate({
                                                      description: 'Notes on the Overdraft',
                                                    }),
                                                  ),
                                                  TierBandIdentification: Schema.optionalKey(
                                                    Schema.String.annotate({
                                                      description:
                                                        'Identification of the tier or band',
                                                    }),
                                                  ),
                                                  TierValueMaximum: Schema.String.check(
                                                    Schema.makeFilter(
                                                      (input) => [...input].length >= 1,
                                                      {
                                                        expected:
                                                          'a string of at least 1 character',
                                                      },
                                                    ),
                                                    Schema.makeFilter(
                                                      (input) => [...input].length <= 15,
                                                      {
                                                        expected:
                                                          'a string of at most 15 characters',
                                                      },
                                                    ),
                                                  ).annotate({
                                                    description: 'Maximum value of the tier',
                                                  }),
                                                  TierValueMinimum: Schema.String.check(
                                                    Schema.isPattern(/^-?\d{1,10}\.\d{1,2}$/),
                                                  ).annotate({
                                                    description: 'Minimum value of the tier',
                                                  }),
                                                }),
                                                [Schema.Record(Schema.String, Schema.Unknown)],
                                              )
                                                .check(
                                                  Schema.makeFilter((input) =>
                                                    Object.keys(input).every((key) =>
                                                      [
                                                        'EAR',
                                                        'FeesAndCharges',
                                                        'Notes',
                                                        'TierBandIdentification',
                                                        'TierValueMaximum',
                                                        'TierValueMinimum',
                                                      ].includes(key),
                                                    ),
                                                  ),
                                                )
                                                .annotate({ description: 'Tiers' }),
                                            ),
                                          ),
                                          TierBandSetIdentification: Schema.optionalKey(
                                            Schema.String.annotate({
                                              description:
                                                'Identification of the set of tiers or bands',
                                            }),
                                          ),
                                        }),
                                        [Schema.Record(Schema.String, Schema.Unknown)],
                                      )
                                        .check(
                                          Schema.makeFilter((input) =>
                                            Object.keys(input).every((key) =>
                                              [
                                                'ArrangementOtherType',
                                                'ArrangementType',
                                                'BufferAmount',
                                                'CMADefinedIndicator',
                                                'EAR',
                                                'FeesAndCharges',
                                                'Notes',
                                                'OverdraftTierBand',
                                                'TierBandSetIdentification',
                                              ].includes(key),
                                            ),
                                          ),
                                        )
                                        .annotate({ description: 'Tier Bandset' }),
                                    ).annotate({ description: 'Overdraft Tier Band Set' }),
                                  ),
                                  OverdraftType: Schema.optionalKey(
                                    Schema.Literals(['Committed', 'OnDemand']).annotate({
                                      description:
                                        'Defines if the overdraft facility is committed ',
                                    }),
                                  ),
                                  StartPromotionOrFutureTerms: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                      ),
                                    ).annotate({ description: 'Describes the start date' }),
                                  ),
                                  StopPromotionOrFutureTerms: Schema.optionalKey(
                                    Schema.String.check(
                                      Schema.isPattern(
                                        /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                      ),
                                    ).annotate({ description: 'Describes the end date' }),
                                  ),
                                  Term: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description:
                                        'The duration of the overdraft, if it is non permanent',
                                    }),
                                  ),
                                }),
                                [Schema.Record(Schema.String, Schema.Unknown)],
                              )
                                .check(
                                  Schema.makeFilter((input) =>
                                    Object.keys(input).every((key) =>
                                      [
                                        'DateOfChange',
                                        'FeeChargeNegotiableIndicator',
                                        'FeesAndCharges',
                                        'LengthPromotionalInDays',
                                        'MaximumMonthlyOverdraftCharge',
                                        'Notes',
                                        'OverdraftProductState',
                                        'OverdraftTierBandSet',
                                        'OverdraftType',
                                        'StartPromotionOrFutureTerms',
                                        'StopPromotionOrFutureTerms',
                                        'Term',
                                      ].includes(key),
                                    ),
                                  ),
                                )
                                .annotate({ description: 'Overdraft' }),
                            ),
                          ),
                          OverdraftOffered: Schema.Boolean.annotate({
                            description: 'Indicates whether an overdraft offered for this account',
                          }),
                          ProductDescription: Schema.String.annotate({
                            description:
                              'Description of the product provided by the parent organisation',
                          }),
                          ProductIdentifier: Schema.String.annotate({
                            description:
                              'Identifier within the parent organisation for the product. Must be unique in the organisation',
                          }),
                          ProductName: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'The name of the product used for marketing purposes from a customer perspective. i.e. what the customer would recognise',
                            }),
                          ),
                          ProductSegment: Schema.Array(
                            Schema.Literals([
                              'Basic',
                              'Business',
                              'General',
                              'Graduate',
                              'International',
                              'Packaged',
                              'Personal',
                              'Premium',
                              'Reward',
                              'SME',
                              'Student',
                              'YoungAdult',
                              'Youth',
                            ]).annotate({
                              description:
                                'Marketing or industry segment that the product is designed for',
                            }),
                          ).check(Schema.isMinLength(1)),
                          ProductType: Schema.Literal('PCA').annotate({
                            description: 'Descriptive code for the product category',
                          }),
                          ProductURL: Schema.Array(
                            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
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
                                'URL provided by the parent organisation which redirects to the current T&Cs',
                            }),
                        }).annotate({ description: 'Personal Current Account' }),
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
      tags: ['PCA'],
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
    '/personal-current-accounts',
    describeRoute({
      description: 'Gets header information on the current set of `Personal Current Account` data',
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
      tags: ['PCA'],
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
