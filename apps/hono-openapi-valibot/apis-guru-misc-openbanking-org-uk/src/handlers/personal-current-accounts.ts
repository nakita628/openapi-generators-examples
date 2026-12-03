import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.strictObject({
                  data: v.array(
                    v.pipe(
                      v.object({
                        AccessChannels: v.pipe(
                          v.pipe(
                            v.array(
                              v.pipe(
                                v.picklist([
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
                                ]),
                                v.description('Channel'),
                              ),
                            ),
                            v.minLength(1),
                          ),
                          v.description('Ways to interact with the bank when managing account'),
                        ),
                        Benefits: v.pipe(
                          v.strictObject({
                            Benefit: v.pipe(
                              v.boolean(),
                              v.description('Describe  one or more benefits if they exist'),
                            ),
                            BenefitGroup: v.optional(
                              v.array(
                                v.pipe(
                                  v.strictObject({
                                    BenefitItem: v.pipe(
                                      v.partial(
                                        v.strictObject({
                                          BenefitDetail: v.array(
                                            v.pipe(
                                              v.partial(
                                                v.strictObject({
                                                  BenefitDescription: v.pipe(
                                                    v.string(),
                                                    v.description(
                                                      'A textual explanation of what the benefit is',
                                                    ),
                                                  ),
                                                  BenefitID: v.pipe(
                                                    v.string(),
                                                    v.description(
                                                      'Unique benefit identifier per organisation',
                                                    ),
                                                  ),
                                                  BenefitName: v.pipe(
                                                    v.string(),
                                                    v.description('The name of the benefit'),
                                                  ),
                                                  BenefitType: v.pipe(
                                                    v.string(),
                                                    v.description(
                                                      'Type that represents the nature of the benefit',
                                                    ),
                                                  ),
                                                  BenefitValue: v.pipe(
                                                    v.string(),
                                                    v.description(
                                                      'The value or values permissible for a specific benefit for an individual product representing a product characteristic',
                                                    ),
                                                  ),
                                                  Counter: v.pipe(
                                                    v.pipe(v.number(), v.integer()),
                                                    v.description(
                                                      'Counter for the criteria (e.g. number of DD)',
                                                    ),
                                                  ),
                                                  CriteriaType: v.array(
                                                    v.pipe(
                                                      v.picklist([
                                                        'CashDeposit',
                                                        'Deposit',
                                                        'DirectDebit',
                                                        'InitialDeposit',
                                                        'InternetLogon',
                                                        'MobileLogon',
                                                        'RegularDeposit',
                                                      ]),
                                                      v.description(
                                                        'Criteria that is required in order to be eligible for the Benefit',
                                                      ),
                                                    ),
                                                  ),
                                                  DefaultToAccounts: v.pipe(
                                                    v.boolean(),
                                                    v.description(
                                                      'Is the benefit part of the default account',
                                                    ),
                                                  ),
                                                  MaximumCriteria: v.pipe(
                                                    v.pipe(
                                                      v.string(),
                                                      v.regex(/^-?\d{1,10}\.\d{1,2}$/),
                                                    ),
                                                    v.description(
                                                      'Maximum amount for the criteria',
                                                    ),
                                                  ),
                                                  MinimumCriteria: v.pipe(
                                                    v.pipe(
                                                      v.string(),
                                                      v.regex(/^-?\d{1,10}\.\d{1,2}$/),
                                                    ),
                                                    v.description(
                                                      'Minimum amount for the criteria',
                                                    ),
                                                  ),
                                                  PromotionEndDate: v.pipe(
                                                    v.pipe(
                                                      v.string(),
                                                      v.regex(
                                                        /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                                      ),
                                                    ),
                                                    v.description(
                                                      'If the benefit is temporal the end date is when the benefit is no longer applicable',
                                                    ),
                                                  ),
                                                  PromotionStartDate: v.pipe(
                                                    v.pipe(
                                                      v.string(),
                                                      v.regex(
                                                        /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                                      ),
                                                    ),
                                                    v.description(
                                                      'If the benefit is temporal the start date is when the benefit comes into effect',
                                                    ),
                                                  ),
                                                }),
                                              ),
                                              v.description('Benefit detail'),
                                            ),
                                          ),
                                          DateOfChange: v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                              ),
                                            ),
                                            v.description(
                                              'Date of the change if it refers to future terms',
                                            ),
                                          ),
                                          LengthPromotionalInDays: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description(
                                              'Describes the length if only a duration is given instead of a date in days',
                                            ),
                                          ),
                                          StartPromotionOrFutureTerms: v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                              ),
                                            ),
                                            v.description('Describes the start date'),
                                          ),
                                          StopPromotionOrFutureTerms: v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                              ),
                                            ),
                                            v.description('Describes the end date'),
                                          ),
                                        }),
                                      ),
                                      v.description('Benefit Item'),
                                    ),
                                    BenefitSubType: v.optional(
                                      v.pipe(
                                        v.picklist([
                                          'FutureMultipleTerms',
                                          'Promotional',
                                          'Regular',
                                        ]),
                                        v.description('Benefit Subtype Code'),
                                      ),
                                    ),
                                  }),
                                  v.description('Benefit Interest Group'),
                                ),
                              ),
                            ),
                          }),
                          v.description('Benefit'),
                        ),
                        CAPricing: v.pipe(
                          v.array(
                            v.pipe(
                              v.strictObject({
                                CAPricingItem: v.pipe(
                                  v.partial(
                                    v.strictObject({
                                      DateOfChange: v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                          ),
                                        ),
                                        v.description(
                                          'Date of the change if it refers to future terms',
                                        ),
                                      ),
                                      ExchangeRateAdjustment: v.pipe(
                                        v.pipe(v.string(), v.regex(/^-?\d{1,3}\.\d{1,4}$/)),
                                        v.description(
                                          'The margin added, by certain card issuers, to the scheme rate in order to arrive at the exchange rate qouted as the reference exchange rate to the cardholder',
                                        ),
                                      ),
                                      LengthPromotionalInDays: v.pipe(
                                        v.pipe(v.number(), v.integer()),
                                        v.description(
                                          'Describes the length if only a duration is given instead of a date',
                                        ),
                                      ),
                                      StartPromotionOrFutureTerms: v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                          ),
                                        ),
                                        v.description('Describes the start date'),
                                      ),
                                      StopPromotionOrFutureTerms: v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                          ),
                                        ),
                                        v.description('Describes the end date'),
                                      ),
                                    }),
                                  ),
                                  v.description('Card Pricing'),
                                ),
                                ProductState: v.pipe(
                                  v.picklist(['FutureMultipleTerms', 'Promotional', 'Regular']),
                                  v.description(
                                    'Describes if the offering is promotional or a description of a future state.',
                                  ),
                                ),
                              }),
                              v.description('Card Price'),
                            ),
                          ),
                          v.minLength(1),
                        ),
                        CardNotes: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              'Optional additional notes to supplement the card details',
                            ),
                          ),
                        ),
                        CardType: v.pipe(
                          v.pipe(
                            v.array(
                              v.pipe(
                                v.picklist([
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
                                ]),
                                v.description('Indicates the card scheme'),
                              ),
                            ),
                            v.minLength(1),
                          ),
                          v.description('Card Type available'),
                        ),
                        CardWithdrawalLimit: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d{1,10}\.\d{1,2}$/)),
                          v.description(
                            'The daily Limit that a customer can get via the ATM. This describes the default limit rather than the maximum',
                          ),
                        ),
                        ChequeBookAvailable: v.pipe(
                          v.boolean(),
                          v.description('Can a chequebook be issued'),
                        ),
                        Contactless: v.pipe(
                          v.boolean(),
                          v.description('Does the card issued have contactless facility'),
                        ),
                        CreditInterest: v.pipe(
                          v.strictObject({
                            CreditCharged: v.pipe(
                              v.boolean(),
                              v.description(
                                'Is credit paid to the account. The answer will be the condition of all other fields to be filled',
                              ),
                            ),
                            CreditInterestGroup: v.optional(
                              v.array(
                                v.pipe(
                                  v.strictObject({
                                    CreditInterestItem: v.pipe(
                                      v.partial(
                                        v.strictObject({
                                          CalculationFrequency: v.pipe(
                                            v.picklist([
                                              'Daily',
                                              'Weekly',
                                              'Monthly',
                                              'Quarterly',
                                              'Half-Yearly',
                                              'Yearly',
                                              'Overnight',
                                            ]),
                                            v.description(
                                              'How often is interest applied to account',
                                            ),
                                          ),
                                          CalculationMethod: v.pipe(
                                            v.picklist(['Banded', 'Tiered', 'Whole']),
                                            v.description('Method for interest calculation'),
                                          ),
                                          DateOfChange: v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                              ),
                                            ),
                                            v.description(
                                              'Date of the change if it refers to future terms',
                                            ),
                                          ),
                                          EndDate: v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                              ),
                                            ),
                                            v.description(
                                              'If interest is charged on a specific date range as end date (often used for promotion)',
                                            ),
                                          ),
                                          FixedInterestLength: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description('Fixed interest length in days'),
                                          ),
                                          InterestNotes: v.pipe(
                                            v.string(),
                                            v.description(
                                              'Additional notes to supplement the interest details',
                                            ),
                                          ),
                                          InterestRateType: v.pipe(
                                            v.picklist(['Fixed', 'Variable']),
                                            v.description('Credit Interest Payment Rate Type'),
                                          ),
                                          InterestTiers: v.array(
                                            v.pipe(
                                              v.partial(
                                                v.strictObject({
                                                  APRAERRate: v.pipe(
                                                    v.pipe(
                                                      v.string(),
                                                      v.regex(/^-?\d{1,3}\.\d{1,4}$/),
                                                    ),
                                                    v.description('AER or APR Rate for comparison'),
                                                  ),
                                                  DailyChargeForMaximum: v.pipe(
                                                    v.pipe(
                                                      v.string(),
                                                      v.regex(/^-?\d{1,10}\.\d{1,2}$/),
                                                    ),
                                                    v.description(
                                                      'Special charge on tiered overdraft',
                                                    ),
                                                  ),
                                                  DailyChargeForMinimum: v.pipe(
                                                    v.pipe(
                                                      v.string(),
                                                      v.regex(/^-?\d{1,10}\.\d{1,2}$/),
                                                    ),
                                                    v.description(
                                                      'Special charge on tiered overdraft',
                                                    ),
                                                  ),
                                                  InterestTier: v.pipe(
                                                    v.string(),
                                                    v.description('Identifier for the tier'),
                                                  ),
                                                  Rate: v.pipe(
                                                    v.pipe(
                                                      v.string(),
                                                      v.regex(/^-?\d{1,3}\.\d{1,4}$/),
                                                    ),
                                                    v.description(
                                                      'Rate being paid by the bank (gross)',
                                                    ),
                                                  ),
                                                  RateComparisonType: v.pipe(
                                                    v.picklist([
                                                      'APR',
                                                      'AER',
                                                      'Gross',
                                                      'Net',
                                                      'RepApr',
                                                    ]),
                                                    v.description('Rate Comparison Type'),
                                                  ),
                                                  TierValueMaximum: v.pipe(
                                                    v.pipe(
                                                      v.string(),
                                                      v.minCodePoints(1),
                                                      v.maxCodePoints(15),
                                                    ),
                                                    v.description('Max Value of interst tier'),
                                                  ),
                                                  TierValueMinimum: v.pipe(
                                                    v.pipe(
                                                      v.string(),
                                                      v.regex(/^-?\d{1,10}\.\d{1,2}$/),
                                                    ),
                                                    v.description('Lower value of interest tier'),
                                                  ),
                                                }),
                                              ),
                                              v.description('Credit Interest Tiers'),
                                            ),
                                          ),
                                          LengthPromotionalInDays: v.pipe(
                                            v.pipe(v.number(), v.integer()),
                                            v.description(
                                              'Describes the length if only a duration is given instead of a date',
                                            ),
                                          ),
                                          PaymentMethod: v.pipe(
                                            v.picklist([
                                              'Compound',
                                              'PayAway',
                                              'SelfCredit',
                                              'SimpleInterest',
                                            ]),
                                            v.description('Credit Interest Payment Method Code'),
                                          ),
                                          StartDate: v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                              ),
                                            ),
                                            v.description(
                                              'If interest is charged on a specific date range as start date (often used for promotion)',
                                            ),
                                          ),
                                          StartPromotionOrFutureTerms: v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                              ),
                                            ),
                                            v.description('Describes the start date'),
                                          ),
                                          StopPromotionOrFutureTerms: v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(
                                                /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                              ),
                                            ),
                                            v.description('Describes the end date'),
                                          ),
                                        }),
                                      ),
                                      v.description('Credit Interest item'),
                                    ),
                                    InterestTierSubType: v.optional(
                                      v.pipe(
                                        v.picklist([
                                          'FutureMultipleTerms',
                                          'Promotional',
                                          'Regular',
                                        ]),
                                        v.description(
                                          'Describes if the offering is promotional, regular or a description of a future state',
                                        ),
                                      ),
                                    ),
                                  }),
                                  v.description('Credit Interest Group'),
                                ),
                              ),
                            ),
                          }),
                          v.description('Credit Interest'),
                        ),
                        CreditScoringPartOfAccountOpeningForGettingAnAccount: v.pipe(
                          v.boolean(),
                          v.description(
                            'Indicates whether a credit check performed on an inquiry to open an account is submitted',
                          ),
                        ),
                        CreditScoringPartOfAccountOpeningForIDVerification: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Indicates whether a credit check is used to check the address of a potential new account holder',
                            ),
                          ),
                        ),
                        CreditScoringPartOfAccountOpeningIDVerificationIsAHardOrSoftCreditScore:
                          v.optional(
                            v.array(
                              v.pipe(
                                v.picklist(['Hard', 'Soft']),
                                v.description('Indicates the type of scoring'),
                              ),
                            ),
                          ),
                        CreditScoringPartOfAccountOpeningIDVerificationText: v.optional(
                          v.pipe(
                            v.array(v.string()),
                            v.description('Details on the specific credit scoring'),
                          ),
                        ),
                        CreditScoringPartOfAccountOpeningIsAHardOrSoftCreditScore: v.optional(
                          v.pipe(
                            v.array(
                              v.pipe(
                                v.picklist(['Hard', 'Soft']),
                                v.description('Indicates the type of scoring'),
                              ),
                            ),
                            v.description('Describes the type of credit scoring'),
                          ),
                        ),
                        CreditScoringPartOfAccountOpeningText: v.optional(
                          v.pipe(
                            v.string(),
                            v.description('Details on the specific credit scoring'),
                          ),
                        ),
                        Currency: v.pipe(
                          v.pipe(
                            v.array(
                              v.pipe(
                                v.pipe(v.string(), v.regex(/[A-Z]{3}/)),
                                v.description('Active or Historic Currency Code'),
                              ),
                            ),
                            v.minLength(1),
                          ),
                          v.description('Currency of the Account. Default to GBP at present'),
                        ),
                        Eligibility: v.pipe(
                          v.strictObject({
                            AgeRestricted: v.pipe(
                              v.boolean(),
                              v.description(
                                "Indicates a customer's age is part of eligibility criteria",
                              ),
                            ),
                            AnnualBusinessTurnover: v.optional(
                              v.pipe(
                                v.pipe(v.string(), v.regex(/^-?\d{1,10}\.\d{1,2}$/)),
                                v.description('Annual Business Turnover'),
                              ),
                            ),
                            AnnualBusinessTurnoverCurrency: v.optional(
                              v.pipe(
                                v.pipe(v.string(), v.regex(/[A-Z]{3}/)),
                                v.description('Annual Business Turnover Currency'),
                              ),
                            ),
                            Description: v.pipe(
                              v.string(),
                              v.description('One paragraph detailing the eligibility'),
                            ),
                            EligibilityName: v.optional(
                              v.pipe(
                                v.string(),
                                v.description(
                                  'Free text description, denotes non standard eligibilities not included in the code list',
                                ),
                              ),
                            ),
                            EligibilityNotes: v.optional(
                              v.pipe(
                                v.string(),
                                v.description(
                                  'Optional additional notes to supplement the eligibility conditions. Only used for very specific conditions',
                                ),
                              ),
                            ),
                            EligibilityType: v.optional(
                              v.pipe(
                                v.picklist([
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
                                ]),
                                v.description('Eligibility type'),
                              ),
                            ),
                            IncomeCondition: v.optional(
                              v.pipe(
                                v.string(),
                                v.description(
                                  'Stipulates any particular definition of income that applies to the income eligibility and/or method by which income must paid into the account (eg Salary DD)',
                                ),
                              ),
                            ),
                            IncomeTurnoverRelated: v.pipe(
                              v.boolean(),
                              v.description('Indicates if eligibility linked to income'),
                            ),
                            MarketingEligibility: v.optional(
                              v.pipe(
                                v.array(
                                  v.pipe(
                                    v.picklist([
                                      'ExistingCustomers',
                                      'NewCustomersOnly',
                                      'SwitchersOnly',
                                      'StartUp',
                                    ]),
                                    v.description('Specific eligibility for marketing'),
                                  ),
                                ),
                                v.check((input) => new Set(input).size === input.length),
                              ),
                            ),
                            MaxNumberOfAccounts: v.optional(
                              v.pipe(
                                v.string(),
                                v.description(
                                  'Maximum number of the same prodcut the customer may hold',
                                ),
                              ),
                            ),
                            MaximumAge: v.optional(
                              v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('Maximum age, in years, allowed to hold the account'),
                              ),
                            ),
                            MaximumAgeToOpen: v.optional(
                              v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('Maximum age, in years, to open an account'),
                              ),
                            ),
                            MaximumOpeningAmount: v.optional(
                              v.pipe(
                                v.boolean(),
                                v.description('A maximum amount to be deposited at opening'),
                              ),
                            ),
                            MinIncomeTurnoverPaidIntoAccount: v.optional(
                              v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description(
                                  'Minimum Income Amount required to paid into the account',
                                ),
                              ),
                            ),
                            MinimumAge: v.optional(
                              v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('Minimum age, in years, required to hold an account'),
                              ),
                            ),
                            MinimumDeposit: v.optional(
                              v.pipe(
                                v.boolean(),
                                v.description('A minimum deposit required to hold this account'),
                              ),
                            ),
                            MinimumIncomeFrequency: v.optional(
                              v.pipe(
                                v.picklist([
                                  'AcademicTerm',
                                  'HalfYearly',
                                  'Monthly',
                                  'Quarterly',
                                  'Weekly',
                                  'Yearly',
                                ]),
                                v.description(
                                  'The frequency that the minimum mentioned before is deposited in the account. Yearly is very important for premium accounts',
                                ),
                              ),
                            ),
                            MinimumIncomeTurnoverAmount: v.optional(
                              v.pipe(
                                v.pipe(v.string(), v.regex(/^-?\d{1,10}\.\d{1,2}$/)),
                                v.description(
                                  'Minimum income / Turnover required to hold the product',
                                ),
                              ),
                            ),
                            MinimumIncomeTurnoverCurrency: v.optional(
                              v.pipe(
                                v.pipe(v.string(), v.regex(/[A-Z]{3}/)),
                                v.description('Minimum income / Turnover Currency'),
                              ),
                            ),
                            MinimumOperatingBalance: v.optional(
                              v.pipe(
                                v.pipe(v.string(), v.regex(/^-?\d{1,10}\.\d{1,2}$/)),
                                v.description('Minimum Operating Balance'),
                              ),
                            ),
                            MinimumOperatingBalanceCurrency: v.optional(
                              v.pipe(
                                v.pipe(v.string(), v.regex(/[A-Z]{3}/)),
                                v.description('Minimum Operating Balance currency'),
                              ),
                            ),
                            MinimumOperatingBalanceExists: v.optional(
                              v.pipe(
                                v.boolean(),
                                v.description('Is there a Minimum Operating Balance?'),
                              ),
                            ),
                            OpeningDepositMaximumAmount: v.optional(
                              v.pipe(
                                v.pipe(v.string(), v.regex(/^-?\d{1,10}\.\d{1,2}$/)),
                                v.description('Maximum Amount to be depositing at opening'),
                              ),
                            ),
                            OpeningDepositMaximumCurrency: v.optional(
                              v.pipe(
                                v.pipe(v.string(), v.regex(/[A-Z]{3}/)),
                                v.description(
                                  'The currency of the Minimum Amount to be depositing at opening',
                                ),
                              ),
                            ),
                            OpeningDepositMinimum: v.optional(
                              v.pipe(
                                v.pipe(v.string(), v.regex(/^-?\d{1,10}\.\d{1,2}$/)),
                                v.description('Minimum Amount to be held on account'),
                              ),
                            ),
                            OpeningDepositMinimumCurrency: v.optional(
                              v.pipe(
                                v.pipe(v.string(), v.regex(/[A-Z]{3}/)),
                                v.description(
                                  'The currency of the Minimum Amount to be depositing at opening',
                                ),
                              ),
                            ),
                            OtherFinancialHoldingRequired: v.pipe(
                              v.boolean(),
                              v.description(
                                'Indicates that it is necessary to hold another product with the bank in order to be eligible for this product or feature',
                              ),
                            ),
                            PreviousBankruptcy: v.pipe(
                              v.boolean(),
                              v.description(
                                'Describes if a previous bankruptcy / insolvency disqualfies for this account Details in ELI-280',
                              ),
                            ),
                            ResidencyRestricted: v.pipe(
                              v.boolean(),
                              v.description(
                                "Indicates a customer's residency forms part of the eligibility criteria",
                              ),
                            ),
                            ResidencyRestrictedRegion: v.optional(
                              v.pipe(
                                v.picklist([
                                  'UK',
                                  'EEA',
                                  'EU',
                                  'EFTA',
                                  'GB - ENG',
                                  'GB - NIR',
                                  'GB - SCT',
                                  'GB - WLS',
                                  'IRL',
                                ]),
                                v.description(
                                  'Indicates a customer must be current resident of a geographic area/country',
                                ),
                              ),
                            ),
                            SingleJointIncome: v.optional(
                              v.pipe(
                                v.picklist(['Joint', 'SoleIncome', 'SoleOrJoint', 'Turnover']),
                                v.description(
                                  'Minimum Income Source. For certain products a minimum income is required. This can be mandated as to the single income or to a joint income. This field describes this',
                                ),
                              ),
                            ),
                            ThirdSectorOrganisations: v.pipe(
                              v.boolean(),
                              v.description(
                                'Is the product available to operate as a Clubs or Societies account?',
                              ),
                            ),
                          }),
                          v.description('Eligibility'),
                        ),
                        Feature: v.optional(
                          v.array(
                            v.pipe(
                              v.object({
                                DateOfChange: v.optional(
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                      ),
                                    ),
                                    v.description(
                                      'Date of the change if it refers to future terms',
                                    ),
                                  ),
                                ),
                                ExistingFeature: v.pipe(
                                  v.boolean(),
                                  v.description('Indicates whether the account has any feature'),
                                ),
                                FeatureDetails: v.optional(
                                  v.pipe(
                                    v.array(
                                      v.pipe(
                                        v.partial(
                                          v.object({
                                            CriteriaType: v.pipe(
                                              v.string(),
                                              v.description(
                                                'Criteria that is required in order to be eligible for the feature',
                                              ),
                                            ),
                                            DateOfChange: v.pipe(
                                              v.pipe(
                                                v.string(),
                                                v.regex(
                                                  /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                                ),
                                              ),
                                              v.description(
                                                'Date of the change if it refers to future terms',
                                              ),
                                            ),
                                            FeatureDescription: v.pipe(
                                              v.string(),
                                              v.description(
                                                'A textual explanation of what the feature',
                                              ),
                                            ),
                                            FeatureName: v.pipe(
                                              v.string(),
                                              v.description('The name of the feature'),
                                            ),
                                            FeatureSubType: v.pipe(
                                              v.picklist([
                                                'FutureMultipleTerms',
                                                'Promotional',
                                                'Regular',
                                              ]),
                                              v.description(''),
                                            ),
                                            FeatureType: v.pipe(
                                              v.string(),
                                              v.description(
                                                'Type that represents the nature of the feature',
                                              ),
                                            ),
                                            FeatureValue: v.pipe(
                                              v.string(),
                                              v.description(
                                                'The value or values permissible for a specific feature for an individual product representing a product characteristic',
                                              ),
                                            ),
                                            LengthPromotionalInDays: v.pipe(
                                              v.pipe(v.number(), v.integer()),
                                              v.description(
                                                'Describes the length if only a duration is given instead of a date',
                                              ),
                                            ),
                                            StartPromotionOrFutureTerms: v.pipe(
                                              v.pipe(
                                                v.string(),
                                                v.regex(
                                                  /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                                ),
                                              ),
                                              v.description('Describes the start date'),
                                            ),
                                            StopPromotionOrFutureTerms: v.pipe(
                                              v.pipe(
                                                v.string(),
                                                v.regex(
                                                  /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                                ),
                                              ),
                                              v.description('Describes the end date'),
                                            ),
                                          }),
                                        ),
                                        v.description('Feature Details'),
                                      ),
                                    ),
                                    v.description('Feature details'),
                                  ),
                                ),
                                LengthPromotionalInDays: v.optional(
                                  v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description(
                                      'Describes the length if only a duration is given instead of a date',
                                    ),
                                  ),
                                ),
                                ProductState: v.optional(
                                  v.pipe(
                                    v.picklist(['FutureMultipleTerms', 'Promotional', 'Regular']),
                                    v.description(
                                      'Describes if the offering is promotional or a description of a future state.',
                                    ),
                                  ),
                                ),
                                StartPromotionOrFutureTerms: v.optional(
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                      ),
                                    ),
                                    v.description('Describes the start date'),
                                  ),
                                ),
                                StopPromotionOrFutureTerms: v.optional(
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                      ),
                                    ),
                                    v.description('Describes the end date'),
                                  ),
                                ),
                              }),
                              v.description('Account Features'),
                            ),
                          ),
                        ),
                        FeesAndCharges: v.pipe(
                          v.array(
                            v.pipe(
                              v.strictObject({
                                Fees: v.pipe(
                                  v.strictObject({
                                    DateOfChange: v.optional(
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                          ),
                                        ),
                                        v.description(
                                          'Date of the change if it refers to future terms',
                                        ),
                                      ),
                                    ),
                                    FeeDetails: v.pipe(
                                      v.array(
                                        v.pipe(
                                          v.strictObject({
                                            FeeDetail: v.pipe(
                                              v.strictObject({
                                                DateOfChange: v.optional(
                                                  v.pipe(
                                                    v.pipe(
                                                      v.string(),
                                                      v.regex(
                                                        /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                                      ),
                                                    ),
                                                    v.description(
                                                      'Date of the change if it refers to future terms',
                                                    ),
                                                  ),
                                                ),
                                                FeeSubDetails: v.pipe(
                                                  v.strictObject({
                                                    FeeAmount: v.optional(
                                                      v.pipe(
                                                        v.pipe(
                                                          v.string(),
                                                          v.regex(/^-?\d{1,10}\.\d{1,2}$/),
                                                        ),
                                                        v.description('Fee in GBP'),
                                                      ),
                                                    ),
                                                    FeeFrequency: v.pipe(
                                                      v.picklist([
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
                                                      ]),
                                                      v.description(
                                                        'Triggering frequency of the fee',
                                                      ),
                                                    ),
                                                    FeeHigherTier: v.optional(
                                                      v.pipe(
                                                        v.pipe(v.number(), v.integer()),
                                                        v.description(
                                                          'Higher occurrence / range boundary e.g. For returned cheques this could be 10, which means the first 10 returned cheque fits into this range',
                                                        ),
                                                      ),
                                                    ),
                                                    FeeLowerTier: v.optional(
                                                      v.pipe(
                                                        v.pipe(v.number(), v.integer()),
                                                        v.description(
                                                          'Lower occurrence / range boundary e.g. For returned cheques this could be 0, which means the first returned cheque fits into this range',
                                                        ),
                                                      ),
                                                    ),
                                                    FeeMax: v.optional(
                                                      v.pipe(
                                                        v.pipe(
                                                          v.string(),
                                                          v.regex(/^-?\d{1,10}\.\d{1,2}$/),
                                                        ),
                                                        v.description('Fee in GBP'),
                                                      ),
                                                    ),
                                                    FeeMin: v.optional(
                                                      v.pipe(
                                                        v.pipe(
                                                          v.string(),
                                                          v.regex(/^-?\d{1,10}\.\d{1,2}$/),
                                                        ),
                                                        v.description('Fee in GBP'),
                                                      ),
                                                    ),
                                                    FeeRate: v.optional(
                                                      v.pipe(
                                                        v.pipe(
                                                          v.string(),
                                                          v.regex(/^-?\d{1,3}\.\d{1,4}$/),
                                                        ),
                                                        v.description('% Rate'),
                                                      ),
                                                    ),
                                                    FeesAndChargesNotes: v.optional(
                                                      v.pipe(
                                                        v.string(),
                                                        v.description(
                                                          'Supplementary information for fees and charges',
                                                        ),
                                                      ),
                                                    ),
                                                    Negotiable: v.pipe(
                                                      v.boolean(),
                                                      v.description(
                                                        'Indicates that this Fee Rate or Fee Amount is negotiable based on risk or other factor',
                                                      ),
                                                    ),
                                                    RepresentativeRate: v.optional(
                                                      v.pipe(
                                                        v.pipe(
                                                          v.string(),
                                                          v.regex(/^-?\d{1,3}\.\d{1,4}$/),
                                                        ),
                                                        v.description('Representative Rate'),
                                                      ),
                                                    ),
                                                  }),
                                                  v.description('Fee Sub Details'),
                                                ),
                                                FeeType: v.pipe(
                                                  v.picklist([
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
                                                  ]),
                                                  v.description('A description of the Fee type'),
                                                ),
                                                LengthPromotionalInDays: v.optional(
                                                  v.pipe(
                                                    v.pipe(v.number(), v.integer()),
                                                    v.description(
                                                      'Describes the length if only a duration is given instead of a date',
                                                    ),
                                                  ),
                                                ),
                                                Other: v.optional(
                                                  v.pipe(
                                                    v.string(),
                                                    v.description('Describe other fee type'),
                                                  ),
                                                ),
                                                StartPromotionOrFutureTerms: v.optional(
                                                  v.pipe(
                                                    v.pipe(
                                                      v.string(),
                                                      v.regex(
                                                        /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                                      ),
                                                    ),
                                                    v.description('Describes the start date'),
                                                  ),
                                                ),
                                                StopPromotionOrFutureTerms: v.optional(
                                                  v.pipe(
                                                    v.pipe(
                                                      v.string(),
                                                      v.regex(
                                                        /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                                      ),
                                                    ),
                                                    v.description('Describes the end date'),
                                                  ),
                                                ),
                                              }),
                                              v.description('Fee Detail'),
                                            ),
                                            FeeSubType: v.pipe(
                                              v.picklist([
                                                'FutureMultipleTerms',
                                                'Promotional',
                                                'Regular',
                                              ]),
                                              v.description('Fee Sub Type code'),
                                            ),
                                          }),
                                          v.description('Fee Details'),
                                        ),
                                      ),
                                      v.minLength(1),
                                    ),
                                    FeeHigherTier: v.optional(
                                      v.pipe(
                                        v.pipe(v.number(), v.integer()),
                                        v.description(
                                          'Higher occurrence / range boundary e.g. For returned cheques this could be 10, which means the first 10 returned cheque fits into this range',
                                        ),
                                      ),
                                    ),
                                    FeeLowerTier: v.optional(
                                      v.pipe(
                                        v.pipe(v.number(), v.integer()),
                                        v.description(
                                          'Lower occurrence / range boundary e.g.. For returned cheques this could be 0, which means the first returned cheque fits into this range',
                                        ),
                                      ),
                                    ),
                                    LengthPromotionalInDays: v.optional(
                                      v.pipe(
                                        v.pipe(v.number(), v.integer()),
                                        v.description(
                                          'Describes the length if only a duration is given instead of a date',
                                        ),
                                      ),
                                    ),
                                    StartPromotionOrFutureTerms: v.optional(
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                          ),
                                        ),
                                        v.description('Describes the start date'),
                                      ),
                                    ),
                                    StopPromotionOrFutureTerms: v.optional(
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                          ),
                                        ),
                                        v.description('Describes the end date'),
                                      ),
                                    ),
                                  }),
                                  v.description('Fees'),
                                ),
                                ProductState: v.pipe(
                                  v.picklist(['FutureMultipleTerms', 'Promotional', 'Regular']),
                                  v.description(
                                    'Describes if the offering is promotional or a description of a future state.',
                                  ),
                                ),
                              }),
                              v.description('Fees And Charges'),
                            ),
                          ),
                          v.minLength(1),
                        ),
                        InternationalPaymentsSupported: v.pipe(
                          v.boolean(),
                          v.description(
                            'Indicates that the account supports international payments',
                          ),
                        ),
                        MaximumMonthlyCharge: v.optional(
                          v.pipe(
                            v.pipe(v.string(), v.regex(/^-?\d{1,10}\.\d{1,2}$/)),
                            v.description('The maximum Relevant Charges that could accrue'),
                          ),
                        ),
                        MobileWallet: v.optional(
                          v.pipe(
                            v.array(
                              v.pipe(
                                v.picklist([
                                  'AndroidPay',
                                  'ApplePay',
                                  'IssuerMobileApp',
                                  'MobileBankingApp',
                                  'Other',
                                  'PayM',
                                  'SamsungPay',
                                  'VodafoneWallet',
                                ]),
                                v.description(
                                  'Mobile wallet supported by this product. A mobile wallet being any electronic device that allows an individual to make electronic commerce transactions',
                                ),
                              ),
                            ),
                            v.description(
                              'Mobile wallet supported by this product. A mobile wallet being any electronic device that allows an individual to make electronic commerce transactions',
                            ),
                          ),
                        ),
                        Organisation: v.pipe(
                          v.strictObject({
                            Brand: v.pipe(
                              v.strictObject({
                                TrademarkID: v.pipe(
                                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                                  v.description(
                                    'The trademark number that has been registered with the Intellectual Property Office. Note: The 2 letter IPO prefix should be omitted',
                                  ),
                                ),
                                TrademarkIPOCode: v.pipe(
                                  v.picklist(['UK', 'EU']),
                                  v.description(
                                    'The Intellectual Property Office (IPO) is the official body responsible for intellectual property (IP) rights including patents, designs, trademarks and copyright. (Code: UK or EU only)',
                                  ),
                                ),
                              }),
                              v.description('Brand'),
                            ),
                            ParentOrganisation: v.pipe(
                              v.strictObject({
                                BIC: v.optional(
                                  v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(/[A-Z]{6}[A-Z2-9][A-NP-Z0-9]([A-Z0-9]{3})?/),
                                    ),
                                    v.description('The BIC from the organisation'),
                                  ),
                                ),
                                LEI: v.optional(
                                  v.pipe(
                                    v.pipe(v.string(), v.regex(/^[A-Z0-9]{18,18}[0-9]{2,2}$/)),
                                    v.description('The LEI ID of the organisation'),
                                  ),
                                ),
                                OrganisationName: v.pipe(
                                  v.strictObject({
                                    LegalName: v.pipe(
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                                      v.description('Legal Name of the organisation'),
                                    ),
                                  }),
                                  v.description('Organisation Name'),
                                ),
                              }),
                              v.description('Parent organisation'),
                            ),
                          }),
                          v.description('Organisation'),
                        ),
                        Overdraft: v.optional(
                          v.array(
                            v.pipe(
                              v.partial(
                                v.strictObject({
                                  DateOfChange: v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                      ),
                                    ),
                                    v.description(
                                      'Date of the change if it refers to future terms',
                                    ),
                                  ),
                                  FeeChargeNegotiableIndicator: v.pipe(
                                    v.picklist(['No', 'Yes']),
                                    v.description('Fee Charge negotiable Indicator'),
                                  ),
                                  FeesAndCharges: v.array(
                                    v.pipe(
                                      v.strictObject({
                                        FeeChargeAmount: v.optional(
                                          v.pipe(
                                            v.pipe(v.string(), v.regex(/^-?\d{1,10}\.\d{1,2}$/)),
                                            v.description('Charge applied to tier'),
                                          ),
                                        ),
                                        FeeChargeApplicationFrequency: v.optional(
                                          v.pipe(
                                            v.picklist([
                                              'AcademicTerm',
                                              'Daily',
                                              'Weekly',
                                              'Monthly',
                                              'Quarterly',
                                              'Half-Yearly',
                                              'Yearly',
                                              'Overnight',
                                              'Other',
                                            ]),
                                            v.description(
                                              'Frequency with which the rate, or amount is charged',
                                            ),
                                          ),
                                        ),
                                        FeeChargeCalculationFrequency: v.optional(
                                          v.pipe(
                                            v.picklist([
                                              'AcademicTerm',
                                              'Daily',
                                              'Weekly',
                                              'Monthly',
                                              'Quarterly',
                                              'Half-Yearly',
                                              'Yearly',
                                              'Overnight',
                                              'Other',
                                            ]),
                                            v.description(
                                              'Frequency with which the rate, or amount is calculated',
                                            ),
                                          ),
                                        ),
                                        FeeChargeOtherApplicationFrequency: v.optional(
                                          v.pipe(
                                            v.partial(
                                              v.strictObject({
                                                Code: v.pipe(
                                                  v.pipe(v.string(), v.codePoints(4)),
                                                  v.description(
                                                    "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                                  ),
                                                ),
                                                Description: v.pipe(
                                                  v.string(),
                                                  v.description(
                                                    "Description for 'Other' code set value applicable to specified attribute",
                                                  ),
                                                ),
                                                Name: v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.minCodePoints(1),
                                                    v.maxCodePoints(256),
                                                  ),
                                                  v.description(
                                                    "Name of 'Other' code set value applicable to specified attribute",
                                                  ),
                                                ),
                                              }),
                                            ),
                                            v.description('Other Code Type'),
                                          ),
                                        ),
                                        FeeChargeOtherCalculationFrequency: v.optional(
                                          v.pipe(
                                            v.partial(
                                              v.strictObject({
                                                Code: v.pipe(
                                                  v.pipe(v.string(), v.codePoints(4)),
                                                  v.description(
                                                    "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                                  ),
                                                ),
                                                Description: v.pipe(
                                                  v.string(),
                                                  v.description(
                                                    "Description for 'Other' code set value applicable to specified attribute",
                                                  ),
                                                ),
                                                Name: v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.minCodePoints(1),
                                                    v.maxCodePoints(256),
                                                  ),
                                                  v.description(
                                                    "Name of 'Other' code set value applicable to specified attribute",
                                                  ),
                                                ),
                                              }),
                                            ),
                                            v.description('Other Code Type'),
                                          ),
                                        ),
                                        FeeChargeOtherType: v.optional(
                                          v.pipe(
                                            v.partial(
                                              v.strictObject({
                                                Code: v.pipe(
                                                  v.pipe(v.string(), v.codePoints(4)),
                                                  v.description(
                                                    "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                                  ),
                                                ),
                                                Description: v.pipe(
                                                  v.string(),
                                                  v.description(
                                                    "Description for 'Other' code set value applicable to specified attribute",
                                                  ),
                                                ),
                                                Name: v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.minCodePoints(1),
                                                    v.maxCodePoints(256),
                                                  ),
                                                  v.description(
                                                    "Name of 'Other' code set value applicable to specified attribute",
                                                  ),
                                                ),
                                              }),
                                            ),
                                            v.description('Other Code Type'),
                                          ),
                                        ),
                                        FeeChargeRate: v.optional(
                                          v.pipe(
                                            v.pipe(v.string(), v.regex(/^-?\d{1,3}\.\d{1,4}$/)),
                                            v.description('Fee charge rate applied to tier'),
                                          ),
                                        ),
                                        FeeChargeRateOtherType: v.optional(
                                          v.pipe(
                                            v.partial(
                                              v.strictObject({
                                                Code: v.pipe(
                                                  v.pipe(v.string(), v.codePoints(4)),
                                                  v.description(
                                                    "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                                  ),
                                                ),
                                                Description: v.pipe(
                                                  v.string(),
                                                  v.description(
                                                    "Description for 'Other' code set value applicable to specified attribute",
                                                  ),
                                                ),
                                                Name: v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.minCodePoints(1),
                                                    v.maxCodePoints(256),
                                                  ),
                                                  v.description(
                                                    "Name of 'Other' code set value applicable to specified attribute",
                                                  ),
                                                ),
                                              }),
                                            ),
                                            v.description('Other Code Type'),
                                          ),
                                        ),
                                        FeeChargeRateType: v.optional(
                                          v.pipe(
                                            v.picklist(['Gross', 'Net', 'Other']),
                                            v.description('Rate type other than EAR'),
                                          ),
                                        ),
                                        FeeChargeType: v.pipe(
                                          v.picklist([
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
                                          ]),
                                          v.description('Type of fee or charge'),
                                        ),
                                      }),
                                      v.description('Overdraft Fees Charges'),
                                    ),
                                  ),
                                  LengthPromotionalInDays: v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description(
                                      'Describes the length if only a duration is given instead of a date',
                                    ),
                                  ),
                                  MaximumMonthlyOverdraftCharge: v.pipe(
                                    v.pipe(v.string(), v.regex(/^-?\d{1,10}\.\d{1,2}$/)),
                                    v.description(
                                      'Maximum Monthly Charge (MMC) for Overdraft fee and charges.',
                                    ),
                                  ),
                                  Notes: v.pipe(
                                    v.string(),
                                    v.description('Notes on the overdraft'),
                                  ),
                                  OverdraftProductState: v.pipe(
                                    v.picklist(['FutureMultipleTerms', 'Promotional', 'Regular']),
                                    v.description(
                                      'Describes if the offering is promotional or a description of a future state.',
                                    ),
                                  ),
                                  OverdraftTierBandSet: v.pipe(
                                    v.array(
                                      v.pipe(
                                        v.strictObject({
                                          ArrangementOtherType: v.optional(
                                            v.pipe(
                                              v.partial(
                                                v.strictObject({
                                                  Code: v.pipe(
                                                    v.pipe(v.string(), v.codePoints(4)),
                                                    v.description(
                                                      "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                                    ),
                                                  ),
                                                  Description: v.pipe(
                                                    v.string(),
                                                    v.description(
                                                      "Description for 'Other' code set value applicable to specified attribute",
                                                    ),
                                                  ),
                                                  Name: v.pipe(
                                                    v.pipe(
                                                      v.string(),
                                                      v.minCodePoints(1),
                                                      v.maxCodePoints(256),
                                                    ),
                                                    v.description(
                                                      "Name of 'Other' code set value applicable to specified attribute",
                                                    ),
                                                  ),
                                                }),
                                              ),
                                              v.description('Other Code Type'),
                                            ),
                                          ),
                                          ArrangementType: v.pipe(
                                            v.picklist(['Unarranged', 'Arranged', 'Other']),
                                            v.description(
                                              'Defines the arrangement of the overdraft',
                                            ),
                                          ),
                                          BufferAmount: v.optional(
                                            v.pipe(
                                              v.pipe(v.string(), v.regex(/^-?\d{1,10}\.\d{1,2}$/)),
                                              v.description(
                                                'Amount on overdraft that is prearranged',
                                              ),
                                            ),
                                          ),
                                          CMADefinedIndicator: v.pipe(
                                            v.boolean(),
                                            v.description(
                                              'describes that the tiers and bands are set by the CMA order, as opposed to be set by the banks',
                                            ),
                                          ),
                                          EAR: v.optional(
                                            v.pipe(
                                              v.pipe(v.string(), v.regex(/^-?\d{1,3}\.\d{1,4}$/)),
                                              v.description('EAR of the Overdraft Set'),
                                            ),
                                          ),
                                          FeesAndCharges: v.optional(
                                            v.pipe(
                                              v.array(
                                                v.pipe(
                                                  v.strictObject({
                                                    FeeChargeAmount: v.optional(
                                                      v.pipe(
                                                        v.pipe(
                                                          v.string(),
                                                          v.regex(/^-?\d{1,10}\.\d{1,2}$/),
                                                        ),
                                                        v.description('Charge applied to tier'),
                                                      ),
                                                    ),
                                                    FeeChargeApplicationFrequency: v.optional(
                                                      v.pipe(
                                                        v.picklist([
                                                          'AcademicTerm',
                                                          'Daily',
                                                          'Weekly',
                                                          'Monthly',
                                                          'Quarterly',
                                                          'Half-Yearly',
                                                          'Yearly',
                                                          'Overnight',
                                                          'Other',
                                                        ]),
                                                        v.description(
                                                          'Frequency with which the rate, or amount is charged',
                                                        ),
                                                      ),
                                                    ),
                                                    FeeChargeCalculationFrequency: v.optional(
                                                      v.pipe(
                                                        v.picklist([
                                                          'AcademicTerm',
                                                          'Daily',
                                                          'Weekly',
                                                          'Monthly',
                                                          'Quarterly',
                                                          'Half-Yearly',
                                                          'Yearly',
                                                          'Overnight',
                                                          'Other',
                                                        ]),
                                                        v.description(
                                                          'Frequency with which the rate, or amount is calculated',
                                                        ),
                                                      ),
                                                    ),
                                                    FeeChargeOtherApplicationFrequency: v.optional(
                                                      v.pipe(
                                                        v.partial(
                                                          v.strictObject({
                                                            Code: v.pipe(
                                                              v.pipe(v.string(), v.codePoints(4)),
                                                              v.description(
                                                                "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                                              ),
                                                            ),
                                                            Description: v.pipe(
                                                              v.string(),
                                                              v.description(
                                                                "Description for 'Other' code set value applicable to specified attribute",
                                                              ),
                                                            ),
                                                            Name: v.pipe(
                                                              v.pipe(
                                                                v.string(),
                                                                v.minCodePoints(1),
                                                                v.maxCodePoints(256),
                                                              ),
                                                              v.description(
                                                                "Name of 'Other' code set value applicable to specified attribute",
                                                              ),
                                                            ),
                                                          }),
                                                        ),
                                                        v.description('Other Code Type'),
                                                      ),
                                                    ),
                                                    FeeChargeOtherCalculationFrequency: v.optional(
                                                      v.pipe(
                                                        v.partial(
                                                          v.strictObject({
                                                            Code: v.pipe(
                                                              v.pipe(v.string(), v.codePoints(4)),
                                                              v.description(
                                                                "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                                              ),
                                                            ),
                                                            Description: v.pipe(
                                                              v.string(),
                                                              v.description(
                                                                "Description for 'Other' code set value applicable to specified attribute",
                                                              ),
                                                            ),
                                                            Name: v.pipe(
                                                              v.pipe(
                                                                v.string(),
                                                                v.minCodePoints(1),
                                                                v.maxCodePoints(256),
                                                              ),
                                                              v.description(
                                                                "Name of 'Other' code set value applicable to specified attribute",
                                                              ),
                                                            ),
                                                          }),
                                                        ),
                                                        v.description('Other Code Type'),
                                                      ),
                                                    ),
                                                    FeeChargeOtherType: v.optional(
                                                      v.pipe(
                                                        v.partial(
                                                          v.strictObject({
                                                            Code: v.pipe(
                                                              v.pipe(v.string(), v.codePoints(4)),
                                                              v.description(
                                                                "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                                              ),
                                                            ),
                                                            Description: v.pipe(
                                                              v.string(),
                                                              v.description(
                                                                "Description for 'Other' code set value applicable to specified attribute",
                                                              ),
                                                            ),
                                                            Name: v.pipe(
                                                              v.pipe(
                                                                v.string(),
                                                                v.minCodePoints(1),
                                                                v.maxCodePoints(256),
                                                              ),
                                                              v.description(
                                                                "Name of 'Other' code set value applicable to specified attribute",
                                                              ),
                                                            ),
                                                          }),
                                                        ),
                                                        v.description('Other Code Type'),
                                                      ),
                                                    ),
                                                    FeeChargeRate: v.optional(
                                                      v.pipe(
                                                        v.pipe(
                                                          v.string(),
                                                          v.regex(/^-?\d{1,3}\.\d{1,4}$/),
                                                        ),
                                                        v.description(
                                                          'Fee charge rate applied to tier',
                                                        ),
                                                      ),
                                                    ),
                                                    FeeChargeRateOtherType: v.optional(
                                                      v.pipe(
                                                        v.partial(
                                                          v.strictObject({
                                                            Code: v.pipe(
                                                              v.pipe(v.string(), v.codePoints(4)),
                                                              v.description(
                                                                "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                                              ),
                                                            ),
                                                            Description: v.pipe(
                                                              v.string(),
                                                              v.description(
                                                                "Description for 'Other' code set value applicable to specified attribute",
                                                              ),
                                                            ),
                                                            Name: v.pipe(
                                                              v.pipe(
                                                                v.string(),
                                                                v.minCodePoints(1),
                                                                v.maxCodePoints(256),
                                                              ),
                                                              v.description(
                                                                "Name of 'Other' code set value applicable to specified attribute",
                                                              ),
                                                            ),
                                                          }),
                                                        ),
                                                        v.description('Other Code Type'),
                                                      ),
                                                    ),
                                                    FeeChargeRateType: v.optional(
                                                      v.pipe(
                                                        v.picklist(['Gross', 'Net', 'Other']),
                                                        v.description('Rate type other than EAR'),
                                                      ),
                                                    ),
                                                    FeeChargeType: v.pipe(
                                                      v.picklist([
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
                                                      ]),
                                                      v.description('Type of fee or charge'),
                                                    ),
                                                  }),
                                                  v.description('Overdraft Fees Charges'),
                                                ),
                                              ),
                                              v.description('Type of fee or charge'),
                                            ),
                                          ),
                                          Notes: v.optional(
                                            v.pipe(
                                              v.string(),
                                              v.description('Notes on the Overdraft'),
                                            ),
                                          ),
                                          OverdraftTierBand: v.optional(
                                            v.array(
                                              v.pipe(
                                                v.strictObject({
                                                  EAR: v.optional(
                                                    v.pipe(
                                                      v.pipe(
                                                        v.string(),
                                                        v.regex(/^-?\d{1,3}\.\d{1,4}$/),
                                                      ),
                                                      v.description('EAR of the Tier'),
                                                    ),
                                                  ),
                                                  FeesAndCharges: v.optional(
                                                    v.pipe(
                                                      v.array(
                                                        v.pipe(
                                                          v.strictObject({
                                                            FeeChargeAmount: v.optional(
                                                              v.pipe(
                                                                v.pipe(
                                                                  v.string(),
                                                                  v.regex(/^-?\d{1,10}\.\d{1,2}$/),
                                                                ),
                                                                v.description(
                                                                  'Charge applied to tier',
                                                                ),
                                                              ),
                                                            ),
                                                            FeeChargeApplicationFrequency:
                                                              v.optional(
                                                                v.pipe(
                                                                  v.picklist([
                                                                    'AcademicTerm',
                                                                    'Daily',
                                                                    'Weekly',
                                                                    'Monthly',
                                                                    'Quarterly',
                                                                    'Half-Yearly',
                                                                    'Yearly',
                                                                    'Overnight',
                                                                    'Other',
                                                                  ]),
                                                                  v.description(
                                                                    'Frequency with which the rate, or amount is charged',
                                                                  ),
                                                                ),
                                                              ),
                                                            FeeChargeCalculationFrequency:
                                                              v.optional(
                                                                v.pipe(
                                                                  v.picklist([
                                                                    'AcademicTerm',
                                                                    'Daily',
                                                                    'Weekly',
                                                                    'Monthly',
                                                                    'Quarterly',
                                                                    'Half-Yearly',
                                                                    'Yearly',
                                                                    'Overnight',
                                                                    'Other',
                                                                  ]),
                                                                  v.description(
                                                                    'Frequency with which the rate, or amount is calculated',
                                                                  ),
                                                                ),
                                                              ),
                                                            FeeChargeOtherApplicationFrequency:
                                                              v.optional(
                                                                v.pipe(
                                                                  v.partial(
                                                                    v.strictObject({
                                                                      Code: v.pipe(
                                                                        v.pipe(
                                                                          v.string(),
                                                                          v.codePoints(4),
                                                                        ),
                                                                        v.description(
                                                                          "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                                                        ),
                                                                      ),
                                                                      Description: v.pipe(
                                                                        v.string(),
                                                                        v.description(
                                                                          "Description for 'Other' code set value applicable to specified attribute",
                                                                        ),
                                                                      ),
                                                                      Name: v.pipe(
                                                                        v.pipe(
                                                                          v.string(),
                                                                          v.minCodePoints(1),
                                                                          v.maxCodePoints(256),
                                                                        ),
                                                                        v.description(
                                                                          "Name of 'Other' code set value applicable to specified attribute",
                                                                        ),
                                                                      ),
                                                                    }),
                                                                  ),
                                                                  v.description('Other Code Type'),
                                                                ),
                                                              ),
                                                            FeeChargeOtherCalculationFrequency:
                                                              v.optional(
                                                                v.pipe(
                                                                  v.partial(
                                                                    v.strictObject({
                                                                      Code: v.pipe(
                                                                        v.pipe(
                                                                          v.string(),
                                                                          v.codePoints(4),
                                                                        ),
                                                                        v.description(
                                                                          "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                                                        ),
                                                                      ),
                                                                      Description: v.pipe(
                                                                        v.string(),
                                                                        v.description(
                                                                          "Description for 'Other' code set value applicable to specified attribute",
                                                                        ),
                                                                      ),
                                                                      Name: v.pipe(
                                                                        v.pipe(
                                                                          v.string(),
                                                                          v.minCodePoints(1),
                                                                          v.maxCodePoints(256),
                                                                        ),
                                                                        v.description(
                                                                          "Name of 'Other' code set value applicable to specified attribute",
                                                                        ),
                                                                      ),
                                                                    }),
                                                                  ),
                                                                  v.description('Other Code Type'),
                                                                ),
                                                              ),
                                                            FeeChargeOtherType: v.optional(
                                                              v.pipe(
                                                                v.partial(
                                                                  v.strictObject({
                                                                    Code: v.pipe(
                                                                      v.pipe(
                                                                        v.string(),
                                                                        v.codePoints(4),
                                                                      ),
                                                                      v.description(
                                                                        "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                                                      ),
                                                                    ),
                                                                    Description: v.pipe(
                                                                      v.string(),
                                                                      v.description(
                                                                        "Description for 'Other' code set value applicable to specified attribute",
                                                                      ),
                                                                    ),
                                                                    Name: v.pipe(
                                                                      v.pipe(
                                                                        v.string(),
                                                                        v.minCodePoints(1),
                                                                        v.maxCodePoints(256),
                                                                      ),
                                                                      v.description(
                                                                        "Name of 'Other' code set value applicable to specified attribute",
                                                                      ),
                                                                    ),
                                                                  }),
                                                                ),
                                                                v.description('Other Code Type'),
                                                              ),
                                                            ),
                                                            FeeChargeRate: v.optional(
                                                              v.pipe(
                                                                v.pipe(
                                                                  v.string(),
                                                                  v.regex(/^-?\d{1,3}\.\d{1,4}$/),
                                                                ),
                                                                v.description(
                                                                  'Fee charge rate applied to tier',
                                                                ),
                                                              ),
                                                            ),
                                                            FeeChargeRateOtherType: v.optional(
                                                              v.pipe(
                                                                v.partial(
                                                                  v.strictObject({
                                                                    Code: v.pipe(
                                                                      v.pipe(
                                                                        v.string(),
                                                                        v.codePoints(4),
                                                                      ),
                                                                      v.description(
                                                                        "Code mnemonic for 'Other' code set value applicable to specified attribute",
                                                                      ),
                                                                    ),
                                                                    Description: v.pipe(
                                                                      v.string(),
                                                                      v.description(
                                                                        "Description for 'Other' code set value applicable to specified attribute",
                                                                      ),
                                                                    ),
                                                                    Name: v.pipe(
                                                                      v.pipe(
                                                                        v.string(),
                                                                        v.minCodePoints(1),
                                                                        v.maxCodePoints(256),
                                                                      ),
                                                                      v.description(
                                                                        "Name of 'Other' code set value applicable to specified attribute",
                                                                      ),
                                                                    ),
                                                                  }),
                                                                ),
                                                                v.description('Other Code Type'),
                                                              ),
                                                            ),
                                                            FeeChargeRateType: v.optional(
                                                              v.pipe(
                                                                v.picklist([
                                                                  'Gross',
                                                                  'Net',
                                                                  'Other',
                                                                ]),
                                                                v.description(
                                                                  'Rate type other than EAR',
                                                                ),
                                                              ),
                                                            ),
                                                            FeeChargeType: v.pipe(
                                                              v.picklist([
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
                                                              ]),
                                                              v.description(
                                                                'Type of fee or charge',
                                                              ),
                                                            ),
                                                          }),
                                                          v.description('Overdraft Fees Charges'),
                                                        ),
                                                      ),
                                                      v.check(
                                                        (input) =>
                                                          new Set(input).size === input.length,
                                                      ),
                                                    ),
                                                  ),
                                                  Notes: v.optional(
                                                    v.pipe(
                                                      v.string(),
                                                      v.description('Notes on the Overdraft'),
                                                    ),
                                                  ),
                                                  TierBandIdentification: v.optional(
                                                    v.pipe(
                                                      v.string(),
                                                      v.description(
                                                        'Identification of the tier or band',
                                                      ),
                                                    ),
                                                  ),
                                                  TierValueMaximum: v.pipe(
                                                    v.pipe(
                                                      v.string(),
                                                      v.minCodePoints(1),
                                                      v.maxCodePoints(15),
                                                    ),
                                                    v.description('Maximum value of the tier'),
                                                  ),
                                                  TierValueMinimum: v.pipe(
                                                    v.pipe(
                                                      v.string(),
                                                      v.regex(/^-?\d{1,10}\.\d{1,2}$/),
                                                    ),
                                                    v.description('Minimum value of the tier'),
                                                  ),
                                                }),
                                                v.description('Tiers'),
                                              ),
                                            ),
                                          ),
                                          TierBandSetIdentification: v.optional(
                                            v.pipe(
                                              v.string(),
                                              v.description(
                                                'Identification of the set of tiers or bands',
                                              ),
                                            ),
                                          ),
                                        }),
                                        v.description('Tier Bandset'),
                                      ),
                                    ),
                                    v.description('Overdraft Tier Band Set'),
                                  ),
                                  OverdraftType: v.pipe(
                                    v.picklist(['Committed', 'OnDemand']),
                                    v.description(
                                      'Defines if the overdraft facility is committed ',
                                    ),
                                  ),
                                  StartPromotionOrFutureTerms: v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                      ),
                                    ),
                                    v.description('Describes the start date'),
                                  ),
                                  StopPromotionOrFutureTerms: v.pipe(
                                    v.pipe(
                                      v.string(),
                                      v.regex(
                                        /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                      ),
                                    ),
                                    v.description('Describes the end date'),
                                  ),
                                  Term: v.pipe(
                                    v.string(),
                                    v.description(
                                      'The duration of the overdraft, if it is non permanent',
                                    ),
                                  ),
                                }),
                              ),
                              v.description('Overdraft'),
                            ),
                          ),
                        ),
                        OverdraftOffered: v.pipe(
                          v.boolean(),
                          v.description('Indicates whether an overdraft offered for this account'),
                        ),
                        ProductDescription: v.pipe(
                          v.string(),
                          v.description(
                            'Description of the product provided by the parent organisation',
                          ),
                        ),
                        ProductIdentifier: v.pipe(
                          v.string(),
                          v.description(
                            'Identifier within the parent organisation for the product. Must be unique in the organisation',
                          ),
                        ),
                        ProductName: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              'The name of the product used for marketing purposes from a customer perspective. i.e. what the customer would recognise',
                            ),
                          ),
                        ),
                        ProductSegment: v.pipe(
                          v.array(
                            v.pipe(
                              v.picklist([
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
                              ]),
                              v.description(
                                'Marketing or industry segment that the product is designed for',
                              ),
                            ),
                          ),
                          v.minLength(1),
                        ),
                        ProductType: v.pipe(
                          v.literal('PCA'),
                          v.description('Descriptive code for the product category'),
                        ),
                        ProductURL: v.pipe(
                          v.pipe(v.array(v.pipe(v.string(), v.url())), v.minLength(1)),
                          v.description(
                            'URL provided by the organisation which redirects to the product (on live products only). There might be more than one product at a given URL',
                          ),
                        ),
                        TsandCs: v.pipe(
                          v.pipe(v.array(v.string()), v.minLength(1)),
                          v.description(
                            'URL provided by the parent organisation which redirects to the current T&Cs',
                          ),
                        ),
                      }),
                      v.description('Personal Current Account'),
                    ),
                  ),
                  meta: v.strictObject({
                    Agreement: v.literal(
                      'Use of the APIs and any related data will be subject to the terms of the Open Licence and subject to terms and conditions',
                    ),
                    LastUpdated: v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                    License: v.pipe(
                      v.literal('https://www.openbanking.org.uk/open-licence'),
                      v.description('Open Banking License'),
                    ),
                    TermsOfUse: v.pipe(
                      v.literal('https://www.openbanking.org.uk/terms'),
                      v.description('Open Banking Terms of Use'),
                    ),
                    TotalResults: v.pipe(v.number(), v.integer()),
                  }),
                }),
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
                v.strictObject({
                  description: v.literal('You have sent a request which could not be understood.'),
                  status: v.literal('400'),
                  title: v.literal('Bad request'),
                }),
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
                v.strictObject({
                  description: v.literal(
                    'Your client has failed to submit a request, and a timeout has occurred.',
                  ),
                  status: v.literal('408'),
                  title: v.literal('Client timeout'),
                }),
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
                v.strictObject({
                  description: v.literal('You have requested this resource too often. Slow down.'),
                  status: v.literal('429'),
                  title: v.literal('Too many requests'),
                }),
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
                v.strictObject({
                  description: v.literal(
                    'An error occurred on the server. No further information is available.',
                  ),
                  status: v.literal('500'),
                  title: v.literal('Internal server error'),
                }),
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
                v.strictObject({
                  description: v.literal('The service is temporarily unavailable.'),
                  status: v.literal('503'),
                  title: v.literal('Service temporarily unavailable'),
                }),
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
                v.strictObject({
                  description: v.pipe(
                    v.string(),
                    v.description('Further details describing the error'),
                  ),
                  status: v.pipe(
                    v.string(),
                    v.description('This corresponds to the HTTP status code'),
                  ),
                  title: v.pipe(v.string(), v.description('A short title of the type of error')),
                }),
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
      v.partial(v.object({ 'if-modified-since': v.string(), 'if-none-match': v.string() })),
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
              schema: resolver(v.partial(v.object({}))),
            },
          },
          description: 'No response',
        },
      },
      tags: ['PCA'],
    }),
    validator(
      'header',
      v.partial(v.object({ 'if-modified-since': v.string(), 'if-none-match': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
