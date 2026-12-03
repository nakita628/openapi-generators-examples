import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.strictObject({
                  data: z.array(
                    z
                      .strictObject({
                        Benefits: z
                          .strictObject({
                            Benefit: z
                              .boolean()
                              .meta({
                                description: 'Describe  one or more benefits if they exist',
                              }),
                            BenefitGroup: z
                              .array(
                                z
                                  .strictObject({
                                    BenefitItem: z
                                      .strictObject({
                                        BenefitDetail: z
                                          .array(
                                            z
                                              .strictObject({
                                                BenefitDescription: z
                                                  .string()
                                                  .meta({
                                                    description:
                                                      'A textual explanation of what the benefit is',
                                                  })
                                                  .exactOptional(),
                                                BenefitID: z
                                                  .string()
                                                  .meta({
                                                    description:
                                                      'Unique benefit identifier per organisation',
                                                  })
                                                  .exactOptional(),
                                                BenefitName: z
                                                  .string()
                                                  .meta({ description: 'The name of the benefit' })
                                                  .exactOptional(),
                                                BenefitType: z
                                                  .string()
                                                  .meta({
                                                    description:
                                                      'Type that represents the nature of the benefit',
                                                  })
                                                  .exactOptional(),
                                                BenefitValue: z
                                                  .string()
                                                  .meta({
                                                    description:
                                                      'The value or values permissible for a specific benefit for an individual product representing a product characteristic',
                                                  })
                                                  .exactOptional(),
                                                Counter: z
                                                  .int()
                                                  .meta({
                                                    description:
                                                      'Counter for the criteria (e.g. number of DD)',
                                                  })
                                                  .exactOptional(),
                                                CriteriaType: z
                                                  .array(
                                                    z
                                                      .enum([
                                                        'CashDeposit',
                                                        'Deposit',
                                                        'DirectDebit',
                                                        'InitialDeposit',
                                                        'InternetLogon',
                                                        'MobileLogon',
                                                        'RegularDeposit',
                                                      ])
                                                      .meta({
                                                        description:
                                                          'Criteria that is required in order to be eligible for the Benefit',
                                                      }),
                                                  )
                                                  .exactOptional(),
                                                DefaultToAccounts: z
                                                  .boolean()
                                                  .meta({
                                                    description:
                                                      'Is the benefit part of the default account',
                                                  })
                                                  .exactOptional(),
                                                MaximumCriteria: z
                                                  .string()
                                                  .regex(/^-?\d{1,10}\.\d{1,2}$/)
                                                  .meta({
                                                    description: 'Maximum amount for the criteria',
                                                  })
                                                  .exactOptional(),
                                                MinimumCriteria: z
                                                  .string()
                                                  .regex(/^-?\d{1,10}\.\d{1,2}$/)
                                                  .meta({
                                                    description: 'Minimum amount for the criteria',
                                                  })
                                                  .exactOptional(),
                                                PromotionEndDate: z
                                                  .string()
                                                  .regex(
                                                    /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                                  )
                                                  .meta({
                                                    description:
                                                      'If the benefit is temporal the end date is when the benefit is no longer applicable',
                                                  })
                                                  .exactOptional(),
                                                PromotionStartDate: z
                                                  .string()
                                                  .regex(
                                                    /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                                  )
                                                  .meta({
                                                    description:
                                                      'If the benefit is temporal the start date is when the benefit comes into effect',
                                                  })
                                                  .exactOptional(),
                                              })
                                              .meta({ description: 'Benefit detail' }),
                                          )
                                          .exactOptional(),
                                        DateOfChange: z
                                          .string()
                                          .regex(
                                            /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                          )
                                          .meta({
                                            description:
                                              'Date of the change if it refers to future terms',
                                          })
                                          .exactOptional(),
                                        LengthPromotionalInDays: z
                                          .int()
                                          .meta({
                                            description:
                                              'Describes the length if only a duration is given instead of a date in days',
                                          })
                                          .exactOptional(),
                                        StartPromotionOrFutureTerms: z
                                          .string()
                                          .regex(
                                            /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                          )
                                          .meta({ description: 'Describes the start date' })
                                          .exactOptional(),
                                        StopPromotionOrFutureTerms: z
                                          .string()
                                          .regex(
                                            /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                          )
                                          .meta({ description: 'Describes the end date' })
                                          .exactOptional(),
                                      })
                                      .meta({ description: 'Benefit Item' }),
                                    BenefitSubType: z
                                      .enum(['FutureMultipleTerms', 'Promotional', 'Regular'])
                                      .meta({ description: 'Benefit Subtype Code' })
                                      .exactOptional(),
                                  })
                                  .meta({ description: 'Benefit Interest Group' }),
                              )
                              .exactOptional(),
                          })
                          .meta({ description: 'Benefit' }),
                        Description: z.string().meta({ description: 'Product description' }),
                        Details: z
                          .strictObject({
                            CCSubType: z
                              .enum(['FutureMultipleTerms', 'Promotional', 'Regular'])
                              .meta({ description: 'CCC Subtype Code' }),
                            CommercialCreditCardItem: z
                              .strictObject({
                                APRRate: z
                                  .string()
                                  .regex(/^-?\d{1,3}\.\d{1,4}$/)
                                  .meta({ description: 'Annual Percentage Rate' }),
                                AbilityToSetIndividualLimits: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'The ability to set separate limts on different cards in one account',
                                  })
                                  .exactOptional(),
                                AccessToOnlineDataReportingTool: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'Describes whether the account have access to an online tool for reprting on expenditure',
                                  }),
                                AllocationofRepayment: z
                                  .string()
                                  .meta({ description: 'Allocation rules for repayment' })
                                  .exactOptional(),
                                AnnualAccountFeeType: z
                                  .string()
                                  .meta({
                                    description:
                                      'Details on annual account fee, such as non payable when there is a turnover above a certain sum',
                                  })
                                  .exactOptional(),
                                AnnualFeeAmount: z
                                  .string()
                                  .regex(/^-?\d{1,10}\.\d{1,2}$/)
                                  .meta({ description: 'Standard fee on the card' }),
                                BalanceTransferInterestRatePeriod: z
                                  .enum(['Annual', 'Monthly'])
                                  .meta({
                                    description:
                                      'The period used to define the specific interest rate for balance transfers',
                                  })
                                  .exactOptional(),
                                BalanceTransferRate: z
                                  .string()
                                  .regex(/^-?\d{1,3}\.\d{1,4}$/)
                                  .meta({ description: 'Balance transfer rate' })
                                  .exactOptional(),
                                CardScheme: z
                                  .enum(['Cashcard', 'CreditMastercard', 'CreditVisa'])
                                  .meta({ description: 'Card Scheme Code' }),
                                CashAdvanceRate: z
                                  .string()
                                  .regex(/^-?\d{1,3}\.\d{1,4}$/)
                                  .meta({ description: 'Cash advance rate' }),
                                CashWithdrawalsAllowed: z
                                  .boolean()
                                  .meta({
                                    description: 'Describes whether cash withdrawals are allowed',
                                  }),
                                CashbackPercent: z
                                  .string()
                                  .regex(/^-?\d{1,3}\.\d{1,4}$/)
                                  .meta({ description: 'Percent of cashback on amount spend' })
                                  .exactOptional(),
                                ChequeFeePercent: z
                                  .string()
                                  .regex(/^-?\d{1,3}\.\d{1,4}$/)
                                  .meta({ description: 'Percentage fee on convenience cheques' })
                                  .exactOptional(),
                                ConvenienceCheque: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'Describes whether the card account allow convenience cheques',
                                  }),
                                DateOfChange: z
                                  .string()
                                  .regex(
                                    /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                  )
                                  .meta({
                                    description: 'Date of the change if it refers to future terms',
                                  })
                                  .exactOptional(),
                                DaysInterestFreeCreditIfPaymentFull: z
                                  .int()
                                  .meta({
                                    description:
                                      'Describes how many interest free days are given if the card is fully paid at each term',
                                  }),
                                ExchangeRateAdjustment: z
                                  .string()
                                  .regex(/^-?\d{1,3}\.\d{1,4}$/)
                                  .meta({
                                    description:
                                      'The margin added, by certain card issuers, to the scheme rate in order to arrive at the exchange rate qouted as the reference exchange rate to the cardholder',
                                  }),
                                FeesOnCheque: z
                                  .string()
                                  .regex(/^-?\d{1,10}\.\d{1,2}$/)
                                  .meta({ description: 'Percentage fee on a convenince cheques' })
                                  .exactOptional(),
                                ForeignCashFee: z
                                  .string()
                                  .regex(/^-?\d{1,10}\.\d{1,2}$/)
                                  .meta({
                                    description:
                                      'Additional card fee applied to sterling cash withdrawal made abroad',
                                  })
                                  .exactOptional(),
                                ForeignCashFeeRate: z
                                  .string()
                                  .regex(/^-?\d{1,3}\.\d{1,4}$/)
                                  .meta({
                                    description:
                                      'Additional card fee rate applied to sterling cash withdrawal made abroad',
                                  })
                                  .exactOptional(),
                                ForeignPurchaseFee: z
                                  .string()
                                  .regex(/^-?\d{1,10}\.\d{1,2}$/)
                                  .meta({
                                    description:
                                      'Additional card fee applied to sterling retail transactions made abroad',
                                  })
                                  .exactOptional(),
                                ForeignPurchaseFeeRate: z
                                  .string()
                                  .regex(/^-?\d{1,3}\.\d{1,4}$/)
                                  .meta({
                                    description:
                                      'Additional card fee rate applied to sterling retail transactions made abroad',
                                  })
                                  .exactOptional(),
                                IssuingEmergencyCardsFees: z
                                  .string()
                                  .regex(/^-?\d{1,10}\.\d{1,2}$/)
                                  .meta({
                                    description: 'Amount payable for issuing an emergency card',
                                  }),
                                LengthPromotionalInDays: z
                                  .int()
                                  .meta({
                                    description:
                                      'Describes the length if only a duration is given instead of a date',
                                  })
                                  .exactOptional(),
                                MaximumNumberOfCardsPermitted: z
                                  .int()
                                  .meta({ description: 'The maximum numbers of cards per account' })
                                  .exactOptional(),
                                MinimumCreditLimit: z
                                  .string()
                                  .regex(/^-?\d{1,10}\.\d{1,2}$/)
                                  .meta({ description: 'Minimum £500, maximum subject to status' }),
                                MinimumLendingAmount: z
                                  .string()
                                  .regex(/^-?\d{1,10}\.\d{1,2}$/)
                                  .meta({ description: 'The minimum lending available' })
                                  .exactOptional(),
                                MinimumRepaymentAmount: z
                                  .string()
                                  .regex(/^-?\d{1,10}\.\d{1,2}$/)
                                  .meta({ description: 'Minimum repayment amount' })
                                  .exactOptional(),
                                MinimumRepaymentPercentage: z
                                  .string()
                                  .regex(/^-?\d{1,3}\.\d{1,4}$/)
                                  .meta({ description: 'Minimum repayment as percentage' })
                                  .exactOptional(),
                                NonSterlingCashFee: z
                                  .string()
                                  .regex(/^-?\d{1,10}\.\d{1,2}$/)
                                  .meta({
                                    description:
                                      'An additional fee applied to certain card cash withdrawals. This fee also applies to cash near fees such as gambling',
                                  })
                                  .exactOptional(),
                                NonSterlingCashFeeRate: z
                                  .string()
                                  .regex(/^-?\d{1,3}\.\d{1,4}$/)
                                  .meta({
                                    description:
                                      'An additional fee rate applied to certain card cash withdrawals. This fee also applies to cash near fees such as gambling',
                                  })
                                  .exactOptional(),
                                NonSterlingPurchaseFee: z
                                  .string()
                                  .regex(/^-?\d{1,10}\.\d{1,2}$/)
                                  .meta({
                                    description:
                                      'An additional fee applied to certain card retail transactions',
                                  })
                                  .exactOptional(),
                                NonSterlingPurchaseFeeRate: z
                                  .string()
                                  .regex(/^-?\d{1,3}\.\d{1,4}$/)
                                  .meta({
                                    description:
                                      'An additional fee rate applied to certain card retail transactions',
                                  })
                                  .exactOptional(),
                                NonSterlingTransactionFee: z
                                  .string()
                                  .regex(/^-?\d{1,10}\.\d{1,2}$/)
                                  .meta({
                                    description:
                                      'A fee applied to all non-Sterling card transactions',
                                  })
                                  .exactOptional(),
                                NonSterlingTransactionFeeRate: z
                                  .string()
                                  .regex(/^-?\d{1,3}\.\d{1,4}$/)
                                  .meta({
                                    description:
                                      'A fee rate applied to all non-Sterling card transactions',
                                  })
                                  .exactOptional(),
                                OverLimitFee: z
                                  .string()
                                  .regex(/^-?\d{1,10}\.\d{1,2}$/)
                                  .meta({
                                    description:
                                      'Fee applicable if the card was credited over its limit',
                                  })
                                  .exactOptional(),
                                PaymentDaysAfterStatement: z
                                  .int()
                                  .meta({
                                    description:
                                      'How many days after statement is the payment expected',
                                  }),
                                PaymentSchemeExchangeFee: z
                                  .string()
                                  .regex(/^-?\d{1,10}\.\d{1,2}$/)
                                  .meta({
                                    description:
                                      'Any payment network fee applied to some or all non-sterling transactions that the card issuer recover directly from the cardholder',
                                  })
                                  .exactOptional(),
                                PaymentSchemeExchangeFeeRate: z
                                  .string()
                                  .regex(/^-?\d{1,3}\.\d{1,4}$/)
                                  .meta({
                                    description:
                                      'Any payment network fee rate applied to some or all non-sterling transactions that the card issuer recover directly from the cardholder',
                                  })
                                  .exactOptional(),
                                PaymentSchemeExchangeRate: z
                                  .string()
                                  .regex(/^-?\d{1,3}\.\d{1,4}$/)
                                  .meta({
                                    description:
                                      'The base exchange rate used in settlement of the transaction between issuer and scheme',
                                  })
                                  .exactOptional(),
                                PurchaseRate: z
                                  .string()
                                  .regex(/^-?\d{1,3}\.\d{1,4}$/)
                                  .meta({ description: 'Purchase rate' }),
                                RepaymentFrequency: z
                                  .enum([
                                    'Daily',
                                    'Flexible',
                                    'Fortnightly',
                                    'HalfYearly',
                                    'Monthly',
                                    'Quarterly',
                                    'Weekly',
                                    'Yearly',
                                  ])
                                  .meta({ description: 'Repayment frequency' }),
                                RepaymentNotes: z
                                  .string()
                                  .meta({ description: 'Additional notes' })
                                  .exactOptional(),
                                StartPromotionOrFutureTerms: z
                                  .string()
                                  .regex(
                                    /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                  )
                                  .meta({ description: 'Describes the start date' })
                                  .exactOptional(),
                                StatementAtAccountLevel: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'Describes whether there is a statement at account level',
                                  }),
                                StatementAtPersonalLevel: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'Describes whether there is a statement at card level',
                                  }),
                                StopPromotionOrFutureTerms: z
                                  .string()
                                  .regex(
                                    /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                  )
                                  .meta({ description: 'Describes the end date' })
                                  .exactOptional(),
                              })
                              .meta({ description: 'Commercial Credit Card Item ' }),
                          })
                          .meta({ description: 'Commercial Credit Card Group ' }),
                        Eligibility: z
                          .strictObject({
                            AgeRestricted: z
                              .boolean()
                              .meta({
                                description:
                                  "Indicates a customer's age is part of eligibility criteria",
                              }),
                            AnnualBusinessTurnover: z
                              .string()
                              .regex(/^-?\d{1,10}\.\d{1,2}$/)
                              .meta({ description: 'Annual Business Turnover' })
                              .exactOptional(),
                            AnnualBusinessTurnoverCurrency: z
                              .string()
                              .regex(/[A-Z]{3}/)
                              .meta({ description: 'Annual Business Turnover Currency' })
                              .exactOptional(),
                            Description: z
                              .string()
                              .meta({ description: 'One paragraph detailing the eligibility' }),
                            EligibilityName: z
                              .string()
                              .meta({
                                description:
                                  'Free text description, denotes non standard eligibilities not included in the code list',
                              })
                              .exactOptional(),
                            EligibilityNotes: z
                              .string()
                              .meta({
                                description:
                                  'Optional additional notes to supplement the eligibility conditions. Only used for very specific conditions',
                              })
                              .exactOptional(),
                            EligibilityType: z
                              .enum([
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
                              ])
                              .meta({ description: 'Eligibility type' })
                              .exactOptional(),
                            IncomeCondition: z
                              .string()
                              .meta({
                                description:
                                  'Stipulates any particular definition of income that applies to the income eligibility and/or method by which income must paid into the account (eg Salary DD)',
                              })
                              .exactOptional(),
                            IncomeTurnoverRelated: z
                              .boolean()
                              .meta({ description: 'Indicates if eligibility linked to income' }),
                            MarketingEligibility: z
                              .array(
                                z
                                  .enum([
                                    'ExistingCustomers',
                                    'NewCustomersOnly',
                                    'SwitchersOnly',
                                    'StartUp',
                                  ])
                                  .meta({ description: 'Specific eligibility for marketing' }),
                              )
                              .refine((val) => new Set(val).size === val.length)
                              .exactOptional(),
                            MaxNumberOfAccounts: z
                              .string()
                              .meta({
                                description:
                                  'Maximum number of the same prodcut the customer may hold',
                              })
                              .exactOptional(),
                            MaximumAge: z
                              .int()
                              .meta({
                                description: 'Maximum age, in years, allowed to hold the account',
                              })
                              .exactOptional(),
                            MaximumAgeToOpen: z
                              .int()
                              .meta({ description: 'Maximum age, in years, to open an account' })
                              .exactOptional(),
                            MaximumOpeningAmount: z
                              .boolean()
                              .meta({ description: 'A maximum amount to be deposited at opening' })
                              .exactOptional(),
                            MinIncomeTurnoverPaidIntoAccount: z
                              .int()
                              .meta({
                                description:
                                  'Minimum Income Amount required to paid into the account',
                              })
                              .exactOptional(),
                            MinimumAge: z
                              .int()
                              .meta({
                                description: 'Minimum age, in years, required to hold an account',
                              })
                              .exactOptional(),
                            MinimumDeposit: z
                              .boolean()
                              .meta({
                                description: 'A minimum deposit required to hold this account',
                              })
                              .exactOptional(),
                            MinimumIncomeFrequency: z
                              .enum([
                                'AcademicTerm',
                                'HalfYearly',
                                'Monthly',
                                'Quarterly',
                                'Weekly',
                                'Yearly',
                              ])
                              .meta({
                                description:
                                  'The frequency that the minimum mentioned before is deposited in the account. Yearly is very important for premium accounts',
                              })
                              .exactOptional(),
                            MinimumIncomeTurnoverAmount: z
                              .string()
                              .regex(/^-?\d{1,10}\.\d{1,2}$/)
                              .meta({
                                description:
                                  'Minimum income / Turnover required to hold the product',
                              })
                              .exactOptional(),
                            MinimumIncomeTurnoverCurrency: z
                              .string()
                              .regex(/[A-Z]{3}/)
                              .meta({ description: 'Minimum income / Turnover Currency' })
                              .exactOptional(),
                            MinimumOperatingBalance: z
                              .string()
                              .regex(/^-?\d{1,10}\.\d{1,2}$/)
                              .meta({ description: 'Minimum Operating Balance' })
                              .exactOptional(),
                            MinimumOperatingBalanceCurrency: z
                              .string()
                              .regex(/[A-Z]{3}/)
                              .meta({ description: 'Minimum Operating Balance currency' })
                              .exactOptional(),
                            MinimumOperatingBalanceExists: z
                              .boolean()
                              .meta({ description: 'Is there a Minimum Operating Balance?' })
                              .exactOptional(),
                            OpeningDepositMaximumAmount: z
                              .string()
                              .regex(/^-?\d{1,10}\.\d{1,2}$/)
                              .meta({ description: 'Maximum Amount to be depositing at opening' })
                              .exactOptional(),
                            OpeningDepositMaximumCurrency: z
                              .string()
                              .regex(/[A-Z]{3}/)
                              .meta({
                                description:
                                  'The currency of the Minimum Amount to be depositing at opening',
                              })
                              .exactOptional(),
                            OpeningDepositMinimum: z
                              .string()
                              .regex(/^-?\d{1,10}\.\d{1,2}$/)
                              .meta({ description: 'Minimum Amount to be held on account' })
                              .exactOptional(),
                            OpeningDepositMinimumCurrency: z
                              .string()
                              .regex(/[A-Z]{3}/)
                              .meta({
                                description:
                                  'The currency of the Minimum Amount to be depositing at opening',
                              })
                              .exactOptional(),
                            OtherFinancialHoldingRequired: z
                              .boolean()
                              .meta({
                                description:
                                  'Indicates that it is necessary to hold another product with the bank in order to be eligible for this product or feature',
                              }),
                            PreviousBankruptcy: z
                              .boolean()
                              .meta({
                                description:
                                  'Describes if a previous bankruptcy / insolvency disqualfies for this account Details in ELI-280',
                              }),
                            ResidencyRestricted: z
                              .boolean()
                              .meta({
                                description:
                                  "Indicates a customer's residency forms part of the eligibility criteria",
                              }),
                            ResidencyRestrictedRegion: z
                              .enum([
                                'UK',
                                'EEA',
                                'EU',
                                'EFTA',
                                'GB - ENG',
                                'GB - NIR',
                                'GB - SCT',
                                'GB - WLS',
                                'IRL',
                              ])
                              .meta({
                                description:
                                  'Indicates a customer must be current resident of a geographic area/country',
                              })
                              .exactOptional(),
                            SingleJointIncome: z
                              .enum(['Joint', 'SoleIncome', 'SoleOrJoint', 'Turnover'])
                              .meta({
                                description:
                                  'Minimum Income Source. For certain products a minimum income is required. This can be mandated as to the single income or to a joint income. This field describes this',
                              })
                              .exactOptional(),
                            ThirdSectorOrganisations: z
                              .boolean()
                              .meta({
                                description:
                                  'Is the product available to operate as a Clubs or Societies account?',
                              }),
                          })
                          .meta({ description: 'Eligibility' }),
                        KeyFeatures: z.string().meta({ description: 'Product key features' }),
                        Organisation: z
                          .strictObject({
                            Brand: z
                              .strictObject({
                                TrademarkID: z
                                  .string()
                                  .min(1)
                                  .max(35)
                                  .meta({
                                    description:
                                      'The trademark number that has been registered with the Intellectual Property Office. Note: The 2 letter IPO prefix should be omitted',
                                  }),
                                TrademarkIPOCode: z
                                  .enum(['UK', 'EU'])
                                  .meta({
                                    description:
                                      'The Intellectual Property Office (IPO) is the official body responsible for intellectual property (IP) rights including patents, designs, trademarks and copyright. (Code: UK or EU only)',
                                  }),
                              })
                              .meta({ description: 'Brand' }),
                            ParentOrganisation: z
                              .strictObject({
                                BIC: z
                                  .string()
                                  .regex(/[A-Z]{6}[A-Z2-9][A-NP-Z0-9]([A-Z0-9]{3})?/)
                                  .meta({ description: 'The BIC from the organisation' })
                                  .exactOptional(),
                                LEI: z
                                  .string()
                                  .regex(/^[A-Z0-9]{18,18}[0-9]{2,2}$/)
                                  .meta({ description: 'The LEI ID of the organisation' })
                                  .exactOptional(),
                                OrganisationName: z
                                  .strictObject({
                                    LegalName: z
                                      .string()
                                      .min(1)
                                      .max(35)
                                      .meta({ description: 'Legal Name of the organisation' }),
                                  })
                                  .meta({ description: 'Organisation Name' }),
                              })
                              .meta({ description: 'Parent organisation' }),
                          })
                          .meta({ description: 'Organisation' }),
                        OtherKeyFeatures: z
                          .string()
                          .meta({ description: 'Additional Features of the card' })
                          .exactOptional(),
                        PaymentHoliday: z
                          .boolean()
                          .meta({ description: 'Indicates whether a payment holiday is possible' }),
                        PaymentHolidayDescription: z
                          .string()
                          .meta({
                            description: 'Detailed description on the payment holiday if available',
                          })
                          .exactOptional(),
                        ProductIdentifier: z
                          .string()
                          .meta({
                            description:
                              'Identifier within the parent organisation for the product. Must be unique in the organisation',
                          }),
                        ProductName: z
                          .string()
                          .meta({ description: 'Name of the Commercial Credit Card' }),
                        ProductSegment: z
                          .array(
                            z
                              .enum(['Cashback', 'Corporate', 'General', 'Reward', 'SME'])
                              .meta({
                                description:
                                  'Marketing or industry segment that the product is designed for',
                              }),
                          )
                          .meta({
                            description:
                              'Marketing or industry segment that the product is designed for',
                          })
                          .exactOptional(),
                        ProductType: z
                          .literal('CommercialCreditCards')
                          .meta({ description: 'Descriptive code for the product category' }),
                        ProductURL: z
                          .array(z.url())
                          .min(1)
                          .meta({
                            description:
                              'URL provided by the organisation which redirects to the product (on live products only). There might be more than one product at a given URL',
                          }),
                        TsandCs: z
                          .array(z.string())
                          .min(1)
                          .meta({
                            description:
                              'URL provided by the parent organisation which redirects to the current T&Cs. Only applies on live products',
                          }),
                      })
                      .meta({ description: 'Commercial Credit Card' }),
                  ),
                  meta: z.strictObject({
                    Agreement: z.literal(
                      'Use of the APIs and any related data will be subject to the terms of the Open Licence and subject to terms and conditions',
                    ),
                    LastUpdated: z.iso.datetime({ offset: true }),
                    License: z
                      .literal('https://www.openbanking.org.uk/open-licence')
                      .meta({ description: 'Open Banking License' }),
                    TermsOfUse: z
                      .literal('https://www.openbanking.org.uk/terms')
                      .meta({ description: 'Open Banking Terms of Use' }),
                    TotalResults: z.int(),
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
                z.strictObject({
                  description: z.literal('You have sent a request which could not be understood.'),
                  status: z.literal('400'),
                  title: z.literal('Bad request'),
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
                z.strictObject({
                  description: z.literal(
                    'Your client has failed to submit a request, and a timeout has occurred.',
                  ),
                  status: z.literal('408'),
                  title: z.literal('Client timeout'),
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
                z.strictObject({
                  description: z.literal('You have requested this resource too often. Slow down.'),
                  status: z.literal('429'),
                  title: z.literal('Too many requests'),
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
                z.strictObject({
                  description: z.literal(
                    'An error occurred on the server. No further information is available.',
                  ),
                  status: z.literal('500'),
                  title: z.literal('Internal server error'),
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
                z.strictObject({
                  description: z.literal('The service is temporarily unavailable.'),
                  status: z.literal('503'),
                  title: z.literal('Service temporarily unavailable'),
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
                z.strictObject({
                  description: z
                    .string()
                    .meta({ description: 'Further details describing the error' }),
                  status: z
                    .string()
                    .meta({ description: 'This corresponds to the HTTP status code' }),
                  title: z.string().meta({ description: 'A short title of the type of error' }),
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
      z.object({
        'if-modified-since': z.string().exactOptional(),
        'if-none-match': z.string().exactOptional(),
      }),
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
            'application/prs.openbanking.opendata.v1.3+json': { schema: resolver(z.object({})) },
          },
          description: 'No response',
        },
      },
      tags: ['CCC'],
    }),
    validator(
      'header',
      z.object({
        'if-modified-since': z.string().exactOptional(),
        'if-none-match': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
