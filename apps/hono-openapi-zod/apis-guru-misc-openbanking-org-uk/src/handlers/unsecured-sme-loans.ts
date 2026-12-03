import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const unsecuredSmeLoansHandler = new Hono()
  .get(
    '/unsecured-sme-loans',
    describeRoute({
      description: 'Gets a list of all `Unsercured SME Lending` objects.',
      responses: {
        '200': {
          content: {
            'application/prs.openbanking.opendata.v1.3+json': {
              schema: resolver(
                z.strictObject({
                  data: z.array(
                    z
                      .strictObject({
                        ArrearsTreatment: z
                          .string()
                          .meta({ description: 'Arrears treatment' })
                          .exactOptional(),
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
                        Currency: z
                          .array(
                            z
                              .string()
                              .regex(/[A-Z]{3}/)
                              .meta({ description: 'Active or Historic Currency Code' }),
                          )
                          .min(1)
                          .meta({
                            description: 'Currency of the Account. Default to GBP at present',
                          }),
                        CustomerAccessChannels: z
                          .array(
                            z
                              .enum([
                                'Branch',
                                'MobileBankingApp',
                                'Online',
                                'Phone',
                                'Post',
                                'PostOffice',
                                'Text',
                              ])
                              .meta({ description: '' }),
                          )
                          .min(1)
                          .meta({ description: 'Ways to interact with the bank' }),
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
                        FeesAndCharges: z
                          .array(
                            z
                              .strictObject({
                                Fees: z
                                  .strictObject({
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
                                    FeeDetails: z
                                      .array(
                                        z
                                          .strictObject({
                                            FeeDetail: z
                                              .strictObject({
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
                                                FeeSubDetails: z
                                                  .strictObject({
                                                    FeeAmount: z
                                                      .string()
                                                      .regex(/^-?\d{1,10}\.\d{1,2}$/)
                                                      .meta({ description: 'Fee in GBP' })
                                                      .exactOptional(),
                                                    FeeFrequency: z
                                                      .enum([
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
                                                      ])
                                                      .meta({
                                                        description:
                                                          'Triggering frequency of the fee',
                                                      }),
                                                    FeeHigherTier: z
                                                      .int()
                                                      .meta({
                                                        description:
                                                          'Higher occurrence / range boundary e.g. For returned cheques this could be 10, which means the first 10 returned cheque fits into this range',
                                                      })
                                                      .exactOptional(),
                                                    FeeLowerTier: z
                                                      .int()
                                                      .meta({
                                                        description:
                                                          'Lower occurrence / range boundary e.g. For returned cheques this could be 0, which means the first returned cheque fits into this range',
                                                      })
                                                      .exactOptional(),
                                                    FeeMax: z
                                                      .string()
                                                      .regex(/^-?\d{1,10}\.\d{1,2}$/)
                                                      .meta({ description: 'Fee in GBP' })
                                                      .exactOptional(),
                                                    FeeMin: z
                                                      .string()
                                                      .regex(/^-?\d{1,10}\.\d{1,2}$/)
                                                      .meta({ description: 'Fee in GBP' })
                                                      .exactOptional(),
                                                    FeeRate: z
                                                      .string()
                                                      .regex(/^-?\d{1,3}\.\d{1,4}$/)
                                                      .meta({ description: '% Rate' })
                                                      .exactOptional(),
                                                    FeesAndChargesNotes: z
                                                      .string()
                                                      .meta({
                                                        description:
                                                          'Supplementary information for fees and charges',
                                                      })
                                                      .exactOptional(),
                                                    Negotiable: z
                                                      .boolean()
                                                      .meta({
                                                        description:
                                                          'Indicates that this Fee Rate or Fee Amount is negotiable based on risk or other factor',
                                                      }),
                                                    RepresentativeRate: z
                                                      .string()
                                                      .regex(/^-?\d{1,3}\.\d{1,4}$/)
                                                      .meta({ description: 'Representative Rate' })
                                                      .exactOptional(),
                                                  })
                                                  .meta({ description: 'Fee Sub Details' }),
                                                FeeType: z
                                                  .enum([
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
                                                  ])
                                                  .meta({
                                                    description: 'A description of the Fee type',
                                                  }),
                                                LengthPromotionalInDays: z
                                                  .int()
                                                  .meta({
                                                    description:
                                                      'Describes the length if only a duration is given instead of a date',
                                                  })
                                                  .exactOptional(),
                                                Other: z
                                                  .string()
                                                  .meta({ description: 'Describe other fee type' })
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
                                              .meta({ description: 'Fee Detail' }),
                                            FeeSubType: z
                                              .enum([
                                                'FutureMultipleTerms',
                                                'Promotional',
                                                'Regular',
                                              ])
                                              .meta({ description: 'Fee Sub Type code' }),
                                          })
                                          .meta({ description: 'Fee Details' }),
                                      )
                                      .min(1),
                                    FeeHigherTier: z
                                      .int()
                                      .meta({
                                        description:
                                          'Higher occurrence / range boundary e.g. For returned cheques this could be 10, which means the first 10 returned cheque fits into this range',
                                      })
                                      .exactOptional(),
                                    FeeLowerTier: z
                                      .int()
                                      .meta({
                                        description:
                                          'Lower occurrence / range boundary e.g.. For returned cheques this could be 0, which means the first returned cheque fits into this range',
                                      })
                                      .exactOptional(),
                                    LengthPromotionalInDays: z
                                      .int()
                                      .meta({
                                        description:
                                          'Describes the length if only a duration is given instead of a date',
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
                                  .meta({ description: 'Fees' }),
                                ProductState: z
                                  .enum(['FutureMultipleTerms', 'Promotional', 'Regular'])
                                  .meta({
                                    description:
                                      'Describes if the offering is promotional or a description of a future state.',
                                  }),
                              })
                              .meta({ description: 'Fees And Charges' }),
                          )
                          .min(1),
                        LoanItem: z.array(
                          z
                            .strictObject({
                              CCARegulatedEntity: z.boolean(),
                              DateOfChange: z
                                .string()
                                .regex(
                                  /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                )
                                .meta({
                                  description: 'Date of the change if it refers to future terms',
                                })
                                .exactOptional(),
                              IsALowInterestRepaymentStartPossible: z.boolean(),
                              IsThisAnInterestOnlyLoan: z.boolean(),
                              LengthPromotionalInDays: z
                                .int()
                                .meta({
                                  description:
                                    'Describes the length if only a duration is given instead of a date in days',
                                })
                                .exactOptional(),
                              LoanPricing: z
                                .array(
                                  z
                                    .strictObject({
                                      IndicativeRate: z.string(),
                                      LoanLengthIncrement: z
                                        .enum([
                                          '1 year',
                                          '2 years',
                                          '3 years',
                                          '4 years',
                                          '5 years',
                                        ])
                                        .meta({ description: 'Loan Length Increments' }),
                                      LoanLengthIncrementLower: z.int(),
                                      LoanLengthIncrementUpper: z.int(),
                                      LoanSizeBandLower: z
                                        .string()
                                        .regex(/^-?\d{1,10}\.\d{1,2}$/)
                                        .meta({ description: 'Monetary amount without currency' }),
                                      LoanSizeBandUpper: z
                                        .string()
                                        .regex(/^-?\d{1,10}\.\d{1,2}$/)
                                        .meta({ description: 'Monetary amount without currency' }),
                                      Negotiable: z.boolean(),
                                      RateComparisonType: z
                                        .enum(['APR', 'AER', 'Gross', 'Net', 'RepApr'])
                                        .meta({ description: 'Rate Comparison Type' })
                                        .exactOptional(),
                                      RepaymentFrequency: z
                                        .array(
                                          z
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
                                            .meta({ description: 'Repayment Frequency Code' }),
                                        )
                                        .min(1)
                                        .refine((val) => new Set(val).size === val.length),
                                      SizeIncrement: z
                                        .enum([
                                          '£5000',
                                          '£10000',
                                          '£15000',
                                          '£20000',
                                          '£25000',
                                          'Other',
                                          'TierMaximum',
                                          'TierMinimum',
                                        ])
                                        .meta({
                                          description:
                                            'Identifier for tier only where it has been supplied under Part 8 (article 32 or the CMA order), value reflects upper tier value',
                                        }),
                                    })
                                    .meta({ description: 'Loan Pricing' }),
                                )
                                .exactOptional(),
                              ProductState: z
                                .enum(['FutureMultipleTerms', 'Promotional', 'Regular'])
                                .meta({
                                  description:
                                    'Describes if the offering is promotional or a description of a future state.',
                                }),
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
                              WillTheLoanBePaidInTrancheDrawdowns: z.boolean(),
                            })
                            .meta({ description: 'Loan Item' }),
                        ),
                        MaximumLoanAmount: z
                          .string()
                          .regex(/^-?\d{1,10}\.\d{1,2}$/)
                          .meta({ description: 'Maximum loan amount' }),
                        MaximumLoanTerm: z.int().meta({ description: 'Maximum loan term (Days)' }),
                        MinimumLoanAmount: z
                          .string()
                          .regex(/^-?\d{1,10}\.\d{1,2}$/)
                          .meta({ description: 'Minimum loan amount' }),
                        MinimumLoanTerm: z.int().meta({ description: 'Minimum term (Days)' }),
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
                        PaymentHoliday: z
                          .boolean()
                          .meta({
                            description: 'Indicates whether a repayment holiday is allowed',
                          }),
                        ProductDescription: z
                          .string()
                          .meta({
                            description:
                              'Description of the product provided by the parent Organisation',
                          }),
                        ProductIdentifier: z
                          .string()
                          .meta({
                            description:
                              'Identifier within the parent organisation for the product. Must be unique in the organisation',
                          }),
                        ProductName: z
                          .string()
                          .meta({
                            description:
                              'The short product or marketing name assigned by the parent organisation',
                          }),
                        ProductSegment: z
                          .array(
                            z
                              .enum([
                                'AgricultureSector',
                                'AllSegmentsCorporate',
                                'Corporate',
                                'FixedGroup',
                                'FlexibleBusinessLoan',
                                'GovernmentScheme',
                                'NewCustomersOnly',
                                'SmallLoan',
                                'SpecialisedSector',
                                'SwitchersOnly',
                              ])
                              .meta({
                                description:
                                  'Marketing or industry segment that the product is applicable for. Gives the sector or segment that the Loan is designed for',
                              }),
                          )
                          .min(1),
                        ProductTypeName: z
                          .enum(['FlexibleBusinessLoan', 'SmallBusinessLoan', 'SmeUnsecuredLoan'])
                          .meta({ description: 'Descriptive code for the product category' }),
                        ProductURL: z.array(z.url()).min(1),
                        TsandCs: z
                          .array(z.string())
                          .min(1)
                          .meta({
                            description:
                              'URL provided by the parent organisation which redirects to the T&Cs',
                          }),
                      })
                      .meta({ description: 'SME Loan' }),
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
          description: 'Successful response with a list of `Unsecured SME Lending` data',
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
      tags: ['SME'],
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
    '/unsecured-sme-loans',
    describeRoute({
      description: 'Gets header information on the current set of `Unsercured SME Lending` data',
      responses: {
        default: {
          content: {
            'application/prs.openbanking.opendata.v1.3+json': { schema: resolver(z.object({})) },
          },
          description: 'No response',
        },
      },
      tags: ['SME'],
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
