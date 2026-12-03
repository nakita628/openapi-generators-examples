import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                type({
                  data: type(
                    type({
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
                      Description: type('string').describe('Product description'),
                      Details: type({
                        CCSubType: type(
                          "'FutureMultipleTerms' | 'Promotional' | 'Regular'",
                        ).describe('CCC Subtype Code'),
                        CommercialCreditCardItem: type({
                          APRRate: type('string')
                            .and(/^-?\d{1,3}\.\d{1,4}$/)
                            .describe('Annual Percentage Rate'),
                          'AbilityToSetIndividualLimits?': type('boolean').describe(
                            'The ability to set separate limts on different cards in one account',
                          ),
                          AccessToOnlineDataReportingTool: type('boolean').describe(
                            'Describes whether the account have access to an online tool for reprting on expenditure',
                          ),
                          'AllocationofRepayment?': type('string').describe(
                            'Allocation rules for repayment',
                          ),
                          'AnnualAccountFeeType?': type('string').describe(
                            'Details on annual account fee, such as non payable when there is a turnover above a certain sum',
                          ),
                          AnnualFeeAmount: type('string')
                            .and(/^-?\d{1,10}\.\d{1,2}$/)
                            .describe('Standard fee on the card'),
                          'BalanceTransferInterestRatePeriod?': type(
                            "'Annual' | 'Monthly'",
                          ).describe(
                            'The period used to define the specific interest rate for balance transfers',
                          ),
                          'BalanceTransferRate?': type('string')
                            .and(/^-?\d{1,3}\.\d{1,4}$/)
                            .describe('Balance transfer rate'),
                          CardScheme: type(
                            "'Cashcard' | 'CreditMastercard' | 'CreditVisa'",
                          ).describe('Card Scheme Code'),
                          CashAdvanceRate: type('string')
                            .and(/^-?\d{1,3}\.\d{1,4}$/)
                            .describe('Cash advance rate'),
                          CashWithdrawalsAllowed: type('boolean').describe(
                            'Describes whether cash withdrawals are allowed',
                          ),
                          'CashbackPercent?': type('string')
                            .and(/^-?\d{1,3}\.\d{1,4}$/)
                            .describe('Percent of cashback on amount spend'),
                          'ChequeFeePercent?': type('string')
                            .and(/^-?\d{1,3}\.\d{1,4}$/)
                            .describe('Percentage fee on convenience cheques'),
                          ConvenienceCheque: type('boolean').describe(
                            'Describes whether the card account allow convenience cheques',
                          ),
                          'DateOfChange?': type('string')
                            .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                            .describe('Date of the change if it refers to future terms'),
                          DaysInterestFreeCreditIfPaymentFull: type('number.integer').describe(
                            'Describes how many interest free days are given if the card is fully paid at each term',
                          ),
                          ExchangeRateAdjustment: type('string')
                            .and(/^-?\d{1,3}\.\d{1,4}$/)
                            .describe(
                              'The margin added, by certain card issuers, to the scheme rate in order to arrive at the exchange rate qouted as the reference exchange rate to the cardholder',
                            ),
                          'FeesOnCheque?': type('string')
                            .and(/^-?\d{1,10}\.\d{1,2}$/)
                            .describe('Percentage fee on a convenince cheques'),
                          'ForeignCashFee?': type('string')
                            .and(/^-?\d{1,10}\.\d{1,2}$/)
                            .describe(
                              'Additional card fee applied to sterling cash withdrawal made abroad',
                            ),
                          'ForeignCashFeeRate?': type('string')
                            .and(/^-?\d{1,3}\.\d{1,4}$/)
                            .describe(
                              'Additional card fee rate applied to sterling cash withdrawal made abroad',
                            ),
                          'ForeignPurchaseFee?': type('string')
                            .and(/^-?\d{1,10}\.\d{1,2}$/)
                            .describe(
                              'Additional card fee applied to sterling retail transactions made abroad',
                            ),
                          'ForeignPurchaseFeeRate?': type('string')
                            .and(/^-?\d{1,3}\.\d{1,4}$/)
                            .describe(
                              'Additional card fee rate applied to sterling retail transactions made abroad',
                            ),
                          IssuingEmergencyCardsFees: type('string')
                            .and(/^-?\d{1,10}\.\d{1,2}$/)
                            .describe('Amount payable for issuing an emergency card'),
                          'LengthPromotionalInDays?': type('number.integer').describe(
                            'Describes the length if only a duration is given instead of a date',
                          ),
                          'MaximumNumberOfCardsPermitted?': type('number.integer').describe(
                            'The maximum numbers of cards per account',
                          ),
                          MinimumCreditLimit: type('string')
                            .and(/^-?\d{1,10}\.\d{1,2}$/)
                            .describe('Minimum £500, maximum subject to status'),
                          'MinimumLendingAmount?': type('string')
                            .and(/^-?\d{1,10}\.\d{1,2}$/)
                            .describe('The minimum lending available'),
                          'MinimumRepaymentAmount?': type('string')
                            .and(/^-?\d{1,10}\.\d{1,2}$/)
                            .describe('Minimum repayment amount'),
                          'MinimumRepaymentPercentage?': type('string')
                            .and(/^-?\d{1,3}\.\d{1,4}$/)
                            .describe('Minimum repayment as percentage'),
                          'NonSterlingCashFee?': type('string')
                            .and(/^-?\d{1,10}\.\d{1,2}$/)
                            .describe(
                              'An additional fee applied to certain card cash withdrawals. This fee also applies to cash near fees such as gambling',
                            ),
                          'NonSterlingCashFeeRate?': type('string')
                            .and(/^-?\d{1,3}\.\d{1,4}$/)
                            .describe(
                              'An additional fee rate applied to certain card cash withdrawals. This fee also applies to cash near fees such as gambling',
                            ),
                          'NonSterlingPurchaseFee?': type('string')
                            .and(/^-?\d{1,10}\.\d{1,2}$/)
                            .describe(
                              'An additional fee applied to certain card retail transactions',
                            ),
                          'NonSterlingPurchaseFeeRate?': type('string')
                            .and(/^-?\d{1,3}\.\d{1,4}$/)
                            .describe(
                              'An additional fee rate applied to certain card retail transactions',
                            ),
                          'NonSterlingTransactionFee?': type('string')
                            .and(/^-?\d{1,10}\.\d{1,2}$/)
                            .describe('A fee applied to all non-Sterling card transactions'),
                          'NonSterlingTransactionFeeRate?': type('string')
                            .and(/^-?\d{1,3}\.\d{1,4}$/)
                            .describe('A fee rate applied to all non-Sterling card transactions'),
                          'OverLimitFee?': type('string')
                            .and(/^-?\d{1,10}\.\d{1,2}$/)
                            .describe('Fee applicable if the card was credited over its limit'),
                          PaymentDaysAfterStatement: type('number.integer').describe(
                            'How many days after statement is the payment expected',
                          ),
                          'PaymentSchemeExchangeFee?': type('string')
                            .and(/^-?\d{1,10}\.\d{1,2}$/)
                            .describe(
                              'Any payment network fee applied to some or all non-sterling transactions that the card issuer recover directly from the cardholder',
                            ),
                          'PaymentSchemeExchangeFeeRate?': type('string')
                            .and(/^-?\d{1,3}\.\d{1,4}$/)
                            .describe(
                              'Any payment network fee rate applied to some or all non-sterling transactions that the card issuer recover directly from the cardholder',
                            ),
                          'PaymentSchemeExchangeRate?': type('string')
                            .and(/^-?\d{1,3}\.\d{1,4}$/)
                            .describe(
                              'The base exchange rate used in settlement of the transaction between issuer and scheme',
                            ),
                          PurchaseRate: type('string')
                            .and(/^-?\d{1,3}\.\d{1,4}$/)
                            .describe('Purchase rate'),
                          RepaymentFrequency: type(
                            "'Daily' | 'Flexible' | 'Fortnightly' | 'HalfYearly' | 'Monthly' | 'Quarterly' | 'Weekly' | 'Yearly'",
                          ).describe('Repayment frequency'),
                          'RepaymentNotes?': type('string').describe('Additional notes'),
                          'StartPromotionOrFutureTerms?': type('string')
                            .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                            .describe('Describes the start date'),
                          StatementAtAccountLevel: type('boolean').describe(
                            'Describes whether there is a statement at account level',
                          ),
                          StatementAtPersonalLevel: type('boolean').describe(
                            'Describes whether there is a statement at card level',
                          ),
                          'StopPromotionOrFutureTerms?': type('string')
                            .and(/^[0-9]{4}-(0[1-9]|(1[0|1|2]))-((0[1-9])|((1|2)[0-9])|(30|31))$/)
                            .describe('Describes the end date'),
                          '+': 'reject',
                        }).describe('Commercial Credit Card Item '),
                        '+': 'reject',
                      }).describe('Commercial Credit Card Group '),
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
                      KeyFeatures: type('string').describe('Product key features'),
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
                      'OtherKeyFeatures?': type('string').describe(
                        'Additional Features of the card',
                      ),
                      PaymentHoliday: type('boolean').describe(
                        'Indicates whether a payment holiday is possible',
                      ),
                      'PaymentHolidayDescription?': type('string').describe(
                        'Detailed description on the payment holiday if available',
                      ),
                      ProductIdentifier: type('string').describe(
                        'Identifier within the parent organisation for the product. Must be unique in the organisation',
                      ),
                      ProductName: type('string').describe('Name of the Commercial Credit Card'),
                      'ProductSegment?': type(
                        type("'Cashback' | 'Corporate' | 'General' | 'Reward' | 'SME'").describe(
                          'Marketing or industry segment that the product is designed for',
                        ),
                      )
                        .array()
                        .describe('Marketing or industry segment that the product is designed for'),
                      ProductType: type("'CommercialCreditCards'").describe(
                        'Descriptive code for the product category',
                      ),
                      ProductURL: type('string.url[]')
                        .and(type('unknown[] >= 1'))
                        .describe(
                          'URL provided by the organisation which redirects to the product (on live products only). There might be more than one product at a given URL',
                        ),
                      TsandCs: type('string[]')
                        .and(type('unknown[] >= 1'))
                        .describe(
                          'URL provided by the parent organisation which redirects to the current T&Cs. Only applies on live products',
                        ),
                      '+': 'reject',
                    }).describe('Commercial Credit Card'),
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
      tags: ['CCC'],
    }),
    validator('header', type({ 'if-modified-since?': 'string', 'if-none-match?': 'string' })),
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
            'application/prs.openbanking.opendata.v1.3+json': { schema: resolver(type({})) },
          },
          description: 'No response',
        },
      },
      tags: ['CCC'],
    }),
    validator('header', type({ 'if-modified-since?': 'string', 'if-none-match?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
