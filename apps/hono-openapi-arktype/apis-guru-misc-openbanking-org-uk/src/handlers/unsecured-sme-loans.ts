import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                type({
                  data: type(
                    type({
                      'ArrearsTreatment?': type('string').describe('Arrears treatment'),
                      Benefits: type({
                        Benefit: type('boolean').describe(
                          'Describe  one or more benefits if they exist',
                        ),
                        'BenefitGroup?': type(
                          type({
                            BenefitItem: type({
                              'BenefitDetail?': type(
                                type({
                                  'BenefitDescription?': type('string').describe(
                                    'A textual explanation of what the benefit is',
                                  ),
                                  'BenefitID?': type('string').describe(
                                    'Unique benefit identifier per organisation',
                                  ),
                                  'BenefitName?':
                                    type('string').describe('The name of the benefit'),
                                  'BenefitType?': type('string').describe(
                                    'Type that represents the nature of the benefit',
                                  ),
                                  'BenefitValue?': type('string').describe(
                                    'The value or values permissible for a specific benefit for an individual product representing a product characteristic',
                                  ),
                                  'Counter?': type('number.integer').describe(
                                    'Counter for the criteria (e.g. number of DD)',
                                  ),
                                  'CriteriaType?': type(
                                    type(
                                      "'CashDeposit' | 'Deposit' | 'DirectDebit' | 'InitialDeposit' | 'InternetLogon' | 'MobileLogon' | 'RegularDeposit'",
                                    ).describe(
                                      'Criteria that is required in order to be eligible for the Benefit',
                                    ),
                                  ).array(),
                                  'DefaultToAccounts?': type('boolean').describe(
                                    'Is the benefit part of the default account',
                                  ),
                                  'MaximumCriteria?': type('string')
                                    .and(/^-?\d{1,10}\.\d{1,2}$/)
                                    .describe('Maximum amount for the criteria'),
                                  'MinimumCriteria?': type('string')
                                    .and(/^-?\d{1,10}\.\d{1,2}$/)
                                    .describe('Minimum amount for the criteria'),
                                  'PromotionEndDate?': type('string')
                                    .and(
                                      /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                    )
                                    .describe(
                                      'If the benefit is temporal the end date is when the benefit is no longer applicable',
                                    ),
                                  'PromotionStartDate?': type('string')
                                    .and(
                                      /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                    )
                                    .describe(
                                      'If the benefit is temporal the start date is when the benefit comes into effect',
                                    ),
                                  '+': 'reject',
                                }).describe('Benefit detail'),
                              ).array(),
                              'DateOfChange?': type('string')
                                .and(
                                  /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                )
                                .describe('Date of the change if it refers to future terms'),
                              'LengthPromotionalInDays?': type('number.integer').describe(
                                'Describes the length if only a duration is given instead of a date in days',
                              ),
                              'StartPromotionOrFutureTerms?': type('string')
                                .and(
                                  /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                )
                                .describe('Describes the start date'),
                              'StopPromotionOrFutureTerms?': type('string')
                                .and(
                                  /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                )
                                .describe('Describes the end date'),
                              '+': 'reject',
                            }).describe('Benefit Item'),
                            'BenefitSubType?': type(
                              "'FutureMultipleTerms' | 'Promotional' | 'Regular'",
                            ).describe('Benefit Subtype Code'),
                            '+': 'reject',
                          }).describe('Benefit Interest Group'),
                        ).array(),
                        '+': 'reject',
                      }).describe('Benefit'),
                      Currency: type(
                        type(
                          type('string')
                            .and(/[A-Z]{3}/)
                            .describe('Active or Historic Currency Code'),
                        ).array(),
                      )
                        .and(type('unknown[] >= 1'))
                        .describe('Currency of the Account. Default to GBP at present'),
                      CustomerAccessChannels: type(
                        type(
                          type(
                            "'Branch' | 'MobileBankingApp' | 'Online' | 'Phone' | 'Post' | 'PostOffice' | 'Text'",
                          ).describe(''),
                        ).array(),
                      )
                        .and(type('unknown[] >= 1'))
                        .describe('Ways to interact with the bank'),
                      Eligibility: type({
                        AgeRestricted: type('boolean').describe(
                          "Indicates a customer's age is part of eligibility criteria",
                        ),
                        'AnnualBusinessTurnover?': type('string')
                          .and(/^-?\d{1,10}\.\d{1,2}$/)
                          .describe('Annual Business Turnover'),
                        'AnnualBusinessTurnoverCurrency?': type('string')
                          .and(/[A-Z]{3}/)
                          .describe('Annual Business Turnover Currency'),
                        Description: type('string').describe(
                          'One paragraph detailing the eligibility',
                        ),
                        'EligibilityName?': type('string').describe(
                          'Free text description, denotes non standard eligibilities not included in the code list',
                        ),
                        'EligibilityNotes?': type('string').describe(
                          'Optional additional notes to supplement the eligibility conditions. Only used for very specific conditions',
                        ),
                        'EligibilityType?': type
                          .enumerated(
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
                          )
                          .describe('Eligibility type'),
                        'IncomeCondition?': type('string').describe(
                          'Stipulates any particular definition of income that applies to the income eligibility and/or method by which income must paid into the account (eg Salary DD)',
                        ),
                        IncomeTurnoverRelated: type('boolean').describe(
                          'Indicates if eligibility linked to income',
                        ),
                        'MarketingEligibility?': type(
                          type(
                            "'ExistingCustomers' | 'NewCustomersOnly' | 'SwitchersOnly' | 'StartUp'",
                          ).describe('Specific eligibility for marketing'),
                        )
                          .array()
                          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
                        'MaxNumberOfAccounts?': type('string').describe(
                          'Maximum number of the same prodcut the customer may hold',
                        ),
                        'MaximumAge?': type('number.integer').describe(
                          'Maximum age, in years, allowed to hold the account',
                        ),
                        'MaximumAgeToOpen?': type('number.integer').describe(
                          'Maximum age, in years, to open an account',
                        ),
                        'MaximumOpeningAmount?': type('boolean').describe(
                          'A maximum amount to be deposited at opening',
                        ),
                        'MinIncomeTurnoverPaidIntoAccount?': type('number.integer').describe(
                          'Minimum Income Amount required to paid into the account',
                        ),
                        'MinimumAge?': type('number.integer').describe(
                          'Minimum age, in years, required to hold an account',
                        ),
                        'MinimumDeposit?': type('boolean').describe(
                          'A minimum deposit required to hold this account',
                        ),
                        'MinimumIncomeFrequency?': type(
                          "'AcademicTerm' | 'HalfYearly' | 'Monthly' | 'Quarterly' | 'Weekly' | 'Yearly'",
                        ).describe(
                          'The frequency that the minimum mentioned before is deposited in the account. Yearly is very important for premium accounts',
                        ),
                        'MinimumIncomeTurnoverAmount?': type('string')
                          .and(/^-?\d{1,10}\.\d{1,2}$/)
                          .describe('Minimum income / Turnover required to hold the product'),
                        'MinimumIncomeTurnoverCurrency?': type('string')
                          .and(/[A-Z]{3}/)
                          .describe('Minimum income / Turnover Currency'),
                        'MinimumOperatingBalance?': type('string')
                          .and(/^-?\d{1,10}\.\d{1,2}$/)
                          .describe('Minimum Operating Balance'),
                        'MinimumOperatingBalanceCurrency?': type('string')
                          .and(/[A-Z]{3}/)
                          .describe('Minimum Operating Balance currency'),
                        'MinimumOperatingBalanceExists?': type('boolean').describe(
                          'Is there a Minimum Operating Balance?',
                        ),
                        'OpeningDepositMaximumAmount?': type('string')
                          .and(/^-?\d{1,10}\.\d{1,2}$/)
                          .describe('Maximum Amount to be depositing at opening'),
                        'OpeningDepositMaximumCurrency?': type('string')
                          .and(/[A-Z]{3}/)
                          .describe(
                            'The currency of the Minimum Amount to be depositing at opening',
                          ),
                        'OpeningDepositMinimum?': type('string')
                          .and(/^-?\d{1,10}\.\d{1,2}$/)
                          .describe('Minimum Amount to be held on account'),
                        'OpeningDepositMinimumCurrency?': type('string')
                          .and(/[A-Z]{3}/)
                          .describe(
                            'The currency of the Minimum Amount to be depositing at opening',
                          ),
                        OtherFinancialHoldingRequired: type('boolean').describe(
                          'Indicates that it is necessary to hold another product with the bank in order to be eligible for this product or feature',
                        ),
                        PreviousBankruptcy: type('boolean').describe(
                          'Describes if a previous bankruptcy / insolvency disqualfies for this account Details in ELI-280',
                        ),
                        ResidencyRestricted: type('boolean').describe(
                          "Indicates a customer's residency forms part of the eligibility criteria",
                        ),
                        'ResidencyRestrictedRegion?': type(
                          "'UK' | 'EEA' | 'EU' | 'EFTA' | 'GB - ENG' | 'GB - NIR' | 'GB - SCT' | 'GB - WLS' | 'IRL'",
                        ).describe(
                          'Indicates a customer must be current resident of a geographic area/country',
                        ),
                        'SingleJointIncome?': type(
                          "'Joint' | 'SoleIncome' | 'SoleOrJoint' | 'Turnover'",
                        ).describe(
                          'Minimum Income Source. For certain products a minimum income is required. This can be mandated as to the single income or to a joint income. This field describes this',
                        ),
                        ThirdSectorOrganisations: type('boolean').describe(
                          'Is the product available to operate as a Clubs or Societies account?',
                        ),
                        '+': 'reject',
                      }).describe('Eligibility'),
                      FeesAndCharges: type(
                        type(
                          type({
                            Fees: type({
                              'DateOfChange?': type('string')
                                .and(
                                  /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                )
                                .describe('Date of the change if it refers to future terms'),
                              FeeDetails: type(
                                type(
                                  type({
                                    FeeDetail: type({
                                      'DateOfChange?': type('string')
                                        .and(
                                          /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                        )
                                        .describe(
                                          'Date of the change if it refers to future terms',
                                        ),
                                      FeeSubDetails: type({
                                        'FeeAmount?': type('string')
                                          .and(/^-?\d{1,10}\.\d{1,2}$/)
                                          .describe('Fee in GBP'),
                                        FeeFrequency: type
                                          .enumerated(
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
                                          )
                                          .describe('Triggering frequency of the fee'),
                                        'FeeHigherTier?': type('number.integer').describe(
                                          'Higher occurrence / range boundary e.g. For returned cheques this could be 10, which means the first 10 returned cheque fits into this range',
                                        ),
                                        'FeeLowerTier?': type('number.integer').describe(
                                          'Lower occurrence / range boundary e.g. For returned cheques this could be 0, which means the first returned cheque fits into this range',
                                        ),
                                        'FeeMax?': type('string')
                                          .and(/^-?\d{1,10}\.\d{1,2}$/)
                                          .describe('Fee in GBP'),
                                        'FeeMin?': type('string')
                                          .and(/^-?\d{1,10}\.\d{1,2}$/)
                                          .describe('Fee in GBP'),
                                        'FeeRate?': type('string')
                                          .and(/^-?\d{1,3}\.\d{1,4}$/)
                                          .describe('% Rate'),
                                        'FeesAndChargesNotes?': type('string').describe(
                                          'Supplementary information for fees and charges',
                                        ),
                                        Negotiable: type('boolean').describe(
                                          'Indicates that this Fee Rate or Fee Amount is negotiable based on risk or other factor',
                                        ),
                                        'RepresentativeRate?': type('string')
                                          .and(/^-?\d{1,3}\.\d{1,4}$/)
                                          .describe('Representative Rate'),
                                        '+': 'reject',
                                      }).describe('Fee Sub Details'),
                                      FeeType: type
                                        .enumerated(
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
                                        )
                                        .describe('A description of the Fee type'),
                                      'LengthPromotionalInDays?': type('number.integer').describe(
                                        'Describes the length if only a duration is given instead of a date',
                                      ),
                                      'Other?': type('string').describe('Describe other fee type'),
                                      'StartPromotionOrFutureTerms?': type('string')
                                        .and(
                                          /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                        )
                                        .describe('Describes the start date'),
                                      'StopPromotionOrFutureTerms?': type('string')
                                        .and(
                                          /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                        )
                                        .describe('Describes the end date'),
                                      '+': 'reject',
                                    }).describe('Fee Detail'),
                                    FeeSubType: type(
                                      "'FutureMultipleTerms' | 'Promotional' | 'Regular'",
                                    ).describe('Fee Sub Type code'),
                                    '+': 'reject',
                                  }).describe('Fee Details'),
                                ).array(),
                              ).and(type('unknown[] >= 1')),
                              'FeeHigherTier?': type('number.integer').describe(
                                'Higher occurrence / range boundary e.g. For returned cheques this could be 10, which means the first 10 returned cheque fits into this range',
                              ),
                              'FeeLowerTier?': type('number.integer').describe(
                                'Lower occurrence / range boundary e.g.. For returned cheques this could be 0, which means the first returned cheque fits into this range',
                              ),
                              'LengthPromotionalInDays?': type('number.integer').describe(
                                'Describes the length if only a duration is given instead of a date',
                              ),
                              'StartPromotionOrFutureTerms?': type('string')
                                .and(
                                  /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                )
                                .describe('Describes the start date'),
                              'StopPromotionOrFutureTerms?': type('string')
                                .and(
                                  /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                )
                                .describe('Describes the end date'),
                              '+': 'reject',
                            }).describe('Fees'),
                            ProductState: type(
                              "'FutureMultipleTerms' | 'Promotional' | 'Regular'",
                            ).describe(
                              'Describes if the offering is promotional or a description of a future state.',
                            ),
                            '+': 'reject',
                          }).describe('Fees And Charges'),
                        ).array(),
                      ).and(type('unknown[] >= 1')),
                      LoanItem: type(
                        type({
                          CCARegulatedEntity: 'boolean',
                          'DateOfChange?': type('string')
                            .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                            .describe('Date of the change if it refers to future terms'),
                          IsALowInterestRepaymentStartPossible: 'boolean',
                          IsThisAnInterestOnlyLoan: 'boolean',
                          'LengthPromotionalInDays?': type('number.integer').describe(
                            'Describes the length if only a duration is given instead of a date in days',
                          ),
                          'LoanPricing?': type(
                            type({
                              IndicativeRate: 'string',
                              LoanLengthIncrement: type(
                                "'1 year' | '2 years' | '3 years' | '4 years' | '5 years'",
                              ).describe('Loan Length Increments'),
                              LoanLengthIncrementLower: 'number.integer',
                              LoanLengthIncrementUpper: 'number.integer',
                              LoanSizeBandLower: type('string')
                                .and(/^-?\d{1,10}\.\d{1,2}$/)
                                .describe('Monetary amount without currency'),
                              LoanSizeBandUpper: type('string')
                                .and(/^-?\d{1,10}\.\d{1,2}$/)
                                .describe('Monetary amount without currency'),
                              Negotiable: 'boolean',
                              'RateComparisonType?': type(
                                "'APR' | 'AER' | 'Gross' | 'Net' | 'RepApr'",
                              ).describe('Rate Comparison Type'),
                              RepaymentFrequency: type(
                                type(
                                  type(
                                    "'Daily' | 'Flexible' | 'Fortnightly' | 'HalfYearly' | 'Monthly' | 'Quarterly' | 'Weekly' | 'Yearly'",
                                  ).describe('Repayment Frequency Code'),
                                ).array(),
                              )
                                .and(type('unknown[] >= 1'))
                                .narrow(
                                  (data: unknown[], ctx) => new Set(data).size === data.length,
                                ),
                              SizeIncrement: type(
                                "'£5000' | '£10000' | '£15000' | '£20000' | '£25000' | 'Other' | 'TierMaximum' | 'TierMinimum'",
                              ).describe(
                                'Identifier for tier only where it has been supplied under Part 8 (article 32 or the CMA order), value reflects upper tier value',
                              ),
                              '+': 'reject',
                            }).describe('Loan Pricing'),
                          ).array(),
                          ProductState: type(
                            "'FutureMultipleTerms' | 'Promotional' | 'Regular'",
                          ).describe(
                            'Describes if the offering is promotional or a description of a future state.',
                          ),
                          'StartPromotionOrFutureTerms?': type('string')
                            .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                            .describe('Describes the start date'),
                          'StopPromotionOrFutureTerms?': type('string')
                            .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                            .describe('Describes the end date'),
                          WillTheLoanBePaidInTrancheDrawdowns: 'boolean',
                          '+': 'reject',
                        }).describe('Loan Item'),
                      ).array(),
                      MaximumLoanAmount: type('string')
                        .and(/^-?\d{1,10}\.\d{1,2}$/)
                        .describe('Maximum loan amount'),
                      MaximumLoanTerm: type('number.integer').describe('Maximum loan term (Days)'),
                      MinimumLoanAmount: type('string')
                        .and(/^-?\d{1,10}\.\d{1,2}$/)
                        .describe('Minimum loan amount'),
                      MinimumLoanTerm: type('number.integer').describe('Minimum term (Days)'),
                      Organisation: type({
                        Brand: type({
                          TrademarkID: type('string')
                            .narrow(
                              (data, ctx) =>
                                [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                            )
                            .narrow(
                              (data, ctx) =>
                                [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
                            )
                            .describe(
                              'The trademark number that has been registered with the Intellectual Property Office. Note: The 2 letter IPO prefix should be omitted',
                            ),
                          TrademarkIPOCode: type("'UK' | 'EU'").describe(
                            'The Intellectual Property Office (IPO) is the official body responsible for intellectual property (IP) rights including patents, designs, trademarks and copyright. (Code: UK or EU only)',
                          ),
                          '+': 'reject',
                        }).describe('Brand'),
                        ParentOrganisation: type({
                          'BIC?': type('string')
                            .and(/[A-Z]{6}[A-Z2-9][A-NP-Z0-9]([A-Z0-9]{3})?/)
                            .describe('The BIC from the organisation'),
                          'LEI?': type('string')
                            .and(/^[A-Z0-9]{18,18}[0-9]{2,2}$/)
                            .describe('The LEI ID of the organisation'),
                          OrganisationName: type({
                            LegalName: type('string')
                              .narrow(
                                (data, ctx) =>
                                  [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                              )
                              .narrow(
                                (data, ctx) =>
                                  [...data].length <= 35 || ctx.mustBe('at most 35 characters'),
                              )
                              .describe('Legal Name of the organisation'),
                            '+': 'reject',
                          }).describe('Organisation Name'),
                          '+': 'reject',
                        }).describe('Parent organisation'),
                        '+': 'reject',
                      }).describe('Organisation'),
                      PaymentHoliday: type('boolean').describe(
                        'Indicates whether a repayment holiday is allowed',
                      ),
                      ProductDescription: type('string').describe(
                        'Description of the product provided by the parent Organisation',
                      ),
                      ProductIdentifier: type('string').describe(
                        'Identifier within the parent organisation for the product. Must be unique in the organisation',
                      ),
                      ProductName: type('string').describe(
                        'The short product or marketing name assigned by the parent organisation',
                      ),
                      ProductSegment: type(
                        type(
                          type(
                            "'AgricultureSector' | 'AllSegmentsCorporate' | 'Corporate' | 'FixedGroup' | 'FlexibleBusinessLoan' | 'GovernmentScheme' | 'NewCustomersOnly' | 'SmallLoan' | 'SpecialisedSector' | 'SwitchersOnly'",
                          ).describe(
                            'Marketing or industry segment that the product is applicable for. Gives the sector or segment that the Loan is designed for',
                          ),
                        ).array(),
                      ).and(type('unknown[] >= 1')),
                      ProductTypeName: type(
                        "'FlexibleBusinessLoan' | 'SmallBusinessLoan' | 'SmeUnsecuredLoan'",
                      ).describe('Descriptive code for the product category'),
                      ProductURL: type('string.url[]').and(type('unknown[] >= 1')),
                      TsandCs: type('string[]')
                        .and(type('unknown[] >= 1'))
                        .describe(
                          'URL provided by the parent organisation which redirects to the T&Cs',
                        ),
                      '+': 'reject',
                    }).describe('SME Loan'),
                  ).array(),
                  meta: type({
                    Agreement:
                      "'Use of the APIs and any related data will be subject to the terms of the Open Licence and subject to terms and conditions'",
                    LastUpdated: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                    License: type("'https://www.openbanking.org.uk/open-licence'").describe(
                      'Open Banking License',
                    ),
                    TermsOfUse: type("'https://www.openbanking.org.uk/terms'").describe(
                      'Open Banking Terms of Use',
                    ),
                    TotalResults: 'number.integer',
                    '+': 'reject',
                  }),
                  '+': 'reject',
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
                type({
                  description: "'You have sent a request which could not be understood.'",
                  status: "'400'",
                  title: "'Bad request'",
                  '+': 'reject',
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
                type({
                  description:
                    "'Your client has failed to submit a request, and a timeout has occurred.'",
                  status: "'408'",
                  title: "'Client timeout'",
                  '+': 'reject',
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
                type({
                  description: "'You have requested this resource too often. Slow down.'",
                  status: "'429'",
                  title: "'Too many requests'",
                  '+': 'reject',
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
                type({
                  description:
                    "'An error occurred on the server. No further information is available.'",
                  status: "'500'",
                  title: "'Internal server error'",
                  '+': 'reject',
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
                type({
                  description: "'The service is temporarily unavailable.'",
                  status: "'503'",
                  title: "'Service temporarily unavailable'",
                  '+': 'reject',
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
                type({
                  description: type('string').describe('Further details describing the error'),
                  status: type('string').describe('This corresponds to the HTTP status code'),
                  title: type('string').describe('A short title of the type of error'),
                  '+': 'reject',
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
    validator('header', type({ 'if-modified-since?': 'string', 'if-none-match?': 'string' })),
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
            'application/prs.openbanking.opendata.v1.3+json': { schema: resolver(type({})) },
          },
          description: 'No response',
        },
      },
      tags: ['SME'],
    }),
    validator('header', type({ 'if-modified-since?': 'string', 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
