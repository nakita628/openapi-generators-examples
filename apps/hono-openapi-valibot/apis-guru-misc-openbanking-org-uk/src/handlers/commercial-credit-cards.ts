import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.strictObject({
                  data: v.array(
                    v.pipe(
                      v.strictObject({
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
                        Description: v.pipe(v.string(), v.description('Product description')),
                        Details: v.pipe(
                          v.strictObject({
                            CCSubType: v.pipe(
                              v.picklist(['FutureMultipleTerms', 'Promotional', 'Regular']),
                              v.description('CCC Subtype Code'),
                            ),
                            CommercialCreditCardItem: v.pipe(
                              v.strictObject({
                                APRRate: v.pipe(
                                  v.pipe(v.string(), v.regex(/^-?\d{1,3}\.\d{1,4}$/)),
                                  v.description('Annual Percentage Rate'),
                                ),
                                AbilityToSetIndividualLimits: v.optional(
                                  v.pipe(
                                    v.boolean(),
                                    v.description(
                                      'The ability to set separate limts on different cards in one account',
                                    ),
                                  ),
                                ),
                                AccessToOnlineDataReportingTool: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'Describes whether the account have access to an online tool for reprting on expenditure',
                                  ),
                                ),
                                AllocationofRepayment: v.optional(
                                  v.pipe(
                                    v.string(),
                                    v.description('Allocation rules for repayment'),
                                  ),
                                ),
                                AnnualAccountFeeType: v.optional(
                                  v.pipe(
                                    v.string(),
                                    v.description(
                                      'Details on annual account fee, such as non payable when there is a turnover above a certain sum',
                                    ),
                                  ),
                                ),
                                AnnualFeeAmount: v.pipe(
                                  v.pipe(v.string(), v.regex(/^-?\d{1,10}\.\d{1,2}$/)),
                                  v.description('Standard fee on the card'),
                                ),
                                BalanceTransferInterestRatePeriod: v.optional(
                                  v.pipe(
                                    v.picklist(['Annual', 'Monthly']),
                                    v.description(
                                      'The period used to define the specific interest rate for balance transfers',
                                    ),
                                  ),
                                ),
                                BalanceTransferRate: v.optional(
                                  v.pipe(
                                    v.pipe(v.string(), v.regex(/^-?\d{1,3}\.\d{1,4}$/)),
                                    v.description('Balance transfer rate'),
                                  ),
                                ),
                                CardScheme: v.pipe(
                                  v.picklist(['Cashcard', 'CreditMastercard', 'CreditVisa']),
                                  v.description('Card Scheme Code'),
                                ),
                                CashAdvanceRate: v.pipe(
                                  v.pipe(v.string(), v.regex(/^-?\d{1,3}\.\d{1,4}$/)),
                                  v.description('Cash advance rate'),
                                ),
                                CashWithdrawalsAllowed: v.pipe(
                                  v.boolean(),
                                  v.description('Describes whether cash withdrawals are allowed'),
                                ),
                                CashbackPercent: v.optional(
                                  v.pipe(
                                    v.pipe(v.string(), v.regex(/^-?\d{1,3}\.\d{1,4}$/)),
                                    v.description('Percent of cashback on amount spend'),
                                  ),
                                ),
                                ChequeFeePercent: v.optional(
                                  v.pipe(
                                    v.pipe(v.string(), v.regex(/^-?\d{1,3}\.\d{1,4}$/)),
                                    v.description('Percentage fee on convenience cheques'),
                                  ),
                                ),
                                ConvenienceCheque: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'Describes whether the card account allow convenience cheques',
                                  ),
                                ),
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
                                DaysInterestFreeCreditIfPaymentFull: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description(
                                    'Describes how many interest free days are given if the card is fully paid at each term',
                                  ),
                                ),
                                ExchangeRateAdjustment: v.pipe(
                                  v.pipe(v.string(), v.regex(/^-?\d{1,3}\.\d{1,4}$/)),
                                  v.description(
                                    'The margin added, by certain card issuers, to the scheme rate in order to arrive at the exchange rate qouted as the reference exchange rate to the cardholder',
                                  ),
                                ),
                                FeesOnCheque: v.optional(
                                  v.pipe(
                                    v.pipe(v.string(), v.regex(/^-?\d{1,10}\.\d{1,2}$/)),
                                    v.description('Percentage fee on a convenince cheques'),
                                  ),
                                ),
                                ForeignCashFee: v.optional(
                                  v.pipe(
                                    v.pipe(v.string(), v.regex(/^-?\d{1,10}\.\d{1,2}$/)),
                                    v.description(
                                      'Additional card fee applied to sterling cash withdrawal made abroad',
                                    ),
                                  ),
                                ),
                                ForeignCashFeeRate: v.optional(
                                  v.pipe(
                                    v.pipe(v.string(), v.regex(/^-?\d{1,3}\.\d{1,4}$/)),
                                    v.description(
                                      'Additional card fee rate applied to sterling cash withdrawal made abroad',
                                    ),
                                  ),
                                ),
                                ForeignPurchaseFee: v.optional(
                                  v.pipe(
                                    v.pipe(v.string(), v.regex(/^-?\d{1,10}\.\d{1,2}$/)),
                                    v.description(
                                      'Additional card fee applied to sterling retail transactions made abroad',
                                    ),
                                  ),
                                ),
                                ForeignPurchaseFeeRate: v.optional(
                                  v.pipe(
                                    v.pipe(v.string(), v.regex(/^-?\d{1,3}\.\d{1,4}$/)),
                                    v.description(
                                      'Additional card fee rate applied to sterling retail transactions made abroad',
                                    ),
                                  ),
                                ),
                                IssuingEmergencyCardsFees: v.pipe(
                                  v.pipe(v.string(), v.regex(/^-?\d{1,10}\.\d{1,2}$/)),
                                  v.description('Amount payable for issuing an emergency card'),
                                ),
                                LengthPromotionalInDays: v.optional(
                                  v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description(
                                      'Describes the length if only a duration is given instead of a date',
                                    ),
                                  ),
                                ),
                                MaximumNumberOfCardsPermitted: v.optional(
                                  v.pipe(
                                    v.pipe(v.number(), v.integer()),
                                    v.description('The maximum numbers of cards per account'),
                                  ),
                                ),
                                MinimumCreditLimit: v.pipe(
                                  v.pipe(v.string(), v.regex(/^-?\d{1,10}\.\d{1,2}$/)),
                                  v.description('Minimum £500, maximum subject to status'),
                                ),
                                MinimumLendingAmount: v.optional(
                                  v.pipe(
                                    v.pipe(v.string(), v.regex(/^-?\d{1,10}\.\d{1,2}$/)),
                                    v.description('The minimum lending available'),
                                  ),
                                ),
                                MinimumRepaymentAmount: v.optional(
                                  v.pipe(
                                    v.pipe(v.string(), v.regex(/^-?\d{1,10}\.\d{1,2}$/)),
                                    v.description('Minimum repayment amount'),
                                  ),
                                ),
                                MinimumRepaymentPercentage: v.optional(
                                  v.pipe(
                                    v.pipe(v.string(), v.regex(/^-?\d{1,3}\.\d{1,4}$/)),
                                    v.description('Minimum repayment as percentage'),
                                  ),
                                ),
                                NonSterlingCashFee: v.optional(
                                  v.pipe(
                                    v.pipe(v.string(), v.regex(/^-?\d{1,10}\.\d{1,2}$/)),
                                    v.description(
                                      'An additional fee applied to certain card cash withdrawals. This fee also applies to cash near fees such as gambling',
                                    ),
                                  ),
                                ),
                                NonSterlingCashFeeRate: v.optional(
                                  v.pipe(
                                    v.pipe(v.string(), v.regex(/^-?\d{1,3}\.\d{1,4}$/)),
                                    v.description(
                                      'An additional fee rate applied to certain card cash withdrawals. This fee also applies to cash near fees such as gambling',
                                    ),
                                  ),
                                ),
                                NonSterlingPurchaseFee: v.optional(
                                  v.pipe(
                                    v.pipe(v.string(), v.regex(/^-?\d{1,10}\.\d{1,2}$/)),
                                    v.description(
                                      'An additional fee applied to certain card retail transactions',
                                    ),
                                  ),
                                ),
                                NonSterlingPurchaseFeeRate: v.optional(
                                  v.pipe(
                                    v.pipe(v.string(), v.regex(/^-?\d{1,3}\.\d{1,4}$/)),
                                    v.description(
                                      'An additional fee rate applied to certain card retail transactions',
                                    ),
                                  ),
                                ),
                                NonSterlingTransactionFee: v.optional(
                                  v.pipe(
                                    v.pipe(v.string(), v.regex(/^-?\d{1,10}\.\d{1,2}$/)),
                                    v.description(
                                      'A fee applied to all non-Sterling card transactions',
                                    ),
                                  ),
                                ),
                                NonSterlingTransactionFeeRate: v.optional(
                                  v.pipe(
                                    v.pipe(v.string(), v.regex(/^-?\d{1,3}\.\d{1,4}$/)),
                                    v.description(
                                      'A fee rate applied to all non-Sterling card transactions',
                                    ),
                                  ),
                                ),
                                OverLimitFee: v.optional(
                                  v.pipe(
                                    v.pipe(v.string(), v.regex(/^-?\d{1,10}\.\d{1,2}$/)),
                                    v.description(
                                      'Fee applicable if the card was credited over its limit',
                                    ),
                                  ),
                                ),
                                PaymentDaysAfterStatement: v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description(
                                    'How many days after statement is the payment expected',
                                  ),
                                ),
                                PaymentSchemeExchangeFee: v.optional(
                                  v.pipe(
                                    v.pipe(v.string(), v.regex(/^-?\d{1,10}\.\d{1,2}$/)),
                                    v.description(
                                      'Any payment network fee applied to some or all non-sterling transactions that the card issuer recover directly from the cardholder',
                                    ),
                                  ),
                                ),
                                PaymentSchemeExchangeFeeRate: v.optional(
                                  v.pipe(
                                    v.pipe(v.string(), v.regex(/^-?\d{1,3}\.\d{1,4}$/)),
                                    v.description(
                                      'Any payment network fee rate applied to some or all non-sterling transactions that the card issuer recover directly from the cardholder',
                                    ),
                                  ),
                                ),
                                PaymentSchemeExchangeRate: v.optional(
                                  v.pipe(
                                    v.pipe(v.string(), v.regex(/^-?\d{1,3}\.\d{1,4}$/)),
                                    v.description(
                                      'The base exchange rate used in settlement of the transaction between issuer and scheme',
                                    ),
                                  ),
                                ),
                                PurchaseRate: v.pipe(
                                  v.pipe(v.string(), v.regex(/^-?\d{1,3}\.\d{1,4}$/)),
                                  v.description('Purchase rate'),
                                ),
                                RepaymentFrequency: v.pipe(
                                  v.picklist([
                                    'Daily',
                                    'Flexible',
                                    'Fortnightly',
                                    'HalfYearly',
                                    'Monthly',
                                    'Quarterly',
                                    'Weekly',
                                    'Yearly',
                                  ]),
                                  v.description('Repayment frequency'),
                                ),
                                RepaymentNotes: v.optional(
                                  v.pipe(v.string(), v.description('Additional notes')),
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
                                StatementAtAccountLevel: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'Describes whether there is a statement at account level',
                                  ),
                                ),
                                StatementAtPersonalLevel: v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'Describes whether there is a statement at card level',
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
                              v.description('Commercial Credit Card Item '),
                            ),
                          }),
                          v.description('Commercial Credit Card Group '),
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
                        KeyFeatures: v.pipe(v.string(), v.description('Product key features')),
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
                        OtherKeyFeatures: v.optional(
                          v.pipe(v.string(), v.description('Additional Features of the card')),
                        ),
                        PaymentHoliday: v.pipe(
                          v.boolean(),
                          v.description('Indicates whether a payment holiday is possible'),
                        ),
                        PaymentHolidayDescription: v.optional(
                          v.pipe(
                            v.string(),
                            v.description(
                              'Detailed description on the payment holiday if available',
                            ),
                          ),
                        ),
                        ProductIdentifier: v.pipe(
                          v.string(),
                          v.description(
                            'Identifier within the parent organisation for the product. Must be unique in the organisation',
                          ),
                        ),
                        ProductName: v.pipe(
                          v.string(),
                          v.description('Name of the Commercial Credit Card'),
                        ),
                        ProductSegment: v.optional(
                          v.pipe(
                            v.array(
                              v.pipe(
                                v.picklist(['Cashback', 'Corporate', 'General', 'Reward', 'SME']),
                                v.description(
                                  'Marketing or industry segment that the product is designed for',
                                ),
                              ),
                            ),
                            v.description(
                              'Marketing or industry segment that the product is designed for',
                            ),
                          ),
                        ),
                        ProductType: v.pipe(
                          v.literal('CommercialCreditCards'),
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
                            'URL provided by the parent organisation which redirects to the current T&Cs. Only applies on live products',
                          ),
                        ),
                      }),
                      v.description('Commercial Credit Card'),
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
      tags: ['CCC'],
    }),
    validator(
      'header',
      v.partial(v.object({ 'if-modified-since': v.string(), 'if-none-match': v.string() })),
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
              schema: resolver(v.partial(v.object({}))),
            },
          },
          description: 'No response',
        },
      },
      tags: ['CCC'],
    }),
    validator(
      'header',
      v.partial(v.object({ 'if-modified-since': v.string(), 'if-none-match': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
