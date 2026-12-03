import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.strictObject({
                  data: v.array(
                    v.pipe(
                      v.strictObject({
                        ArrearsTreatment: v.optional(
                          v.pipe(v.string(), v.description('Arrears treatment')),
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
                        CustomerAccessChannels: v.pipe(
                          v.pipe(
                            v.array(
                              v.pipe(
                                v.picklist([
                                  'Branch',
                                  'MobileBankingApp',
                                  'Online',
                                  'Phone',
                                  'Post',
                                  'PostOffice',
                                  'Text',
                                ]),
                                v.description(''),
                              ),
                            ),
                            v.minLength(1),
                          ),
                          v.description('Ways to interact with the bank'),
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
                        LoanItem: v.array(
                          v.pipe(
                            v.strictObject({
                              CCARegulatedEntity: v.boolean(),
                              DateOfChange: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(
                                      /^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/,
                                    ),
                                  ),
                                  v.description('Date of the change if it refers to future terms'),
                                ),
                              ),
                              IsALowInterestRepaymentStartPossible: v.boolean(),
                              IsThisAnInterestOnlyLoan: v.boolean(),
                              LengthPromotionalInDays: v.optional(
                                v.pipe(
                                  v.pipe(v.number(), v.integer()),
                                  v.description(
                                    'Describes the length if only a duration is given instead of a date in days',
                                  ),
                                ),
                              ),
                              LoanPricing: v.optional(
                                v.array(
                                  v.pipe(
                                    v.strictObject({
                                      IndicativeRate: v.string(),
                                      LoanLengthIncrement: v.pipe(
                                        v.picklist([
                                          '1 year',
                                          '2 years',
                                          '3 years',
                                          '4 years',
                                          '5 years',
                                        ]),
                                        v.description('Loan Length Increments'),
                                      ),
                                      LoanLengthIncrementLower: v.pipe(v.number(), v.integer()),
                                      LoanLengthIncrementUpper: v.pipe(v.number(), v.integer()),
                                      LoanSizeBandLower: v.pipe(
                                        v.pipe(v.string(), v.regex(/^-?\d{1,10}\.\d{1,2}$/)),
                                        v.description('Monetary amount without currency'),
                                      ),
                                      LoanSizeBandUpper: v.pipe(
                                        v.pipe(v.string(), v.regex(/^-?\d{1,10}\.\d{1,2}$/)),
                                        v.description('Monetary amount without currency'),
                                      ),
                                      Negotiable: v.boolean(),
                                      RateComparisonType: v.optional(
                                        v.pipe(
                                          v.picklist(['APR', 'AER', 'Gross', 'Net', 'RepApr']),
                                          v.description('Rate Comparison Type'),
                                        ),
                                      ),
                                      RepaymentFrequency: v.pipe(
                                        v.array(
                                          v.pipe(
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
                                            v.description('Repayment Frequency Code'),
                                          ),
                                        ),
                                        v.minLength(1),
                                        v.check((input) => new Set(input).size === input.length),
                                      ),
                                      SizeIncrement: v.pipe(
                                        v.picklist([
                                          '£5000',
                                          '£10000',
                                          '£15000',
                                          '£20000',
                                          '£25000',
                                          'Other',
                                          'TierMaximum',
                                          'TierMinimum',
                                        ]),
                                        v.description(
                                          'Identifier for tier only where it has been supplied under Part 8 (article 32 or the CMA order), value reflects upper tier value',
                                        ),
                                      ),
                                    }),
                                    v.description('Loan Pricing'),
                                  ),
                                ),
                              ),
                              ProductState: v.pipe(
                                v.picklist(['FutureMultipleTerms', 'Promotional', 'Regular']),
                                v.description(
                                  'Describes if the offering is promotional or a description of a future state.',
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
                              WillTheLoanBePaidInTrancheDrawdowns: v.boolean(),
                            }),
                            v.description('Loan Item'),
                          ),
                        ),
                        MaximumLoanAmount: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d{1,10}\.\d{1,2}$/)),
                          v.description('Maximum loan amount'),
                        ),
                        MaximumLoanTerm: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Maximum loan term (Days)'),
                        ),
                        MinimumLoanAmount: v.pipe(
                          v.pipe(v.string(), v.regex(/^-?\d{1,10}\.\d{1,2}$/)),
                          v.description('Minimum loan amount'),
                        ),
                        MinimumLoanTerm: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Minimum term (Days)'),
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
                        PaymentHoliday: v.pipe(
                          v.boolean(),
                          v.description('Indicates whether a repayment holiday is allowed'),
                        ),
                        ProductDescription: v.pipe(
                          v.string(),
                          v.description(
                            'Description of the product provided by the parent Organisation',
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
                          v.description(
                            'The short product or marketing name assigned by the parent organisation',
                          ),
                        ),
                        ProductSegment: v.pipe(
                          v.array(
                            v.pipe(
                              v.picklist([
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
                              ]),
                              v.description(
                                'Marketing or industry segment that the product is applicable for. Gives the sector or segment that the Loan is designed for',
                              ),
                            ),
                          ),
                          v.minLength(1),
                        ),
                        ProductTypeName: v.pipe(
                          v.picklist([
                            'FlexibleBusinessLoan',
                            'SmallBusinessLoan',
                            'SmeUnsecuredLoan',
                          ]),
                          v.description('Descriptive code for the product category'),
                        ),
                        ProductURL: v.pipe(v.array(v.pipe(v.string(), v.url())), v.minLength(1)),
                        TsandCs: v.pipe(
                          v.pipe(v.array(v.string()), v.minLength(1)),
                          v.description(
                            'URL provided by the parent organisation which redirects to the T&Cs',
                          ),
                        ),
                      }),
                      v.description('SME Loan'),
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
      tags: ['SME'],
    }),
    validator(
      'header',
      v.partial(v.object({ 'if-modified-since': v.string(), 'if-none-match': v.string() })),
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
            'application/prs.openbanking.opendata.v1.3+json': {
              schema: resolver(v.partial(v.object({}))),
            },
          },
          description: 'No response',
        },
      },
      tags: ['SME'],
    }),
    validator(
      'header',
      v.partial(v.object({ 'if-modified-since': v.string(), 'if-none-match': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
