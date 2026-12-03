import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ACHDetailsSchema = type({ 'custInitAch?': 'boolean', 'bankName?': 'string' })

export type ACHDetails = typeof ACHDetailsSchema.infer

export const AUSExposureDetailsTypeSchema = type({
  'ausExposureRelationship?': 'string',
  'personName?': 'string',
  'licenseNumber?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type AUSExposureDetailsType = typeof AUSExposureDetailsTypeSchema.infer

export const AbandonAccountSchema = type({ 'accountId?': 'string' })

export type AbandonAccount = typeof AbandonAccountSchema.infer

export const AcatsPositionV2Schema = type(type({ conid: 'number' })).or(
  type({
    tradingInstrumentDescription: type({
      securityIdType: "'CUSIP' | 'ISIN' | 'CASH'",
      securityId: 'string',
      assetType: "'STK' | 'CASH' | 'UNKNOWN' | 'BILL' | 'BOND' | 'FUND' | 'OPT' | 'WAR'",
    }).narrow((data) => Object.keys(data).length <= 3),
  }),
)

export type AcatsPositionV2 = typeof AcatsPositionV2Schema.infer

export const AccountConfigurationTypeSchema = type({ 'type?': 'string', 'value?': 'boolean' })

export type AccountConfigurationType = typeof AccountConfigurationTypeSchema.infer

export const TradingPermissionSchema = type({
  'assetClass?':
    "'BILL' | 'BOND' | 'CASH' | 'CFD' | 'COMB' | 'FOP' | 'FUND' | 'FUT' | 'OPT' | 'SSF' | 'STK' | 'WAR' | 'MRGN' | 'CLP'",
  'exchangeGroup?': 'string',
  'country?': type.enumerated(
    'ALL',
    'AUSTRALIA',
    'AUSTRIA',
    'BELGIUM',
    'CANADA',
    'FRANCE',
    'GERMANY',
    'HONG KONG',
    'ITALY',
    'JAPAN',
    'KOREA',
    'MEXICO',
    'NORWAY',
    'SINGAPORE',
    'SPAIN',
    'SWEDEN',
    'SWITZERLAND',
    'THE NETHERLANDS',
    'UNITED KINGDOM',
    'UNITED STATES',
    'HK-CHINA',
  ),
  'product?':
    "'BONDS' | 'FUTURES' | 'FOREX' | 'FUTURES OPTIONS' | 'MUTUAL FUNDS' | 'STOCKS' | 'SINGLE STOCK FUTURES' | 'OPTIONS' | 'STOCK OPTIONS' | 'WARRANTS'",
})

export type TradingPermission = typeof TradingPermissionSchema.infer

export const CommissionConfigSchema = type({
  'style?': "'Bundled' | 'Unbundled'",
  'type?': "'Commodities' | 'Securities'",
})

export type CommissionConfig = typeof CommissionConfigSchema.infer

export const ExchangeAccessSchema = type({
  'assetClass?':
    "'BILL' | 'BOND' | 'CASH' | 'CFD' | 'COMB' | 'FOP' | 'FUND' | 'FUT' | 'OPT' | 'SSF' | 'STK' | 'WAR' | 'MRGN' | 'CLP'",
  'exchange?': "'NYSE' | 'AMEX' | 'NASDAQ' | 'CBOE' | 'ISE' | 'BOX' | 'PHLX' | 'PSE'",
})

export type ExchangeAccess = typeof ExchangeAccessSchema.infer

export const DVPInstructionSchema = type({
  'id?': 'string',
  'externalId?': 'string',
  'externalAccountID?': 'string',
  'accountID?': 'string',
  'name?': 'string',
  'type?': "'DTCID' | 'NSCC' | 'CMTA' | 'GUS' | 'OCCSSF'",
  'role?': "'E' | 'C' | 'B'",
  'agentID?': 'string',
  'firmID?': 'string',
  'agentName?': 'string',
  'accountName?': 'string',
  'dayDoID?': 'string',
  'txGroupCode?': "'G' | 'Z' | 'R' | 'N'",
  'brokerCode?': 'string',
  'assetClass?':
    "'BILL' | 'BOND' | 'CASH' | 'CFD' | 'COMB' | 'FOP' | 'FUND' | 'FUT' | 'OPT' | 'SSF' | 'STK' | 'WAR' | 'MRGN' | 'CLP'",
  'exchange?': "'NYSE' | 'AMEX' | 'NASDAQ' | 'CBOE' | 'ISE' | 'BOX' | 'PHLX' | 'PSE'",
  'prepayTax?': 'boolean',
  'prepayCommission?': 'boolean',
  'expiry?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'default?': 'boolean',
})

export type DVPInstruction = typeof DVPInstructionSchema.infer

export const OrderValueLimitsSchema = type({
  'maxOrderValue?': 'number',
  'maxGrossValue?': 'number',
  'maxNetValue?': 'number',
  'netContractLimit?': 'number',
})

export type OrderValueLimits = typeof OrderValueLimitsSchema.infer

export const EFPQuantityLimitsSchema = type({
  'maxNominalEfpPerOrder?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'maxNetEfpTrades?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'maxGrossEfpTrades?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type EFPQuantityLimits = typeof EFPQuantityLimitsSchema.infer

export const OrderQuantityLimitSchema = type({
  'asset?':
    "'BILL' | 'BOND' | 'CASH' | 'CFD' | 'COMB' | 'FOP' | 'FUND' | 'FUT' | 'OPT' | 'SSF' | 'STK' | 'WAR' | 'MRGN' | 'CLP'",
  'quantity?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type OrderQuantityLimit = typeof OrderQuantityLimitSchema.infer

export const DayQuantityLimitSchema = type({
  'asset?':
    "'BILL' | 'BOND' | 'CASH' | 'CFD' | 'COMB' | 'FOP' | 'FUND' | 'FUT' | 'OPT' | 'SSF' | 'STK' | 'WAR' | 'MRGN' | 'CLP'",
  'quantity?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type DayQuantityLimit = typeof DayQuantityLimitSchema.infer

export const TradingLimitsSchema = type({
  'orderValueLimits?': OrderValueLimitsSchema,
  'efpQuantityLimits?': EFPQuantityLimitsSchema,
  'orderQuantityLimits?': type(OrderQuantityLimitSchema).array(),
  'dayQuantityLimits?': type(DayQuantityLimitSchema).array(),
})

export type TradingLimits = typeof TradingLimitsSchema.infer

export const MarkupStaircaseTypeSchema = type({ 'amount?': 'number', 'break?': 'number' })

export type MarkupStaircaseType = typeof MarkupStaircaseTypeSchema.infer

export const CommissionMarkupTypeSchema = type({
  'stairs?': type(MarkupStaircaseTypeSchema).array(),
  'code?': 'string',
  'minimum?': 'number',
  'maximum?': 'number',
  'type?': "'FA' | 'FM' | 'PM'",
  'amount?': 'number',
  'plusCost?': 'boolean',
  'ticketCharge?': 'number',
})

export type CommissionMarkupType = typeof CommissionMarkupTypeSchema.infer

export const CommissionScheduleTypeSchema = type({
  'markups?': type(CommissionMarkupTypeSchema).array(),
  'pricingStructure?': "'FIXED' | 'TIERED'",
})

export type CommissionScheduleType = typeof CommissionScheduleTypeSchema.infer

export const AnnualBlendedPercentageSchema = type({
  'blendedFrom?': 'string',
  'blendedTo?': 'string',
  'percentage?': 'string',
})

export type AnnualBlendedPercentage = typeof AnnualBlendedPercentageSchema.infer

export const NAVRangeTypeSchema = type({ 'min?': 'number', 'max?': 'number', 'maxFee?': 'number' })

export type NAVRangeType = typeof NAVRangeTypeSchema.infer

export const AutomatedWrapFeeDetailsTypeSchema = type({
  'perTradeMarkups?': CommissionScheduleTypeSchema,
  'annualBlendedPercentages?': type(AnnualBlendedPercentageSchema).array(),
  'navRanges?': type(NAVRangeTypeSchema).array(),
  'type?': type.enumerated(
    'ANNUALFLATFEE',
    'ANNUALFLATFEE_MONTHLY',
    'ANNUALFLATFEE_QUATERLY',
    'PERCENTOFEQUITY',
    'PERCENTOFEQUITY_MONTHLY',
    'PERCENTOFEQUITY_EOM',
    'PERCENTOFEQUITY_QUATERLY',
    'PERCENTOFEQUITY_QUARTERLY',
    'PERCENTOFEQUITY_EOQ',
    'BLENDEDPERCENTOFEQUITY',
    'BLENDEDPERCENTOFEQUITY_MONTHLY',
    'BLENDEDPERCENTOFEQUITY_EOM',
    'BLENDEDPERCENTOFEQUITY_QUARTERLY',
    'BLENDEDPERCENTOFEQUITY_EOQ',
    'INVOICE_LIMIT',
    'INVOICE_LIMIT_Q',
    'PERCENTOFPROFIT',
    'PERCENTOFPROFIT_QUARTER',
    'PERTRADE',
    'PERCENTOFNLV_CAP',
    'PERCENTOFNLV_CAP_EOPEQTY',
    'PERCENTOFNLV_CAP_Q',
    'PERCENTOFNLV_CAP_EOPEQTY_Q',
  ),
  'maxFee?': 'number',
  'numContracts?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'postFrequency?': 'string',
  'percentOfNLVCap?': 'string',
  'percentOfNLVCapQ?': 'string',
})

export type AutomatedWrapFeeDetailsType = typeof AutomatedWrapFeeDetailsTypeSchema.infer

export const HighWaterMarkConfigurationTypeSchema = type({
  'numberOfPeriods?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'prorateForWithdrawals?': 'boolean',
})

export type HighWaterMarkConfigurationType = typeof HighWaterMarkConfigurationTypeSchema.infer

export const PreviousLossesTypeSchema = type({
  'loss?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'quarter?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'year?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'currency?': 'string',
})

export type PreviousLossesType = typeof PreviousLossesTypeSchema.infer

export const HighWaterMarkTypeSchema = type({
  'hwm?': HighWaterMarkConfigurationTypeSchema,
  'previousLosses?': type(PreviousLossesTypeSchema).array(),
})

export type HighWaterMarkType = typeof HighWaterMarkTypeSchema.infer

export const AdvisorWrapFeesTypeSchema = type({
  'automatedFeesDetails?': type(AutomatedWrapFeeDetailsTypeSchema).array(),
  'highWaterMarkConfigHwma?': HighWaterMarkTypeSchema,
  'highWaterMarkConfigHwmq?': HighWaterMarkTypeSchema,
  'strategy?': "'AUTOMATED' | 'DIRECTBILLING' | 'NO_FEE'",
  'chargeAdvisor?': 'boolean',
  'chargeOtherFeesToAdvisor?': 'boolean',
})

export type AdvisorWrapFeesType = typeof AdvisorWrapFeesTypeSchema.infer

export const InterestMarkupTypeSchema = type({
  'currency?': type.enumerated(
    'USD',
    'EUR',
    'GBP',
    'CAD',
    'JPY',
    'HKD',
    'AUD',
    'CHF',
    'MXN',
    'SEK',
    'NZD',
    'HUF',
    'CZK',
    'CNH',
    'DKK',
    'RUB',
    'ILS',
    'NOK',
    'SGD',
    'PLN',
    'ZAR',
    'AED',
    'KRW',
    'SAR',
    'TRY',
    'RON',
    'BGN',
  ),
  'debitMarkup?': 'number',
  'ibDebitMarkup?': 'number',
  'creditMarkdown?': 'number',
  'shortCreditMarkdown?': 'number',
  'shortCfdCreditMarkdown?': 'number',
  'longCfdDebitMarkdown?': 'number',
  'shortIndexCfdCreditMarkdown?': 'number',
  'longIndexCfdDebitMarkdown?': 'number',
  'shortFxCfdMarkup?': 'number',
  'longFxCfdMarkdown?': 'number',
})

export type InterestMarkupType = typeof InterestMarkupTypeSchema.infer

export const IndividualNameSchema = type({
  'salutation?': "'Mr.' | 'Mrs.' | 'Ms.' | 'Dr.' | 'Mx.' | 'Ind.'",
  'first?': 'string',
  'last?': 'string',
  'middle?': 'string',
  'suffix?': "'Jr.' | 'Sr.' | 'I' | 'II' | 'III' | 'IV' | 'V'",
  'title?': 'string',
})

export type IndividualName = typeof IndividualNameSchema.infer

export const ResidenceAddressSchema = type({
  'street1?': type('string').describe('Street which applicant resides'),
  'street2?': type('string').describe('Street which applicant resides'),
  'city?': type('string').describe('City which the applicant resides.'),
  'state?': type('string').describe('State/Province which the applicant resides.'),
  'country?': type('string').describe('Country which the applicant resides.'),
  'postalCode?': type('string').describe(
    'Postal / Zip code.For countries that do not provide postal code, please enter 00000',
  ),
}).describe(
  'Provide the residential address where the applicant physically resides. <br><ul><li>If the mailing address is different from the address provided in Residence element, THEN you will also include MailingAddress element.</li><li>Post Office Box is not accepted for Residential Address.</li><li>Our system validates street_1 and street_2 included within Residence attribute to ensure Post Office Box address is not provided.</li><li>An error will be thrown if the below combinations are included within street_1 OR street_2:</li><ul><li>PB</li><li>PO Box</li><li>Post Office Box</li><li>P.O. Box</li><li>In care of</li><li>General Delivery</li><li>Regular Expression to validate street_1 and street_2:</li></ul></ul>English: (?:P(?:ost(?:al)?)?[\\.\\-\\s]*(?:(?:O(?:ffice)?[\\.\\s]*)?B(?:ox|in|\\b|\\d)|o(?:ffice|\\b)(?:[-\\s]*\\d)|code)|box[-\\s]*\\d)<br>Chinese Simplified: PO Box    (?i)\\b((邮政信箱) [0-9]*)\\bChinese Traditional: PO Box   (?i)\\b((郵政信箱) [0-9]*)\\b',
)

export type ResidenceAddress = typeof ResidenceAddressSchema.infer

export const AddressSchema = type({
  'street1?': 'string',
  'street2?': 'string',
  'city?': 'string',
  'state?': 'string',
  'country?': 'string',
  'postalCode?': 'string',
})

export type Address = typeof AddressSchema.infer

export const PhoneInfoSchema = type({
  'type?':
    "'Work' | 'Home' | 'Fax' | 'Mobile' | 'Mobile (work)' | 'Mobile (other)' | 'Business' | 'Other (voice)'",
  'number?': 'string',
  'country?': 'string',
  'verified?': 'boolean',
})

export type PhoneInfo = typeof PhoneInfoSchema.infer

export const IdentityDocumentSchema = type({
  issuingCountry: type('string').describe('ISO alpha-3 country code of the issuing country.'),
  docType: type(
    "'DRIVERS_LICENSE' | 'PROOF_OF_AGE' | 'NATIONAL_ID' | 'PASSPORT' | 'ALIEN_ID' | 'MEDICARE_CARD' | 'TAX_ID' | 'HK_AND_MACAU_ENTRY_PERMIT' | 'SSN' | 'SIN'",
  ).describe('Type of identity document.'),
  docId: type('string').describe('Primary document number.'),
  'docId2?': type('string').describe(
    'Secondary document number, required when the document type mandates a secondary number.',
  ),
  'issuingState?': type('string').describe(
    'State or province code of issuance (ISO 3166-2). Required for DRIVERS_LICENSE issued by AUS.',
  ),
  'cardColor?': type("'BLUE' | 'GREEN' | 'YELLOW'").describe(
    'Colour of the MEDICARE_CARD. Required for MEDICARE_CARD, ignored for other document types.',
  ),
  'expirationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Expiration date of the identity document.'),
}).describe('List of identity documents for MiFIR compliance.')

export type IdentityDocument = typeof IdentityDocumentSchema.infer

export const IdentificationSchema = type({
  'citizenship?': type('string').describe(
    "Citizenship of the applicant.<br>If citizenship, citizenship2, OR citizenship3 is classified as a ‘Prohibited Country', THEN ProhibitedCountryQuestionnaire is required.<br>List of Prohibited Countries an be obtained using /getEnumerations<br>Preferred id document by IssuingCountry",
  ),
  'citizenship2?': type('string').describe(
    "If the applicant has multiple citizenship, provide the additional citizenship of the applicant.<br>If citizenship, citizenship2, OR citizenship3 is classified as a ‘Prohibited Country', THEN ProhibitedCountryQuestionnaire is required.<br>List of Prohibited Countries an be obtained using /getEnumerations<br>Preferred id document by IssuingCountry",
  ),
  'citizenship3?': type('string').describe(
    "If the applicant has multiple citizenship, provide the additional citizenship of the applicant.<br>If citizenship, citizenship2, OR citizenship3 is classified as a ‘Prohibited Country', THEN ProhibitedCountryQuestionnaire is required.<br>List of Prohibited Countries an be obtained using /getEnumerations<br>Preferred id document by IssuingCountry",
  ),
  'ssn?': type('string').describe(
    'Social security number, required for US Residents and citizens.',
  ),
  'sin?': type('string').describe(
    'Social insurance number, required for Canada Residents and citizens.',
  ),
  'driversLicense?': type('string').describe(
    'Drivers License<br>Pattern for AUS: ^.{0,64}$<br>Pattern for NZL: ^[A-Z]{2}\\d{6}$',
  ),
  'passport?': type('string').describe('Passport'),
  'alienCard?': type('string').describe('Alien Card'),
  'hkTravelPermit?': type('string').describe('HK and Macao Travel Permit'),
  'medicareCard?': type('string').describe('Only applicable for Australia residents.'),
  'cardColor?': type("'BLUE' | 'GREEN' | 'YELLOW'").describe(
    'Required if MedicareCard is provided.',
  ),
  'medicareReference?': type('string').describe('Required if MedicareCard is provided.'),
  'nationalCard?': type('string').describe(
    'National Identification Card<br>Pattern by Country-<br> ARG: ^\\d{8}$<br>AUS: ^(\\d{8}|\\d{9})$<br>BRA: ^\\d{11}$<br>CHN: ^\\d{17}(\\d|X)$<br>DNK: ^\\d{10}$<br>ESP: ^\\d{8}[A-Z]$<br>FRA: ^\\d{15}$<br>FRA: ^\\d{4}([A-Z]|\\d){3}\\d{5}$<br>ITA: ^([A-Z]{2}\\d{7}|\\d{7}[A-Z]{2}|[A-Z]{2}\\d{5}[A-Z]{2})$<br>ITA: ^[A-Z]{6}\\d{2}[A-Z]\\d{2}[A-Z]\\d{3}[A-Z]$<br>MEX: ^[A-Z]{4}\\d{6}[A-Z]{6}\\d{2}$<br>MYZ: ^\\d{12}$<br>RUS: ^\\d{10}$<br>RUS: ^\\d{9}$<br>SGP: ^[A-Z]\\d{7}[A-Z]$<br>SWE: ^(\\d{10}|\\d{12})$<br>TUR: ^\\d{11}$<br>ZAF: ^\\d{13}$',
  ),
  'issuingCountry?': type('string').describe('Issuing country of the ID document.'),
  'issuingState?': type('string').describe('Issuing state of the ID document.'),
  'rta?': type('string').describe(
    'Only applicable IF ID_Type=DriversLicense AND IssuingCountry=AUS',
  ),
  'legalResidenceCountry?': 'string',
  'legalResidenceState?': 'string',
  'educationalQualification?': 'string',
  'fathersName?': 'string',
  'greenCard?': 'boolean',
  'panNumber?': type('string').describe(
    'India PanCard, required for India Residents and citizens.',
  ),
  'taxId?': type('string').describe(
    'Tax ID TIN within <TaxResidencies>foreign_tax_id within <W8Ben>',
  ),
  'proofOfAgeCard?': 'string',
  'expire?': type('boolean').describe('Indicate IF ID document has an ExpirationDate.'),
  'expirationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Provide expiration date of the ID document. Cannot be past date.'),
  'identityDocuments?': type(IdentityDocumentSchema)
    .array()
    .describe('List of identity documents for MiFIR compliance.'),
}).describe('Identification information of the associated person.')

export type Identification = typeof IdentificationSchema.infer

export const EmploymentDetailsSchema = type({
  'employer?': 'string',
  'occupation?': 'string',
  'description?': 'string',
  'employerBusiness?': 'string',
  'employerAddress?': AddressSchema,
  'employerPhone?': 'string',
  'emplCountryResCountryDetails?': 'string',
  'businessDescription?': 'string',
})

export type EmploymentDetails = typeof EmploymentDetailsSchema.infer

export const TaxResidencySchema = type({
  'country?': 'string',
  'tin?': 'string',
  'tinType?': "'SSN' | 'EIN' | 'NonUS_NationalId'",
})

export type TaxResidency = typeof TaxResidencySchema.infer

export const LocalTaxFormSchema = type({
  'taxAuthority?': "'ISRAEL_TA' | 'CANADA_TA' | 'RUSSIA_TA' | 'SWEDEN_TA' | 'AUSTRALIA_TA'",
  'qualified?': 'boolean',
  'treatyCountry?': 'string',
})

export type LocalTaxForm = typeof LocalTaxFormSchema.infer

export const FormW9Schema = type({
  'localTaxForms?': type(LocalTaxFormSchema).array(),
  'name?': 'string',
  'businessName?': 'string',
  'customerType?': "'Individual' | 'Corporation' | 'Partnership' | 'LLC' | 'Other'",
  'taxClassification?': 'string',
  'otherCustomerType?': 'string',
  'tin?': 'string',
  'tinType?': "'SSN' | 'EIN' | 'NonUS_NationalId'",
  'cert1?': 'boolean',
  'cert2?': 'boolean',
  'cert3?': 'boolean',
  'cert4?': 'boolean',
  'signatureType?': "'Electronic' | 'Physical'",
  'blankForm?': 'boolean',
  'taxFormFile?': 'string',
  'proprietaryFormNumber?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type FormW9 = typeof FormW9Schema.infer

export const FormW8BENSchema = type({
  'localTaxForms?': type(LocalTaxFormSchema).array(),
  'name?': 'string',
  'tin?': 'string',
  'foreignTaxId?': 'string',
  'tinOrExplanationRequired?': 'boolean',
  'explanation?': "'US_TIN' | 'TIN_NOT_DISCLOSED' | 'TIN_NOT_REQUIRED' | 'TIN_NOT_ISSUED'",
  'referenceNumber?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'part29ACountry?': 'string',
  'cert?': 'boolean',
  'signatureType?': "'Electronic' | 'Physical'",
  'blankForm?': 'boolean',
  'taxFormFile?': 'string',
  'proprietaryFormNumber?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'electronicFormat?': 'boolean',
  'submitDate?': 'string',
})

export type FormW8BEN = typeof FormW8BENSchema.infer

export const FormCRSSchema = type({
  'controllingPersonDesignation?': "'SENIOR_MGMT_OFFICER' | 'BY_OWNERSHIP' | 'BY_OTHER_MEANS'",
  'oecdStatus?':
    "'DEPOSITORY_INSTITUTION' | 'CUSTODIAL_INSTITUTION' | 'SPECIFIED_INSURANCE_COMPANY' | 'INVESTMENT_ENTITY_IN_NONPARTICIPATING_JURISDICTION' | 'INVESTMENT_ENTITY_NOT_LISTED' | 'PUBLICLY_TRADED_CORPORATION_OR_AFFILIATE' | 'OTHER_ACTIVE_NON_FINANCIAL_ENTITY' | 'PASSIVE_NON_FINANCIAL_ENTITY' | 'EXEMPT_RETIREMENT_PLAN' | 'NON_REPORTING_FI' | 'OTHER_INVESTMENT_ENTITY' | 'FINANCIAL_INSTITUTION' | 'NON_REPORTING_FINANCIAL_INSTITUTION'",
})

export type FormCRS = typeof FormCRSSchema.infer

export const ProhibitedQuestionnaireDetailSchema = type({
  'code?':
    "'PASSPORT' | 'CITIZENSHIP' | 'BUSINESSDEALINGS' | 'FINANCIALACCOUNTS' | 'RESIDENT' | 'MULTI' | 'BIRTH'",
  'status?': 'boolean',
  'details?': 'string',
})

export type ProhibitedQuestionnaireDetail = typeof ProhibitedQuestionnaireDetailSchema.infer

export const ProhibitedCountryQuestionnaireListSchema = type({
  'prohibitedQuestionnaireDetail?': type(ProhibitedQuestionnaireDetailSchema).array(),
  'accountId?': 'string',
  'externalId?': 'string',
  'entityId?': 'string',
})

export type ProhibitedCountryQuestionnaireList =
  typeof ProhibitedCountryQuestionnaireListSchema.infer

export const TitleSchema = type({
  'value?': 'string',
  'code?': type.enumerated(
    'Account Holder',
    'FIRST HOLDER',
    'SECOND HOLDER',
    'TRADER',
    'CEO',
    'SECRETARY',
    'TREASURER',
    'OWNER',
    'PRINCIPAL',
    'SHAREHOLDER',
    'TRUSTEE',
    'BENEFICIARY',
    'GRANTOR',
    'Employee',
    'CONTINGENT',
    'IRA_BENEFICIARY',
    'IRA DECEDENT',
    'COMP_OFFICER',
    'Other Officer',
    'Controlling Officer',
    'SIGNATORY',
    'NON-EMPLOYEE',
    'CUSTODIAN',
    'SUCCESSOR_CUSTODIAN',
    'DIRECTOR',
    'PARTNER',
    'CUSTODIAN EMPLOYEE',
    'SUCCESSOR CUSTODIAN EMPLOYEE',
    'SPOUSE',
    'Successor Holder',
    'Registered Contact',
  ),
})

export type Title = typeof TitleSchema.infer

export const IRADecedentSchema = type({
  'name?': IndividualNameSchema,
  'nativeName?': IndividualNameSchema,
  'birthName?': IndividualNameSchema,
  'motherMaidenName?': IndividualNameSchema,
  'dateOfBirth?': type('string').describe(
    'Date of birth of the applicant. The applicant must be 18 years or older to open an account. <br><ul><li>If the YYY-MM-DD < 18 years error will be triggered and the account will not be created.</li><li>If YYYY-MM-DD < 21 the applicant is restricted to opening a CASH account only.</li><li>UGMA and UTMA accounts are available for minors 18 years of age or younger. An individual or entity who manages an account for a minor until that minor reaches a specific age. Available to US residents only.</li><li>This application must be opened using the front-end application which is available within the IBKR Portal.</li><li>Assets held in a single account managed by a single Custodian user.</li><li>Error will be thrown if dateOfBirth is any value other than YYYY-MM-DD.</li></ul>',
  ),
  'countryOfBirth?': 'string',
  'cityOfBirth?': 'string',
  'gender?': "'M' | 'F' | 'Male' | 'Female'",
  'maritalStatus?': "'S' | 'M' | 'W' | 'D' | 'C'",
  'numDependents?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'residenceAddress?': ResidenceAddressSchema,
  'mailingAddress?': AddressSchema,
  'phones?': type(PhoneInfoSchema).array(),
  'email?': 'string',
  'identification?': IdentificationSchema,
  'employmentType?': 'string',
  'employmentDetails?': EmploymentDetailsSchema,
  'employeeTitle?': 'string',
  'taxResidencies?': type(TaxResidencySchema).array(),
  'w9?': FormW9Schema,
  'w8Ben?': FormW8BENSchema,
  'crs?': FormCRSSchema,
  'prohibitedCountryQuestionnaire?': ProhibitedCountryQuestionnaireListSchema,
  'id?': 'string',
  'externalId?': 'string',
  'userId?': 'string',
  'sameMailAddress?': 'boolean',
  'authorizedToSignOnBehalfOfOwner?': 'boolean',
  'authorizedTrader?': 'boolean',
  'usTaxResident?': 'boolean',
  'translated?': 'boolean',
  'primaryTrustee?': 'boolean',
  'dateOfDeath?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'title?': TitleSchema,
  'inheritorType?': "'S' | 'I' | 'T' | 'O'",
  'relationship?': "'Other' | 'Trust' | 'Spouse' | 'Individual'",
})

export type IRADecedent = typeof IRADecedentSchema.infer

export const IRAPrimaryBeneficiarySchema = type({
  'name?': IndividualNameSchema,
  'nativeName?': IndividualNameSchema,
  'birthName?': IndividualNameSchema,
  'motherMaidenName?': IndividualNameSchema,
  'dateOfBirth?': type('string').describe(
    'Date of birth of the applicant. The applicant must be 18 years or older to open an account. <br><ul><li>If the YYY-MM-DD < 18 years error will be triggered and the account will not be created.</li><li>If YYYY-MM-DD < 21 the applicant is restricted to opening a CASH account only.</li><li>UGMA and UTMA accounts are available for minors 18 years of age or younger. An individual or entity who manages an account for a minor until that minor reaches a specific age. Available to US residents only.</li><li>This application must be opened using the front-end application which is available within the IBKR Portal.</li><li>Assets held in a single account managed by a single Custodian user.</li><li>Error will be thrown if dateOfBirth is any value other than YYYY-MM-DD.</li></ul>',
  ),
  'countryOfBirth?': 'string',
  'cityOfBirth?': 'string',
  'gender?': "'M' | 'F' | 'Male' | 'Female'",
  'maritalStatus?': "'S' | 'M' | 'W' | 'D' | 'C'",
  'numDependents?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'residenceAddress?': ResidenceAddressSchema,
  'mailingAddress?': AddressSchema,
  'phones?': type(PhoneInfoSchema).array(),
  'email?': 'string',
  'identification?': IdentificationSchema,
  'employmentType?': 'string',
  'employmentDetails?': EmploymentDetailsSchema,
  'employeeTitle?': 'string',
  'taxResidencies?': type(TaxResidencySchema).array(),
  'w9?': FormW9Schema,
  'w8Ben?': FormW8BENSchema,
  'crs?': FormCRSSchema,
  'prohibitedCountryQuestionnaire?': ProhibitedCountryQuestionnaireListSchema,
  'id?': 'string',
  'externalId?': 'string',
  'userId?': 'string',
  'sameMailAddress?': 'boolean',
  'authorizedToSignOnBehalfOfOwner?': 'boolean',
  'authorizedTrader?': 'boolean',
  'usTaxResident?': 'boolean',
  'translated?': 'boolean',
  'primaryTrustee?': 'boolean',
  'ownershipPercentage?': 'number',
  'title?': TitleSchema,
  'relationship?': type.enumerated(
    'Brother',
    'Daughter',
    'Estate',
    'Father',
    'Husband',
    'Mother',
    'Other',
    'Sister',
    'Son',
    'Wife',
    'Charity',
    'Trust',
    'Spouse',
    'Child',
    'Sibling',
    'Parent',
    'Grandchild',
    'Common Law Partner',
  ),
})

export type IRAPrimaryBeneficiary = typeof IRAPrimaryBeneficiarySchema.infer

export const IndividualSchema = type({
  'name?': IndividualNameSchema,
  'nativeName?': IndividualNameSchema,
  'birthName?': IndividualNameSchema,
  'motherMaidenName?': IndividualNameSchema,
  'dateOfBirth?': type('string').describe(
    'Date of birth of the applicant. The applicant must be 18 years or older to open an account. <br><ul><li>If the YYY-MM-DD < 18 years error will be triggered and the account will not be created.</li><li>If YYYY-MM-DD < 21 the applicant is restricted to opening a CASH account only.</li><li>UGMA and UTMA accounts are available for minors 18 years of age or younger. An individual or entity who manages an account for a minor until that minor reaches a specific age. Available to US residents only.</li><li>This application must be opened using the front-end application which is available within the IBKR Portal.</li><li>Assets held in a single account managed by a single Custodian user.</li><li>Error will be thrown if dateOfBirth is any value other than YYYY-MM-DD.</li></ul>',
  ),
  'countryOfBirth?': 'string',
  'cityOfBirth?': 'string',
  'gender?': "'M' | 'F' | 'Male' | 'Female'",
  'maritalStatus?': "'S' | 'M' | 'W' | 'D' | 'C'",
  'numDependents?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'residenceAddress?': ResidenceAddressSchema,
  'mailingAddress?': AddressSchema,
  'phones?': type(PhoneInfoSchema).array(),
  'email?': 'string',
  'identification?': IdentificationSchema,
  'employmentType?': 'string',
  'employmentDetails?': EmploymentDetailsSchema,
  'employeeTitle?': 'string',
  'taxResidencies?': type(TaxResidencySchema).array(),
  'w9?': FormW9Schema,
  'w8Ben?': FormW8BENSchema,
  'crs?': FormCRSSchema,
  'prohibitedCountryQuestionnaire?': ProhibitedCountryQuestionnaireListSchema,
  'id?': 'string',
  'externalId?': 'string',
  'userId?': 'string',
  'sameMailAddress?': 'boolean',
  'authorizedToSignOnBehalfOfOwner?': 'boolean',
  'authorizedTrader?': 'boolean',
  'usTaxResident?': 'boolean',
  'translated?': 'boolean',
  'primaryTrustee?': 'boolean',
})

export type Individual = typeof IndividualSchema.infer

export const IRAPrimaryBeneficiaryEntitySchema = type({
  'name?': 'string',
  'address?': AddressSchema,
  'id?': 'string',
  'externalId?': 'string',
  'ownershipPercentage?': 'number',
  'title?': TitleSchema,
  'relationship?': type.enumerated(
    'Brother',
    'Daughter',
    'Estate',
    'Father',
    'Husband',
    'Mother',
    'Other',
    'Sister',
    'Son',
    'Wife',
    'Charity',
    'Trust',
    'Spouse',
    'Child',
    'Sibling',
    'Parent',
    'Grandchild',
    'Common Law Partner',
  ),
  'executor?': IndividualSchema,
  'executionDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'articleOfWill?': 'string',
  'entityType?': "'Trust' | 'Estate' | 'Charity'",
  'charityNumber?': 'string',
})

export type IRAPrimaryBeneficiaryEntity = typeof IRAPrimaryBeneficiaryEntitySchema.infer

export const IRAContingentBeneficiarySchema = type({
  'name?': IndividualNameSchema,
  'nativeName?': IndividualNameSchema,
  'birthName?': IndividualNameSchema,
  'motherMaidenName?': IndividualNameSchema,
  'dateOfBirth?': type('string').describe(
    'Date of birth of the applicant. The applicant must be 18 years or older to open an account. <br><ul><li>If the YYY-MM-DD < 18 years error will be triggered and the account will not be created.</li><li>If YYYY-MM-DD < 21 the applicant is restricted to opening a CASH account only.</li><li>UGMA and UTMA accounts are available for minors 18 years of age or younger. An individual or entity who manages an account for a minor until that minor reaches a specific age. Available to US residents only.</li><li>This application must be opened using the front-end application which is available within the IBKR Portal.</li><li>Assets held in a single account managed by a single Custodian user.</li><li>Error will be thrown if dateOfBirth is any value other than YYYY-MM-DD.</li></ul>',
  ),
  'countryOfBirth?': 'string',
  'cityOfBirth?': 'string',
  'gender?': "'M' | 'F' | 'Male' | 'Female'",
  'maritalStatus?': "'S' | 'M' | 'W' | 'D' | 'C'",
  'numDependents?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'residenceAddress?': ResidenceAddressSchema,
  'mailingAddress?': AddressSchema,
  'phones?': type(PhoneInfoSchema).array(),
  'email?': 'string',
  'identification?': IdentificationSchema,
  'employmentType?': 'string',
  'employmentDetails?': EmploymentDetailsSchema,
  'employeeTitle?': 'string',
  'taxResidencies?': type(TaxResidencySchema).array(),
  'w9?': FormW9Schema,
  'w8Ben?': FormW8BENSchema,
  'crs?': FormCRSSchema,
  'prohibitedCountryQuestionnaire?': ProhibitedCountryQuestionnaireListSchema,
  'id?': 'string',
  'externalId?': 'string',
  'userId?': 'string',
  'sameMailAddress?': 'boolean',
  'authorizedToSignOnBehalfOfOwner?': 'boolean',
  'authorizedTrader?': 'boolean',
  'usTaxResident?': 'boolean',
  'translated?': 'boolean',
  'primaryTrustee?': 'boolean',
  'ownershipPercentage?': 'number',
  'title?': TitleSchema,
  'relationship?': type.enumerated(
    'Brother',
    'Daughter',
    'Estate',
    'Father',
    'Husband',
    'Mother',
    'Other',
    'Sister',
    'Son',
    'Wife',
    'Charity',
    'Trust',
    'Spouse',
    'Child',
    'Sibling',
    'Parent',
    'Grandchild',
    'Common Law Partner',
  ),
})

export type IRAContingentBeneficiary = typeof IRAContingentBeneficiarySchema.infer

export const IRAContingentBeneficiaryEntitySchema = type({
  'name?': 'string',
  'address?': AddressSchema,
  'id?': 'string',
  'externalId?': 'string',
  'ownershipPercentage?': 'number',
  'title?': TitleSchema,
  'relationship?': type.enumerated(
    'Brother',
    'Daughter',
    'Estate',
    'Father',
    'Husband',
    'Mother',
    'Other',
    'Sister',
    'Son',
    'Wife',
    'Charity',
    'Trust',
    'Spouse',
    'Child',
    'Sibling',
    'Parent',
    'Grandchild',
    'Common Law Partner',
  ),
  'executor?': IndividualSchema,
  'executionDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'articleOfWill?': 'string',
  'entityType?': "'Trust' | 'Estate' | 'Charity'",
})

export type IRAContingentBeneficiaryEntity = typeof IRAContingentBeneficiaryEntitySchema.infer

export const IRABeneficiariesTypeSchema = type({
  'primaryBeneficiaries?': type(IRAPrimaryBeneficiarySchema).array(),
  'primaryBeneficiaryEntities?': type(IRAPrimaryBeneficiaryEntitySchema).array(),
  'contingentBeneficiaries?': type(IRAContingentBeneficiarySchema).array(),
  'contingentBeneficiaryEntities?': type(IRAContingentBeneficiaryEntitySchema).array(),
  'spousePrimaryBeneficary?': 'boolean',
  'successor?': 'boolean',
})

export type IRABeneficiariesType = typeof IRABeneficiariesTypeSchema.infer

export const PartialStockPositionSchema = type({
  'symbol?': 'string',
  'numberOfShares?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'all?': 'boolean',
  'position?': "'LONG' | 'SHORT'",
  'exchange?': 'string',
})

export type PartialStockPosition = typeof PartialStockPositionSchema.infer

export const PartialBondPositionSchema = type({
  'cusipNumber?': 'string',
  'numberOfBonds?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'all?': 'boolean',
})

export type PartialBondPosition = typeof PartialBondPositionSchema.infer

export const PartialOptionPositionSchema = type({
  'symbol?': 'string',
  'numberOfContracts?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'all?': 'boolean',
  'position?': "'LONG' | 'SHORT'",
  'optionType?': "'CALL' | 'PUT'",
  'strikePrice?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'expirationDate?': 'string',
})

export type PartialOptionPosition = typeof PartialOptionPositionSchema.infer

export const PartialWarrantPositionSchema = type({
  'symbol?': 'string',
  'numberOfShares?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'all?': 'boolean',
  'position?': "'LONG' | 'SHORT'",
  'optionType?': "'CALL' | 'PUT'",
  'strikePrice?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'expirationDate?': 'string',
})

export type PartialWarrantPosition = typeof PartialWarrantPositionSchema.infer

export const PartialFundPositionSchema = type({
  'symbol?': 'string',
  'numberOfShares?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'all?': 'boolean',
})

export type PartialFundPosition = typeof PartialFundPositionSchema.infer

export const PartialCashPositionSchema = type({
  'amount?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'marginLoan?': 'boolean',
  'fullCash?': 'boolean',
})

export type PartialCashPosition = typeof PartialCashPositionSchema.infer

export const ExtPositionsTransferTypeSchema = type({
  'partialStockPositions?': type(PartialStockPositionSchema).array(),
  'partialBondPositions?': type(PartialBondPositionSchema).array(),
  'partialOptionPositions?': type(PartialOptionPositionSchema).array(),
  'partialWarrantPositions?': type(PartialWarrantPositionSchema).array(),
  'partialFundPositions?': type(PartialFundPositionSchema).array(),
  'partialCashPositions?': type(PartialCashPositionSchema).array(),
  'type?': "'FULL' | 'PARTIAL'",
  'subType?': "'ACATS' | 'ATON'",
  'brokerId?': 'string',
  'brokerName?': 'string',
  'accountAtBroker?': 'string',
  'srcIRAType?':
    "'RI' | 'RO' | 'RT' | 'SP' | 'ED' | 'TH' | 'RH' | 'SH' | 'RRSP' | 'SRRSP' | 'TFSA' | 'SIMPLE' | 'ISA' | 'JISA'",
  'marginLoan?': 'boolean',
  'shortPos?': 'boolean',
  'optionPos?': 'boolean',
  'ibAccount?': 'string',
  'thirdPartyType?': 'string',
  'approximateAccountValue?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'ssn?': 'string',
  'ein?': 'string',
  'signature?': 'string',
  'authorizeToRemoveFund?': 'boolean',
})

export type ExtPositionsTransferType = typeof ExtPositionsTransferTypeSchema.infer

export const CheckDetailsSchema = type({
  'checkNumber?': 'string',
  'routingNumber?': 'string',
  'accountNumber?': 'string',
})

export type CheckDetails = typeof CheckDetailsSchema.infer

export const WireDetailsSchema = type({
  'bankName?': 'string',
  'bankAccountNumber?': 'string',
  'bankCode?': 'string',
  'routingNumber?': 'string',
  'instruction?': 'string',
  'countryCode?': 'string',
  'referenceNumber?': 'string',
})

export type WireDetails = typeof WireDetailsSchema.infer

export const IRADepositDetailsSchema = type({
  'depositType?': "'contribution' | 'rollover'",
  'taxYear?': "'current' | 'prior'",
  'fromIraType?':
    "'RI' | 'RO' | 'RT' | 'SP' | 'ED' | 'TH' | 'RH' | 'SH' | 'RRSP' | 'SRRSP' | 'TFSA' | 'SIMPLE' | 'ISA' | 'JISA'",
})

export type IRADepositDetails = typeof IRADepositDetailsSchema.infer

export const DepositNotificationSchema = type({
  'checkDetails?': CheckDetailsSchema,
  'wireDetails?': WireDetailsSchema,
  'achDetails?': ACHDetailsSchema,
  'iraDepositDetails?': IRADepositDetailsSchema,
  'type?': "'CHECK' | 'WIRE' | 'ACH' | 'SKIP_DEPOSIT'",
  'amount?': 'number',
  'currency?': type.enumerated(
    'USD',
    'EUR',
    'GBP',
    'CAD',
    'JPY',
    'HKD',
    'AUD',
    'CHF',
    'MXN',
    'SEK',
    'NZD',
    'HUF',
    'CZK',
    'CNH',
    'DKK',
    'RUB',
    'ILS',
    'NOK',
    'SGD',
    'PLN',
    'ZAR',
    'AED',
    'KRW',
    'SAR',
    'TRY',
    'RON',
    'BGN',
  ),
  'ibAccount?': 'string',
})

export type DepositNotification = typeof DepositNotificationSchema.infer

export const LegalEntityIdentificationSchema = type({
  'placeOfBusinessAddress?': AddressSchema,
  'mailingAddress?': AddressSchema,
  'identification?': 'string',
  'identificationCountry?': 'string',
  'formationCountry?': 'string',
  'formationType?': "'PUBLIC' | 'PRIVATE' | 'OTHER'",
  'exchangeCode?': 'string',
  'exchangeSymbol?': 'string',
  'sameMailAddress?': 'boolean',
})

export type LegalEntityIdentification = typeof LegalEntityIdentificationSchema.infer

export const LegalEntitySchema = type({
  'name?': 'string',
  'address?': AddressSchema,
  'phones?': type(PhoneInfoSchema).array(),
  'email?': 'string',
  'legalEntityIdentification?': LegalEntityIdentificationSchema,
  'taxResidencies?': type(TaxResidencySchema).array(),
  'id?': 'string',
  'externalId?': 'string',
  'usTaxResident?': 'boolean',
  'translated?': 'boolean',
})

export type LegalEntity = typeof LegalEntitySchema.infer

export const CustodianTypeSchema = type({
  'individual?': IndividualSchema,
  'legalEntity?': LegalEntitySchema,
  'employee?': IndividualSchema,
})

export type CustodianType = typeof CustodianTypeSchema.infer

export const RepDetailSchema = type({
  'repId?': 'string',
  'percentage?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type RepDetail = typeof RepDetailSchema.infer

export const AccountRepSchema = type({
  'repDetails?': type(RepDetailSchema).array(),
  'included?': 'boolean',
})

export type AccountRep = typeof AccountRepSchema.infer

export const AccountSchema = type({
  'accountConfiguration?': AccountConfigurationTypeSchema,
  'investmentObjectives?': type(
    "'Trading' | 'Growth' | 'Speculation' | 'Hedging' | 'Preservation' | 'Income'",
  ).array(),
  'brokerageServiceCodes?': type("'IBClearing' | 'IBExecution' | 'IBPrime'").array(),
  'capabilities?': type(
    "'BOND' | 'FOP' | 'FUND' | 'FUT' | 'MRGN' | 'MULT' | 'OPT' | 'SSF' | 'CFD' | 'STK' | 'CLP' | 'LEVFX' | 'CMDTY'",
  ).array(),
  'optionLevel?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'tradingPermissions?': type(TradingPermissionSchema).array(),
  'commissionConfigs?': type(CommissionConfigSchema).array(),
  'allExchangeAccess?': type(ExchangeAccessSchema).array(),
  'dvpInstructions?': type(DVPInstructionSchema).array(),
  'tradingLimits?': TradingLimitsSchema,
  'advisorWrapFees?': AdvisorWrapFeesTypeSchema,
  'feesTemplateName?': 'string',
  'clientCommissionSchedule?': CommissionScheduleTypeSchema,
  'clientInterestMarkupSchedules?': type(InterestMarkupTypeSchema).array(),
  'decendent?': IRADecedentSchema,
  'iraBeneficiaries?': IRABeneficiariesTypeSchema,
  'extPositionsTransfers?': type(ExtPositionsTransferTypeSchema).array(),
  'depositNotification?': DepositNotificationSchema,
  'custodian?': CustodianTypeSchema,
  'successorCustodian?': CustodianTypeSchema,
  'accountRep?': AccountRepSchema,
  'id?': 'string',
  'externalId?': 'string',
  'propertyProfile?': 'string',
  'baseCurrency?': type.enumerated(
    'USD',
    'EUR',
    'GBP',
    'CAD',
    'JPY',
    'HKD',
    'AUD',
    'CHF',
    'MXN',
    'SEK',
    'NZD',
    'HUF',
    'CZK',
    'CNH',
    'DKK',
    'RUB',
    'ILS',
    'NOK',
    'SGD',
    'PLN',
    'ZAR',
    'AED',
    'KRW',
    'SAR',
    'TRY',
    'RON',
    'BGN',
  ),
  'employeePlan?': 'string',
  'multiCurrency?': 'boolean',
  'migration?': 'boolean',
  'sourceAccountId?': 'string',
  'margin?': 'string',
  'ira?': 'boolean',
  'iraType?':
    "'RI' | 'RO' | 'RT' | 'SP' | 'ED' | 'TH' | 'RH' | 'SH' | 'RRSP' | 'SRRSP' | 'TFSA' | 'SIMPLE' | 'ISA' | 'JISA'",
  'iraOfficialTitle?': 'string',
  'clientActiveTrading?': 'boolean',
  'duplicate?': 'boolean',
  'numberOfDuplicates?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'stockYieldProgram?': 'boolean',
  'alias?': 'string',
  'accountType?': "'Investment' | 'Trading' | 'SMSF'",
  'drip?': 'boolean',
  'qiSubType?': "'ISA' | 'JISA' | 'SIPP'",
})

export type Account = typeof AccountSchema.infer

export const AccountCloseSchema = type({ 'accountId?': 'string', 'closeReason?': 'string' })

export type AccountClose = typeof AccountCloseSchema.infer

export const AccountConfigurationSchema = type({
  'accountId?': 'string',
  'type?': 'string',
  'value?': 'boolean',
})

export type AccountConfiguration = typeof AccountConfigurationSchema.infer

export const AccountDataSchema = type({
  'accountId?': 'string',
  'masterAccountId?': 'string',
  'mainAccount?': 'string',
  'sourceAccountId?': 'string',
  'primaryUser?': 'string',
  'clearingStatus?': 'string',
  'clearingStatusDescription?': 'string',
  'stateCode?': 'string',
  'optionLevel?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'baseCurrency?': 'string',
  'dateBegun?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'dateApproved?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'dateOpened?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'dateFunded?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'dateClosed?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'dateLinked?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'dateDelinked?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'accountTitle?': 'string',
  'officialTitle?': 'string',
  'accountAlias?': 'string',
  'emailAddress?': 'string',
  'margin?': 'string',
  'applicantType?': 'string',
  'subType?': 'string',
  'stockYieldProgram?': type({ '[string]': 'string' }),
  'feeTemplate?': type({ '[string]': 'string' }),
  'capabilities?': type({
    '[string]': type('string[]').narrow(
      (data: unknown[], ctx) => new Set(data).size === data.length,
    ),
  }),
  'limitedOptionTrading?': 'string',
  'investmentObjectives?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'dividendReinvestment?': type({ '[string]': 'boolean' }),
  'externalId?': 'string',
  'mifidCategory?': 'string',
  'mifirStatus?': 'string',
  'equity?': 'number',
  'household?': 'string',
  'propertyProfile?': 'string',
  'processType?': 'string',
  'riskScore?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'class_action_program?': 'string',
  'trustType?': 'string',
  'orgType?': 'string',
  'businessDescription?': 'string',
  'usTaxPurposeType?': 'string',
  'tradeIntentionType?': 'string',
  'registeredAddress?': type({ '[string]': 'string' }),
  'mailing?': type({ '[string]': 'string' }),
  'countryOfCorporation?': 'string',
  'lei?': 'string',
  'taxIds?': type(type({ '[string]': 'string' })).array(),
  'taxTreatyDetails?': type(type({ '[string]': 'string' })).array(),
  'signatures?': 'string[]',
})

export type AccountData = typeof AccountDataSchema.infer

export const ErrorResponseSchema = type({
  'status?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'error?': 'string',
  'message?': 'string',
})

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const AssociatedPersonSchema = type({
  'entityId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'externalCode?': 'string',
  'firstName?': 'string',
  'middleName?': 'string',
  'middleInitial?': 'string',
  'lastName?': 'string',
  'suffix?': 'string',
  'username?': 'string',
  'passwordDate?': 'string',
  'userStatus?': 'string',
  'userStatusTrading?': 'string',
  'lastLogin?': 'string',
  'gender?': 'string',
  'maritalStatus?': 'string',
  'salutation?': 'string',
  'ownershipPercentage?': 'number',
  'email?': 'string',
  'countryOfCitizenship?': 'string',
  'countryOfBirth?': 'string',
  'dateOfBirth?': 'string',
  'motersMaidenName?': 'string',
  'numberOfDependents?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'securityDevice?': 'string',
  'commercial?': 'string',
  'countryOfLegalResidence?': 'string',
  'stateOfLegalResidence?': 'string',
  'mdSubscriberStatus?': 'string',
  'phones?': type({ '[string]': 'string' }),
  'residence?': type({ '[string]': 'string' }),
  'mailing?': type({ '[string]': 'string' }),
  'associations?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'identityDocuments?': type(type({ '[string]': 'string' })).array(),
  'employmentType?': 'string',
  'employmentDetails?': type({ '[string]': type({}) }),
  'subscribedServices?': type(type({ '[string]': type({}) })).array(),
  'taxTreatyDetails?': type(type({ '[string]': 'string' })).array(),
})

export type AssociatedPerson = typeof AssociatedPersonSchema.infer

export const AssociatedEntitySchema = type({
  'entityId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'externalCode?': 'string',
  'name?': 'string',
  'email?': 'string',
  'organizationCountry?': 'string',
  'phones?': type({ '[string]': 'string' }),
  'residence?': type({ '[string]': 'string' }),
  'mailing?': type({ '[string]': 'string' }),
  'associations?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
  'identityDocuments?': type(type({ '[string]': 'string' })).array(),
  'taxTreatyDetails?': type(type({ '[string]': 'string' })).array(),
  'AssociatedPersons?': type(AssociatedPersonSchema).array(),
})

export type AssociatedEntity = typeof AssociatedEntitySchema.infer

export const IndividualIRABeneSchema = type({
  'firstName?': 'string',
  'lastName?': 'string',
  'dateOfBirth?': 'string',
  'type?': 'string',
  'identification?': type({ '[string]': 'string' }),
  'location?': type({ '[string]': 'string' }),
  'relationship?': 'string',
  'ownership?': 'number',
  'perStripes?': 'string',
})

export type IndividualIRABene = typeof IndividualIRABeneSchema.infer

export const EntityIRABeneSchema = type({
  'name?': 'string',
  'entityType?': 'string',
  'type?': 'string',
  'location?': type({ '[string]': 'string' }),
  'articleOfWill?': 'string',
})

export type EntityIRABene = typeof EntityIRABeneSchema.infer

export const RestrictionInfoSchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'byIB?': 'boolean',
  'name?': 'string',
})

export type RestrictionInfo = typeof RestrictionInfoSchema.infer

export const AccountDetailsResponseSchema = type({
  'error?': ErrorResponseSchema,
  'hasError?': 'boolean',
  'errorDescription?': 'string',
  'account?': AccountDataSchema,
  'associatedPersons?': type(AssociatedPersonSchema).array(),
  'associatedEntities?': type(AssociatedEntitySchema).array(),
  'withHoldingStatement?': type({ '[string]': 'string' }),
  'marketData?': type(type({ '[string]': 'string' })).array(),
  'financialInformation?': type({ '[string]': type({}) }),
  'sourcesOfWealth?': type(type({ '[string]': type({}) })).array(),
  'tradeBundles?': 'string[]',
  'individualIRABeneficiaries?': type(IndividualIRABeneSchema).array(),
  'entityIRABeneficiaries?': type(EntityIRABeneSchema).array(),
  'decedents?': type(type({ '[string]': 'string' })).array(),
  'restrictions?': type(RestrictionInfoSchema)
    .array()
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
})

export type AccountDetailsResponse = typeof AccountDetailsResponseSchema.infer

export const UpdateExternalIdSchema = type({ 'accountId?': 'string', 'newExternalId?': 'string' })

export type UpdateExternalId = typeof UpdateExternalIdSchema.infer

export const UpdatePropertyProfileSchema = type({
  'accountId?': 'string',
  'propertyProfile?': 'string',
})

export type UpdatePropertyProfile = typeof UpdatePropertyProfileSchema.infer

export const UpdateAccountAliasSchema = type({ 'accountId?': 'string', 'accountAlias?': 'string' })

export type UpdateAccountAlias = typeof UpdateAccountAliasSchema.infer

export const ChangeBaseCurrencySchema = type({
  'accountId?': 'string',
  'newBaseCurrency?': 'string',
})

export type ChangeBaseCurrency = typeof ChangeBaseCurrencySchema.infer

export const UserDetailsSchema = type({
  'name?': IndividualNameSchema,
  'nativeName?': IndividualNameSchema,
  'birthName?': IndividualNameSchema,
  'motherMaidenName?': IndividualNameSchema,
  'dateOfBirth?': type('string').describe(
    'Date of birth of the applicant. The applicant must be 18 years or older to open an account. <br><ul><li>If the YYY-MM-DD < 18 years error will be triggered and the account will not be created.</li><li>If YYYY-MM-DD < 21 the applicant is restricted to opening a CASH account only.</li><li>UGMA and UTMA accounts are available for minors 18 years of age or younger. An individual or entity who manages an account for a minor until that minor reaches a specific age. Available to US residents only.</li><li>This application must be opened using the front-end application which is available within the IBKR Portal.</li><li>Assets held in a single account managed by a single Custodian user.</li><li>Error will be thrown if dateOfBirth is any value other than YYYY-MM-DD.</li></ul>',
  ),
  'countryOfBirth?': 'string',
  'cityOfBirth?': 'string',
  'gender?': "'M' | 'F' | 'Male' | 'Female'",
  'maritalStatus?': "'S' | 'M' | 'W' | 'D' | 'C'",
  'numDependents?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'residenceAddress?': ResidenceAddressSchema,
  'mailingAddress?': AddressSchema,
  'phones?': type(PhoneInfoSchema).array(),
  'email?': 'string',
  'identification?': IdentificationSchema,
  'employmentType?': 'string',
  'employmentDetails?': EmploymentDetailsSchema,
  'employeeTitle?': 'string',
  'taxResidencies?': type(TaxResidencySchema).array(),
  'w9?': FormW9Schema,
  'w8Ben?': FormW8BENSchema,
  'crs?': FormCRSSchema,
  'prohibitedCountryQuestionnaire?': ProhibitedCountryQuestionnaireListSchema,
  'id?': 'string',
  'externalId?': 'string',
  'userId?': 'string',
  'sameMailAddress?': 'boolean',
  'authorizedToSignOnBehalfOfOwner?': 'boolean',
  'authorizedTrader?': 'boolean',
  'usTaxResident?': 'boolean',
  'translated?': 'boolean',
  'primaryTrustee?': 'boolean',
  'ownershipPercentage?': 'number',
  'title?': type(TitleSchema).array(),
  'authorizedPerson?': 'boolean',
  'referenceUsername?': 'string',
})

export type UserDetails = typeof UserDetailsSchema.infer

export const AddNewUserSchema = type({
  'accountId?': 'string',
  'prefix?': 'string',
  'userDetails?': UserDetailsSchema,
  'userName?': 'string',
  'inputLanguage?':
    "'en' | 'zh-Hans' | 'ja' | 'ru' | 'fr' | 'pt' | 'es' | 'it' | 'ar-AE' | 'de' | 'he-IL' | 'hu'",
  'translation?': 'boolean',
})

export type AddNewUser = typeof AddNewUserSchema.infer

export const AddLEVFXCapabilitySchema = type({ 'accountId?': 'string' })

export type AddLEVFXCapability = typeof AddLEVFXCapabilitySchema.infer

export const AddMiFIRDataSchema = type({
  'accountId?': 'string',
  'title?': 'string',
  'identifications?': type(IdentificationSchema).array(),
})

export type AddMiFIRData = typeof AddMiFIRDataSchema.infer

export const AttachedFileTypeSchema = type({
  fileName: type('string').describe(
    'File name of the PDF document submitted to IBKR. fileName included within the documents request must match the fileName of the PDF file that is included within the signed request. <br> &bull;    Acceptable Formats: .jpeg, .jpg, .pdf, .png <br> &bull;    Max size: 10 MB',
  ),
  fileLength: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Length of the PDF form'),
  sha1Checksum: type('string').describe(
    "SHA-1 is crypto algorithm that is used to verify that a file has been unaltered. This is done by producing a checksum before the file has been transmitted, and then once it reaches it's destination. ",
  ),
})

export type AttachedFileType = typeof AttachedFileTypeSchema.infer

export const FilePayloadSchema = type({
  mimeType: type('string').describe('Format of the file.'),
  data: type('string').describe('Includes document encoded in base64.'),
})

export type FilePayload = typeof FilePayloadSchema.infer

export const DocumentSchema = type({
  'signedBy?': type(
    type('string').describe(
      'signedBy must match the submitted: name (first + middle initial (if applicable) + last).<br/>*Data is case and space sensitive.<br/>Object is required if submitting documents for the following endpoints: <br/><ul><li>Client Registration: [POST]: https://api.ibkr.com/gw/api/v1/accounts</li><li>Updating Account Information: [PATCH] https://api.ibkr.com/gw/api/v1/account</li></ul>',
    ),
  )
    .array()
    .describe(
      'signedBy must match the submitted: name (first + middle initial (if applicable) + last).<br/>*Data is case and space sensitive.<br/>Object is required if submitting documents for the following endpoints: <br/><ul><li>Client Registration: [POST]: https://api.ibkr.com/gw/api/v1/accounts</li><li>Updating Account Information: [PATCH] https://api.ibkr.com/gw/api/v1/account</li></ul>',
    ),
  attachedFile: AttachedFileTypeSchema,
  formNumber: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Form number of the pendingTask OR Document submitted.'),
  'validAddress?': type('boolean').describe(
    'If Driver License is provided as proofOfIdentityType AND validAddress=true, single document can be used to satisfy Proof of Identity and Proof of Address.',
  ),
  execLoginTimestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Login timestamp for the session (when the client logged in and acknowledged the agreement).',
    ),
  execTimestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Timestamp of the execution of the agreement by the customer (i.e. the time that the client signed the agreement).',
    ),
  'documentType?': type
    .enumerated(
      'Check',
      'Company Ownership',
      'Divorce Settlement',
      'Employer Confirmation',
      'Entitlement to Payments',
      'Letter',
      'Ownership',
      'Pay Slip',
      'Proof of Sale',
      'Proof of Winnings',
      'Severance',
      'Tax Return',
      'Will',
      'Bank Statement',
      'Brokerage Statement',
      'Current Lease',
      'Financial Statement',
      'Certificate of Incorporation/Formation',
      'Certificate of Registratios',
      'Company Charter',
      'Certificate of Good Standing',
      'Government-issued Business License',
      'Corporate Charter',
      'Articles of Incorporation',
      'Bank Passbook/Statement',
      'Certified Proof of Identity',
      'Certified Proof of Address',
      'Income Tax Return',
      'Additional Proof of Identity Document',
      'Proof of Principal Place of Business and Registration',
      'Utility Bill',
      'Evidence of Ownership of Property',
      'Authorization to Open Account - Evidence',
      'Authorization to Open Account - Certification',
      'Italian Health Card (Tessera Sanitaria)',
      'CRS card of Lombardy',
      'Italian Electronic ID Card - CIE',
      'Court- or Govt-issued document',
      "Copy of Passport, National Id or Driver's License",
      'Passport',
      'National ID',
    )
    .describe('Acceptable documents will vary based on the formNumber.'),
  'signature?': 'string',
  'externalAccountId?': 'string',
  'externalIndividualId?': type('string').describe(
    'Identifier at the external entity for the individual executing the agreement. Must be an individual listed on the application. Ignored for INDIVIDUAL applications as the agreements must be executed by the Account Holder. Required for JOINT accounts created via ECA for POI and POA submission. For the JOINT holder created via ECA, external id of the account holder needs to be provided for which POI/POA is being submitted.',
  ),
  'proofOfIdentityType?': type(
    "'Driver License' | 'Passport' | 'Alien ID Card' | 'National ID Card' | 'Bank Statement' | 'Evidence of Ownership of Property' | 'Credit Card Statement' | 'Utility Bill' | 'Brokerage Statement' | 'T4 Statement' | 'CRA Assessment' | 'Hong Kong and Macao Entry Permit'",
  ).describe('Description of document submitted to satisfy Proof of Identity.'),
  'expirationDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Expiration date of the ID Document.'),
  'proofOfAddressType?': type(
    "'Driver License' | 'Bank Statement' | 'Brokerage Statement' | 'Homeowner Insurance Policy Bill' | 'Homeowner Insurance Policy Document' | 'Renter Insurance Policy bill' | 'Renter Insurance Policy Document' | 'Security System Bill' | 'Government Issued Letters' | 'Utility Bill' | 'Current Lease' | 'Evidence of Ownership of Property' | 'Other Document'",
  ).describe('Description of document submitted to satisfy Proof of Address.'),
  'payload?': FilePayloadSchema,
})

export type Document = typeof DocumentSchema.infer

export const DocumentSubmissionSchema = type({
  'documents?': type(DocumentSchema).array(),
  'accountId?': 'string',
  'inputLanguage?':
    "'en' | 'zh-Hans' | 'ja' | 'ru' | 'fr' | 'pt' | 'es' | 'it' | 'ar-AE' | 'de' | 'he-IL' | 'hu'",
  'translation?': 'boolean',
})

export type DocumentSubmission = typeof DocumentSubmissionSchema.infer

export const AddTradingPermissionsSchema = type({
  'tradingPermissions?': type(TradingPermissionSchema).array(),
  'documentSubmission?': DocumentSubmissionSchema,
  'accountId?': 'string',
  'optionLevel?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type AddTradingPermissions = typeof AddTradingPermissionsSchema.infer

export const RemoveTradingPermissionsSchema = type({
  'tradingPermissions?': type(TradingPermissionSchema).array(),
  'accountId?': 'string',
})

export type RemoveTradingPermissions = typeof RemoveTradingPermissionsSchema.infer

export const ChangeMarginTypeSchema = type({
  'documentSubmission?': DocumentSubmissionSchema,
  'accountId?': 'string',
  'operation?': 'string',
  'newMargin?': 'string',
})

export type ChangeMarginType = typeof ChangeMarginTypeSchema.infer

export const AddCLPCapabilitySchema = type({
  'accountId?': 'string',
  'documents?': type(DocumentSchema).array(),
})

export type AddCLPCapability = typeof AddCLPCapabilitySchema.infer

export const AssetExperienceSchema = type({
  'assetClass?':
    "'BILL' | 'BOND' | 'CASH' | 'CFD' | 'COMB' | 'FOP' | 'FUND' | 'FUT' | 'OPT' | 'SSF' | 'STK' | 'WAR' | 'MRGN' | 'CLP'",
  'yearsTrading?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'tradesPerYear?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'knowledgeLevel?': "'Extensive' | 'Good' | 'Limited' | 'None'",
})

export type AssetExperience = typeof AssetExperienceSchema.infer

export const SourceOfIncomeTypeSchema = type({
  'sourceType?':
    "'CONSULTING' | 'DISABILITY' | 'INHERITANCE' | 'INTEREST' | 'REALESTATE' | 'RENTAL' | 'SEVERANCE' | 'SPOUSE' | 'TRADINGANDINVESTMENTS' | 'PENSIONANDSOCIALSECURITY' | 'UNEMPLOYMENT' | 'OTHER'",
  'percentage?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'description?': 'string',
})

export type SourceOfIncomeType = typeof SourceOfIncomeTypeSchema.infer

export const SourceOfWealthTypeSchema = type({
  'sourceType?':
    "'SOW-IND-Allowance' | 'SOW-IND-Disability' | 'SOW-IND-Income' | 'SOW-IND-Inheritance' | 'SOW-IND-Interest' | 'SOW-IND-MarketProfit' | 'SOW-IND-Other' | 'SOW-IND-Pension' | 'SOW-IND-Property' | 'SOW-ORG-Business' | 'SOW-ORG-MarketTradingProfits' | 'SOW-ORG-Other' | 'SOW-ORG-OwnerEquity' | 'SOW-ORG-Property' | 'SOW-ORG-RetainedEarnings'",
  'percentage?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'usedForFunds?': 'boolean',
  'description?': 'string',
})

export type SourceOfWealthType = typeof SourceOfWealthTypeSchema.infer

export const SOIQuestionnaireSchema = type({ 'details?': 'string' })

export type SOIQuestionnaire = typeof SOIQuestionnaireSchema.infer

export const QuestionnaireTypeSchema = type({
  'formNumber?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'detail?': 'string',
})

export type QuestionnaireType = typeof QuestionnaireTypeSchema.infer

export const FinancialInformationSchema = type({
  'investmentExperience?': type(AssetExperienceSchema).array(),
  'investmentObjectives?': type(
    "'Trading' | 'Growth' | 'Speculation' | 'Hedging' | 'Preservation' | 'Income'",
  ).array(),
  'additionalSourcesOfIncome?': type(SourceOfIncomeTypeSchema).array(),
  'sourcesOfWealth?': type(SourceOfWealthTypeSchema).array(),
  'soiQuestionnaire?': SOIQuestionnaireSchema,
  'questionnaires?': type(QuestionnaireTypeSchema).array(),
  'netWorth?': 'number',
  'liquidNetWorth?': 'number',
  'annualNetIncome?': 'number',
  'totalAssets?': 'number',
  'sourceOfFunds?': 'string',
  'translated?': 'boolean',
})

export type FinancialInformation = typeof FinancialInformationSchema.infer

export const ChangeFinancialInformationSchema = type({
  'accountId?': 'string',
  'referenceUserName?': 'string',
  'newFinancialInformation?': FinancialInformationSchema,
})

export type ChangeFinancialInformation = typeof ChangeFinancialInformationSchema.infer

export const ResetAbandonedAccountSchema = type({ 'accountId?': 'string' })

export type ResetAbandonedAccount = typeof ResetAbandonedAccountSchema.infer

export const UpdateEmailSchema = type({
  'email?': 'string',
  'token?': 'string',
  'access?': 'boolean',
  'externalId?': 'string',
  'entityId?': 'string',
})

export type UpdateEmail = typeof UpdateEmailSchema.infer

export const UpdatePasswordSchema = type({
  'encryptedPassword?': 'string',
  'encryptedKeyName?': 'string',
  'token?': 'string',
})

export type UpdatePassword = typeof UpdatePasswordSchema.infer

export const UpdateCredentialsSchema = type({
  'updateEmail?': UpdateEmailSchema,
  'updatePassword?': UpdatePasswordSchema,
  'accountId?': 'string',
  'referenceUserName?': 'string',
})

export type UpdateCredentials = typeof UpdateCredentialsSchema.infer

export const RepresentativeDetailSchema = type({
  'representativeId?': 'string',
  'percentage?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type RepresentativeDetail = typeof RepresentativeDetailSchema.infer

export const UpdateAccountRepresentativesSchema = type({
  'representativeDetails?': type(RepresentativeDetailSchema).array(),
  'accountId?': 'string',
})

export type UpdateAccountRepresentatives = typeof UpdateAccountRepresentativesSchema.infer

export const CompleteLoginMessageSchema = type({
  'loginMessageIds?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
  'accountId?': 'string',
})

export type CompleteLoginMessage = typeof CompleteLoginMessageSchema.infer

export const ReopenAccountSchema = type({ 'accountId?': 'string' })

export type ReopenAccount = typeof ReopenAccountSchema.infer

export const EnrollInSYEPSchema = type({
  'accountId?': 'string',
  'documents?': type(DocumentSchema).array(),
})

export type EnrollInSYEP = typeof EnrollInSYEPSchema.infer

export const LeaveSYEPSchema = type({ 'accountId?': 'string' })

export type LeaveSYEP = typeof LeaveSYEPSchema.infer

export const EnrollInDRIPSchema = type({ 'accountId?': 'string' })

export type EnrollInDRIP = typeof EnrollInDRIPSchema.infer

export const LeaveDRIPSchema = type({ 'accountId?': 'string' })

export type LeaveDRIP = typeof LeaveDRIPSchema.infer

export const TaxPayerDetailsSchema = type({ 'w8Ben?': FormW8BENSchema, 'userName?': 'string' })

export type TaxPayerDetails = typeof TaxPayerDetailsSchema.infer

export const UpdateW8BENSchema = type({
  'taxPayerDetails?': TaxPayerDetailsSchema,
  'documents?': type(DocumentSchema).array(),
  'inputLanguage?':
    "'en' | 'zh-Hans' | 'ja' | 'ru' | 'fr' | 'pt' | 'es' | 'it' | 'ar-AE' | 'de' | 'he-IL' | 'hu'",
  'translation?': 'boolean',
  'accountId?': 'string',
}).describe('Use UpdateTaxForm instead.')

export type UpdateW8BEN = typeof UpdateW8BENSchema.infer

export const EnableAccountInBrokerageSchema = type({ 'accountId?': 'string' })

export type EnableAccountInBrokerage = typeof EnableAccountInBrokerageSchema.infer

export const DisableAccountInBrokerageSchema = type({ 'accountId?': 'string' })

export type DisableAccountInBrokerage = typeof DisableAccountInBrokerageSchema.infer

export const LinkDuplicateAccountSchema = type({
  'accountId?': 'string',
  'externalAccountId?': 'string',
  'clientActiveTrading?': 'boolean',
})

export type LinkDuplicateAccount = typeof LinkDuplicateAccountSchema.infer

export const DuplicateAccountSchema = type({
  'accountId?': 'string',
  'numberOfDuplicates?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type DuplicateAccount = typeof DuplicateAccountSchema.infer

export const ProcessDocumentsSchema = type({
  'documents?': type(DocumentSchema).array(),
  'inputLanguage?':
    "'en' | 'zh-Hans' | 'ja' | 'ru' | 'fr' | 'pt' | 'es' | 'it' | 'ar-AE' | 'de' | 'he-IL' | 'hu'",
  'translation?': 'boolean',
})

export type ProcessDocuments = typeof ProcessDocumentsSchema.infer

export const UpdateBCANSchema = type({
  'accountId?': 'string',
  'bcan?': 'string',
  'ceNumber?': 'string',
})

export type UpdateBCAN = typeof UpdateBCANSchema.infer

export const ProhibitedCountryQuestionnaireSchema = type({
  'prohibitedQuestionnaireDetails?': type(ProhibitedQuestionnaireDetailSchema).array(),
  'accountId?': 'string',
  'externalId?': 'string',
  'entityId?': 'string',
})

export type ProhibitedCountryQuestionnaire = typeof ProhibitedCountryQuestionnaireSchema.infer

export const UpdateWithholdingStatementSchema = type({
  'accountId?': 'string',
  'fatcaCompliantType?':
    "'FATCA_COMPLIANT' | 'NON_CONSENTING_US_ACCOUNT' | 'NON_COOPERATIVE_ACCOUNT'",
  'usIncomeTax?': 'boolean',
  'treatyCountry?': 'string',
  'certW8Imy?': 'boolean',
  'effectiveDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
})

export type UpdateWithholdingStatement = typeof UpdateWithholdingStatementSchema.infer

export const QualifiedPurchaserDetailsSchema = type({
  'code?': "'InvestmentCompanyAct' | 'DiscretionaryBasis'",
  'status?': 'boolean',
})

export type QualifiedPurchaserDetails = typeof QualifiedPurchaserDetailsSchema.infer

export const QualifiedPurchaserSchema = type({
  'qualifiedPurchaserDetails?': type(QualifiedPurchaserDetailsSchema).array(),
  'status?': 'boolean',
})

export type QualifiedPurchaser = typeof QualifiedPurchaserSchema.infer

export const EligibleContractParticipantDetailsSchema = type({
  'code?': "'DiscretionaryBasis' | 'HighRisk'",
  'status?': 'boolean',
})

export type EligibleContractParticipantDetails =
  typeof EligibleContractParticipantDetailsSchema.infer

export const EligibleContractParticipantSchema = type({
  'eligibleContractParticipantDetails?': type(EligibleContractParticipantDetailsSchema).array(),
  'status?': 'boolean',
})

export type EligibleContractParticipant = typeof EligibleContractParticipantSchema.infer

export const AccreditedInvestorSchema = type({
  'qualifiedPurchaser?': QualifiedPurchaserSchema,
  'eligibleContractParticipant?': EligibleContractParticipantSchema,
  'signedBy?': 'string[]',
  'accountId?': 'string',
  'status?': 'boolean',
  'signature?': 'string',
})

export type AccreditedInvestor = typeof AccreditedInvestorSchema.infer

export const AssociatedIndividualSchema = type({
  'name?': IndividualNameSchema,
  'nativeName?': IndividualNameSchema,
  'birthName?': IndividualNameSchema,
  'motherMaidenName?': IndividualNameSchema,
  'dateOfBirth?': type('string').describe(
    'Date of birth of the applicant. The applicant must be 18 years or older to open an account. <br><ul><li>If the YYY-MM-DD < 18 years error will be triggered and the account will not be created.</li><li>If YYYY-MM-DD < 21 the applicant is restricted to opening a CASH account only.</li><li>UGMA and UTMA accounts are available for minors 18 years of age or younger. An individual or entity who manages an account for a minor until that minor reaches a specific age. Available to US residents only.</li><li>This application must be opened using the front-end application which is available within the IBKR Portal.</li><li>Assets held in a single account managed by a single Custodian user.</li><li>Error will be thrown if dateOfBirth is any value other than YYYY-MM-DD.</li></ul>',
  ),
  'countryOfBirth?': 'string',
  'cityOfBirth?': 'string',
  'gender?': "'M' | 'F' | 'Male' | 'Female'",
  'maritalStatus?': "'S' | 'M' | 'W' | 'D' | 'C'",
  'numDependents?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'residenceAddress?': ResidenceAddressSchema,
  'mailingAddress?': AddressSchema,
  'phones?': type(PhoneInfoSchema).array(),
  'email?': 'string',
  'identification?': IdentificationSchema,
  'employmentType?': 'string',
  'employmentDetails?': EmploymentDetailsSchema,
  'employeeTitle?': 'string',
  'taxResidencies?': type(TaxResidencySchema).array(),
  'w9?': FormW9Schema,
  'w8Ben?': FormW8BENSchema,
  'crs?': FormCRSSchema,
  'prohibitedCountryQuestionnaire?': ProhibitedCountryQuestionnaireListSchema,
  'id?': 'string',
  'externalId?': 'string',
  'userId?': 'string',
  'sameMailAddress?': 'boolean',
  'authorizedToSignOnBehalfOfOwner?': 'boolean',
  'authorizedTrader?': 'boolean',
  'usTaxResident?': 'boolean',
  'translated?': 'boolean',
  'primaryTrustee?': 'boolean',
  'ownerType?': "'INDIVIDUAL' | 'LEGAL_ENTITY' | 'TRUST'",
  'ownershipPercentage?': 'number',
  'titles?': type(TitleSchema).array(),
  'authorizedPerson?': 'boolean',
  'referenceUsername?': 'string',
})

export type AssociatedIndividual = typeof AssociatedIndividualSchema.infer

export const ChangeAccountHolderDetailSchema = type({
  'newAccountHolderDetails?': type(AssociatedIndividualSchema).array(),
  'documents?': DocumentSubmissionSchema,
  'accountId?': 'string',
  'referenceUserName?': 'string',
  'inputLanguage?':
    "'en' | 'zh-Hans' | 'ja' | 'ru' | 'fr' | 'pt' | 'es' | 'it' | 'ar-AE' | 'de' | 'he-IL' | 'hu'",
  'translation?': 'boolean',
})

export type ChangeAccountHolderDetail = typeof ChangeAccountHolderDetailSchema.infer

export const UpdateUserAccessRightsSchema = type({
  'subAccounts?': 'string[]',
  'repId?': 'string',
  'action?': 'string',
})

export type UpdateUserAccessRights = typeof UpdateUserAccessRightsSchema.infer

export const AddRelationshipSchema = type({
  'name?': type.enumerated(
    'Account_Holder',
    'Spouse',
    'Firstholder',
    'Secondholder',
    'Trader',
    'Secretary',
    'Treasurer',
    'Ceo',
    'Owner',
    'Trustee',
    'Beneficiary',
    'Grantor',
    'Director',
    'Principal',
    'Shareholder',
    'Partner',
    'Controlling_Officer',
    'Beneficialowner',
    'Signatory',
    'Comp_Officer',
    'Superv_Broker',
    'Pooled_User',
    'Financial_User',
    'Contingent',
    'Ira_Beneficiary',
    'Employee',
    'Non_Employee',
    'Fund_Admin',
    'Fund_Contact',
    'Firm_Admin',
    'Firm_Billing',
    'Firm_Clearing',
    'Firm_Sales',
    'Firm_Trading',
    'Firm_User',
    'Account_Admin',
    'Account_Billing',
    'Account_Clearing',
    'Account_Sales',
    'Account_Trading',
    'User_Individual',
    'Fund_Manager',
    'Investment_Advisor',
    'Shf_Investmanager',
    'Advisory_Principal',
    'Advisory_Signatory',
    'Associated_Fund',
    'Primary_Contributor',
    'Administrator',
    'Contact',
    'Lead_Compliance_Officer',
    'Compliance_Officer',
    'Other_Officer',
    'Apply_User',
    'Transfer_On_Death_Legator',
    'Tod_Primary_Beneficiary',
    'Tod_Contingent_Beneficiary',
    'Nominee',
    'Nominee_Guardian',
    'Ira_Decedent',
    'Authorized_Person',
    'Promoter',
    'Wholetime_Director',
    'Nominee_Owner',
    'Third_Party_Admin',
    'Compliance_Contact',
    'Trust_Controller',
    'Trust_Applicant',
    'Organization_Applicant',
    'Mm_Contact',
    'Reg_Rep',
    'Plan_Sponsor',
    'Plan_Sponsor_Officer',
    'Pension_Admin',
    'Pension_Admin_Contact',
    'Accountant',
    'Joint_Applicant',
    'Custodian_Employee',
    'Successor_Custodian',
    'Custodian',
    'Successor_Custodian_Employee',
    'Chief_Compliance_Officer',
    'Chief_Financial_Officer',
    'Trading_Officer',
    'Child',
    'Parent',
    'Sibling',
    'Estate',
    'As_Interest_May_Appear',
    'Ira_Present_Trust',
    'Other',
    'Life_Partner',
    'Common_Law_Partner',
    'Grandchild',
    'Charity',
    'Trust_Ira',
    'Successor_Holder',
    'Head_Of_Desk',
    'Cftc_Non_Applicant_Ocr_Contact',
    'Ocr_Account_Controller',
    'Cftc_Applicant_Ocr_Contact',
  ),
  'ownershipPercentage?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type AddRelationship = typeof AddRelationshipSchema.infer

export const OrganizationIdentificationSchema = type({
  'placeOfBusinessAddress?': AddressSchema,
  'mailingAddress?': AddressSchema,
  'phones?': type(PhoneInfoSchema).array(),
  'name?': 'string',
  'businessDescription?': 'string',
  'websiteAddress?': 'string',
  'identification?': 'string',
  'identificationCountry?': 'string',
  'formationCountry?': 'string',
  'formationState?': 'string',
  'sameMailAddress?': 'boolean',
  'translated?': 'boolean',
})

export type OrganizationIdentification = typeof OrganizationIdentificationSchema.infer

export const RegulatoryDetailSchema = type({
  'code?': type.enumerated(
    'CRIMINAL',
    'AFFILIATION',
    'CFTCREGISTERED',
    'IBACCOUNTS',
    'REGULATORYCONTROL',
    'EmployeePubTrade',
    'ControlPubTraded',
    'BROKERDEALER',
    'EXCHANGEMEMBERSHIP',
    'STOCKCONTROL',
    'DISPUTE',
    'INVESTIGATION',
    'MEMBERSHIP',
    'AUSEXPOSURE',
    'CONTROLLER',
    'POLITICALMILITARYDIPLOMATIC',
    'FOREIGN_BANK',
    'BROKER_DEALER',
    'FUTURES_COMMISSION_MERCHANT',
    'MUTUAL_FUND',
    'FOREIGN_EXCHANGE',
    'MONEY_TRANSMITTER',
    'EMPLOYEE_BENEFIT_PLAN',
    'US_BANK',
    'US_SWAP_DEALER',
    'US_SWAP_PARTICIPANT',
    'US_INSURANCE_COMPANY',
    'NON_US_INSURANCE_COMPANY',
    'US_DEPT',
    'FINANCIAL_ADVISOR',
    'HIGH_RISK_CONTRIBUTION',
  ),
  'status?': 'boolean',
  'details?': 'string',
  'detail?': 'string',
  'externalIndividualId?': 'string',
})

export type RegulatoryDetail = typeof RegulatoryDetailSchema.infer

export const SelfRegulatedMembershipTypeSchema = type({
  'exchanges?': 'string',
  'organizations?': 'string',
})

export type SelfRegulatedMembershipType = typeof SelfRegulatedMembershipTypeSchema.infer

export const AffiliationDetailsTypeSchema = type({
  'affiliationRelationship?': "'Self' | 'Spouse' | 'Parent' | 'Child' | 'Other'",
  'personName?': 'string',
  'companyId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'company?': 'string',
  'companyMailingAddress?': AddressSchema,
  'companyPhone?': 'string',
  'companyEmailAddress?': 'string',
  'duplicateStmtRequired?': 'boolean',
})

export type AffiliationDetailsType = typeof AffiliationDetailsTypeSchema.infer

export const PublicCompanyInfoTypeSchema = type({
  'exchangeTradedOn?': 'string',
  'quotedSymbol?': 'string',
})

export type PublicCompanyInfoType = typeof PublicCompanyInfoTypeSchema.infer

export const ORGRegulatorTypeSchema = type({
  'regulatorName?': 'string',
  'regulatorCountry?': 'string',
  'regulatedInCapacity?': 'string',
  'regulatorId?': 'string',
})

export type ORGRegulatorType = typeof ORGRegulatorTypeSchema.infer

export const ORGRegulatoryInfoTypeSchema = type({
  'publicCompanyInfo?': PublicCompanyInfoTypeSchema,
  'orgRegulators?': type(ORGRegulatorTypeSchema).array(),
  'regulated?': 'boolean',
  'public?': 'boolean',
})

export type ORGRegulatoryInfoType = typeof ORGRegulatoryInfoTypeSchema.infer

export const PoliticalMilitaryDiplomaticDetailsTypeSchema = type({
  'personName?': 'string',
  'title?': 'string',
  'organization?': 'string',
  'country?': 'string',
})

export type PoliticalMilitaryDiplomaticDetailsType =
  typeof PoliticalMilitaryDiplomaticDetailsTypeSchema.infer

export const RegulatoryInformationSchema = type({
  'regulatoryDetails?': type(RegulatoryDetailSchema).array(),
  'regulatoryDetail?': type(RegulatoryDetailSchema).array(),
  'selfRegulatedMembership?': SelfRegulatedMembershipTypeSchema,
  'affiliationDetails?': AffiliationDetailsTypeSchema,
  'financialOrgTypes?': 'string[]',
  'orgRegulatoryInfo?': ORGRegulatoryInfoTypeSchema,
  'ausExposureDetails?': AUSExposureDetailsTypeSchema,
  'controllerExchangeCode?': 'string',
  'politicalMilitaryDiplomaticDetails?': PoliticalMilitaryDiplomaticDetailsTypeSchema,
  'translated?': 'boolean',
})

export type RegulatoryInformation = typeof RegulatoryInformationSchema.infer

export const AssociatedEntitiesSchema = type({
  'associatedIndividuals?': type(AssociatedIndividualSchema).array(),
  'associatedEntities?': type(AssociatedEntitySchema).array(),
})

export type AssociatedEntities = typeof AssociatedEntitiesSchema.infer

export const OrganizationSchema = type({
  'identification?': OrganizationIdentificationSchema,
  'regulatoryInformation?': RegulatoryInformationSchema,
  'associatedEntities?': AssociatedEntitiesSchema,
})

export type Organization = typeof OrganizationSchema.infer

export const AddEntitySchema = type({
  'addRelationships?': type(AddRelationshipSchema).array(),
  'individual?': IndividualSchema,
  'legalEntity?': LegalEntitySchema,
  'organization?': OrganizationSchema,
  'documents?': type(DocumentSchema).array(),
})

export type AddEntity = typeof AddEntitySchema.infer

export const DeleteRelationshipSchema = type({
  'name?': type.enumerated(
    'Account_Holder',
    'Spouse',
    'Firstholder',
    'Secondholder',
    'Trader',
    'Secretary',
    'Treasurer',
    'Ceo',
    'Owner',
    'Trustee',
    'Beneficiary',
    'Grantor',
    'Director',
    'Principal',
    'Shareholder',
    'Partner',
    'Controlling_Officer',
    'Beneficialowner',
    'Signatory',
    'Comp_Officer',
    'Superv_Broker',
    'Pooled_User',
    'Financial_User',
    'Contingent',
    'Ira_Beneficiary',
    'Employee',
    'Non_Employee',
    'Fund_Admin',
    'Fund_Contact',
    'Firm_Admin',
    'Firm_Billing',
    'Firm_Clearing',
    'Firm_Sales',
    'Firm_Trading',
    'Firm_User',
    'Account_Admin',
    'Account_Billing',
    'Account_Clearing',
    'Account_Sales',
    'Account_Trading',
    'User_Individual',
    'Fund_Manager',
    'Investment_Advisor',
    'Shf_Investmanager',
    'Advisory_Principal',
    'Advisory_Signatory',
    'Associated_Fund',
    'Primary_Contributor',
    'Administrator',
    'Contact',
    'Lead_Compliance_Officer',
    'Compliance_Officer',
    'Other_Officer',
    'Apply_User',
    'Transfer_On_Death_Legator',
    'Tod_Primary_Beneficiary',
    'Tod_Contingent_Beneficiary',
    'Nominee',
    'Nominee_Guardian',
    'Ira_Decedent',
    'Authorized_Person',
    'Promoter',
    'Wholetime_Director',
    'Nominee_Owner',
    'Third_Party_Admin',
    'Compliance_Contact',
    'Trust_Controller',
    'Trust_Applicant',
    'Organization_Applicant',
    'Mm_Contact',
    'Reg_Rep',
    'Plan_Sponsor',
    'Plan_Sponsor_Officer',
    'Pension_Admin',
    'Pension_Admin_Contact',
    'Accountant',
    'Joint_Applicant',
    'Custodian_Employee',
    'Successor_Custodian',
    'Custodian',
    'Successor_Custodian_Employee',
    'Chief_Compliance_Officer',
    'Chief_Financial_Officer',
    'Trading_Officer',
    'Child',
    'Parent',
    'Sibling',
    'Estate',
    'As_Interest_May_Appear',
    'Ira_Present_Trust',
    'Other',
    'Life_Partner',
    'Common_Law_Partner',
    'Grandchild',
    'Charity',
    'Trust_Ira',
    'Successor_Holder',
    'Head_Of_Desk',
    'Cftc_Non_Applicant_Ocr_Contact',
    'Ocr_Account_Controller',
    'Cftc_Applicant_Ocr_Contact',
  ),
})

export type DeleteRelationship = typeof DeleteRelationshipSchema.infer

export const TrustIdentificationSchema = type({
  'address?': AddressSchema,
  'mailingAddress?': AddressSchema,
  'phones?': type(PhoneInfoSchema).array(),
  'name?': 'string',
  'description?': 'string',
  'typeOfTrust?':
    "'IRREVOC' | 'SMSF' | 'REVOCABLE' | 'TESTAMENTARY' | 'RETIREMENT' | 'ERISA' | 'OTHER'",
  'purposeOfTrust?': 'string',
  'dateFormed?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'formationCountry?': 'string',
  'formationState?': 'string',
  'registrationNumber?': 'string',
  'registrationType?': "'SSN' | 'EIN' | 'NonUS_NationalId'",
  'registrationCountry?': 'string',
  'sameMailAddress?': 'boolean',
  'translated?': 'boolean',
})

export type TrustIdentification = typeof TrustIdentificationSchema.infer

export const TrustSchema = type({
  'identification?': TrustIdentificationSchema,
  'regulatoryInformation?': RegulatoryInformationSchema,
})

export type Trust = typeof TrustSchema.infer

export const UpdateEntitySchema = type({
  'addRelationships?': type(AddRelationshipSchema).array(),
  'deleteRelationships?': type(DeleteRelationshipSchema).array(),
  'individual?': IndividualSchema,
  'legalEntity?': LegalEntitySchema,
  'trust?': TrustSchema,
  'organization?': OrganizationSchema,
  'documents?': type(DocumentSchema).array(),
  'ibEntityId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'externalId?': 'string',
})

export type UpdateEntity = typeof UpdateEntitySchema.infer

export const DeleteEntitySchema = type({
  'ibEntityId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'externalId?': 'string',
})

export type DeleteEntity = typeof DeleteEntitySchema.infer

export const InformationChangeSchema = type({
  'addEntities?': type(AddEntitySchema).array(),
  'updateEntities?': type(UpdateEntitySchema).array(),
  'deleteEntities?': type(DeleteEntitySchema).array(),
  'ibAccountId?': 'string',
})

export type InformationChange = typeof InformationChangeSchema.infer

export const PrimaryContributorTypeSchema = type({
  'firstName?': 'string',
  'middleInitial?': 'string',
  'lastName?': 'string',
  'suffix?': "'Jr.' | 'Sr.' | 'I' | 'II' | 'III' | 'IV' | 'V'",
  'employer?': 'string',
  'occupation?': 'string',
  'address?': AddressSchema,
  'sourceOfFunds?': 'string',
})

export type PrimaryContributorType = typeof PrimaryContributorTypeSchema.infer

export const AdministratorTypeSchema = type({
  'firstName?': 'string',
  'middleInitial?': 'string',
  'lastName?': 'string',
  'suffix?': "'Jr.' | 'Sr.' | 'I' | 'II' | 'III' | 'IV' | 'V'",
  'address?': AddressSchema,
})

export type AdministratorType = typeof AdministratorTypeSchema.infer

export const AdministratorContactPersonTypeSchema = type({
  'firstName?': 'string',
  'middleInitial?': 'string',
  'lastName?': 'string',
  'suffix?': "'Jr.' | 'Sr.' | 'I' | 'II' | 'III' | 'IV' | 'V'",
  'phoneNumber?': 'string',
})

export type AdministratorContactPersonType = typeof AdministratorContactPersonTypeSchema.infer

export const AccountSupportTypeSchema = type({
  'businessDescription?': 'string',
  'primaryContributor?': PrimaryContributorTypeSchema,
  'administrator?': AdministratorTypeSchema,
  'administratorContactPerson?': AdministratorContactPersonTypeSchema,
  'ownersResideUS?': 'boolean',
  'solicitOwnersResideUS?': 'boolean',
  'acceptOwnersResideUS?': 'boolean',
  'type?':
    "'FINANCIALINSTITUTION' | 'PROPRIETARYTRADING' | 'FAMILYINVVEHICLE' | 'OPERATINGBUSINESS' | 'BROKERDEALER' | 'LICENSEDADVISOR'",
})

export type AccountSupportType = typeof AccountSupportTypeSchema.infer

export const AccreditedInvestorInformationSchema = type({
  'q1?': 'boolean',
  'q2?': 'boolean',
  'q3?': 'boolean',
  'q4?': 'boolean',
  'q5?': 'boolean',
})

export type AccreditedInvestorInformation = typeof AccreditedInvestorInformationSchema.infer

export const ManagingOwnerSchema = type({ 'externalId?': 'string', 'is25PercentOwner?': 'boolean' })

export type ManagingOwner = typeof ManagingOwnerSchema.infer

export const RegulatedMembershipSchema = type({
  'organizationCode?': 'string',
  'membershipId?': 'string',
})

export type RegulatedMembership = typeof RegulatedMembershipSchema.infer

export const FormW8BENESchema = type({
  'substantialUsOwnerExternalIds?': 'string[]',
  'name?': 'string',
  'countryOfOrganization?': 'string',
  'disregardedEntityName?': 'string',
  'entityType?':
    "'CORPORATION' | 'DISREGARDED_ENTITY' | 'PARTNERSHIP' | 'SIMPLE_TRUST' | 'GRANTOR_TRUST' | 'COMPLEX_TRUST' | 'ESTATE' | 'GOVERNMENT' | 'CENTRAL_BANK_OF_ISSUE' | 'TAX_EXEMPT_ORGANIZATION' | 'PRIVATE_FOUNDATION'",
  'fatcaStatus?': type.enumerated(
    'NONPARTICIPATING_FFI',
    'PARICIPATING_FFI',
    'REPORTING_MODEL_1_FFI',
    'REPORTING_MODEL_2_FFI',
    'REGISTERED_DEEMED_COMPLIANT_FFI',
    'SPONSORED_FFI',
    'CERTIFIED_DEEMED_COMPLIANT_NONREGISTERING_LOCAL_BANK',
    'CERTIFIED_DEEMED_COMPLIANT_FFI',
    'CERTIFIED_DEEMED_COMPLIANT_SPONSORED_VEHICLE',
    'CERTIFIED_DEEMED_COMPLIANT_LIMITED_LIFE_DEBT',
    'CERTIFIED_DEEMED_COMPLIANT_INVESTMENT_ADVISORS',
    'OWNER_DOCUMENTED_FFI',
    'RESTRICTED_DISTRIBUTOR',
    'NONREPORTING_IGA_FFI',
    'FOREIGN_GOVERNMENT',
    'INTERNATIONAL_ORGANIZATION',
    'EXEMPT_RETIREMENT_PLANS',
    'ENTITY_OWNED_BY_EXEMPT_BENEFICIAL_OWNERS',
    'TERRITORY_FINANCIAL_INSTITUTION',
    'NONFINANCIAL_GROUP',
    'EXCEPTED_NONFINANCIAL_STARTUP',
    'EXCEPTED_NONFINANCIAL_ENTITY',
    'AN_501_C_ORGANIZATION',
    'NONPROFIT_ORGANIZATION',
    'PUBLICLY_TRADED_NFFE',
    'EXCEPTED_TERRITORY_NFFE',
    'ACTIVE_NFFE',
    'PASSIVE_NFFE',
    'EXCEPTED_INTER_AFFILIATE_FFI',
    'DIRECT_REPORTING_NFFE',
    'SPONSORED_DIRECT_REPORTING_NFFE',
  ),
  'usTin?': 'string',
  'giin?': 'string',
  'foreignTin?': 'string',
  'tinOrExplanationRequired?': 'boolean',
  'explanation?': "'US_TIN' | 'TIN_NOT_DISCLOSED' | 'TIN_NOT_REQUIRED' | 'TIN_NOT_ISSUED'",
  'referenceNumber?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'submitDate?': 'string',
  'box11Status?':
    "'LIMITED_BRANCH' | 'US_BRANCH' | 'PARTICIPATING_FFI' | 'REPORTING_MODEL_1_FFI' | 'REPORTING_MODEL_2_FFI'",
  'part314A?': 'boolean',
  'part314ACountry?': 'string',
  'part314B?':
    "'CompanyMeetsOwnershipAndBaseErosionTest' | 'TaxExemptPensionTrustOrPensionFund' | 'CompanyMeetsDerivativeBenefitsTest' | 'TaxExemptOrganization' | 'CompanyWithIncomeActiveBusiness' | 'PubliclyTradedCorporation' | 'FavorableDiscretionaryDetermination' | 'SubsidiaryOfAPubliclyTradedCorporation' | 'Government' | 'NoLobArticleInTreaty' | 'Other'",
  'part314C?': 'boolean',
  'part416?': 'string',
  'part417I?': 'boolean',
  'part417Ii?': 'boolean',
  'part518?': 'boolean',
  'part619?': 'boolean',
  'part720?': 'string',
  'part721?': 'boolean',
  'part822?': 'boolean',
  'part923?': 'boolean',
  'part1024A?': 'boolean',
  'part1024B?': 'boolean',
  'part1024C?': 'boolean',
  'part1024D?': 'boolean',
  'part1125A?': 'boolean',
  'part1125B?': 'boolean',
  'part1125C?': 'boolean',
  'part1226?': 'boolean',
  'part1226Desc1?': 'string',
  'part1226Desc2?': 'string',
  'part1226Desc3?':
    "'CollectiveInvestmentVehicle' | 'ExemptBeneficialOwner-RetirementPlan' | 'FinancialInstitutionwithlocalClientBase' | 'InvestmentAdvisorsandManagers' | 'LocalBank' | 'SponsoredCloselyHeldInvestmentVehicle' | 'SponsoredInvestmentEntity' | 'TrusteeDocumentedTrust'",
  'part1226Desc4?': 'string',
  'part1327?': 'boolean',
  'part1428A?': 'boolean',
  'part1428B?': 'boolean',
  'part1529A?': 'boolean',
  'part1529B?': 'boolean',
  'part1529C?': 'boolean',
  'part1529D?': 'boolean',
  'part1529E?': 'boolean',
  'part1529F?': 'boolean',
  'part1630?': 'boolean',
  'part1731?': 'boolean',
  'part1832?': 'boolean',
  'part1933?': 'boolean',
  'part2034?': 'boolean',
  'part2135?': 'boolean',
  'part2135Date?': 'string',
  'part2236?': 'boolean',
  'part2337A?': 'boolean',
  'part2337ADesc?': 'string',
  'part2337B?': 'boolean',
  'part2337BDesc1?': 'string',
  'part2337BDesc2?': 'string',
  'part2438?': 'boolean',
  'part2539?': 'boolean',
  'part2640A?': 'boolean',
  'part2640B?': 'boolean',
  'part2640C?': 'boolean',
  'part2741?': 'boolean',
  'part2842?': 'string',
  'part2843?': 'boolean',
  'cert?': 'boolean',
  'signatureType?': "'Electronic' | 'Physical'",
  'blankForm?': 'boolean',
  'taxFormFile?': 'string',
  'proprietaryFormNumber?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'electronicFormat?': 'boolean',
})

export type FormW8BENE = typeof FormW8BENESchema.infer

export const FormW8IMYSchema = type({
  'name?': 'string',
  'countryOfIncorporation?': 'string',
  'disregardedEntityName?': 'string',
  'entityType?':
    "'QUALIFIED_INTERMEDIARY' | 'NONQUALIFIED_INTERMEDIARY' | 'TERRITORY_FINANCIAL' | 'US_BRANCH' | 'WITHHOLDING_FOREIGN_PARTNERSHIP' | 'WITHHOLDING_FOREIGN_TRUST' | 'NONWITHHOLDING_FOREIGN_PARTNERSHIP' | 'NONWITHHOLDING_FOREIGN_SIMPLE_TRUST' | 'NONWITHHOLDING_FOREIGN_GRANTOR_TRUST'",
  'fatcaStatus?': type.enumerated(
    'NONPARTICIPATING_FFI',
    'PARTICIPATING_FFI',
    'REPORTING_MODEL1_FFI',
    'REPORTING_MODEL2_FFI',
    'REGISTERED_DEEMED_COMPLAINT',
    'TERRITORY_FINANCIAL_INSTITUTION',
    'SPONSORED_FFI',
    'CERTIFIED_DEEMED_COMPLAINT_FFI',
    'CERTIFIED_DEEMED_COMPLAINT_SPONSORED',
    'CERTIFIED_DEEMED_COMPLAINT_LIMITED_LIFE_DEBT',
    'OWNER_DOCUMENTED_FFI',
    'RESTRICTED_DISTRIBUTOR',
    'FOREIGN_CENTRAL_BANK_ISSUE',
    'NONREPORTING_IGA_FFO',
    'EXEMPT_RETIREMENT_PLAN',
    'EXCEPTED_NONFINANCIAL_GROUP_ENTITY',
    'EXCEPTED_NONFINANCIAL_STARTUP_COMPANY',
    'EXCEPTED_NONFINANCIAL_ENTITY_IN_LIQUIDATION',
    'PUBLICLY_TRADED_NFFE',
    'EXCEPTED_TERRITORY_NFFE',
    'ACTIVE_NFFE',
    'PASSIVE_NFFE',
    'DIRECT_REPORTING_NFFE',
    'SPONSORED_DIRECT_REPORTING_NFFE',
  ),
  'usTin?': 'string',
  'usTinType?': "'QI-EIN' | 'WP-EIN' | 'WT-EIN' | 'EIN' | 'SSN' | 'ITIN'",
  'giin?': 'string',
  'referenceNumber?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'box11Status?':
    "'LIMITED_BRANCH' | 'US_BRANCH' | 'PARTICIPATING_FFI' | 'REPORTING_MODEL_1_FFI' | 'REPORTING_MODEL_2_FFI'",
  'part314A?': 'boolean',
  'part314B?': 'boolean',
  'part314C?': 'boolean',
  'part314CDesc?': 'string',
  'part314D?': 'boolean',
  'part314DDesc?': 'string',
  'part314E?': 'boolean',
  'part314EDesc?': 'string',
  'part314EI?': 'boolean',
  'part314EIi?': 'boolean',
  'part415A?': 'boolean',
  'part415B?': 'boolean',
  'part415C?': 'boolean',
  'part415D?': 'boolean',
  'part516A?': 'boolean',
  'part516B?': 'boolean',
  'part516C?': 'boolean',
  'part617A?': 'boolean',
  'part617B?': 'boolean',
  'part617C?': 'boolean',
  'part718?': 'boolean',
  'part819?': 'boolean',
  'part920?': 'boolean',
  'part1021?': 'string',
  'part1021A?': 'string',
  'part1021B?': 'boolean',
  'part1021C?': 'boolean',
  'part1122A?': 'boolean',
  'part1122B?': 'boolean',
  'part1122C?': 'boolean',
  'part1223?': 'boolean',
  'part1324?': 'boolean',
  'part1425A?': 'string',
  'part1425B?': 'boolean',
  'part1526?': 'boolean',
  'part1627A?': 'boolean',
  'part1627B?': 'boolean',
  'part1627C?': 'boolean',
  'part1728?': 'boolean',
  'part1829?': 'boolean',
  'part1829Desc1?': 'string',
  'part1829Desc2?': 'string',
  'part1829Desc3?': 'string',
  'part1930A?': 'boolean',
  'part1930B?': 'boolean',
  'part1930C?': 'boolean',
  'part1930D?': 'boolean',
  'part1930E?': 'boolean',
  'part1930F?': 'boolean',
  'part2031?': 'boolean',
  'part2132?': 'boolean',
  'part2132Desc?': 'string',
  'part2233?': 'boolean',
  'part2233Desc?': 'string',
  'part2334A?': 'boolean',
  'part2334ADesc?': 'string',
  'part2334B?': 'boolean',
  'part2334BDesc?': 'string',
  'part2435?': 'boolean',
  'part2536?': 'boolean',
  'part2637?': 'boolean',
  'part2738?': 'string',
  'part2739?': 'boolean',
  'cert?': 'boolean',
})

export type FormW8IMY = typeof FormW8IMYSchema.infer

export const WithholdingStatementTypeSchema = type({
  'accountId?': 'string',
  'fatcaCompliantType?':
    "'FATCA_COMPLIANT' | 'NON_CONSENTING_US_ACCOUNT' | 'NON_COOPERATIVE_ACCOUNT'",
  'usBackupWithholding?': 'boolean',
  'treatyCountry?': 'string',
  'corporation?': 'boolean',
  'flowThrough?': 'boolean',
  'effectiveDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dividendRate?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'interestRate?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'usOtherRate?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'eciRate?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
})

export type WithholdingStatementType = typeof WithholdingStatementTypeSchema.infer

export const OrganizationApplicantSchema = type({
  'identifications?': type(OrganizationIdentificationSchema).array(),
  'accountSupport?': AccountSupportTypeSchema,
  'financialInformation?': type(FinancialInformationSchema).array(),
  'accreditedInvestorInformation?': AccreditedInvestorInformationSchema,
  'regulatoryInformation?': type(RegulatoryInformationSchema).array(),
  'managingOwner?': ManagingOwnerSchema,
  'associatedEntities?': AssociatedEntitiesSchema,
  'regulatedMemberships?': type(RegulatedMembershipSchema).array(),
  'taxResidencies?': type(TaxResidencySchema).array(),
  'w8BenE?': FormW8BENESchema,
  'w8IMY?': FormW8IMYSchema,
  'withholdingStatement?': WithholdingStatementTypeSchema,
  'typeOfTrading?': "'FIRM' | 'CUSTOMER'",
  'type?': "'LLC' | 'CORPORATION' | 'PARTNERSHIP' | 'UNINCORPORATED BUSINESS'",
  'orgUsSubsidiary?': 'boolean',
  'qualifiedIntermediary?': 'boolean',
  'assumedPrimaryReporting?': 'boolean',
  'acceptedPrimaryWithholding?': 'boolean',
  'usTaxPurposeType?': "'C' | 'P' | 'E'",
  'propAccount?': type('boolean').describe(
    'Indicates if an org is a PAB (Prop Account) account or not.',
  ),
  'lei?': 'string',
  'noLeiConfirmation?': 'boolean',
})

export type OrganizationApplicant = typeof OrganizationApplicantSchema.infer

export const IndividualTaxInformationSchema = type({
  'w9?': FormW9Schema,
  'w8Ben?': FormW8BENSchema,
  'crs?': FormCRSSchema,
  'w8BenE?': FormW8BENESchema,
})

export type IndividualTaxInformation = typeof IndividualTaxInformationSchema.infer

export const IndividualApplicantSchema = type({
  'accountHolderDetails?': type(AssociatedIndividualSchema).array(),
  'associatedIndividual?': AssociatedIndividualSchema,
  'financialInformation?': type(FinancialInformationSchema).array(),
  'regulatoryInformation?': type(RegulatoryInformationSchema).array(),
  'regulatedMemberships?': type(RegulatedMembershipSchema).array(),
  'accreditedInvestorInformation?': AccreditedInvestorInformationSchema,
  'taxInformation?': IndividualTaxInformationSchema,
  'withholdingStatement?': WithholdingStatementTypeSchema,
})

export type IndividualApplicant = typeof IndividualApplicantSchema.infer

export const JointApplicantSchema = type({
  'firstHolderDetails?': type(AssociatedIndividualSchema).array(),
  'secondHolderDetails?': type(AssociatedIndividualSchema).array(),
  'financialInformation?': type(FinancialInformationSchema).array(),
  'regulatoryInformation?': type(RegulatoryInformationSchema).array(),
  'regulatedMemberships?': type(RegulatedMembershipSchema).array(),
  'accreditedInvestorInformation?': AccreditedInvestorInformationSchema,
  'taxInformation?': IndividualTaxInformationSchema,
  'withholdingStatement?': WithholdingStatementTypeSchema,
  'type?': "'community' | 'joint_tenants' | 'tenants_common' | 'tbe' | 'au_joint_account'",
})

export type JointApplicant = typeof JointApplicantSchema.infer

export const TrusteeIndividualSchema = type({
  'name?': IndividualNameSchema,
  'nativeName?': IndividualNameSchema,
  'birthName?': IndividualNameSchema,
  'motherMaidenName?': IndividualNameSchema,
  'dateOfBirth?': type('string').describe(
    'Date of birth of the applicant. The applicant must be 18 years or older to open an account. <br><ul><li>If the YYY-MM-DD < 18 years error will be triggered and the account will not be created.</li><li>If YYYY-MM-DD < 21 the applicant is restricted to opening a CASH account only.</li><li>UGMA and UTMA accounts are available for minors 18 years of age or younger. An individual or entity who manages an account for a minor until that minor reaches a specific age. Available to US residents only.</li><li>This application must be opened using the front-end application which is available within the IBKR Portal.</li><li>Assets held in a single account managed by a single Custodian user.</li><li>Error will be thrown if dateOfBirth is any value other than YYYY-MM-DD.</li></ul>',
  ),
  'countryOfBirth?': 'string',
  'cityOfBirth?': 'string',
  'gender?': "'M' | 'F' | 'Male' | 'Female'",
  'maritalStatus?': "'S' | 'M' | 'W' | 'D' | 'C'",
  'numDependents?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'residenceAddress?': ResidenceAddressSchema,
  'mailingAddress?': AddressSchema,
  'phones?': type(PhoneInfoSchema).array(),
  'email?': 'string',
  'identification?': IdentificationSchema,
  'employmentType?': 'string',
  'employmentDetails?': EmploymentDetailsSchema,
  'employeeTitle?': 'string',
  'taxResidencies?': type(TaxResidencySchema).array(),
  'w9?': FormW9Schema,
  'w8Ben?': FormW8BENSchema,
  'crs?': FormCRSSchema,
  'prohibitedCountryQuestionnaire?': ProhibitedCountryQuestionnaireListSchema,
  'id?': 'string',
  'externalId?': 'string',
  'userId?': 'string',
  'sameMailAddress?': 'boolean',
  'authorizedToSignOnBehalfOfOwner?': 'boolean',
  'authorizedTrader?': 'boolean',
  'usTaxResident?': 'boolean',
  'translated?': 'boolean',
  'primaryTrustee?': 'boolean',
  'nfaRegistered?': 'boolean',
  'nfaRegistrationNumber?': 'string',
})

export type TrusteeIndividual = typeof TrusteeIndividualSchema.infer

export const TrusteeEntityTypeSchema = type({
  'legalEntity?': LegalEntitySchema,
  'employees?': type(IndividualSchema).array(),
})

export type TrusteeEntityType = typeof TrusteeEntityTypeSchema.infer

export const TrusteesTypeSchema = type({
  'individuals?': type(TrusteeIndividualSchema).array(),
  'entities?': type(TrusteeEntityTypeSchema).array(),
})

export type TrusteesType = typeof TrusteesTypeSchema.infer

export const AssociationTypeEntitiesSchema = type({
  'individual?': type(AssociatedIndividualSchema).array(),
  'legalEntity?': type(LegalEntitySchema).array(),
})

export type AssociationTypeEntities = typeof AssociationTypeEntitiesSchema.infer

export const TrustApplicantSchema = type({
  'identification?': type(TrustIdentificationSchema).array(),
  'financialInformation?': type(FinancialInformationSchema).array(),
  'regulatoryInformation?': type(RegulatoryInformationSchema).array(),
  'regulatedMemberships?': type(RegulatedMembershipSchema).array(),
  'accreditedInvestorInformation?': AccreditedInvestorInformationSchema,
  'trustees?': TrusteesTypeSchema,
  'beneficiaries?': AssociationTypeEntitiesSchema,
  'grantors?': AssociationTypeEntitiesSchema,
  'taxResidencies?': type(TaxResidencySchema).array(),
  'w8BenE?': FormW8BENESchema,
  'w8IMY?': FormW8IMYSchema,
  'withholdingStatement?': WithholdingStatementTypeSchema,
  'thirdPartyManagement?': 'boolean',
  'trustType?': "'COMPLEX_TRUST' | 'SINGLE_TRUST' | 'GRANTOR_TRUST' | 'US_TAXABLE_TRUST'",
})

export type TrustApplicant = typeof TrustApplicantSchema.infer

export const CustomerSchema = type({
  'organization?': OrganizationApplicantSchema,
  'accountHolder?': IndividualApplicantSchema,
  'jointHolders?': JointApplicantSchema,
  'trust?': TrustApplicantSchema,
  'id?': 'string',
  'externalId?': 'string',
  'transferUsMicroCapStock?': 'boolean',
  'type?': "'INDIVIDUAL' | 'JOINT' | 'TRUST' | 'UGMA' | 'UTMA' | 'ORG' | 'IRA'",
  'prefix?': 'string',
  'userName?': 'string',
  'userNameAlias?': 'string',
  'userNameSource?': 'string',
  'email?': 'string',
  'mdStatusNonPro?': 'boolean',
  'preferredPrimaryLanguage?': 'string',
  'preferredSecondaryLanguage?': 'string',
  'legalResidenceCountry?': 'string',
  'taxTreatyCountry?': 'string',
  'meetAmlStandard?': 'string',
  'meetsAmlStandard?': 'string',
  'directTradingAccess?': 'boolean',
  'originCountry?': 'string',
  'terminationAge?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'governingState?': 'string',
  'optForDebitCard?': 'boolean',
  'roboFaClient?': 'boolean',
  'independentAccount?': 'boolean',
  'paperAccount?': 'boolean',
})

export type Customer = typeof CustomerSchema.infer

export const UserPrivilegeSchema = type({
  'externalAccountId?': 'string',
  'privilege?': "'OWNER' | 'TRADER' | 'CUSTOM' | 'NONE'",
})

export type UserPrivilege = typeof UserPrivilegeSchema.infer

export const UserSchema = type({
  'userPrivileges?': type(UserPrivilegeSchema).array(),
  'mdServices?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
  'id?': 'string',
  'externalUserId?': 'string',
  'externalIndividualId?': 'string',
  'encryptedPassword?': 'string',
  'encryptedKeyName?': 'string',
  'prefix?': 'string',
})

export type User = typeof UserSchema.infer

export const AddAdditionalAccountSchema = type({
  'customer?': CustomerSchema,
  'account?': AccountSchema,
  'documents?': type(DocumentSchema).array(),
  'users?': type(UserSchema).array(),
  'accountId?': 'string',
})

export type AddAdditionalAccount = typeof AddAdditionalAccountSchema.infer

export const AllocateVANSchema = type({
  'accountId?': 'string',
  'currency?': type.enumerated(
    'USD',
    'EUR',
    'GBP',
    'CAD',
    'JPY',
    'HKD',
    'AUD',
    'CHF',
    'MXN',
    'SEK',
    'NZD',
    'HUF',
    'CZK',
    'CNH',
    'DKK',
    'RUB',
    'ILS',
    'NOK',
    'SGD',
    'PLN',
    'ZAR',
    'AED',
    'KRW',
    'SAR',
    'TRY',
    'RON',
    'BGN',
  ),
  'countryCode?': 'string',
})

export type AllocateVAN = typeof AllocateVANSchema.infer

export const CreateUserSchema = type({
  'accountId?': 'string',
  'prefix?': 'string',
  'userName?': 'string',
  'id?': 'string',
  'externalId?': 'string',
  'authorizedTrader?': 'boolean',
})

export type CreateUser = typeof CreateUserSchema.infer

export const UpdateTaxFormSchema = type({
  'localTaxForms?': type(LocalTaxFormSchema).array(),
  'w8Ben?': FormW8BENSchema,
  'w8BenE?': FormW8BENESchema,
  'w9?': FormW9Schema,
  'translation?': 'boolean',
  'inputLanguage?':
    "'en' | 'zh-Hans' | 'ja' | 'ru' | 'fr' | 'pt' | 'es' | 'it' | 'ar-AE' | 'de' | 'he-IL' | 'hu'",
  'accountId?': 'string',
  'documents?': type(DocumentSchema).array(),
  'entityId?': 'string',
  'externalId?': 'string',
})

export type UpdateTaxForm = typeof UpdateTaxFormSchema.infer

export const AnswerDetailSchema = type({ 'name?': 'string', 'detail?': 'string' })

export type AnswerDetail = typeof AnswerDetailSchema.infer

export const AnswerSchema = type({
  'answerDetail?': type(AnswerDetailSchema).array(),
  'detail?': 'string',
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'questionId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type Answer = typeof AnswerSchema.infer

export const QuestionnaireSchema = type({
  'answers?': type(AnswerSchema).array(),
  'formNumber?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type Questionnaire = typeof QuestionnaireSchema.infer

export const QuestionnairesWithAccountSchema = type({
  'questionnaire?': type(QuestionnaireSchema).array(),
  'accountId?': 'string',
})

export type QuestionnairesWithAccount = typeof QuestionnairesWithAccountSchema.infer

export const DetailsSchema = type({ 'question?': 'string', 'answer?': 'string' })

export type Details = typeof DetailsSchema.infer

export const SecurityQuestionsSchema = type({
  'details?': type(DetailsSchema).array(),
  'referenceUserName?': 'string',
  'inputLanguage?':
    "'en' | 'zh-Hans' | 'ja' | 'ru' | 'fr' | 'pt' | 'es' | 'it' | 'ar-AE' | 'de' | 'he-IL' | 'hu'",
})

export type SecurityQuestions = typeof SecurityQuestionsSchema.infer

export const ApplyFeeTemplateSchema = type({ 'accountId?': 'string', 'templateName?': 'string' })

export type ApplyFeeTemplate = typeof ApplyFeeTemplateSchema.infer

export const ServiceSchema = type({
  'value?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'action?': "'ADD' | 'REMOVE'",
})

export type Service = typeof ServiceSchema.infer

export const ManageMarketDataSubscriptionsSchema = type({
  'service?': type(ServiceSchema).array(),
  'referenceUserName?': 'string',
})

export type ManageMarketDataSubscriptions = typeof ManageMarketDataSubscriptionsSchema.infer

export const TaskSchema = type({
  'formNumber?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'status?': 'boolean',
})

export type Task = typeof TaskSchema.infer

export const QuizQuestionnairesSchema = type({
  'questionnaire?': type(QuestionnaireSchema).array(),
  'accountId?': 'string',
  'task?': type(TaskSchema).array(),
})

export type QuizQuestionnaires = typeof QuizQuestionnairesSchema.infer

export const AccountManagementRequestsSchema = type({
  'updateExternalId?': UpdateExternalIdSchema,
  'updatePropertyProfile?': UpdatePropertyProfileSchema,
  'updateAccountAlias?': UpdateAccountAliasSchema,
  'changeBaseCurrency?': ChangeBaseCurrencySchema,
  'abandonAccount?': AbandonAccountSchema,
  'addNewUser?': AddNewUserSchema,
  'addLevFxCapability?': AddLEVFXCapabilitySchema,
  'addMiFirData?': AddMiFIRDataSchema,
  'addTradingPermissions?': AddTradingPermissionsSchema,
  'removeTradingPermissions?': RemoveTradingPermissionsSchema,
  'changeMarginType?': ChangeMarginTypeSchema,
  'addCLPCapability?': AddCLPCapabilitySchema,
  'changeFinancialInformation?': ChangeFinancialInformationSchema,
  'resetAbandonedAccount?': ResetAbandonedAccountSchema,
  'updateCredentials?': type(UpdateCredentialsSchema).array(),
  'updateAccountRepresentatives?': UpdateAccountRepresentativesSchema,
  'completeLoginMessage?': CompleteLoginMessageSchema,
  'reopenAccount?': ReopenAccountSchema,
  'enrollInSyep?': EnrollInSYEPSchema,
  'leaveSyep?': LeaveSYEPSchema,
  'enrollInDrip?': EnrollInDRIPSchema,
  'leaveDrip?': LeaveDRIPSchema,
  'updateW8Ben?': UpdateW8BENSchema,
  'enableAccountInBrokerage?': EnableAccountInBrokerageSchema,
  'disableAccountInBrokerage?': DisableAccountInBrokerageSchema,
  'linkDuplicateAccount?': LinkDuplicateAccountSchema,
  'duplicateAccount?': DuplicateAccountSchema,
  'documentSubmission?': DocumentSubmissionSchema,
  'processDocuments?': ProcessDocumentsSchema,
  'updateBcan?': UpdateBCANSchema,
  'prohibitedCountryQuestionnaire?': ProhibitedCountryQuestionnaireSchema,
  'updateWithholdingStatement?': UpdateWithholdingStatementSchema,
  'accreditedInvestor?': AccreditedInvestorSchema,
  'changeAccountHolderDetail?': ChangeAccountHolderDetailSchema,
  'updateUserAccessRights?': UpdateUserAccessRightsSchema,
  'informationChange?': InformationChangeSchema,
  'addAdditionalAccount?': AddAdditionalAccountSchema,
  'accountConfiguration?': AccountConfigurationSchema,
  'allocateVan?': AllocateVANSchema,
  'createUser?': CreateUserSchema,
  'updateTaxForm?': UpdateTaxFormSchema,
  'questionnaires?': QuestionnairesWithAccountSchema,
  'securityQuestions?': SecurityQuestionsSchema,
  'applyFeeTemplate?': ApplyFeeTemplateSchema,
  'accountClose?': AccountCloseSchema,
  'manageMarketDataSubscriptions?': type(ManageMarketDataSubscriptionsSchema).array(),
  'quizQuestionnaires?': QuizQuestionnairesSchema,
})

export type AccountManagementRequests = typeof AccountManagementRequestsSchema.infer

export const AccountManagementRequestsPayloadSchema = type({
  'accountManagementRequests?': AccountManagementRequestsSchema,
})

export type AccountManagementRequestsPayload = typeof AccountManagementRequestsPayloadSchema.infer

export const AccountRestrictionsResponseSchema = type({
  status: type('string').describe('Always `ok` on success.'),
  accountId: type('string').describe('Echoed from the request.'),
  restrictionIds: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Restriction IDs for the account. Empty array when none.'),
  )
    .array()
    .describe('Restriction IDs for the account. Empty array when none.'),
}).describe('Response body for GET /external/restridsforacct')

export type AccountRestrictionsResponse = typeof AccountRestrictionsResponseSchema.infer

export const AccountStatusResponseSchema = type({
  'dateOpened?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'dateStarted?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'dateClosed?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'accountId?': 'string',
  'status?': 'string',
  'description?': 'string',
  'masterAccountId?': 'string',
  'adminAccountId?': 'string',
  'state?': 'string',
  'message?': 'string',
})

export type AccountStatusResponse = typeof AccountStatusResponseSchema.infer

export const AccountStatusBulkResponseSchema = type({
  'accounts?': type(AccountStatusResponseSchema).array(),
  'offset?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'limit?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type AccountStatusBulkResponse = typeof AccountStatusBulkResponseSchema.infer

export const AccountStatusRequestSchema = type({
  startDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  endDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'offset?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  'limit?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
  'status?': "'N' | 'O' | 'P' | 'C' | 'A' | 'E' | 'F' | 'I' | 'J' | 'L' | 'M' | 'R' | 'W' | 'Q'",
})

export type AccountStatusRequest = typeof AccountStatusRequestSchema.infer

export const AchInstructionSchema = type({
  clientInstructionId: type('number').describe(
    'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
  ),
  bankInstructionCode: type("'CAACH' | 'USACH'").describe(
    'Code identifying the type of bank instruction.',
  ),
  achType: type("'DEBIT' | 'CREDIT' | 'DEBIT_CREDIT'").describe(
    'ACH authorization type (DEBIT, CREDIT, or DEBIT_CREDIT).',
  ),
  bankInstructionName: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Name identifying the saved bank instruction / destination.'),
  currency: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'))
    .describe('ISO 4217 currency code (e.g. "USD").'),
  accountId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe('Interactive Brokers account identifier the instruction applies to (e.g. "U46377").'),
  clientAccountInfo: type({
    bankRoutingNumber: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'))
      .describe('Bank routing number.'),
    bankAccountNumber: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
      .describe('Bank account number.'),
    bankName: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
      .describe('Name of the bank.'),
    bankAccountTypeCode: type("'0' | '1' | '2'").describe(
      'Type of bank account: 1 = Checking, 2 = Savings. If unspecified, defaults to Checking.',
    ),
  })
    .narrow((data) => Object.keys(data).length >= 4)
    .narrow((data) => Object.keys(data).length <= 4)
    .describe('External bank account details for the ACH instruction.'),
})
  .narrow((data) => Object.keys(data).length >= 7)
  .narrow((data) => Object.keys(data).length <= 7)
  .describe(
    'Request to create an ACH bank instruction linking an external US or Canada bank account.',
  )

export type AchInstruction = typeof AchInstructionSchema.infer

export const AmRequestStatusResponseSchema = type({
  'requestId?': 'string',
  'requestType?': 'string',
  'status?': 'string',
  'message?': 'string',
  'acctId?': 'string',
})

export type AmRequestStatusResponse = typeof AmRequestStatusResponseSchema.infer

export const AnswerResponseSchema = type({
  'answerId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'answer?': 'string',
  'dependentQuestionId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'dependentAnswerId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'multiAnswerDetail?': 'string[]',
})

export type AnswerResponse = typeof AnswerResponseSchema.infer

export const QuestionnairesSchema = type({ 'questionnaire?': type(QuestionnaireSchema).array() })

export type Questionnaires = typeof QuestionnairesSchema.infer

export const ApplicationSchema = type({
  'customer?': CustomerSchema,
  'accounts?': type(AccountSchema).array(),
  'users?': type(UserSchema).array(),
  'documents?': type(DocumentSchema).array(),
  'additionalAccounts?': type(AddAdditionalAccountSchema).array(),
  'masterAccountId?': 'string',
  'id?': 'string',
  'inputLanguage?':
    "'en' | 'zh-Hans' | 'ja' | 'ru' | 'fr' | 'pt' | 'es' | 'it' | 'ar-AE' | 'de' | 'he-IL' | 'hu'",
  'translation?': 'boolean',
  'paperAccount?': 'boolean',
  'questionnaires?': QuestionnairesSchema,
})

export type Application = typeof ApplicationSchema.infer

export const ApplicationPayloadSchema = type({ 'application?': ApplicationSchema })

export type ApplicationPayload = typeof ApplicationPayloadSchema.infer

export const ArrayNodeSchema = type({})

export type ArrayNode = typeof ArrayNodeSchema.infer

export const OpenBankingInstructionResultDetailsSchema = type({
  'bankInstructionName?': 'string',
  'type?': 'string',
  'currency?': 'string',
  'bankRoutingNumber?': 'string',
  'bankAccountNumber?': 'string',
  'serviceProvider?': "'PLAID'",
  'providerResponse?': type({ 'hostedlinkUrl?': 'string', 'linkToken?': 'string' }).describe(
    'Provider-specific data. For PLAID, populated with hostedlinkUrl/linkToken only while account linkage is pending; absent once the account is linked.',
  ),
})

export type OpenBankingInstructionResultDetails =
  typeof OpenBankingInstructionResultDetailsSchema.infer

export const WithdrawalInstructionResultDetailsSchema = type({
  'bankInstructionName?': 'string',
  'type?': 'string',
  'currency?': 'string',
  'bankRoutingNumber?': 'string',
  'bankAccountNumber?': 'string',
})

export type WithdrawalInstructionResultDetails =
  typeof WithdrawalInstructionResultDetailsSchema.infer

export const DepositDetailsSchema = type({
  'amount?': 'number',
  'currency?': 'string',
  'whenAvailable?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'openBanking?': type({
    'serviceProvider?': "'PLAID'",
    'providerResponse?': type({
      'paymentId?': 'string',
      'hostedlinkUrl?': 'string',
      'linkToken?': 'string',
    }).describe('Provider-specific data returned once the Plaid payment has been initiated.'),
  }).describe('Present only when bankInstructionMethod is OPEN_BANKING.'),
})

export type DepositDetails = typeof DepositDetailsSchema.infer

export const InstructionResultSchema = type({
  clientInstructionId: type('number').describe(
    'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
  ),
  instructionType: type
    .enumerated(
      'ACH_INSTRUCTION',
      'CANCEL_INSTRUCTION',
      'COMPLEX_ASSET_TRANSFER',
      'DELETE_BANK_INSTRUCTION',
      'DEPOSIT',
      'DWAC',
      'EXTERNAL_POSITION_TRANSFER',
      'FOP',
      'QUERY_RECENT_INSTRUCTIONS',
      'QUERY_WITHDRAWABLE_FUNDS',
      'INTERNAL_POSITION_TRANSFER',
      'INTERNAL_CASH_TRANSFER',
      'MICRO_AMOUNT',
      'OPEN_BANKING_INSTRUCTION',
      'PREDEFINED_DESTINATION_INSTRUCTION',
      'TRADITIONAL_BANK_INSTRUCTION_VERIFICATION',
      'WITHDRAWAL',
      'WITHDRAWAL_INSTRUCTION',
      'QUERY_IRA_CONTRIBUTIONS',
      'EDDA_INSTRUCTION',
      'QUERY_RECENT_RECURRING_EVENTS',
      'QUERY_RECURRING_INSTRUCTIONS',
      'QUERY_ACCOUNT_BALANCES',
      'QUERY_BANK_INSTRUCTION',
      'QUERY_WITHDRAWABLE_CASH_EQUITY',
      'ISA_TRANSFER',
    )
    .describe('Type of the instruction.'),
  instructionStatus: type("'PENDING' | 'PROCESSED' | 'REJECTED' | 'PENDING_VERIFICATION'").describe(
    'Processing state of the instruction.',
  ),
  instructionId: type('number').describe('Funds and Banking identifier of the instruction.'),
  'ibReferenceId?': type('number').describe(
    'Interactive Brokers global identifier of the request.',
  ),
  'description?': type('string').describe(
    'Human-readable note about the result (e.g. polling guidance).',
  ),
  'processedTimestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp at which the instruction was processed.'),
  'details?': type(OpenBankingInstructionResultDetailsSchema)
    .or(WithdrawalInstructionResultDetailsSchema)
    .describe(
      'Present only for OPEN_BANKING_INSTRUCTION and WITHDRAWAL_INSTRUCTION instruction types.',
    ),
  'depositDetails?': DepositDetailsSchema.describe(
    'Present only for the DEPOSIT instruction type.',
  ),
}).describe('Result of a submitted instruction.')

export type InstructionResult = typeof InstructionResultSchema.infer

export const InstructionResponseSchema = type({
  status: type('number').describe('HTTP status code for the request.'),
  instructionSetId: type('number').describe(
    'Identifier of the instruction set grouping the submitted instructions.',
  ),
  'instructionResult?': InstructionResultSchema.describe('Result of the submitted instruction.'),
}).describe('Response acknowledging a submitted instruction.')

export type InstructionResponse = typeof InstructionResponseSchema.infer

export const AsynchronousInstructionResponseSchema = InstructionResponseSchema.describe(
  'Response acknowledging an asynchronously processed instruction.',
)

export type AsynchronousInstructionResponse = typeof AsynchronousInstructionResponseSchema.infer

export const AsynchronousInstructionSetResponseSchema = type({
  status: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('HTTP status code for the request.'),
  instructionSetId: type('number').describe(
    'Identifier of the instruction set grouping the submitted instructions.',
  ),
  'instructionResults?': type(
    type({
      status: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Processing status.'),
      instructionSetId: type('number').describe(
        'Identifier of the instruction set grouping the submitted instructions.',
      ),
      instructionResult: InstructionResultSchema.describe('Result of the submitted instruction.'),
    }),
  )
    .array()
    .describe('Per-instruction results for the bulk request.'),
}).describe('Response acknowledging an asynchronously processed set of instructions.')

export type AsynchronousInstructionSetResponse =
  typeof AsynchronousInstructionSetResponseSchema.infer

export const Au10TixDetailResponseSchema = type({
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'expiryDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'error?': ErrorResponseSchema,
  'hasError?': 'boolean',
  'errorDescription?': 'string',
  'url?': 'string',
  'externalId?': 'string',
  'entityId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'state?': 'string',
})

export type Au10TixDetailResponse = typeof Au10TixDetailResponseSchema.infer

export const AvailableStatementDatesDataSchema = type({
  'dataType?': 'string',
  'value?': type({
    'daily?': type({
      'startDate?': type('string').describe('daily report start date'),
      'endDate?': type('string').describe('daily report end date'),
    }),
    'monthly?': type('string[]').describe('monthly available reports'),
    'annual?': type('string[]').describe('annual available reports'),
  }),
})

export type AvailableStatementDatesData = typeof AvailableStatementDatesDataSchema.infer

export const TaxFormTypeSchema = type({
  'isForm?': 'boolean',
  'taxFormName?': 'string',
  'formats?': type('string[]').describe('available tax form formats'),
})

export type TaxFormType = typeof TaxFormTypeSchema.infer

export const AvailableTaxFormsDataSchema = type({
  'dataType?': 'string',
  'value?': type({ 'forms?': type(TaxFormTypeSchema).array().describe('available tax forms') }),
})

export type AvailableTaxFormsData = typeof AvailableTaxFormsDataSchema.infer

export const BulkMultiStatusResponseSchema = type({
  status: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('HTTP status code for the bulk request.'),
  instructionSetId: type('number').describe(
    'Identifier of the instruction set grouping the submitted instructions.',
  ),
  'instructionResults?': type('unknown[]').describe(
    'Per-instruction results for the bulk request.',
  ),
}).describe('Multi-status response for a bulk instruction request.')

export type BulkMultiStatusResponse = typeof BulkMultiStatusResponseSchema.infer

export const InstructionErrorResultSchema = InstructionResultSchema.describe(
  'Instruction result carrying error details for a rejected instruction.',
)

export type InstructionErrorResult = typeof InstructionErrorResultSchema.infer

export const BusinessRejectResponseSchema = type({
  type: type('string').describe('URI reference identifying the problem type.'),
  title: type('string').describe('Short, human-readable summary of the problem.'),
  status: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('HTTP status code (422).'),
  instructionSetId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Identifier of the instruction set grouping the submitted instructions.'),
  'instructionResult?': InstructionErrorResultSchema.describe(
    'Result of the submitted instruction.',
  ),
}).describe(
  'Error response returned when an instruction is rejected for a business reason (HTTP 422).',
)

export type BusinessRejectResponse = typeof BusinessRejectResponseSchema.infer

export const CSVResponseSchema = type({
  success: type('boolean').describe('Indicates whether the operation succeeded.'),
  'requestId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Echoed from the request. Absent only on early apply failures (inactive body token, missing payload) where the `requestId` has not yet been parsed.',
    ),
  'message?': type('string')
    .or(type({}).describe('Structured bridge validation error detail.'))
    .describe(
      '`OK` on success. On failure, either a plain string describing the error or a JSON object for structured bridge validation errors.',
    ),
}).describe('Response body for all CSV endpoints. Always returned with HTTP 200.')

export type CSVResponse = typeof CSVResponseSchema.infer

export const CancelInstructionSchema = type({
  clientInstructionId: type('number').describe(
    'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
  ),
  instructionId: type('number').describe(
    'Funds and Banking identifier of the instruction to cancel.',
  ),
  reason: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Free-text reason for the request.'),
})
  .narrow((data) => Object.keys(data).length >= 3)
  .narrow((data) => Object.keys(data).length <= 3)
  .describe('Request to cancel a previously submitted instruction.')

export type CancelInstruction = typeof CancelInstructionSchema.infer

export const CashAmountV2Schema = type({
  currency: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters')),
  'amount?': type('number').describe(
    'Send as a positive figure. A MARGIN_LOAN is recorded as a negative amount. Omit when transferAll is true, as the whole balance is transferred.',
  ),
  'type?': type("'BALANCE' | 'MARGIN_LOAN'").describe(
    'Mandatory for ACATS and ATON, optional for other transfer methods.',
  ),
  'transferAll?': type('boolean').describe(
    'Transfer the whole balance in this currency. Optional, defaults to false.',
  ),
})
  .narrow((data) => Object.keys(data).length >= 1)
  .narrow((data) => Object.keys(data).length <= 4)

export type CashAmountV2 = typeof CashAmountV2Schema.infer

export const TradingInstrumentRefSchema = type(
  type({
    conid: type('number').describe('Interactive Brokers contract identifier of the instrument.'),
  }),
)
  .or(
    type({
      tradingInstrumentDescription: type({
        securityIdType: type("'CUSIP' | 'ISIN' | 'CASH'").describe(
          'Type of the security identifier (CUSIP, ISIN, or CASH).',
        ),
        securityId: type('string').describe('Security identifier value.'),
        assetType: type(
          "'STK' | 'CASH' | 'UNKNOWN' | 'BILL' | 'BOND' | 'FUND' | 'OPT' | 'WAR'",
        ).describe('Asset class of the instrument.'),
      })
        .narrow((data) => Object.keys(data).length <= 3)
        .describe(
          'Instrument identified by security id and asset type (used when no contract id is supplied).',
        ),
    }),
  )
  .describe('Identifies a security by contract id or by security id and asset type.')

export type TradingInstrumentRef = typeof TradingInstrumentRefSchema.infer

export const ContraBrokerInfoRefSchema = type({
  accountType: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe('Type of the contra broker account. One of: INDIVIDUAL, ORG, POOL, COMPANY.'),
  brokerName: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'Name of the external broker; must exactly match a value from the GET participating brokers API.',
    ),
  'depositoryId?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Depository / DTC identifier of the contra broker.'),
  brokerAccountId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Account identifier held at the contra broker.'),
  country: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Country of the contra broker.'),
  'contactName?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Name of the contra broker contact.'),
  contactEmail: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Email address of the contra broker contact.'),
  contactPhone: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
    .describe('Phone number of the contra broker contact.'),
  'accountTitle?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('Title of the account.'),
})
  .narrow((data) => Object.keys(data).length >= 6)
  .narrow((data) => Object.keys(data).length <= 9)
  .describe('Details of the contra (external) broker for the transfer.')

export type ContraBrokerInfoRef = typeof ContraBrokerInfoRefSchema.infer

export const NonDisclosedDetailRefSchema = type({
  tradeDate: type('string').describe('Trade date of the transfer.'),
  settleDate: type('string').describe('Settlement date of the transfer.'),
  'psetBic?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Place-of-settlement BIC/SWIFT code.'),
  'reagDeagBic?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Receiving/delivering agent BIC/SWIFT code.'),
  'buyerSellBic?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Buyer/seller BIC/SWIFT code.'),
  'memberAccountId?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Member account identifier at the settlement location.'),
  'safeKeepingAccountId?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Safekeeping account identifier at the settlement location.'),
})
  .narrow((data) => Object.keys(data).length >= 2)
  .narrow((data) => Object.keys(data).length <= 8)
  .describe('Non-disclosed settlement details for the transfer.')

export type NonDisclosedDetailRef = typeof NonDisclosedDetailRefSchema.infer

export const ComplexAssetTransferInstructionSchema = type({
  clientInstructionId: type('number').describe(
    'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
  ),
  direction: type("'IN' | 'OUT'").describe('Direction of the transfer (IN or OUT).'),
  accountId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe('Interactive Brokers account identifier the instruction applies to (e.g. "U46377").'),
  'accountIdAtCurrentBroker?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe("Client's account identifier at the current (contra) broker."),
  quantity: type('number').describe('Quantity of the instrument.'),
  tradingInstrument: TradingInstrumentRefSchema,
  contraBrokerInfo: ContraBrokerInfoRefSchema,
  'nonDisclosedDetail?': NonDisclosedDetailRefSchema,
})
  .narrow((data) => Object.keys(data).length >= 6)
  .narrow((data) => Object.keys(data).length <= 8)
  .describe(
    'Request to transfer positions to or from a contra broker (Basic FOP / complex asset transfer, v2). Basic FOP (Free of Payment) transfers assets from financial institutions generally outside the US (equities, fixed income, structured products, options); IBKR coordinates settlement instructions with the institution.',
  )

export type ComplexAssetTransferInstruction = typeof ComplexAssetTransferInstructionSchema.infer

export const TradingInstrumentV2Schema = type(
  type({
    conid: type('number').describe('Interactive Brokers contract identifier of the instrument.'),
  }),
)
  .or(
    type({
      tradingInstrumentDescription: type({
        securityIdType: type("'CUSIP' | 'ISIN' | 'CASH'").describe(
          'Type of the security identifier (CUSIP, ISIN, or CASH).',
        ),
        securityId: type('string').describe('Security identifier value.'),
        assetType: type(
          "'STK' | 'CASH' | 'UNKNOWN' | 'BILL' | 'BOND' | 'FUND' | 'OPT' | 'WAR'",
        ).describe('Asset class of the instrument.'),
      })
        .narrow((data) => Object.keys(data).length <= 3)
        .describe(
          'Instrument identified by security id and asset type (used when no contract id is supplied).',
        ),
    }),
  )
  .describe('Identifies a security by contract id or by security id and asset type (v2).')

export type TradingInstrumentV2 = typeof TradingInstrumentV2Schema.infer

export const ComplexAssetTransferInstructionV2Schema = type({
  clientInstructionId: type('number').describe(
    'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
  ),
  direction: type("'IN' | 'OUT'").describe('Direction of the transfer (IN or OUT).'),
  accountId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe('Interactive Brokers account identifier the instruction applies to (e.g. "U46377").'),
  'accountIdAtCurrentBroker?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe("Client's account identifier at the current (contra) broker."),
  currency: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'))
    .describe('ISO 4217 currency code (e.g. "USD").'),
  positions: type(TradingInstrumentV2Schema).array().describe('Positions to be transferred.'),
  contraBrokerInfo: ContraBrokerInfoRefSchema,
  'nonDisclosedDetail?': NonDisclosedDetailRefSchema,
})
  .narrow((data) => Object.keys(data).length >= 5)
  .narrow((data) => Object.keys(data).length <= 8)
  .describe(
    'Request to transfer positions to or from a contra broker (Basic FOP / complex asset transfer, v2). Basic FOP (Free of Payment) transfers assets from financial institutions generally outside the US (equities, fixed income, structured products, options); IBKR coordinates settlement instructions with the institution.',
  )

export type ComplexAssetTransferInstructionV2 = typeof ComplexAssetTransferInstructionV2Schema.infer

export const CountrySchema = type({
  'country?': 'string',
  'fee?': 'number',
  'currency?': 'string',
  'countryCode?': 'string',
  'disabled?': 'boolean',
})

export type Country = typeof CountrySchema.infer

export const CreateBrowserSessionRequestSchema = type({ credential: 'string', ip: 'string' })

export type CreateBrowserSessionRequest = typeof CreateBrowserSessionRequestSchema.infer

export const CreateBrowserSessionResponseSchema = type({
  'active?': 'boolean',
  'url?': 'string',
  access_token: 'unknown',
})

export type CreateBrowserSessionResponse = typeof CreateBrowserSessionResponseSchema.infer

export const CreateSessionRequestSchema = type({
  credential: 'string',
  ip: 'string',
  'service?': 'string',
  'alternativeIps?': 'string[]',
})

export type CreateSessionRequest = typeof CreateSessionRequestSchema.infer

export const CreateSessionResponseSchema = type({
  'active?': 'boolean',
  access_token: 'string',
  'token_type?': 'string',
})

export type CreateSessionResponse = typeof CreateSessionResponseSchema.infer

export const DeleteBankInstructionSchema = type({
  clientInstructionId: type('number').describe(
    'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
  ),
  accountId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe('Interactive Brokers account identifier the instruction applies to (e.g. "U46377").'),
  bankInstructionName: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('Name identifying the saved bank instruction / destination.'),
  bankInstructionMethod: type("'WIRE' | 'ACH'").describe(
    'Funding method / payment rail for the bank instruction.',
  ),
  currency: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'))
    .describe('ISO 4217 currency code (e.g. "USD").'),
})
  .narrow((data) => Object.keys(data).length >= 5)
  .narrow((data) => Object.keys(data).length <= 5)
  .describe('Request to delete a saved bank instruction.')

export type DeleteBankInstruction = typeof DeleteBankInstructionSchema.infer

export const RecurringInstructionDetailRefSchema = type({
  instructionName: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Name of the recurring instruction.'),
  frequency: type("'MONTHLY' | 'QUARTERLY' | 'YEARLY'").describe(
    'Frequency at which the recurring instruction runs.',
  ),
  startDate: type('string').describe('Start date of the recurring schedule.'),
  'endDate?': type('string').describe('End date of the recurring schedule.'),
})
  .narrow((data) => Object.keys(data).length >= 3)
  .narrow((data) => Object.keys(data).length <= 4)
  .describe('Recurring schedule configuration for the instruction.')

export type RecurringInstructionDetailRef = typeof RecurringInstructionDetailRefSchema.infer

export const DepositFundsInstructionSchema = type({
  clientInstructionId: type('number').describe(
    'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
  ),
  accountId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe('Interactive Brokers account identifier the instruction applies to (e.g. "U46377").'),
  currency: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'))
    .describe('ISO 4217 currency code (e.g. "USD").'),
  amount: type('number % 0.01').describe('Monetary amount for the transaction.'),
  bankInstructionMethod: type("'ACH' | 'WIRE' | 'eDDA' | 'OPEN_BANKING'").describe(
    'Funding method / payment rail for the bank instruction.',
  ),
  'openBanking?': type({
    serviceProvider: type("'PLAID'").describe('Open banking service provider.'),
    'plaidOptions?': type({
      'completionRedirectUri?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .describe(
          "This should be a URI with a custom scheme and this can be any value you'd like, as long as it isn't a reserved one such as http or tel. By convention, it's often one associated with the name of your application.",
        ),
      'linkDisplayName?': type('string').describe('Client Name displayed on Plaid Link UI'),
      'isMobileApp?': type('boolean').describe(
        'Whether the Plaid Link session runs inside a mobile app.',
      ),
    }).describe('Plaid-specific options.'),
  }).describe('Open banking configuration for the deposit.'),
  'sendingInstitution?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('Name of the institution sending the funds.'),
  'identifier?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe(
      "Represents the remitter's bank account number. This field is mandatory for WIRE deposits with following currencies: ILS, AED, AUD, and INR.",
    ),
  'specialInstruction?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('Free-text special handling instruction.'),
  'bankInstructionName?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('Name identifying the saved bank instruction / destination.'),
  'senderInstitutionName?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe("Name of the sender's institution."),
  'iraDepositDetail?': type({
    iraContributionType: type(
      "'ROLLOVER' | 'LATE_ROLLOVER' | 'DIRECT_ROLLOVER' | 'CONTRIBUTION' | 'SPOUSAL_CONTRIBUTION' | 'EMPLOYER_SEP_CONTRIBUTION'",
    ).describe('Type of IRA contribution.'),
    iraTaxYearType: type("'CURRENT' | 'PRIOR'").describe(
      'Tax year the IRA contribution applies to (CURRENT or PRIOR).',
    ),
    fromIraType: type(
      "'NONE' | 'TRADITIONAL' | 'ROLLOVER' | 'ROTH' | 'SEP' | 'EDUCATION' | 'TRADITIONAL_INHERITED' | 'ROTH_INHERITED' | 'SEP_INHERITED' | 'RETIREMENT_SAVING_PLAN' | 'SPOUSAL_RETIREMENT_SAVING_PLAN' | 'TAX_FREE_SAVING_ACCOUNT'",
    ).describe('Source IRA type the funds originate from.'),
  }).describe('IRA (US Individual Retirement Account) deposit details.'),
  'recurringInstructionDetail?': RecurringInstructionDetailRefSchema,
})
  .narrow((data) => Object.keys(data).length >= 5)
  .narrow((data) => Object.keys(data).length <= 13)
  .describe(
    'Request to deposit funds into an Interactive Brokers account via ACH, Wire, eDDA, or Open Banking.',
  )

export type DepositFundsInstruction = typeof DepositFundsInstructionSchema.infer

export const PollingInstructionResultSchema = type({
  clientInstructionId: type('number').describe(
    'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
  ),
  instructionType: type
    .enumerated(
      'ACH_INSTRUCTION',
      'CANCEL_INSTRUCTION',
      'COMPLEX_ASSET_TRANSFER',
      'DELETE_BANK_INSTRUCTION',
      'DEPOSIT',
      'DWAC',
      'EXTERNAL_POSITION_TRANSFER',
      'FOP',
      'QUERY_RECENT_INSTRUCTIONS',
      'QUERY_WITHDRAWABLE_FUNDS',
      'INTERNAL_POSITION_TRANSFER',
      'INTERNAL_CASH_TRANSFER',
      'MICRO_AMOUNT',
      'OPEN_BANKING_INSTRUCTION',
      'PREDEFINED_DESTINATION_INSTRUCTION',
      'TRADITIONAL_BANK_INSTRUCTION_VERIFICATION',
      'WITHDRAWAL',
      'WITHDRAWAL_INSTRUCTION',
      'QUERY_IRA_CONTRIBUTIONS',
      'EDDA_INSTRUCTION',
      'QUERY_RECENT_RECURRING_EVENTS',
      'QUERY_RECURRING_INSTRUCTIONS',
      'QUERY_ACCOUNT_BALANCES',
      'QUERY_BANK_INSTRUCTION',
      'QUERY_WITHDRAWABLE_CASH_EQUITY',
      'ISA_TRANSFER',
    )
    .describe('Type of the instruction.'),
  instructionStatus: type("'PENDING' | 'REJECTED' | 'PROCESSED'").describe(
    'Processing state of the instruction.',
  ),
  instructionId: type('number').describe('Funds and Banking identifier of the instruction.'),
  'ibReferenceId?': type('number').describe(
    'Interactive Brokers global identifier of the request.',
  ),
  'description?': type('string').describe('Human-readable note about the result.'),
  'details?': type(OpenBankingInstructionResultDetailsSchema)
    .or(WithdrawalInstructionResultDetailsSchema)
    .describe(
      'Present only for OPEN_BANKING_INSTRUCTION and WITHDRAWAL_INSTRUCTION instruction types.',
    ),
  'depositDetails?': DepositDetailsSchema.describe(
    'Present only for the DEPOSIT instruction type.',
  ),
  'error?': type({
    errorCode: type('string').describe('Machine-readable error code.'),
    errorMessage: type('string').describe('Human-readable error message.'),
  }).describe('Error details returned when the instruction is rejected.'),
  'processedTimestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp at which the instruction was processed.'),
}).describe('Result of polling a submitted instruction.')

export type PollingInstructionResult = typeof PollingInstructionResultSchema.infer

export const InstructionPollingResponseSchema = type({
  status: type('number').describe('HTTP status code for the request.'),
  instructionSetId: type('number').describe(
    'Identifier of the instruction set grouping the submitted instructions.',
  ),
  'instructionResult?': PollingInstructionResultSchema.describe(
    'Result of the submitted instruction.',
  ),
}).describe('Polling response for a submitted instruction.')

export type InstructionPollingResponse = typeof InstructionPollingResponseSchema.infer

export const DepositFundsPollingResultSchema = type(PollingInstructionResultSchema)
  .and(type({ 'depositDetails?': DepositDetailsSchema }))
  .describe('Result of polling a deposit funds instruction.')

export type DepositFundsPollingResult = typeof DepositFundsPollingResultSchema.infer

export const DepositFundsPollingResponseSchema = type(InstructionPollingResponseSchema)
  .and(type({ 'instructionResult?': DepositFundsPollingResultSchema }))
  .describe('Polling response for a deposit funds instruction.')

export type DepositFundsPollingResponse = typeof DepositFundsPollingResponseSchema.infer

export const TaxVoucherDTOSchema = type({
  'requestId?': 'string',
  'custAcctId?': 'string',
  'corpactionId?': 'string',
  'requestState?': 'string',
  'fee?': 'number',
  'divAmount?': 'number',
  'withHeldAmount?': 'number',
  'quantity?': 'number',
  'countryCode?': 'string',
  'year?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'migratedCustAcctId?': 'string',
})

export type TaxVoucherDTO = typeof TaxVoucherDTOSchema.infer

export const DividendDTOSchema = type({
  'currency?': 'string',
  'exDate?': 'string',
  'payDate?': 'string',
  'corpactionId?': 'string',
  'country?': 'string',
  'isin?': 'string',
  'securityDesc?': 'string',
  'symbol?': 'string',
  'voucher?': TaxVoucherDTOSchema,
})

export type DividendDTO = typeof DividendDTOSchema.infer

export const DwacInstructionSchema = type({
  clientInstructionId: type('number').describe(
    'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
  ),
  direction: type("'IN'").describe('Direction of the transfer (IN or OUT).'),
  accountId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe('Interactive Brokers account identifier the instruction applies to (e.g. "U46377").'),
  contraBrokerAccountId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe('Account identifier at the contra broker.'),
  contraBrokerTaxId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))
    .describe('Tax ID associated with the contra broker.'),
  quantity: type('number').describe('Quantity of the instrument.'),
  tradingInstrument: TradingInstrumentRefSchema,
  'accountTitle?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe('Account title of the receiving account at IBKR.'),
  'referenceId?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe('Client reference identifier for the instruction.'),
})
  .narrow((data) => Object.keys(data).length <= 9)
  .describe('Request to transfer a position via DWAC (Deposit/Withdrawal At Custodian).')

export type DwacInstruction = typeof DwacInstructionSchema.infer

export const DwacInstructionV2Schema = type({
  clientInstructionId: type('number').describe(
    'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
  ),
  direction: type("'IN'").describe('Direction of the transfer (IN or OUT).'),
  accountId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe('Interactive Brokers account identifier the instruction applies to (e.g. "U46377").'),
  contraBrokerAccountId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe('Account identifier at the contra broker.'),
  contraBrokerTaxId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))
    .describe('Tax ID associated with the contra broker.'),
  currency: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'))
    .describe('ISO 4217 currency code (e.g. "USD").'),
  positions: type(TradingInstrumentV2Schema).array().describe('Positions to be transferred.'),
  'accountTitle?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe('Account title of the receiving account at IBKR.'),
  'referenceId?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe('Client reference identifier for the instruction.'),
})
  .narrow((data) => Object.keys(data).length <= 9)
  .describe('Request to transfer a position via DWAC (Deposit/Withdrawal At Custodian, v2).')

export type DwacInstructionV2 = typeof DwacInstructionV2Schema.infer

export const EchoResponseSchema = type({
  requestMethod: "'GET' | 'POST' | 'PATCH' | 'PUT'",
  securityPolicy: "'HTTPS' | 'SIGNED_JWT' | 'ENCRYPTED_JWE'",
  'queryParameters?': type({}),
})

export type EchoResponse = typeof EchoResponseSchema.infer

export const EddaInstructionSchema = type({
  clientInstructionId: type('number').describe(
    'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
  ),
  bankInstructionName: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Name identifying the saved bank instruction / destination.'),
  currency: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'))
    .describe('ISO 4217 currency code (e.g. "USD").'),
  accountId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe('Interactive Brokers account identifier the instruction applies to (e.g. "U46377").'),
  bankBranchCode: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'))
    .describe('Bank branch code.'),
  bankAccountNumber: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe('Bank account number.'),
  bankClearingCode: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'))
    .describe(
      'Bank clearing code; can be found in the participating bank list returned by the GET API.',
    ),
  debtorIdentificationDocumentType: type(
    "'hkId' | 'passport' | 'chinaId' | 'hkMacaoEntryPermit'",
  ).describe("Type of the debtor's identification document."),
})
  .narrow((data) => Object.keys(data).length >= 8)
  .narrow((data) => Object.keys(data).length <= 8)
  .describe('Request to set up an electronic Direct Debit Authorization (eDDA) bank instruction.')

export type EddaInstruction = typeof EddaInstructionSchema.infer

export const EnumerationResponseSchema = type({
  'enumerationsType?': 'string',
  'formNumber?': 'string',
  'jsonData?': ArrayNodeSchema,
})

export type EnumerationResponse = typeof EnumerationResponseSchema.infer

export const EnumerationTypeSchema = type
  .enumerated(
    'exchange-bundles',
    'business-and-occupation',
    'employee-track',
    'fin-info-ranges',
    'acats',
    'aton',
    'market-data',
    'edd-avt',
    'prohibited-country',
    'employee-plans',
    'questionnaires',
    'security-questions',
    'quiz-questions',
    'wire-instructions',
    'product-country-bundles',
    'countries',
    'states',
    'identification',
  )
  .describe(
    '<ul><li>exchange-bundles - query most up to date list of exchange-bundles for tradingPermissions</li><li>business-and-occupation - list of occupation and employerBusiness for employmentDetails</li><li>employee-track - query most up to date companyId for account. For affiliation details, if company has an existing IBKR Employee Track account</li><li>fin-info-ranges - query most up to date range IDs by currency for annualNetIncome, netWorth, liquidNetWorth</li><li>acats - query most up to date values for brokerId and brokerName. Used if funding via US ACATS extPositionsTransfers</li><li>aton - query most up to date values for brokerId and brokerName. Used if funding via US ACATS extPositionsTransfers</li><li>market-data - query most up to date values for brokerId and brokerName. Used if funding via ATON Canada extPositionsTransfers</li><li>edd-avt - query questions associated with EDD (Enhanced Due Diligence) or AVT (Additional Verification) tasks assigned to an account</li><li>prohibited-country - view list of prohibited countries. Applicants that reside in prohibited country are restricted from opening an account with IBKR. Error will be thrown IF legalResidenceCountry, OR country (included within Residence, mailingAddress and employerAddress, taxResidency node) is a prohibited country</li><li>employee-plans - view EPA that are linked to master account (applicable IF offering SEP IRA accounts)</li><li>questionnaires - obtain list of questionnaires</li><li>security-questions - obtain list of questions supported for IBKR security questions</li><li>quiz-questions - obtain list of questions associated with IBKR knowledge assessment</li><li>wire-instructions - obtain list of wire instructions</li><li>product-country-bundles - obtain list of product country bundles</li><li>countries - obtain list of countries</li><li>states - obtain list of states</li><li>identification - obtain catalog of required ID documents by country (including MiFIR rules). Pass type=mifir and one or more citizenship params to instead obtain the MiFIR-required ID document(s) for the given citizenship(s)</li></ul>',
  )

export type EnumerationType = typeof EnumerationTypeSchema.infer

export const ExternalPositionTransferSchema = type({
  clientInstructionId: type('number').describe(
    'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
  ),
  type: type("'FULL'").describe('Transfer type (FULL).'),
  subType: type("'ACATS' | 'ATON'").describe('Asset transfer protocol (ACATS or ATON).'),
  brokerId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe('Identifier of the external broker.'),
  brokerName: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'Name of the external broker; must exactly match a value from the GET participating brokers API.',
    ),
  accountAtBroker: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'))
    .describe("Client's account number at the external broker."),
  'sourceIRAType?': type("'RO' | 'RI' | 'RT' | 'SP' | 'ED' | 'TH' | 'RH' | 'SH'").describe(
    'Source IRA type code.',
  ),
  accountId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe('Interactive Brokers account identifier the instruction applies to (e.g. "U46377").'),
  signature: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe(
      'Client signature authorizing the instruction. Expected to input the account title at IBKR.',
    ),
})
  .narrow((data) => Object.keys(data).length <= 9)
  .describe('Request to transfer positions from an external broker via ACATS or ATON.')

export type ExternalPositionTransfer = typeof ExternalPositionTransferSchema.infer

export const ExternalPositionTransferV2Schema = type({
  clientInstructionId: 'number',
  type: "'FULL' | 'PARTIAL'",
  subType: "'ACATS' | 'ATON'",
  brokerId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters')),
  brokerName: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
  accountAtBroker: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters')),
  'sourceIRAType?': "'RO' | 'RI' | 'RT' | 'SP' | 'ED' | 'TH' | 'RH' | 'SH'",
  accountId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
  signature: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters')),
  positions: type(type(AcatsPositionV2Schema).array()).and(type('unknown[] >= 1')),
  'cash?': type(type(CashAmountV2Schema).array()).and(type('unknown[] >= 1')),
}).narrow((data) => Object.keys(data).length <= 11)

export type ExternalPositionTransferV2 = typeof ExternalPositionTransferV2Schema.infer

export const FileDataSchema = type({ 'data?': type({}), 'name?': 'string' })

export type FileData = typeof FileDataSchema.infer

export const FileDetailsResponseSchema = type({
  'accountId?': 'string',
  'requestFileName?': 'string',
  'responseFileName?': 'string',
})

export type FileDetailsResponse = typeof FileDetailsResponseSchema.infer

export const FopInstructionSchema = type({
  clientInstructionId: type('number').describe(
    'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
  ),
  direction: type("'IN' | 'OUT'").describe('Direction of the transfer (IN or OUT).'),
  accountId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe('Interactive Brokers account identifier the instruction applies to (e.g. "U46377").'),
  contraBrokerAccountId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe('Account identifier at the contra broker.'),
  contraBrokerDtcCode: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe('DTC participant code of the contra broker.'),
  quantity: type('number').describe('Quantity of the instrument.'),
  tradingInstrument: TradingInstrumentRefSchema,
})
  .narrow((data) => Object.keys(data).length <= 7)
  .describe('Request to transfer a position free of payment (FOP).')

export type FopInstruction = typeof FopInstructionSchema.infer

export const FopInstructionV2Schema = type({
  clientInstructionId: type('number').describe(
    'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
  ),
  direction: type("'IN' | 'OUT'").describe('Direction of the transfer (IN or OUT).'),
  accountId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe('Interactive Brokers account identifier the instruction applies to (e.g. "U46377").'),
  contraBrokerAccountId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe('Account identifier at the contra broker.'),
  contraBrokerDtcCode: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe('DTC participant code of the contra broker.'),
  currency: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'))
    .describe('ISO 4217 currency code (e.g. "USD").'),
  positions: type(TradingInstrumentV2Schema).array().describe('Positions to be transferred.'),
})
  .narrow((data) => Object.keys(data).length <= 7)
  .describe('Request to transfer a position free of payment (FOP, v2).')

export type FopInstructionV2 = typeof FopInstructionV2Schema.infer

export const ForbiddenInstructionResponseSchema = type({
  type: type('string').describe('URI reference identifying the problem type.'),
  title: type('string').describe('Short, human-readable summary of the problem.'),
  status: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('HTTP status code.'),
  detail: type('string').describe('Human-readable explanation of the problem.'),
  instructionSetId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Identifier of the instruction set grouping the submitted instructions.'),
  instructionResult: InstructionErrorResultSchema.describe('Result of the submitted instruction.'),
}).describe('Error response returned when the instruction is not permitted.')

export type ForbiddenInstructionResponse = typeof ForbiddenInstructionResponseSchema.infer

export const FormPayloadSchema = type({ 'mimeType?': 'string', 'data?': 'string' })

export type FormPayload = typeof FormPayloadSchema.infer

export const QuestionnaireResponseSchema = type({
  'questionId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'question?': 'string',
  'isMandatoryToAnswer?': 'boolean',
  'questionType?': 'string',
  'answers?': type(AnswerResponseSchema).array(),
})

export type QuestionnaireResponse = typeof QuestionnaireResponseSchema.infer

export const FormDetailsSchema = type({
  'formNumber?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'sha1Checksum?': 'string',
  'dateModified?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'fileName?': 'string',
  'language?': 'string',
  'formName?': 'string',
  'payload?': FormPayloadSchema,
  'apiSupportedTask?': 'boolean',
  'type?': 'string',
  'action?': 'string',
  'acceptableDocs?': 'string[]',
  'questionnaire?': type(QuestionnaireResponseSchema).array(),
  'error?': ErrorResponseSchema,
  'hasError?': 'boolean',
  'errorDescription?': 'string',
  'fileLength?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type FormDetails = typeof FormDetailsSchema.infer

export const FormFileResponseSchema = type({
  'error?': ErrorResponseSchema,
  'hasError?': 'boolean',
  'errorDescription?': 'string',
  'fileData?': FileDataSchema,
  'formDetails?': type(FormDetailsSchema).array(),
  'timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type FormFileResponse = typeof FormFileResponseSchema.infer

export const GetAvailableStmtDatesResponseSchema = type({
  'data?': AvailableStatementDatesDataSchema,
})

export type GetAvailableStmtDatesResponse = typeof GetAvailableStmtDatesResponseSchema.infer

export const GetAvailableTaxFormsResponseSchema = type({ 'data?': AvailableTaxFormsDataSchema })

export type GetAvailableTaxFormsResponse = typeof GetAvailableTaxFormsResponseSchema.infer

export const GetAvailableTradeConfirmationDatesResponseSchema = type({
  'data?': type({
    'dataType?': 'string',
    'value?': type('string[]').describe('available trade confirmation dates'),
  }),
})

export type GetAvailableTradeConfirmationDatesResponse =
  typeof GetAvailableTradeConfirmationDatesResponseSchema.infer

export const GetBrokerListResponseSchema = type({
  instructionType: type('string').describe('Type of the instruction.'),
  brokers: type(
    type(
      type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    ).array(),
  )
    .and(type('unknown[] >= 1'))
    .describe('List of supported broker names.'),
}).describe('List of brokers supported for asset transfers.')

export type GetBrokerListResponse = typeof GetBrokerListResponseSchema.infer

export const GetParticipatingListResponseSchema = type({
  type: type('string').describe('Scheme/instruction type the participating bank list applies to.'),
  participatingBanks: type(
    type({
      institutionName: type('string').describe('Name of the institution.'),
      clearingCode: type('string').describe('Clearing code of the institution.'),
      BIC: type('string').describe('BIC/SWIFT code of the institution.'),
    }),
  )
    .array()
    .describe('List of participating banks.'),
}).describe('List of banks participating in a scheme (e.g. eDDA).')

export type GetParticipatingListResponse = typeof GetParticipatingListResponseSchema.infer

export const GetStatementsResponseSchema = type({
  'data?': type({
    'dataType?': type('string').describe('the data type of the value after decoding'),
    'encoding?': type('string').describe('encoding used for the value'),
    'value?': type('string').describe(
      'Base 64 encoded String of byte[]. Byte[] represents compressed data when gzip is true',
    ),
    'mimeType?': type('string').describe(
      'mimeType of document after decoding and serializing the value',
    ),
    'gzip?': type('boolean').describe(
      'content encoding flag. Represents whether the response is compressed',
    ),
    'accept?': type('string').describe('specify response media types that are acceptable'),
  }),
})

export type GetStatementsResponse = typeof GetStatementsResponseSchema.infer

export const InsufficientScopeResponseSchema = type({
  type: 'string',
  title: 'string',
  status: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'detail?': 'string',
})

export type InsufficientScopeResponse = typeof InsufficientScopeResponseSchema.infer

export const InternalCashTransferInstructionSchema = type({
  clientInstructionId: type('number').describe(
    'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
  ),
  sourceAccountId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe('Interactive Brokers account the funds are transferred from.'),
  targetAccountId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe('Interactive Brokers account the funds are transferred to.'),
  amount: type('number % 0.01').describe('Monetary amount for the transaction.'),
  currency: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'))
    .describe('ISO 4217 currency code (e.g. "USD").'),
  'clientNote?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe('Optional free-text note attached to the transfer.'),
  'dateTimeToOccur?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Requested date-time to execute the instruction, in ISO 8601 format. Please note currently we consider just the DATE part, time is not considered',
  ),
})
  .narrow((data) => Object.keys(data).length >= 5)
  .narrow((data) => Object.keys(data).length <= 7)
  .describe('Request to transfer cash between two Interactive Brokers accounts.')

export type InternalCashTransferInstruction = typeof InternalCashTransferInstructionSchema.infer

export const InternalPositionTransferInstructionSchema = type({
  clientInstructionId: type('number').describe(
    'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
  ),
  sourceAccountId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Interactive Brokers account the asset is transferred from.'),
  targetAccountId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Interactive Brokers account the asset is transferred to.'),
  transferQuantity: type('number').describe('Quantity of the instrument to transfer.'),
  tradingInstrument: TradingInstrumentRefSchema,
  'transferPrice?': type('number')
    .divisibleBy(1e-9)
    .describe('If transferPrice is provided then tradeDate and settleDate are also required'),
  'tradeDate?': type('string').describe(
    'If tradeDate is provided then settleDate is also required',
  ),
  'settleDate?': type('string').describe(
    'If settleDate is provided then tradeDate is also required',
  ),
}).describe('Request to transfer a position between two Interactive Brokers accounts.')

export type InternalPositionTransferInstruction =
  typeof InternalPositionTransferInstructionSchema.infer

export const InternalServerErrorResponseSchema = type({
  type: 'string',
  title: 'string',
  status: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type InternalServerErrorResponse = typeof InternalServerErrorResponseSchema.infer

export const InvalidAccessTokenResponseSchema = type({
  type: 'string',
  title: 'string',
  status: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'detail?': 'string',
})

export type InvalidAccessTokenResponse = typeof InvalidAccessTokenResponseSchema.infer

export const InvalidArgumentSchema = type({ field: 'string', 'description?': 'string' })

export type InvalidArgument = typeof InvalidArgumentSchema.infer

export const IsaTransferInstructionSchema = type({
  clientInstructionId: type('number').describe(
    'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
  ),
  accountId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe('Interactive Brokers account identifier the instruction applies to (e.g. "U46377").'),
  providerName: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe(
      'Name of the current ISA provider; must exactly match a provider name returned by the GET ISA providers API.',
    ),
  accountAtProvider: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
    .describe("Client's account reference at the ISA provider."),
  totalAmountTransferredInGBP: 'number >= 0',
  authorizationType: type(
    type(
      type(
        type('unknown').describe('Authorize IB to sell all your investments and transfers as cash'),
      ).or(
        type('unknown').describe(
          'Authorize IB to transfer eligible investments, sell ineligible investments and transfers as cash',
        ),
      ),
    ).or(
      type('unknown').describe(
        'Expect IB to further consult with you on ineligible investments. Note that this might add significant delays to the transfer',
      ),
    ),
  )
    .or(type('unknown').describe('Current ISA contains cash only'))
    .describe('How the ISA transfer should be authorized/handled.'),
  signature: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('Client signature authorizing the instruction.'),
})
  .narrow((data) => Object.keys(data).length >= 7)
  .narrow((data) => Object.keys(data).length <= 7)
  .describe('Request to transfer a UK ISA to Interactive Brokers from another ISA provider.')

export type IsaTransferInstruction = typeof IsaTransferInstructionSchema.infer

export const ListEntryParamsSchema = type({
  'symbol?': type('string').describe('Instrument identifier. Format depends on entry type.'),
  'symboldesc?': type('string').describe('Human-readable instrument description.'),
  'val?': type('string').describe('Internal entity identifier.'),
})
  .narrow((data) =>
    Object.entries(data).every(
      ([key, value]) =>
        ['symbol', 'symboldesc', 'val'].includes(key) || type('string').allows(value),
    ),
  )
  .describe(
    'Instrument identifier parameters. Keys depend on entry type: ISSUER/CONID entries use `symbol`, `symboldesc`, `val`; INDUSTRY entries use `indgroup`; other types may use different keys.',
  )

export type ListEntryParams = typeof ListEntryParamsSchema.infer

export const ListEntrySchema = type({
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Entry ID.'),
  'type?': type('string').describe('Example values: ISSUER, CONID, SYMBOL, INDUSTRY.'),
  'createdAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Creation timestamp in epoch milliseconds.'),
  'params?': ListEntryParamsSchema,
}).describe('A single instrument entry in a list.')

export type ListEntry = typeof ListEntrySchema.infer

export const ListDetailsResponseSchema = type({
  status: type('string').describe('Always `ok` on success.'),
  listId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow((data, ctx) => data <= 2147483647n || ctx.mustBe('at most 2147483647'))
    .describe('Range 1–2147483647.'),
  'type?': type('string').describe(
    'Example values: SYMBOL, CONID, EXCHANGE, SECTOR, ISSUERORCONID.',
  ),
  'name?': type('string').describe('List name.'),
  'description?': type('string | null').describe('List description.'),
  entries: type(ListEntrySchema).array().describe('Instrument entries. Empty array when none.'),
}).describe('Response body for GET /external/listdetails.')

export type ListDetailsResponse = typeof ListDetailsResponseSchema.infer

export const LoginMessageSchema = type({
  'recordDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'username?': 'string',
  'messageType?': 'string',
  'contentId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'state?': 'string',
  'description?': 'string',
  'tasks?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
})

export type LoginMessage = typeof LoginMessageSchema.infer

export const LoginMessageRequestSchema = type({
  startDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  endDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'offset?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  'limit?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
  'status?': "'N' | 'O' | 'P' | 'C' | 'A' | 'E' | 'F' | 'I' | 'J' | 'L' | 'M' | 'R' | 'W' | 'Q'",
  'type?': 'string',
})

export type LoginMessageRequest = typeof LoginMessageRequestSchema.infer

export const LoginMessageResponseSchema = type({
  'accountId?': 'string',
  'clearingStatus?': 'string',
  'clearingStatusDescription?': 'string',
  'loginMessages?': type(LoginMessageSchema).array(),
  'loginMessagePresent?': 'boolean',
})

export type LoginMessageResponse = typeof LoginMessageResponseSchema.infer

export const MasterListEntrySchema = type({
  'listId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('List ID.'),
  'byOperator?': type('boolean').describe(
    '`true` if created by an IB operator (Compliance/Risk role); `false` if created by the Client (Customer role).',
  ),
}).describe('A single list ID with its creator-type flag.')

export type MasterListEntry = typeof MasterListEntrySchema.infer

export const MasterListIdsResponseSchema = type({
  status: type('string').describe('Always `ok` on success.'),
  masterUserName: type('string').describe('Echoed from the request.'),
  lists: type(MasterListEntrySchema)
    .array()
    .describe(
      "Lists created by the caller's master account (or employer, in emp-track mode). Empty array when none.",
    ),
}).describe('Response body for GET /external/listids')

export type MasterListIdsResponse = typeof MasterListIdsResponseSchema.infer

export const MasterRestrictionEntrySchema = type({
  'restrictionId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Restriction ID.'),
  'byOperator?': type('boolean').describe(
    '`true` if created by an IB operator (Compliance/Risk role); `false` if created by the Client (Customer role).',
  ),
}).describe('A single restriction ID with its creator-type flag.')

export type MasterRestrictionEntry = typeof MasterRestrictionEntrySchema.infer

export const MasterRestrictionsResponseSchema = type({
  status: type('string').describe('Always `ok` on success.'),
  masterUserName: type('string').describe('Echoed from the request.'),
  restrictions: type(MasterRestrictionEntrySchema)
    .array()
    .describe(
      "Restrictions created by the caller's master account (or employer, in emp-track mode). Empty array when none.",
    ),
}).describe('Response body for GET /external/restrids')

export type MasterRestrictionsResponse = typeof MasterRestrictionsResponseSchema.infer

export const MissingRequiredParameterResponseSchema = type({
  type: 'string',
  title: 'string',
  status: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'invalidArguments?': type(InvalidArgumentSchema).array(),
})

export type MissingRequiredParameterResponse = typeof MissingRequiredParameterResponseSchema.infer

export const NoSuchInstructionResponseSchema = type({
  type: type('string').describe('URI reference identifying the problem type.'),
  title: type('string').describe('Short, human-readable summary of the problem.'),
  status: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('HTTP status code (404).'),
  'detail?': type('string').describe('Human-readable explanation of the problem.'),
}).describe('Error response returned when the referenced instruction does not exist (HTTP 404).')

export type NoSuchInstructionResponse = typeof NoSuchInstructionResponseSchema.infer

export const NoSuchInstructionSetResponseSchema = type({
  type: type('string').describe('URI reference identifying the problem type.'),
  title: type('string').describe('Short, human-readable summary of the problem.'),
  status: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('HTTP status code (404).'),
  'detail?': type('string').describe('Human-readable explanation of the problem.'),
  instructionSetId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Identifier of the instruction set grouping the submitted instructions.'),
}).describe(
  'Error response returned when the referenced instruction set does not exist (HTTP 404).',
)

export type NoSuchInstructionSetResponse = typeof NoSuchInstructionSetResponseSchema.infer

export const OpenBankingInstructionSchema = type({
  clientInstructionId: type('number').describe(
    'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
  ),
  currency: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'))
    .describe('ISO 4217 currency code (e.g. "USD").'),
  accountId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe('Interactive Brokers account identifier the instruction applies to (e.g. "U46377").'),
  serviceProvider: type("'PLAID'").describe('Open banking service provider.'),
  'plaidOptions?': type({
    'completionRedirectUri?': type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .describe(
        "This should be a URI with a custom scheme and this can be any value you'd like, as long as it isn't a reserved one such as http or tel. By convention, it's often one associated with the name of your application.",
      ),
    'linkDisplayName?': type('string').describe('Client Name displayed on Plaid Link UI'),
    'isMobileApp?': type('boolean').describe(
      'Whether the Plaid Link session runs inside a mobile app.',
    ),
  }).describe('Plaid-specific options.'),
})
  .narrow((data) => Object.keys(data).length >= 4)
  .narrow((data) => Object.keys(data).length <= 5)
  .describe('Request to link a bank account via an open banking provider.')

export type OpenBankingInstruction = typeof OpenBankingInstructionSchema.infer

export const PendingTaskSchema = type({
  'taskNumber?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'formNumber?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'formName?': 'string',
  'action?': 'string',
  'externalId?': 'string',
  'state?': 'string',
  'documentRejectReason?': 'string[]',
  'url?': 'string',
  'startDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'au10tixCreatedDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'au10tixExpiryDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'entityId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'onlineTask?': 'boolean',
  'requiredForApproval?': 'boolean',
  'requiredForTrading?': 'boolean',
  'questionIds?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
})

export type PendingTask = typeof PendingTaskSchema.infer

export const PendingTasksResponseSchema = type({
  'empty?': 'boolean',
  'error?': ErrorResponseSchema,
  'hasError?': 'boolean',
  'errorDescription?': 'string',
  'accountId?': 'string',
  'status?': 'string',
  'description?': 'string',
  'state?': 'string',
  'pendingTasks?': type(PendingTaskSchema).array(),
  'pendingTaskPresent?': 'boolean',
})

export type PendingTasksResponse = typeof PendingTasksResponseSchema.infer

export const PredefinedDestinationInstructionSchema = type({
  clientInstructionId: type('number').describe(
    'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
  ),
  bankInstructionName: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Name identifying the saved bank instruction / destination.'),
  bankInstructionMethod: type("'LVP' | 'SEPA' | 'WIRE' | 'ACH' | 'CPA'").describe(
    'Funding method / payment rail for the bank instruction.',
  ),
  accountId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 10 || ctx.mustBe('at most 10 characters'))
    .describe('Interactive Brokers account identifier the instruction applies to (e.g. "U46377").'),
  currency: type('string')
    .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'))
    .describe('ISO 4217 currency code (e.g. "USD").'),
  financialInstitution: type({
    name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
      .describe('Name of the financial institution.'),
    'branchCode?': type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
      .describe('Branch code of the financial institution.'),
    'branchCodeType?': type("'BSB_AUD' | 'BANK_CODE_CAD' | 'NONE'").describe(
      'Type of the branch code.',
    ),
    identifier: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'))
      .describe('Identifier of the financial institution (e.g. SWIFT/BIC or IFSC value).'),
    identifierType: type("'BIC' | 'IFSC'").describe(
      'Type of the institution identifier (BIC or IFSC).',
    ),
    clientAccountId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
      .describe("Client's account identifier at the financial institution."),
  })
    .narrow((data) => Object.keys(data).length >= 4)
    .narrow((data) => Object.keys(data).length <= 6)
    .describe('Destination financial institution details.'),
})
  .narrow((data) => Object.keys(data).length <= 6)
  .describe('Request to create a predefined withdrawal destination bank instruction.')

export type PredefinedDestinationInstruction = typeof PredefinedDestinationInstructionSchema.infer

export const ProblemDetailResponseSchema = type({
  'type?': 'string.url',
  'title?': 'string',
  'status?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'detail?': 'string',
  'instance?': 'string.url',
})

export type ProblemDetailResponse = typeof ProblemDetailResponseSchema.infer

export const ProcessDocumentsPayloadSchema = type({ 'processDocuments?': ProcessDocumentsSchema })

export type ProcessDocumentsPayload = typeof ProcessDocumentsPayloadSchema.infer

export const QueryBankInstructionSchema = type({
  clientInstructionId: type('number').describe(
    'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
  ),
  accountId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Interactive Brokers account identifier the instruction applies to (e.g. "U46377").'),
  bankInstructionMethod: type(
    "'ACH' | 'WIRE' | 'USACH' | 'CAACH' | 'SEPA' | 'eDDA' | 'eGIRO' | 'OPEN_BANKING'",
  ).describe('Funding method / payment rail for the bank instruction.'),
})
  .narrow((data) => Object.keys(data).length <= 3)
  .describe('Request to query saved bank instructions for an account.')

export type QueryBankInstruction = typeof QueryBankInstructionSchema.infer

export const QueryBankInstructionResultSchema = InstructionResultSchema.describe(
  'Saved bank instructions for an account.',
)

export type QueryBankInstructionResult = typeof QueryBankInstructionResultSchema.infer

export const QueryBankInstructionResponseSchema = type(InstructionPollingResponseSchema)
  .and(type({ 'instructionResult?': QueryBankInstructionResultSchema }))
  .describe('Response containing saved bank instructions for an account.')

export type QueryBankInstructionResponse = typeof QueryBankInstructionResponseSchema.infer

export const QueryIRAContributionsSchema = type({
  clientInstructionId: type('number').describe(
    'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
  ),
  accountId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Interactive Brokers account identifier the instruction applies to (e.g. "U46377").'),
  year: type('string')
    .narrow((data, ctx) => [...data].length === 4 || ctx.mustBe('exactly 4 characters'))
    .describe('Contribution tax year.'),
}).describe('Request to query IRA contribution limits and usage for an account.')

export type QueryIRAContributions = typeof QueryIRAContributionsSchema.infer

export const QueryIRAContributionsResultSchema = type(PollingInstructionResultSchema)
  .and(
    type({
      accountId: type('string').describe(
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      ),
      year: type('string').describe('Contribution tax year.'),
      iraType: type('string').describe('Type of IRA.'),
      contributions: type(
        type({
          maximumContributionLimit: type('number').describe(
            'Maximum contribution allowed for the year.',
          ),
          yearToDateContribution: type('number').describe('Amount contributed year-to-date.'),
          allowedContributionLimit: type('number').describe('Remaining allowed contribution.'),
        }),
      )
        .array()
        .describe('List of contribution limit records.'),
    }),
  )
  .describe('IRA contribution limits and usage for an account.')

export type QueryIRAContributionsResult = typeof QueryIRAContributionsResultSchema.infer

export const QueryIRAContributionsResponseSchema = type(InstructionPollingResponseSchema)
  .and(type({ 'instructionResult?': QueryIRAContributionsResultSchema }))
  .describe('Response containing IRA contribution information for an account.')

export type QueryIRAContributionsResponse = typeof QueryIRAContributionsResponseSchema.infer

export const QueryRecentInstructionResultSchema = type(PollingInstructionResultSchema)
  .and(
    type({
      instructionHistory: type({
        historyMaxDepthNumberOfDays: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Maximum look-back window, in days.'),
        historyMaxDepthNumberOfInstruction: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Maximum number of instructions returned.'),
        result: type({
          clientInstructionId: type('number').describe(
            'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
          ),
          ibInstructionId: type('number').describe(
            'Funds and Banking identifier of the instruction.',
          ),
          instructionType: type('string').describe('Type of the instruction.'),
          requestDate: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('Date-time when the instruction was requested.'),
          status: type('string').describe('Processing status.'),
          instructionSetId: type('number').describe(
            'Identifier of the instruction set grouping the submitted instructions.',
          ),
        }).describe('List of matching records.'),
      }).describe('Recent instruction history.'),
    }),
  )
  .describe('Recent instructions for an account.')

export type QueryRecentInstructionResult = typeof QueryRecentInstructionResultSchema.infer

export const QueryRecentInstructionResponseSchema = type(InstructionPollingResponseSchema)
  .and(type({ 'instructionResult?': QueryRecentInstructionResultSchema }))
  .describe('Response containing recent instructions for an account.')

export type QueryRecentInstructionResponse = typeof QueryRecentInstructionResponseSchema.infer

export const QueryRecentInstructionsSchema = type({
  clientInstructionId: type('number').describe(
    'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
  ),
  accountId: type('string').describe(
    'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
  ),
  transactionHistory: type({
    daysToGoBack: type('number >= 1').describe(
      'Number of days to look back for matching instructions.',
    ),
    'transactionType?': type(
      "'ALL' | 'ACH_INSTRUCTION' | 'PREDEFINED_DESTINATION_INSTRUCTION' | 'WITHDRAWAL' | 'DEPOSIT' | 'DWAC' | 'FOP' | 'EDDA_INSTRUCTION' | 'TRADITIONAL_BANK_INSTRUCTION_VERIFICATION' | 'CANCEL_INSTRUCTION' | 'DELETE_BANK_INSTRUCTION' | 'EXTERNAL_POSITION_TRANSFER' | 'INTERNAL_CASH_TRANSFER' | 'INTERNAL_POSITION_TRANSFER' | 'COMPLEX_ASSET_TRANSFER'",
    ).describe('Type of the transaction.'),
  }).describe('Filter/summary of the transaction history.'),
}).describe('Request to query recent instructions for an account.')

export type QueryRecentInstructions = typeof QueryRecentInstructionsSchema.infer

export const QueryRecentRecurringEventResultSchema = InstructionResultSchema.describe(
  'Recent occurrences of a recurring instruction.',
)

export type QueryRecentRecurringEventResult = typeof QueryRecentRecurringEventResultSchema.infer

export const QueryRecentRecurringEventResponseSchema = type(InstructionPollingResponseSchema)
  .and(type({ 'instructionResult?': QueryRecentRecurringEventResultSchema }))
  .describe('Response containing recent occurrences of a recurring instruction.')

export type QueryRecentRecurringEventResponse = typeof QueryRecentRecurringEventResponseSchema.infer

export const QueryRecentRecurringEventsSchema = type({
  clientInstructionId: type('number').describe(
    'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
  ),
  ibReferenceId: type('number >= 0').describe(
    'Interactive Brokers global identifier of the recurring instruction request.',
  ),
  'numberOfTransactions?': type('number >= 1').describe('Number of recent transactions to return.'),
})
  .narrow((data) => Object.keys(data).length <= 3)
  .describe('Request to query recent occurrences of a recurring instruction.')

export type QueryRecentRecurringEvents = typeof QueryRecentRecurringEventsSchema.infer

export const QueryRecurringInstructionsSchema = type({
  clientInstructionId: type('number').describe(
    'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
  ),
  accountId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Interactive Brokers account identifier the instruction applies to (e.g. "U46377").'),
}).describe('Request to query recurring instructions for an account.')

export type QueryRecurringInstructions = typeof QueryRecurringInstructionsSchema.infer

export const QueryRecurringInstructionsResultSchema = InstructionResultSchema.describe(
  'Recurring instructions for an account.',
)

export type QueryRecurringInstructionsResult = typeof QueryRecurringInstructionsResultSchema.infer

export const QueryRecurringInstructionsResponseSchema = type({
  'instructionResult?': QueryRecurringInstructionsResultSchema,
}).describe('Response containing recurring instructions for an account.')

export type QueryRecurringInstructionsResponse =
  typeof QueryRecurringInstructionsResponseSchema.infer

export const QueryWithdrawableAmountsInstructionResultSchema = type(PollingInstructionResultSchema)
  .and(
    type({
      accountId: type('string').describe(
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      ),
      currency: type('string').describe('ISO 4217 currency code (e.g. "USD").'),
      withdrawableAmount: type('number').describe('Amount available to withdraw.'),
      withdrawableAmountNoBorrow: type('number').describe(
        'Amount available to withdraw, excluding borrowing.',
      ),
      allowedTransferAmountToMaster: type('number').describe(
        'Amount allowed to transfer to the master account.',
      ),
      allowedTransferAmountToMasterNoBorrow: type('number').describe(
        'Amount allowed to transfer to the master account, excluding borrowing.',
      ),
    }),
  )
  .describe('Withdrawable amounts for an account.')

export type QueryWithdrawableAmountsInstructionResult =
  typeof QueryWithdrawableAmountsInstructionResultSchema.infer

export const QueryWithdrawableAmountsResponseSchema = type(InstructionPollingResponseSchema)
  .and(type({ 'instructionResult?': QueryWithdrawableAmountsInstructionResultSchema }))
  .describe('Response containing withdrawable amounts for an account.')

export type QueryWithdrawableAmountsResponse = typeof QueryWithdrawableAmountsResponseSchema.infer

export const QueryWithdrawableAmountsWithoutOriginHoldResultSchema = type(
  PollingInstructionResultSchema,
)
  .and(
    type({
      accountId: type('string').describe(
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      ),
      currency: type('string').describe('ISO 4217 currency code (e.g. "USD").'),
      withdrawableAmountWithoutOriginationHold: type('number').describe(
        'Amount available to withdraw excluding funds under origination hold.',
      ),
      withdrawableAmountWithoutOriginationHoldNoBorrow: type('number').describe(
        'Amount available to withdraw excluding origination hold and borrowing.',
      ),
    }),
  )
  .describe('Withdrawable amounts excluding origination hold.')

export type QueryWithdrawableAmountsWithoutOriginHoldResult =
  typeof QueryWithdrawableAmountsWithoutOriginHoldResultSchema.infer

export const QueryWithdrawableAmountsWithoutOriginHoldResponseSchema = type(
  InstructionPollingResponseSchema,
)
  .and(type({ 'instructionResult?': QueryWithdrawableAmountsWithoutOriginHoldResultSchema }))
  .describe('Response containing withdrawable amounts excluding origination hold.')

export type QueryWithdrawableAmountsWithoutOriginHoldResponse =
  typeof QueryWithdrawableAmountsWithoutOriginHoldResponseSchema.infer

export const QueryWithdrawableCashEquitySchema = type({
  clientInstructionId: type('number').describe(
    'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
  ),
  accountId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Interactive Brokers account identifier the instruction applies to (e.g. "U46377").'),
  currency: type('string')
    .narrow((data, ctx) => [...data].length === 3 || ctx.mustBe('exactly 3 characters'))
    .describe('ISO 4217 currency code (e.g. "USD").'),
}).describe('Request to query withdrawable cash and equity for an account.')

export type QueryWithdrawableCashEquity = typeof QueryWithdrawableCashEquitySchema.infer

export const QueryWithdrawableCashEquityResultSchema = type(PollingInstructionResultSchema)
  .and(
    type({
      accountId: type('string').describe(
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      ),
      currency: type('string').describe('ISO 4217 currency code (e.g. "USD").'),
      withdrawableCashAmount: type('number').describe('Cash amount available to withdraw.'),
      availableEquityValue: type('number').describe('Available equity value of the account.'),
    }),
  )
  .describe('Withdrawable cash and equity for an account.')

export type QueryWithdrawableCashEquityResult = typeof QueryWithdrawableCashEquityResultSchema.infer

export const QueryWithdrawableCashEquityResponseSchema = type(InstructionPollingResponseSchema)
  .and(type({ 'instructionResult?': QueryWithdrawableCashEquityResultSchema }))
  .describe('Response containing withdrawable cash and equity for an account.')

export type QueryWithdrawableCashEquityResponse =
  typeof QueryWithdrawableCashEquityResponseSchema.infer

export const QueryWithdrawableFundsSchema = type('unknown').describe(
  'Request to query withdrawable funds for an account.',
)

export type QueryWithdrawableFunds = typeof QueryWithdrawableFundsSchema.infer

export const RegistrationTaskSchema = type({
  'externalId?': 'string',
  'formNumber?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'formName?': 'string',
  'action?': 'string',
  'dateCompleted?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'state?': 'string',
  'questionIds?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  ).array(),
  'warning?': 'string',
  'isRequiredForApproval?': 'boolean',
  'isCompleted?': 'boolean',
  'isDeclined?': 'boolean',
})

export type RegistrationTask = typeof RegistrationTaskSchema.infer

export const RegistrationTasksResponseSchema = type({
  'registrationTaskPresent?': 'boolean',
  'empty?': 'boolean',
  'error?': ErrorResponseSchema,
  'hasError?': 'boolean',
  'errorDescription?': 'string',
  'accountId?': 'string',
  'status?': 'string',
  'description?': 'string',
  'state?': 'string',
  'registrationTasks?': type(RegistrationTaskSchema).array(),
})

export type RegistrationTasksResponse = typeof RegistrationTasksResponseSchema.infer

export const RequestDetailSchema = type({
  'requestId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'dateSubmitted?': 'string',
  'status?': 'string',
  'accountID?': 'string',
  'requestType?': 'string',
})

export type RequestDetail = typeof RequestDetailSchema.infer

export const RequestDetailsRequestSchema = type({
  startDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  endDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'offset?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
  'limit?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
    .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
  'status?': "'N' | 'O' | 'P' | 'C' | 'A' | 'E' | 'F' | 'I' | 'J' | 'L' | 'M' | 'R' | 'W' | 'Q'",
})

export type RequestDetailsRequest = typeof RequestDetailsRequestSchema.infer

export const RequestDetailsResponseSchema = type({
  'requestDetails?': type(RequestDetailSchema).array(),
  'offset?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'limit?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'total?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type RequestDetailsResponse = typeof RequestDetailsResponseSchema.infer

export const RequestInfoResponseSchema = type({
  'requestId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'executedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type RequestInfoResponse = typeof RequestInfoResponseSchema.infer

export const RequiredFormsRequestSchema = type({
  'residenceCountry?': 'string',
  'accountType?': 'string',
  'applicantType?': 'string',
  'processType?': 'string',
  'ira?': 'boolean',
  'iraType?': 'string',
  'requestedSYEP?': 'boolean',
  'requestedFCBP?': 'boolean',
  'additionalAccount?': 'boolean',
  'additionalApplicant?': 'boolean',
  'mifidCategory?': 'string',
  'tradingPermissions?': 'string[]',
  'capability?': 'string[]',
  'faTradingAccount?': 'boolean',
})

export type RequiredFormsRequest = typeof RequiredFormsRequestSchema.infer

export const RequiredFormsResponseSchema = type({
  'forms?': 'string[]',
  'error?': ErrorResponseSchema,
  'hasError?': 'boolean',
  'errorDescription?': 'string',
})

export type RequiredFormsResponse = typeof RequiredFormsResponseSchema.infer

export const ResponseFileResponseSchema = type({
  'isProcessed?': 'boolean',
  'name?': 'string',
  'data?': type({}),
  'error?': ErrorResponseSchema,
  'hasError?': 'boolean',
  'errorDescription?': 'string',
})

export type ResponseFileResponse = typeof ResponseFileResponseSchema.infer

export const RuleParamSchema = type({ '[string]': 'string' }).describe(
  'Rule parameter as a single key-value object. The key is the parameter name (e.g. `orderside`) and the value is the parameter value (e.g. `ALL`).',
)

export type RuleParam = typeof RuleParamSchema.infer

export const RestrictionRuleSchema = type({
  'ruleId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Rule ID within the restriction.'),
  'type?': type('string').describe(
    'Example values: CLOSINGONLY, RESTRICTALLORDERS, CONCENTRATIONLIMIT, RESTRICTEDASSETCLASS, ISSUER, CONID, UNDERLYING, WHITELIST.',
  ),
  'validityType?': type('string').describe('GTC = Good Till Cancelled, GTD = Good Till Date.'),
  'startDate?': type('string').describe('GTD rules only. Format: MM/dd/yyyy.'),
  'endDate?': type('string').describe('GTD rules only. Format: MM/dd/yyyy.'),
  'params?': type(RuleParamSchema)
    .array()
    .describe('Rule parameters. Absent when the rule has no parameters.'),
}).describe(
  'A single rule within a restriction. Field order: `ruleId`, `type`, `validityType`, `startDate`/`endDate` (GTD only), `params` (absent when empty).',
)

export type RestrictionRule = typeof RestrictionRuleSchema.infer

export const RestrictionDetailsResponseSchema = type({
  status: type('string').describe('Always `ok` on success.'),
  restrictionId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Echoed from the request.'),
  'name?': type('string').describe('Restriction name.'),
  'description?': type('string | null').describe('Restriction description.'),
  'message?': type('string | null').describe('Shown to users when the restriction triggers.'),
  'applicationType?': type('string').describe('Example values: Restrict.'),
  'usageType?': type('string').describe('Example values: Trading, Compliance, Monitor.'),
  'allowOnly?': type('string | null').describe(
    'Null when not applicable. The value `F` returned by the database is normalized to null.',
  ),
  'matchAll?': type('string | null').describe(
    'Null when not applicable. The value `F` returned by the database is normalized to null.',
  ),
  'isWhiteList?': type('string').describe('Whitelist flag.'),
  rules: type(RestrictionRuleSchema)
    .array()
    .describe('Rules attached to this restriction. Empty array when none.'),
  'tmFrequency?': type('string').describe(
    'Trade-monitoring recurrence. Present only when configured.',
  ),
  'tmFirstDate?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Trade-monitoring start timestamp in epoch milliseconds. Present only when configured.',
    ),
}).describe('Response body for GET /external/restrdetails.')

export type RestrictionDetailsResponse = typeof RestrictionDetailsResponseSchema.infer

export const RestrictionScopeResponseSchema = type({
  status: type('string').describe('Always `ok` on success.'),
  restrictionId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Echoed from the request.'),
  scope: type('string').describe(
    "The restriction's scope. One of: `Active For Family`, `Active Except`, `Active For Some`, `Inactive`.",
  ),
  'accountIds?': type(
    type(
      type('string | null').describe(
        'Account IDs relevant to the scope. Omitted entirely for `Active For Family` (all accounts are implicitly in scope) and `Inactive` (no accounts). For `Active For Some`, the directly associated accounts, capped at a configurable limit (see `truncated`). For `Active Except`, the excluded accounts, always returned in full and never capped.',
      ),
    ).array(),
  )
    .or('null')
    .describe(
      'Account IDs relevant to the scope. Omitted entirely for `Active For Family` (all accounts are implicitly in scope) and `Inactive` (no accounts). For `Active For Some`, the directly associated accounts, capped at a configurable limit (see `truncated`). For `Active Except`, the excluded accounts, always returned in full and never capped.',
    ),
  'truncated?': type('boolean | null').describe(
    'Present only for `Active For Some`. `true` if the account list was capped at the configured limit and more accounts exist beyond it; `false` if the full list was returned. Never present for other scopes (`Active Except` is always returned in full, uncapped).',
  ),
}).describe('Response body for GET /external/restrictionscope')

export type RestrictionScopeResponse = typeof RestrictionScopeResponseSchema.infer

export const SignedJwtEchoRequestSchema = type({ 'iss?': 'string' })

export type SignedJwtEchoRequest = typeof SignedJwtEchoRequestSchema.infer

export const StatusResponseSchema = type({
  'requestId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'problemDetail?': type({ '[string]': type({}) }),
  'dateSubmitted?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'fileData?': FileDataSchema,
})

export type StatusResponse = typeof StatusResponseSchema.infer

export const StmtRequestSchema = type({
  accountId: type('string').describe('account id'),
  'accountIds?': type('string[]').describe("array of account id's"),
  startDate: type('string').describe('from date'),
  endDate: type('string').describe('to date'),
  'multiAccountFormat?': type('string').describe(
    'possible values are consolidate, concatenate, or customConsolidate',
  ),
  'cryptoConsolIfAvailable?': type('boolean').describe(
    'crypto consolidate flag, If request contains any accounts with crypto segment, will turn request into Crypto Consolidated',
  ),
  'mimeType?': type('string').describe('output format'),
  'language?': type('string').describe('two character ISO language code'),
  'gzip?': type('boolean').describe('to gzip the whole response pass true'),
})

export type StmtRequest = typeof StmtRequestSchema.infer

export const SynchronousInstructionResponseSchema = InstructionResponseSchema.describe(
  'Response for a synchronously processed instruction.',
)

export type SynchronousInstructionResponse = typeof SynchronousInstructionResponseSchema.infer

export const TaskActionSchema = type({
  'formNumber?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'status?': 'string',
  'message?': 'string',
})

export type TaskAction = typeof TaskActionSchema.infer

export const TaskActionResponseSchema = type({
  'accountId?': 'string',
  'taskAction?': type(TaskActionSchema).array(),
})

export type TaskActionResponse = typeof TaskActionResponseSchema.infer

export const TaxFormRequestSchema = type({
  accountId: type('string').describe('Account id'),
  year: type('string').describe('Tax Year'),
  type: type('string').describe(
    'Tax Form Type (can retrieve available tax documents via /api/v1/tax-documents/available)',
  ),
  format: type('string').describe('format'),
  'gzip?': type('boolean').describe('to gzip the whole response pass true'),
})

export type TaxFormRequest = typeof TaxFormRequestSchema.infer

export const TaxFormResponseSchema = type({
  'data?': type({
    'dataType?': type('string').describe('the data type of the value after decoding'),
    'encoding?': type('string').describe('encoding used for the value'),
    'value?': type('string').describe(
      'Base 64 encoded String of byte[]. Byte[] represents compressed data when gzip is true',
    ),
    'mimeType?': type('string').describe(
      'mimeType of document after decoding and serializing the value',
    ),
    'gzip?': type('boolean').describe(
      'content encoding flag. Represents whether the response is compressed',
    ),
    'accept?': type('string').describe('specify response media types that are acceptable'),
  }),
})

export type TaxFormResponse = typeof TaxFormResponseSchema.infer

export const TaxVoucherJWTListWrapperSchema = type({
  'taxVoucherRequests?': type(TaxVoucherDTOSchema).array(),
})

export type TaxVoucherJWTListWrapper = typeof TaxVoucherJWTListWrapperSchema.infer

export const TokenRequestSchema = type({
  'scope?': 'string',
  'clientAuthenticationMethod?':
    "'none' | 'private_key_jwt' | 'client_secret_basic' | 'client_secret_post'",
  'clientId?': 'string',
  'clientSecret?': 'string',
  'clientAssertion?': 'string',
  'clientAssertionType?': 'string',
})

export type TokenRequest = typeof TokenRequestSchema.infer

export const TokenResponseSchema = type({
  'access_token?': type('string').describe('The serialized access token'),
  'refresh_token?': type('string').describe('The serialized refresh token if applicable'),
  'id_token?': type('string').describe('The serialized ID token if applicable'),
  'token_type?': type('string').describe('The token type (e.g., Bearer)'),
  'scope?': type('string').describe('The space-delimited list of granted scopes'),
  'expires_in?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The number of seconds from now until the access token expires'),
})

export type TokenResponse = typeof TokenResponseSchema.infer

export const TradeConfirmationRequestSchema = type({
  accountId: type('string').describe('accound id'),
  startDate: type('string').describe('from date'),
  endDate: type('string').describe('to date'),
  'mimeType?': type('string').describe('output format'),
})

export type TradeConfirmationRequest = typeof TradeConfirmationRequestSchema.infer

export const TradeConfirmationResponseSchema = type({
  'data?': type({
    'dataType?': type('string').describe('the data type of the value after decoding'),
    'encoding?': type('string').describe('encoding used for the value'),
    'value?': type('string').describe(
      'Base 64 encoded String of byte[]. Byte[] represents compressed data when gzip is true',
    ),
    'mimeType?': type('string').describe(
      'mimeType of document after decoding and serializing the value',
    ),
    'gzip?': type('boolean').describe(
      'content encoding flag. Represents whether the response is compressed',
    ),
    'accept?': type('string').describe('specify response media types that are acceptable'),
  }),
})

export type TradeConfirmationResponse = typeof TradeConfirmationResponseSchema.infer

export const TraditionalBankInstructionVerificationSchema = type({
  clientInstructionId: type('number').describe(
    'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
  ),
  bankInstructionCode: type("'USACH' | 'CAACH' | 'ACHUS' | 'WIRE'").describe(
    'Code identifying the type of bank instruction.',
  ),
  bankInstructionName: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Name identifying the saved bank instruction / destination.'),
  accountId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe('Interactive Brokers account identifier the instruction applies to (e.g. "U46377").'),
  pendingInstructionId: type('number').describe(
    'Funds and Banking identifier of the pending instruction being verified.',
  ),
  creditAmount1: type('number').describe(
    'First micro-deposit amount used to verify the bank instruction; Order is not important.',
  ),
  creditAmount2: type('number').describe(
    'Second micro-deposit amount used to verify the bank instruction; Order is not important.',
  ),
})
  .narrow((data) => Object.keys(data).length >= 7)
  .narrow((data) => Object.keys(data).length <= 7)
  .describe('Request to verify a pending bank instruction using micro-deposit amounts.')

export type TraditionalBankInstructionVerification =
  typeof TraditionalBankInstructionVerificationSchema.infer

export const UnauthorizedAccessResponseSchema = type({
  type: 'string',
  title: 'string',
  status: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'detail?': 'string',
})

export type UnauthorizedAccessResponse = typeof UnauthorizedAccessResponseSchema.infer

export const UserNameAvailableResponseSchema = type({
  'error?': ErrorResponseSchema,
  'hasError?': 'boolean',
  'errorDescription?': 'string',
  'isValid?': 'boolean',
  'isAvailable?': 'boolean',
  'suggestedUserName?': type('string[]').narrow(
    (data: unknown[], ctx) => new Set(data).size === data.length,
  ),
})

export type UserNameAvailableResponse = typeof UserNameAvailableResponseSchema.infer

export const UserRestrictionsResponseSchema = type({
  status: type('string').describe('Always `ok` on success.'),
  userName: type('string').describe(
    'Echoed from the request. If the supplied `userName` was an alias, the alias is returned as-is.',
  ),
  restrictionIds: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Restriction IDs for the user. Empty array when none.'),
  )
    .array()
    .describe('Restriction IDs for the user. Empty array when none.'),
}).describe('Response body for GET /external/restridsforuser')

export type UserRestrictionsResponse = typeof UserRestrictionsResponseSchema.infer

export const WithdrawFundsInstructionSchema = type({
  clientInstructionId: type('number').describe(
    'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
  ),
  accountId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe('Interactive Brokers account identifier the instruction applies to (e.g. "U46377").'),
  currency: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'))
    .describe('ISO 4217 currency code (e.g. "USD").'),
  amount: type('number % 0.01').describe('Monetary amount for the transaction.'),
  bankInstructionName: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 150 || ctx.mustBe('at most 150 characters'))
    .describe('Name identifying the saved bank instruction / destination.'),
  bankInstructionMethod: type("'ACH' | 'WIRE' | 'SEPA'").describe(
    'Funding method / payment rail for the bank instruction.',
  ),
  'dateTimeToOccur?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Requested date-time to execute the instruction, in ISO 8601 format. Please note currently we consider just the DATE part, time is not considered',
  ),
  'iraWithdrawalDetail?': type({
    fedIncomeTaxPercentage: type('number').describe('Federal income tax withholding percentage.'),
    stateIncomeTaxPercentage: type('number').describe('State income tax withholding percentage.'),
    stateCd: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 2 || ctx.mustBe('at most 2 characters'))
      .describe('Two-letter US state code for tax withholding.'),
    iraWithholdType: type(
      "'DIRECT_ROLLOVER' | 'ROTH_DISTRIBUTION' | 'NORMAL' | 'EARLY' | 'DEATH' | 'EXCESS_CY' | 'EXCESS_PY' | 'EXCESS_SC'",
    ).describe('IRA withholding/distribution type.'),
  })
    .narrow((data) => Object.keys(data).length >= 4)
    .narrow((data) => Object.keys(data).length <= 4)
    .describe('IRA (US Individual Retirement Account) withdrawal tax/withholding details.'),
  'recurringInstructionDetail?': RecurringInstructionDetailRefSchema,
})
  .narrow((data) => Object.keys(data).length >= 6)
  .narrow((data) => Object.keys(data).length <= 9)
  .describe('Request to withdraw funds from an Interactive Brokers account.')

export type WithdrawFundsInstruction = typeof WithdrawFundsInstructionSchema.infer

export const WithdrawalBankInstructionSchema = type({
  clientInstructionId: type('number').describe(
    'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
  ),
  currency: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 3 || ctx.mustBe('at most 3 characters'))
    .describe('ISO 4217 currency code (e.g. "USD").'),
  accountId: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'))
    .describe('Interactive Brokers account identifier the instruction applies to (e.g. "U46377").'),
  sourceDepositInstruction: type({
    'name?': type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
      .describe('Name of the source deposit instruction.'),
    type: type("'OPEN_BANKING'").describe(
      'Type of the source deposit instruction the withdrawal is based on (currently only OPEN_BANKING).',
    ),
    'ibReferenceId?': type('number').describe(
      'Interactive Brokers global identifier of the request.',
    ),
  }).describe('Existing deposit instruction the withdrawal link is based on.'),
})
  .narrow((data) => Object.keys(data).length >= 4)
  .narrow((data) => Object.keys(data).length <= 4)
  .describe('Request to create a withdrawal bank instruction based on an existing deposit link.')

export type WithdrawalBankInstruction = typeof WithdrawalBankInstructionSchema.infer

export const AccountAttributesSchema = type({
  'PrepaidCrypto-P?': type('boolean').describe(
    'Indicates whether account has a prepaid crypto segment (Crypto Plus) with PAXOS.',
  ),
  'PrepaidCrypto-Z?': type('boolean').describe(
    'Indicates whether account has a prepaid crypto segment (Crypto Plus) with ZEROHASH.',
  ),
  'accountAlias?': type('string | null').describe(
    'User-defined alias assigned to the account for easy identification.',
  ),
  'accountId?': type('string').describe('Indicates the identifying number for the account.'),
  'accountStatus?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix epoch timestamp of account opening.'),
  'accountTitle?': type('string').describe(
    'A name assigned to the account, typically the account holder name or business entity.',
  ),
  'accountVan?': type('string').describe(
    "The account's virtual account number, or otherwise its IB accountId if no VAN is set.",
  ),
  'acctCustType?': type('string').describe(
    'Identifies the type of client with which the account is associated, such as an individual or LLC.',
  ),
  'brokerageAccess?': type('boolean').describe(
    'Indicates whether account can receive live orders (do not mix with paper trading).',
  ),
  'businessType?': type(
    "'IB_SALES' | 'IB_PROSERVE' | 'FA' | 'FA_CLIENT' | 'INTR_BROK' | 'INTR_BROK_CLIENT' | 'FD_CLIENT' | 'INSTITUTIONAL' | 'IB_DEVELOPERS'",
  ).describe(
    'A descriptor of the nature of the account, reflecting the responsible group within IB.',
  ),
  'category?': type('string').describe(
    'Designated account category. Only used in non-standard account structures.',
  ),
  'clearingStatus?': type("'A' | 'N' | 'O' | 'C' | 'P' | 'R' | 'E' | 'Q'").describe(
    'Status of the account with respect to clearing at IB. O is open, P pending, N new, A abandoned, C closed, R rejected.',
  ),
  'covestor?': type('boolean').describe('Indicates a Covestor account.'),
  'currency?': type
    .enumerated(
      'AED',
      'AUD',
      'CAD',
      'CHF',
      'CNH',
      'CZK',
      'DKK',
      'EUR',
      'GBP',
      'HKD',
      'HUF',
      'ILS',
      'JPY',
      'MXN',
      'NOK',
      'NZD',
      'PLN',
      'SEK',
      'SGD',
      'USD',
    )
    .describe('Base currency of the account.'),
  'desc?': type('string').describe('Internal human-readable description of the account.'),
  'displayName?': type('string').describe(
    'Displayed name of the account in UI. Will reflect either the accountId or accountAlias, if set.',
  ),
  'faClient?': type('boolean').describe(
    'Indicates that the account is managed by a financial advisor.',
  ),
  'ibEntity?': type(
    "'IBLLC-US' | 'IB-CAN' | 'IB-UK' | 'IB-IE' | 'IB-AU' | 'IB-HK' | 'IB-IN' | 'IB-JP' | 'IB-SG'",
  ).describe('IB business entity under which the account resides.'),
  'id?': type('string').describe("The account's IB accountId."),
  'noClientTrading?': type('boolean').describe(
    'Indicates that trading by the client is disabled in the account.',
  ),
  'parent?': type({
    'accountId?': type('string').describe(
      'Account ID of the parent account in a multiplex account structure.',
    ),
    'isMChild?': type('boolean').describe(
      'Indicates that the given account is a multiplex child account.',
    ),
    'isMParent?': type('boolean').describe(
      'Indicates that the given account is itself a multiplex parent account.',
    ),
    'isMultiplex?': type('boolean').describe('Indicates that the account is a multiplex account.'),
    'mmc?': type('unknown[]').describe('Money manager client.'),
  }).describe(
    'Describes account relations in partitioned or multiplexed (segemented) account structures.',
  ),
  'trackVirtualFXPortfolio?': type('boolean').describe(
    'Indicates that virtual forex positions are tracked in the account.',
  ),
  'tradingType?': type(
    "'IRAMRGN' | 'FUTNOPT' | 'GPMRGN' | 'PMRGN' | 'STKCASH' | 'STKMRGN' | 'STKNOPT'",
  ).describe('Internal identifier used by IB to reflect the trading permissions of the account.'),
  'type?': type(
    "'DEMO' | 'DEMO-BROKER' | 'DEMO-ADVISOR' | 'FNF' | 'INDIVIDUAL' | 'COMPANY' | 'STL' | 'UTMA' | 'PRO-ADV' | 'IRA' | 'TRUST'",
  ).describe('Indicates whether the account exists in production, paper, or demo environments.'),
})

export type AccountAttributes = typeof AccountAttributesSchema.infer

export const AccountSummaryResponseSchema = type({
  'accountType?': type('string').describe(
    'Describes the unique account type. For standard individual accounts, an empty string is returned.',
  ),
  'status?': type('string').describe(
    'If the account is currently non-tradeable, a status message will be dispalyed.',
  ),
  'balance?': type('number').describe('Returns the total account balance.'),
  'SMA?': type('number').describe('Simple Moving Average of the account.'),
  'buyingPower?': type('number').describe('Total buying power available for the account.'),
  'availableFunds?': type('number').describe(
    'The amount of equity you have available for trading. For both the Securities and Commodities segments, this is calculated as: Equity with Loan Value – Initial Margin.',
  ),
  'excessLiquidity?': type('number').describe(
    'The amount of cash in excess of the usual requirement in your account.',
  ),
  'netLiquidationValue?': type('number').describe(
    'The basis for determining the price of the assets in your account.',
  ),
  'equityWithLoanValue?': type('number').describe(
    'The basis for determining whether you have the necessary assets to either initiate or maintain security assets.',
  ),
  'regTLoan?': type('number').describe(
    'The Federal Reserve Board regulation governing the amount of credit that broker dealers may extend to clients who borrow money to buy securities on margin.',
  ),
  'securitiesGVP?': type('number').describe(
    'Absolute value of the Long Stock Value + Short Stock Value + Long Option Value + Short Option Value + Fund Value.',
  ),
  'totalCashValue?': type('number').describe(
    'Cash recognized at the time of trade + futures P&L. This value reflects real-time currency positions, including:\n *  Trades executed directly through the FX market.\n *  Trades executed as a result of automatic IB conversions, which occur when you trade a product in a non-base currency.\n *  Trades deliberately executed to close non-base currency positions using the FXCONV destination.\n',
  ),
  'accruedInterest?': type('number').describe(
    'Accrued interest is the interest accruing on a security since the previous coupon date. If a security is sold between two payment dates, the buyer usually compensates the seller for the interest accrued, either within the price or as a separate payment.',
  ),
  'regTMargin?': type('number').describe(
    'The initial margin requirements calculated under US Regulation T rules for both the securities and commodities segment of your account.',
  ),
  'initialMargin?': type('number').describe('The available initial margin for the account.'),
  'maintenanceMargin?': type('number').describe(
    'The available maintenance margin for the account.',
  ),
  'cashBalances?': type(
    type({
      'currency?': type('string').describe(
        'The currency the values represent. Base currency represented as "Total (in {BaseCurrency})"\n',
      ),
      'balance?': type('number').describe('The total available currency held in the account.'),
      'settledCash?': type('number').describe(
        'The available settled cash that can be withdrawn from the account.',
      ),
    }),
  )
    .array()
    .describe('An array containing balance information for all currencies held by the account.'),
}).describe('Successful return contianing an array of at-a-glance account details.')

export type AccountSummaryResponse = typeof AccountSummaryResponseSchema.infer

export const AdvancedOrderRejectSchema = type({
  'orderId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The order ID assigned by IB to the rejected order ticket.'),
  'reqId?': type('string').describe("IB's internal identifier assigned to the returned message."),
  'dismissable?': type('unknown[]').describe('Indicates whether this prompt is dismissable.'),
  'text?': type('string').describe(
    'Human-readable text of the messages emitted by IB in response to order submission.',
  ),
  'options?': type('string[]').describe(
    'Choices available to the client in response to the rejection message.',
  ),
  'type?': type('string').describe('The specific type of message returned.'),
  'messageId?': type('string').describe(
    'IB internal identifier for the nature or category of the returned message.',
  ),
  'prompt?': type('boolean').describe(
    'Indicates that the message is a prompt offering a set of decisions, one or more of which may permit the rejected order to be resubmitted.',
  ),
}).describe(
  'Relates a message generated in response to the rejection of the submitted order ticket. In some cases, it may also present a mechanism to resubmit the same order following a prompted decision.',
)

export type AdvancedOrderReject = typeof AdvancedOrderRejectSchema.infer

export const AlertSchema = type({
  'order_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The order id (alert id)'),
  'account?': type('string').describe('The account the alert was attributed to.'),
  'alert_name?': type('string').describe('The requested name for the alert.'),
  'alert_active?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .to('1n | 0n')
    .describe('Determines if the alert is active [1] or not [0]'),
  'order_time?': type('string').describe("UTC-formatted time of the alert's creation."),
  'alert_triggered?': type('boolean').describe('Confirms if the order is triggered or not.'),
  'alert_repeatable?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .to('1n | 0n')
    .describe('Confirms if the alert is enabled to occur more than once.'),
}).describe('An array containing all alerts as separate objects.')

export type Alert = typeof AlertSchema.infer

export const AlertActivationRequestSchema = type({
  alertId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The alert Identifier'),
  alertActive: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .to('1n | 0n')
    .describe('Set whether or not the alert should be active (1) or inactive (0).'),
})

export type AlertActivationRequest = typeof AlertActivationRequestSchema.infer

export const AlertActivationResponseSchema = type({
  'request_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'order_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The tracking number of the alert. Occasssionally referenced as the alertId or alert_id.\n',
    ),
  'success?': type('boolean').describe('Displays result status of alert request'),
  'text?': type('string').describe('Response message to clarify success status reason.'),
  'failure_list?': type('string').describe(
    'If "success" returns false, will list failed order Ids',
  ),
})

export type AlertActivationResponse = typeof AlertActivationResponseSchema.infer

export const AlertConditionSchema = type({
  'condition_type?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The type of condition set.'),
  'conidex?': type('string').describe('Returns conid and exchange in the format "conid@exchange"'),
  'contract_description_1?': type('string').describe(
    'Includes relevant descriptions (if applicable).',
  ),
  'condition_operator?': type('string').describe('Condition operator set for alert.'),
  'condition_trigger_method?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('TriggerMethod value set.'),
  'condition_value?': type('string').describe('Condition value set.'),
  'condition_logic_bind?': type('boolean').describe('Condition logic_bind value set.'),
  'condition_time_zone?': type('string').describe('Condition timeZone value set.'),
})

export type AlertCondition = typeof AlertConditionSchema.infer

export const AlertCreationRequestSchema = type({
  'orderId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('optional; used in case of modification and represent Alert Id'),
  alertName: type('string').describe('Alert name.'),
  alertMessage: type('string').describe('Alert message which will be sent'),
  alertRepeatable: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .to('0n | 1n')
    .describe(
      "Boolean number (0, 1) signifies if an alert can be triggered more than once. A value of '1' is required for MTA alerts",
    ),
  'email?': type('string').describe('Email address you want to send email alerts to'),
  'expireTime?': type('string').describe(
    'Used with a tif of "GTD" only. Signifies time when the alert should terminate if no alert is triggered.',
  ),
  'iTWSOrdersOnly?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('allow (0) or disallow (1) alerts to trigger alerts through the mobile app'),
  outsideRth: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .to('0n | 1n')
    .describe(
      'Allow (1) or disallow (0) the alert to be triggered outside of regular trading hours',
    ),
  'sendMessage?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .to('0n | 1n')
    .describe('allow (1) or disallow (0) alerts to trigger email messages'),
  'showPopup?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('allow (1) or disallow (0) alerts to trigger TWS Pop-up messages'),
  tif: type("'GTC' | 'GTD'").describe('Time in Force duration of alert.'),
  conditions: type(
    type({
      conidex: type('string').describe(
        'Concatenation of conid and exchange. Formatted as "conid@exchange"',
      ),
      logicBind: type("'a' | 'o' | 'n'").describe(
        'Describes how multiple conditions should behave together. Available logic types:\n  * `a` - AND\n  * `o` - OR\n  * `n` - END\n',
      ),
      operator: type("'>=' | '<=' | '>' | '<' | '=='").describe(
        'Indicates whether the trigger should be above or below the given value.',
      ),
      'timeZone?': type('string').describe('Only needed for some MTA alert condition.'),
      triggerMethod: type('string').describe('Pass the string representation of zero, "0"'),
      type: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .to('1n | 3n | 4n | 5n | 6n | 7n | 8n | 9n')
        .describe(
          'Designate what condition type to use. Note the "MTA" types listed are only supported if iTWSOrdersOnly=1 Available condition types:\n  * `1` - Price\n  * `3` - Time\n  * `4` - Margin\n  * `5` - Trade\n  * `6` - Volume\n  * `7` - MTA Market\n  * `8` - MTA Postion\n  * `9` - MTA Account Daily PnL\n',
        ),
      value: type('string').describe('Trigger value based on Type.'),
    }),
  )
    .array()
    .describe('Container for all conditions applied for an alert to trigger.'),
})

export type AlertCreationRequest = typeof AlertCreationRequestSchema.infer

export const AlertCreationResponseSchema = type({
  'request_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Not applicable'),
  'order_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The tracking number of the alert. Alert identifier internally referenced as order id.',
    ),
  'success?': type('boolean').describe('Displays result status of alert request'),
  'text?': type('string').describe('Response message to clarify submission status.'),
  'order_status?': type('string').describe('Not applicable'),
  'warning_message?': type('string').describe("Returns 'null'"),
})

export type AlertCreationResponse = typeof AlertCreationResponseSchema.infer

export const AlertDeletionResponseSchema = type({
  'request_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Not applicable'),
  'order_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The tracking number of the alert. Occasssionally referenced as the alertId or alert_id.\n',
    ),
  'success?': type('boolean').describe('Displays result status of alert request'),
  'text?': type('string').describe('Response message to clarify success status reason.'),
  'failure_list?': type('string').describe(
    'If "success" returns false, will list failed order Ids',
  ),
})

export type AlertDeletionResponse = typeof AlertDeletionResponseSchema.infer

export const AlertDetailsSchema = type({
  'account?': type('string').describe("Requestor's account ID"),
  'order_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe("Alert's tracking ID. Can be used for modifying or deleting alerts."),
  'alertName?': type('string').describe('Human readable name of the alert.'),
  'tif?': type('string').describe('Time in Force effective for the Alert'),
  'expire_time?': type('string').describe('Returns the UTC formatted date used in GTD orders.'),
  'alert_active?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .to('1n | 0n')
    .describe('Returns if the alert is active [1] or disabled [0].'),
  'alert_repeatable?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Returns if the alert can be sent more than once.'),
  'alert_email?': type('string').describe(
    'Returns the designated email address for sendMessage functionality.',
  ),
  'alert_send_message?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Returns whether or not the alert will send an email.'),
  'alert_message?': type('string').describe(
    'Returns the body content of what your alert will report once triggered',
  ),
  'alert_show_popup?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Returns whether or not the alert will trigger TWS Pop-up messages'),
  'alert_play_audio?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Returns whether or not the alert will play audio'),
  'order_status?': type("'Presubmitted' | 'Submitted'").describe(
    'represent order statusAlways returns "Presubmitted".',
  ),
  'alert_triggered?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Returns whether or not the alert was triggered yet.'),
  'fg_color?': type('string').describe('Foreground color. Not applicable to API.'),
  'bg_color?': type('string').describe('Background color. Not applicable to API.'),
  'order_not_editable?': type('boolean').describe('Returns if the order can be edited.'),
  'itws_orders_only?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Returns whether or not the alert will trigger mobile notifications.'),
  'alert_mta_currency?': type('string').describe(
    'Returns currency set for MTA alerts. Only valid for alert type 8 & 9.',
  ),
  'alert_mta_defaults?': type('string').describe('Returns current MTA default values.'),
  'tool_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe("Tracking ID for MTA alerts only. Returns 'null' for standard alerts."),
  'time_zone?': type('string').describe('Returned for time-specific conditions.'),
  'alert_default_type?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Returns default type set for alerts. Configured in Client Portal.'),
  'condition_size?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Returns the total number of conditions in the alert.'),
  'condition_outside_rth?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Returns whether or not the alert will trigger outside of regular trading hours.'),
  'conditions?': type(AlertConditionSchema).array().describe('Returns all conditions'),
}).describe('details of the specified alert')

export type AlertDetails = typeof AlertDetailsSchema.infer

export const AlertsSchema = type(AlertSchema)
  .array()
  .narrow((data: unknown[], ctx) => new Set(data).size === data.length)

export type Alerts = typeof AlertsSchema.infer

export const AlgoParamSchema = type({
  'guiRank?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Positional ranking for the algo. Used for Client Portal.'),
  'defaultValue?': type(
    type(
      type('string').or(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      ),
    ).or('boolean'),
  )
    .or('number')
    .describe('Default parameter value. Type defined in valueClassName field'),
  'minValue?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'maxValue?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'name?': type('string').describe('Parameter name.'),
  'id?': type('string').describe('Parameter identifier for the algo.'),
  'description?': 'string',
  'legalStrings?': type('string[]').describe('Allowed values for the parameter.'),
  'required?': type('boolean').describe(
    'States whether the parameter is required for the given algo order to place.',
  ),
  'valueClassName?': type("'String' | 'Boolean' | 'Time' | 'Double' | 'Integer'").describe(
    'Returns the variable type of the parameter.',
  ),
})

export type AlgoParam = typeof AlgoParamSchema.infer

export const AlgosResponseSchema = type({
  'algos?': type(
    type({
      name: type('string').describe('Common name of the algo'),
      id: type('string').describe('Algo identifier used for requests.'),
      'parameters?': type(AlgoParamSchema).array(),
    }),
  )
    .array()
    .describe('Contains all relevant algos for the contract.'),
}).describe('available algos')

export type AlgosResponse = typeof AlgosResponseSchema.infer

export const AllocationMethodSchema = type("'A' | 'E' | 'N' | 'C' | 'P' | 'R' | 'S'").describe(
  'Interactive Brokers supports two forms of allocation methods. Allocation methods that have calculations completed by Interactive Brokers, and a set of allocation methods calculated by the user and then specified. IB-computed allocation methods:\n  * `A` - Available Equity\n  * `E` - Equal\n  * `N` - Net Liquidation Value\n\nUser-specified allocation methods:\n  * `C` - Cash Quantity\n  * `P` - Percentage\n  * `R` - Ratios\n  * `S` - Shares\n',
)

export type AllocationMethod = typeof AllocationMethodSchema.infer

export const AllocationGroupSchema = type({
  'name?': type('string').describe(
    'Name used to refer to your allocation group. This will be used while placing orders.',
  ),
  'accounts?': type(
    type({
      'amount?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The total distribution value for each sub-account for user-defined allocation methods.',
        ),
      'name?': type('string').describe('The accountId of a given sub-account.'),
    }),
  )
    .array()
    .describe(
      'Contains a series of objects depicting which accounts are involved and, for user-defined allocation methods, the distribution value for each sub-account.',
    ),
  'default_method?': AllocationMethodSchema,
})

export type AllocationGroup = typeof AllocationGroupSchema.infer

export const AllocationGroupsSchema = type({
  'data?': type(
    type({
      'allocation_method?': AllocationMethodSchema,
      'size?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Represents the total number of sub-accounts within the group.'),
      'name?': type('string').describe('The name set for the given allocation group.'),
    }),
  )
    .array()
    .describe('array, which contains all allocation groups under the advisor account'),
})

export type AllocationGroups = typeof AllocationGroupsSchema.infer

export const AllocationResponseSchema = type({
  'id?': type('string').describe('Response identifier.'),
  'currency?': type('string').describe(
    'Three character currency code. Currency of NAV values, as specified in the request.',
  ),
  'realtime?': type('boolean').describe('true indicates the response is for current day data.'),
  'date?': type('string').describe(
    'The as-of date for the NAV and allocations. Formatted as yyyymmdd.',
  ),
  'allocations?': type({
    '[string]': type({
      'long?': type({
        'total?': type({
          'nav?': type('number').describe('Total NAV for long positions.'),
          'weight?': type('number').describe(
            'Total weight for long positions. Multiply by 100 to get as percentage.',
          ),
        }),
        'items?': type(
          type({
            'id?': type('string').describe('Identifier for the category.'),
            'name?': type('string').describe('English display name of the category.'),
            'nav?': type('number').describe('Amount held in this category. Precision 8.'),
            'weight?': type('number').describe(
              'Proportion of the long portfolio held in this category. Multiply by 100 to get as percentage.',
            ),
            'color?': type('string').describe('RGB color code in hex format.'),
          }),
        )
          .array()
          .describe('Long allocation entries.'),
      }).describe('Long positions allocation breakdown.'),
      'short?': type({
        'total?': type({
          'nav?': type('number').describe('Total NAV for short positions.'),
          'weight?': type('number').describe(
            'Total weight for short positions. Multiply by 100 to get as percentage.',
          ),
        }),
        'items?': type(
          type({
            'id?': type('string').describe('Identifier for the category.'),
            'name?': type('string').describe('English display name of the category.'),
            'nav?': type('number').describe('Amount held in this category. Precision 8.'),
            'weight?': type('number').describe(
              'Proportion of the short portfolio held in this category. Multiply by 100 to get as percentage.',
            ),
            'color?': type('string').describe('RGB color code in hex format.'),
          }),
        )
          .array()
          .describe('Short allocation entries.'),
      }).describe('Short positions allocation breakdown.'),
    }),
  }).describe(
    'Object keyed by allocation type (FINANCIAL_INSTRUMENT, ASSET_CLASS, SECTOR, REGION, or COUNTRY). When type=ALL is requested, multiple keys may be present.\n',
  ),
  'excluded?': type('string[]').describe(
    'Requested accounts that were not included in the result due to an error.',
  ),
  'warning?': type('string').describe('Warning message, if any.'),
})

export type AllocationResponse = typeof AllocationResponseSchema.infer

export const FundsSchema = type({
  'current_available?': type('string').describe(
    'Describes currently avialable funds in your account for trading.',
  ),
  'current_excess?': type('string').describe('Describes total value of the account.'),
  'Prdctd Pst-xpry Excss?': type('string').describe(
    'Displays predicted post-expiration account value.',
  ),
  'Lk Ahd Avlbl Fnds?': type('string').describe(
    'This value reflects your available funds at the next margin change.',
  ),
  'overnight_available?': type('string').describe(
    'Describes available funds for overnight trading.',
  ),
  'overnight_excess?': type('string').describe(
    'Overnight refers to the window of time after the local market trading day is closed. \n  * `Securities` - Equivalent to regular trading hours. \n   * `Commodities` - Commodities Net Liquidation value. Overnight Maintenance margin.\n',
  ),
}).describe('Contains commodities specific fund values.')

export type Funds = typeof FundsSchema.infer

export const AvailableFundsResponseSchema = type({
  'total?': type({
    'current_available?': type('string').describe(
      'Describes currently avialable funds in your account for trading.',
    ),
    'current_excess?': type('string').describe('Describes total value of the account.'),
    'Prdctd Pst-xpry Excss?': type('string').describe(
      'Displays predicted post-expiration account value.',
    ),
    'Lk Ahd Avlbl Fnds?': type('string').describe(
      'This value reflects your available funds at the next margin change.',
    ),
    'Lk Ahd Excss Lqdty?': type('string').describe(
      '* `Securities` - Equity with loan value. Look ahead maintenance margin.\n * `Commodities` - Net Liquidation value. Look ahead maintenance margin.\n',
    ),
    'overnight_available?': type('string').describe(
      'Describes available funds for overnight trading.',
    ),
    'overnight_excess?': type('string').describe(
      'Overnight refers to the window of time after the local market trading day is closed. \n  * `Securities` - Equivalent to regular trading hours. \n   * `Commodities` - Commodities Net Liquidation value. Overnight Maintenance margin.\n',
    ),
    'buying_power?': type('string').describe(
      'Describes the total buying power of the account including existing balance with margin.',
    ),
    'leverage?': type('string').describe('Describes the total combined leverage.'),
    'Lk Ahd Nxt Chng?': type('string').describe(
      "Describes when the next 'Look Ahead' calculation will take place.",
    ),
    'day_trades_left?': type('string').describe(
      'Describes the number of trades remaining before flagging the Pattern Day Trader status. "Unlimited" is used for existing Pattern Day Traders.',
    ),
  }).describe('total values'),
  'Crypto at Paxos?': FundsSchema,
  'commodities?': FundsSchema,
  'securities?': type({
    'current_available?': type('string').describe(
      'Describes currently avialable funds in your account for trading.',
    ),
    'current_excess?': type('string').describe('Describes total value of the account.'),
    'Prdctd Pst-xpry Excss?': type('string').describe(
      'Displays predicted post-expiration account value.',
    ),
    'SMA?': 'string',
    'Lk Ahd Avlbl Fnds?': type('string').describe(
      'This value reflects your available funds at the next margin change.',
    ),
    'Lk Ahd Excss Lqdty?': type('string').describe(
      '* `Securities` - Equity with loan value. Look ahead maintenance margin.\n * `Commodities` - Net Liquidation value. Look ahead maintenance margin.\n',
    ),
    'overnight_available?': type('string').describe(
      'Describes available funds for overnight trading.',
    ),
    'overnight_excess?': type('string').describe(
      'Overnight refers to the window of time after the local market trading day is closed. \n  * `Securities` - Equivalent to regular trading hours. \n   * `Commodities` - Commodities Net Liquidation value. Overnight Maintenance margin.\n',
    ),
    'leverage?': type('string').describe('Describes the total combined leverage.'),
  }).describe('Contains an overview of Security specific fund values.'),
}).describe('Contains a combined overview of Commidity, Security and Crypto fund values.')

export type AvailableFundsResponse = typeof AvailableFundsResponseSchema.infer

export const BondFiltersResponseSchema = type({
  'bondFilters?': type(
    type({
      'displayText?': type("'Maturity Date' | 'Issue Date' | 'Coupon' | 'Currency'").describe(
        'An identifier used to document returned options/values. This can be thought of as a key value.',
      ),
      'columnId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Used for user interfaces. Internal use only.'),
      'options?': type(
        type({
          'text?': type('string').describe(
            'In some instances, a text value will be returned, which indicates the standardized value format such as plaintext dates, rather than solely numerical values.',
          ),
          value: type('string').describe(
            'Returns value directly correlating to the displayText key. This may include exchange, maturity date, issue date, coupon, or currency.',
          ),
        }),
      )
        .array()
        .describe('Contains all objects with values corresponding to the parent displayText key.'),
    }),
  )
    .array()
    .describe('Contains all filters pertaining to the given issuerId'),
})

export type BondFiltersResponse = typeof BondFiltersResponseSchema.infer

export const BrokerageSessionInitRequestSchema = type({
  'publish?': type('boolean').describe(
    'publish brokerage session token at the same time when brokerage session initialized. If set false, then session token should be published before calling init. Setting true is preferred way.',
  ),
  'compete?': type('boolean').describe(
    'Determines if other brokerage sessions should be disconnected to prioritize this connection.',
  ),
})

export type BrokerageSessionInitRequest = typeof BrokerageSessionInitRequestSchema.infer

export const BrokerageSessionStatusSchema = type({
  'authenticated?': type('boolean').describe(
    'Returns whether your brokerage session is authenticated or not.',
  ),
  'established?': type('boolean').describe(
    'Returns whether your brokerage session is fully established and ready to handle requests. Set to true when the login message is received from underlying brokerage infrastructure, indicating authentication is complete and account information is loaded.',
  ),
  'competing?': type('boolean').describe(
    'Returns whether you have a competing brokerage session in another connection.',
  ),
  'connected?': type('boolean').describe(
    'Returns whether you are connected to the gateway or not.',
  ),
  'message?': type('string').describe('A message about your authenticate status if any.'),
  'MAC?': type('string').describe('Device MAC information.'),
  'serverInfo?': type({
    'serverName?': type('string').describe('IBKR server information. Internal use only.'),
    'serverVersion?': type('string').describe('IBKR version information. Internal use only.'),
  }),
  'hardware_info?': type('string').describe('Client Portal use only.'),
  'fail?': type('string').describe(
    'Returns the reason for failing to retrieve authentication status.',
  ),
})

export type BrokerageSessionStatus = typeof BrokerageSessionStatusSchema.infer

export const TwsInvestDivestCashTransferSchema = type({
  'account?': type('string').describe('Account the cash transfer applies to.'),
  'amt?': type('string').describe('Amount of cash to transfer, expressed in `ccy`.'),
  'batchNumber?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Batch grouping used to order the submitted transfers.'),
  'ccy?': type('string').describe('Currency of the cash transfer (ISO 4217).'),
  'destinationModel?': type('string').describe('Model receiving the cash.'),
  'sourceModel?': type('string').describe(
    'Model supplying the cash (e.g. `Core` for the independent cash pool).',
  ),
}).describe(
  'Cash transfer between a source and destination model produced by the TWS invest/divest planner.',
)

export type TwsInvestDivestCashTransfer = typeof TwsInvestDivestCashTransferSchema.infer

export const CashAnalyzerResponseSchema = type({
  'cashTransfers?': type(TwsInvestDivestCashTransferSchema)
    .array()
    .describe('Cash transfers required by the current allocation plan.'),
  'error?': type('string | null').describe(
    'Error message produced by the analyzer, or `null` if none.',
  ),
  'fxconvorders?': type(type({}))
    .array()
    .describe('FX conversion orders required to fund the plan.'),
  'marginWarning?': type('boolean').describe('True if the plan would trigger a margin warning.'),
  'reqID?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Request identifier echoed from the originating request.'),
  'subscriptionStatus?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Describes if the model is in polling mode.'),
  'success?': type('boolean').describe('Signifies that the analyzer completed successfully.'),
  'transfersInstructionId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Identifier that groups the resulting transfers; supply to downstream submit endpoints.',
    ),
}).describe(
  'Response envelope returned by `/fa/model/cash-analyzer`, summarizing the cash transfers, FX conversion orders, and margin warnings for the currently pending model allocation plan.\n',
)

export type CashAnalyzerResponse = typeof CashAnalyzerResponseSchema.infer

export const CategoryTreeResponseSchema = type({
  'categories?': type({
    'categoryId?': type({
      'name?': type('string').describe('Category name.'),
      'parent_id?': type('string').describe('Identifier of parent category (if applicable).'),
      'markets?': type({
        'name?': type('string').describe("Market contract's full name."),
        'symbol?': type('string').describe("Market contract's trading symbol."),
        'exchange?': type('string').describe("Market contract's listing exchange."),
        'conid?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Market contract identifier.'),
      }).describe('List of affiliated markets (if applicable).'),
    }).describe('Category identifier.'),
  }).describe('A JSON object containing all category IDs and their relevant information.'),
})

export type CategoryTreeResponse = typeof CategoryTreeResponseSchema.infer

export const IndividualComboPositionSchema = type({
  'acctId?': type('string').describe(
    'IB accountId of an account with a position in the requested conid.',
  ),
  'assetClass?': type('string').describe('Asset class of the requested instrument.'),
  'avgCost?': type('number').describe("The account's average cost for its position."),
  'avgPrice?': type('number').describe("The account's average price for its position."),
  'conExchMap?': 'unknown[]',
  'conid?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('IB contract ID for the instrument.'),
  'contractDesc?': type('string').describe('Human-readable description of the instrument.'),
  'currency?': type('string').describe('Currency in which the instrument trades.'),
  'exchs?': type(type({})).or('null'),
  'exerciseStyle?': type('string | null').describe('Style of exercise for options.'),
  'expiry?': type('string').describe('Expiration of instrument, if applicable.'),
  'mktPrice?': type('number').describe(
    "Current market price of the instrument, in the instrument's currency.",
  ),
  'mktValue?': type('number').describe(
    "Current market value of the account's position in the instrument, in the instrument's currency.",
  ),
  'multiplier?': type('number').describe("Instrument's multiplier, if applicable."),
  'position?': type('number').describe('Size of position in units of instrument.'),
  'putOrCall?': type("'P' | 'C' | 'None'").describe(
    'The right of an options contract, if applicable.',
  ),
  'realizedPnl?': type('number').describe(
    "Realized PnL for the instrument in the instrument's currency.",
  ),
  'strike?': type('string').describe('Strike price, if applicable. Returned as string.'),
  'undConid?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Contract ID of underlying instrument, if applicable.'),
  'unrealizedPnl?': type('number').describe('Unrealized PnL for the instrument in the account.'),
})

export type IndividualComboPosition = typeof IndividualComboPositionSchema.infer

export const ComboPositionResponseSchema = type(
  type({
    'description?': type('string').describe('The ratio and conids included in the position.'),
    'legs?': type(
      type({
        'conid?': type('string').describe('Contract identifier of the given leg.'),
        'ratio?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Ratio of the leg compared to the quantity.'),
      }),
    )
      .array()
      .describe('List of the legs that make up a position.'),
    'name?': type('string').describe('Internal identifier of a combination position.'),
    'positions?': type(IndividualComboPositionSchema)
      .array()
      .describe('List of the positions that make up a combination.'),
  }),
)
  .array()
  .describe('Array of objects each containing a single combo position.')

export type ComboPositionResponse = typeof ComboPositionResponseSchema.infer

export const ContractInfoSchema = type({
  'cfi_code?': type('string').describe('Classification of Financial Instrument codes'),
  'symbol?': type('string').describe('Underlying symbol'),
  'cusip?': type('string | null').describe(
    'Returns the CUSIP for the given instrument. Only used in BOND trading.',
  ),
  'expiry_full?': type('string').describe('Returns the expiration month of the contract.'),
  'con_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Indicates the contract identifier of the given contract.'),
  'maturity_date?': type('string').describe(
    'Indicates the final maturity date of the given contract.',
  ),
  'industry?': type('string').describe('Specific group of companies or businesses.'),
  'instrument_type?': type('string').describe('Asset class of the instrument.'),
  'trading_class?': type('string').describe('Designated trading class of the contract.'),
  'valid_exchanges?': type('string').describe(
    'Comma separated list of support exchanges or trading venues.',
  ),
  'allow_sell_long?': type('boolean').describe('Allowed to sell shares you own.'),
  'is_zero_commission_security?': type('boolean').describe(
    'Indicates if the contract supports zero commission trading.',
  ),
  'local_symbol?': type('string').describe(
    "Contract's symbol from primary exchange. For options it is the OCC symbol.",
  ),
  'contract_clarification_type?': 'string',
  'classifier?': 'string',
  'currency?': type('string').describe('Base currency contract is traded in.'),
  'text?': type('string').describe(
    'Indicates the display name of the contract, as shown with Client Portal.',
  ),
  'underlying_con_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Underlying contract identifier for the requested contract.'),
  'r_t_h?': type('boolean').describe(
    'Indicates if the contract can be traded outside regular trading hours or not.',
  ),
  'multiplier?': type('string').describe('Indicates the multiplier of the contract.'),
  'underlying_issuer?': type('string').describe('Indicates the issuer of the underlying.'),
  'contract_month?': type('string').describe('Indicates the year and month the contract expires.'),
  'company_name?': type('string').describe('Indicates the name of the company or index.'),
  'smart_available?': type('boolean').describe(
    'Indicates if the contract can be smart routed or not.',
  ),
  'exchange?': type('string').describe(
    'Indicates the primary exchange for which the contract can be traded.',
  ),
  'category?': type('string').describe('Indicates the industry category of the instrument.'),
})

export type ContractInfo = typeof ContractInfoSchema.infer

export const ContractRulesSchema = type({
  'algoEligible?': type('boolean').describe('Indicates if the contract can trade algos or not.'),
  'allOrNoneEligible?': type('boolean').describe(
    'indicates all or non option is eligible for given contract.',
  ),
  'costReport?': type('boolean').describe(
    'Indicates whether or not a cost report has been requested (Client Portal only).',
  ),
  'canTradeAcctIds?': type('string[]').describe(
    'Indicates permitted accountIDs that may trade the contract.',
  ),
  'error?': type('string | null').describe(
    'If rules information can not be received for any reason, it will be expressed here.',
  ),
  'orderTypes?': type(
    "'limit' | 'midprice' | 'market' | 'stop' | 'stop_limit' | 'mit' | 'lit' | 'trailing_stop' | 'trailing_stop_limit' | 'relative' | 'marketonclose' | 'limitonclose'",
  )
    .array()
    .describe('Indicates permitted order types for use with standard quantity trading.'),
  'ibAlgoTypes?': type(
    "'limit' | 'stop_limit' | 'lit' | 'trailing_stop_limit' | 'relative' | 'marketonclose' | 'limitonclose'",
  )
    .array()
    .describe('Indicates permitted algo types for use with the given contract.'),
  'fraqTypes?': type(
    "'limit' | 'market' | 'stop' | 'stop_limit' | 'mit' | 'lit' | 'trailing_stop' | 'trailing_stop_limit'",
  )
    .array()
    .describe('Indicates permitted order types for use with fractional trading.'),
  'forceOrderPreview?': type('boolean').describe(
    'Indicates if the order preview is forced upon the user before submission.',
  ),
  'cqtTypes?': type(
    "'limit' | 'market' | 'stop' | 'stop_limit' | 'mit' | 'lit' | 'trailing_stop' | 'trailing_stop_limit'",
  )
    .array()
    .describe('Indicates accepted order types for use with cash quantity.'),
  'orderDefaults?': type({
    'LMT?': type({ 'LP?': type('string').describe('Indicates a Limit Price default value.') }),
  }).describe('Indicates default order type for the given security type.'),
  'orderTypesOutside?': type("'limit' | 'stop_limit' | 'lit' | 'trailing_stop_limit' | 'relative'")
    .array()
    .describe('Indicates permitted order types for use outside of regular trading hours.'),
  'defaultSize?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Default total quantity value for orders.'),
  'cashSize?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Default cash value quantity.'),
  'sizeIncrement?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Indicates quantity increase for the contract.'),
  'tifTypes?': type(
    type('string').describe(
      'Defines supported time in force values by order types.  Returned in the format of `{TIF}/{OrderType},{OrderType}`. If an `a` is displayed, the tif is supported with algos. If an `o` is displayed, the tif is supported outside of regular trading hours.\n',
    ),
  )
    .array()
    .describe('Indicates allowed tif types supported for the contract.'),
  'fractionsInTif?': type('boolean').describe(
    'When true, fractional and cash-quantity support depends on the TIF.  Fractional size is allowed only if the selected tifTypes entry has fqt and the order type is in fraqTypes.  Cash quantity is allowed only if the entry has cqt and the order type is cqtTypes. When the field is absent, the existing behavior applies.\n',
  ),
  'tifDefaults?': type({
    'TIF?': type("'DAY' | 'IOC' | 'GTC' | 'OPG' | 'PAX' | 'ERL' | 'EPD'").describe(
      'The default TIF type for orders.',
    ),
    'SIZE?': type('string').describe('The default size value for orders.'),
    'DEFAULT_ACCT?': type('string').describe('default account (multi account only)'),
    'PMALGO?': 'boolean',
  }).describe(
    "Object containing details about your TIF value defaults. These defaults can be viewed and modified in TWS's within the Global Configuration.\n",
  ),
  'limitPrice?': type('number').describe('Default limit price for the given contract.'),
  'stopPrice?': type('number').describe('Default stop price for the given contract.'),
  'orderOrigination?': type('string | null').describe(
    'Order origin designation for US securities options and Options Clearing Corporation',
  ),
  'preview?': type('boolean').describe(
    'Indicates if the order preview is required (for client portal only)',
  ),
  'displaySize?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Standard display increment rule for the instrument.'),
  'fraqInt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Indicates decimal places for fractional order size.'),
  'cashCcy?': type('string').describe('Indicates base currency for the instrument.'),
  'cashQtyIncr?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Indicates cash quantity increment rules.'),
  'priceMagnifier?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe(
      "Signifies the magnifier of a given contract. This is separate from the price multiplier, and will typically return 'null'\n",
    ),
  'negativeCapable?': type('boolean').describe(
    'Indicates if the value of the contract can be negative (true) or if it is always positive (false).',
  ),
  'incrementType?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Indicates the type of increment style.'),
  'incrementRules?': type(
    type({
      'lowerEdge?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'If the current mark price of the instrument is at or above the lower edge, the given increment value is used for order prices.',
        ),
      'increment?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The price of the instrument must be submitted as a mulitple of the increment value.',
        ),
    }),
  )
    .array()
    .describe('Indicates increment rule values including lowerEdge and increment value.'),
  'hasSecondary?': 'boolean',
  'modTypes?': type('unknown[]').describe(
    'Lists the available order types supported when modifying the order.',
  ),
  'increment?': type('number').describe('Minimum increment values for prices'),
  'incrementDigits?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of decimal places to indicate the increment value.'),
}).describe('detailed contract information')

export type ContractRules = typeof ContractRulesSchema.infer

export const CurrencyPairsSchema = type({
  '[string]': type(
    type({
      'symbol?': type('string').describe('The official symbol of the given currency pair.'),
      'conid?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The official contract identifier of the given currency pair.'),
      'ccyPair?': type('string').describe('Returns the symbol counterpart.'),
    }),
  ).array(),
})

export type CurrencyPairs = typeof CurrencyPairsSchema.infer

export const DeliveryOptionsSchema = type({
  'E?': type(
    type({
      'NM?': type('string').describe('Returns the human readable device name.'),
      'I?': type('string').describe('Returns the deice identifier.'),
      'UI?': type('string').describe('Returns the unique device ID.'),
      'A?': type('string').describe('Device is enabled or not.'),
    }),
  )
    .array()
    .describe('Returns an array of device information.'),
  'M?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Email option is enabled or not.'),
})

export type DeliveryOptions = typeof DeliveryOptionsSchema.infer

export const DetailedContractInformationSchema = type({
  'currencyType?': type('string').describe(
    'Confirms if the currency type. If trading exclusively in your base currency, "base" will be returned.',
  ),
  'rc?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Returns the data identifier (Internal Use Only).'),
  'view?': type('string[]').describe('Returns the accountIds being viewed and returned.'),
  'nd?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Returns the total data points.'),
  'id?': type('string').describe('Returns the request identifier, getPerformanceAllPeriods.'),
  'included?': type('string[]').describe('Returns an array containing accounts reviewed.'),
  'pm?': type('string').describe('Portfolio Measure. Used to indicate TWR or MWR values returned.'),
}).narrow((data) =>
  Object.entries(data).every(
    ([key, value]) =>
      ['currencyType', 'rc', 'view', 'nd', 'id', 'included', 'pm'].includes(key) ||
      type({
        'lastSuccessfulUpdate?': type('string').describe(
          'Returns the datetime in EST of the last successful call to the /pa endpoint.',
        ),
        'start?': type('string').describe('Returns the start date of the request range.'),
        'periods?': type('string[]').describe(
          'Returns the valid period values returned by the /pa/allperiods endpoint.',
        ),
        'end?': type('string').describe('Returns the end date of the request range.'),
        'baseCurrency?': type('string').describe(
          'Clarifies the base currency of the primary accountId.',
        ),
      })
        .narrow((data) =>
          Object.entries(data).every(
            ([key, value]) =>
              ['lastSuccessfulUpdate', 'start', 'periods', 'end', 'baseCurrency'].includes(key) ||
              type({
                'cps?': type('number[]').describe(
                  'Returns the object containing the Cumulative performance data. Correlates to the same index position of data reutnred by the "nav" field.',
                ),
                'dates?': type('string[]').describe(
                  'Returns the dates corresponding to the frequency of data.',
                ),
                'freq?': type('string').describe(
                  'Returns the determining frequency of the data range.',
                ),
                'nav?': type('number[]').describe(
                  'Net asset value data for the account or consolidated accounts. NAV data is not applicable to benchmarks.',
                ),
                'startNav?': type({
                  'date?': type('string').describe(
                    "Returns the starting date for the current period's NAV range.",
                  ),
                  'val?': type('bigint | number.integer')
                    .or(/^-?\d+$/)
                    .pipe((data) => BigInt(data))
                    .narrow(
                      (data, ctx) =>
                        (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                        ctx.mustBe('an int64'),
                    )
                    .describe(
                      'Returns the inital NAV value of {Period Range} from the current date.',
                    ),
                }).describe('Returns the starting data for the current NAV details.'),
              })
                .describe('Returns the performance data for the given period value.')
                .allows(value),
          ),
        )
        .describe('Contains the relevant performance data for the specified accountId.')
        .allows(value),
  ),
)

export type DetailedContractInformation = typeof DetailedContractInformationSchema.infer

export const DisclaimerInfoSchema = type({
  'FC?': type('string').describe('Returns the Typecode for the given disclaimer.'),
  'DT?': type('string').describe('Returns the Disclaimer message.'),
})

export type DisclaimerInfo = typeof DisclaimerInfoSchema.infer

export const DynAccountSearchResponseSchema = type({
  'matchedAccounts?': type(
    type({
      'accountId?': type('string').describe(
        'Returns a matching account ID that corresponds to the matching value.',
      ),
      'alias?': type('string').describe(
        'Returns the corresponding alias or alternative name for the specific account ID. May be a duplicate of the accountId value in most cases.',
      ),
      'allocationId?': type('string').describe(
        'Returns the allocation identifier used internally for the account.',
      ),
    }),
  )
    .array()
    .describe('Contains a series of objects that pertain to the account information requested.'),
  'pattern?': type('string').describe('Displays the searchPattern used for the request.'),
})

export type DynAccountSearchResponse = typeof DynAccountSearchResponseSchema.infer

export const ErrorOnlyResponseSchema = type({ 'error?': type('string').describe('error reason') })

export type ErrorOnlyResponse = typeof ErrorOnlyResponseSchema.infer

export const ErrorResponse2Schema = type({
  'error?': type('string').describe('error reason'),
  'statusCode?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('mimic response status code'),
})

export type ErrorResponse2 = typeof ErrorResponse2Schema.infer

export const FailedTickleResponseSchema = type({
  'error?': type('string').describe('reason why tickle was accepted by not processed'),
})

export type FailedTickleResponse = typeof FailedTickleResponseSchema.infer

export const FeaturesSchema = type({
  'symbol?': type(
    type({
      'symbol?': type('string').describe('The requested symbol value.'),
      'conid?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Contract identifier for the specific symbol'),
      'underlyingConid?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe("Contract identifier for the future's underlying contract."),
      'expirationDate?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Expiration date of the specific future contract.'),
      'ltd?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Last trade date of the future contract.'),
      'shortFuturesCutOff?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Represents the final day for contract rollover for shorted futures.'),
      'longFuturesCutOff?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Represents the final day for contract rollover for long futures.'),
    }),
  )
    .array()
    .describe(
      'Displayed as the string of your symbol Contains a series of objects for each symbol that matches the requested.\n',
    ),
})

export type Features = typeof FeaturesSchema.infer

export const ForecastDetailsResponseSchema = type({
  'conid_yes?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Contract identifier of "yes" contract'),
  'conid_no?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Contract identifier of "no" contract'),
  'question?': type('string').describe('Contract question (i.e. "Will this happen on this date?")'),
  'side?': type('string').describe('"Y" or "N", yes or no contract.'),
  'strike_label?': type('string').describe('Strike label to display.'),
  'strike?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Contract strike.'),
  'exchange?': type('string').describe('Contract exchange.'),
  'expiration?': type('string').describe('Contract expiration date in YYYYMMDD format.'),
  'symbol?': type('string').describe('Contract symbol.'),
  'category?': type('string').describe(
    'The affiliated market category declared in /forecast/category/tree.',
  ),
  'logo_category?': type('string').describe('Logo category to use in logo service to get image.'),
  'measured_period?': type('string').describe('measured period'),
  'market_name?': type('string').describe("name of contract's market."),
  'underlying_conid?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Immediate underlier to contract (i.e. future conid for FOPs)'),
  'payout?': type('number').describe('Ratio of payout scaling.'),
})

export type ForecastDetailsResponse = typeof ForecastDetailsResponseSchema.infer

export const ForecastMarketResponseSchema = type({
  'market_name?': type('string').describe('Market contract identifier.'),
  'exchange?': type('string').describe(
    'Exchange that was passed in request or determined internally.',
  ),
  'symbol?': type('string').describe('Market symbol.'),
  'logo_category?': type('string').describe(
    'Logo category to use in logo service to retrieve image.',
  ),
  'exclude_historical_data?': type('boolean').describe(
    'Indicates whether UI should or should not display underlying chart.',
  ),
  'payout?': type('number').describe('Ratio of payout scaling.'),
  'contracts?': type(
    type({
      'conid?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Market contract identifier.'),
      'side?': type('string').describe('"Y" or "N" denoting a Yes or No contract.'),
      'expiration?': type('string').describe('Contract expiration date in YYYYMMDD format.'),
      'strike?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Contract strike price.'),
      'strike_label?': type('string').describe('Strike label to display.'),
      'expiry_label?': type('string').describe('Label UI to show for the expiration tabs.'),
      'underlying_conid?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Immediate underlier to contract (i.e. future conid for FOPs).'),
      'time_specifier?': type('string').describe('Specified date of expiration.'),
    }),
  )
    .array()
    .describe('List of contracts matching the requested market.'),
})

export type ForecastMarketResponse = typeof ForecastMarketResponseSchema.infer

export const ForecastRulesResponseSchema = type({
  'asset_class?': type('string').describe('Product asset class.'),
  'description?': type('string').describe('Long product description.'),
  'market_name?': type('string').describe("Name of the contract's market."),
  'measured_period?': type('string').describe('Measured period of the contract.'),
  'threshold?': type('string').describe(
    'Either strike or strike label depending on contract type.',
  ),
  'source_agency?': type('string').describe("Name of the contract's source agency."),
  'data_and_resolution_link?': type('string').describe('Link to data from source agency.'),
  'last_trade_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('last trade time in epoch seconds.'),
  'product_code?': type('string').describe('Product code (symbol).'),
  'market_rules_link?': type('string').describe('Link to market rules document.'),
  'release_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Release time in epoch seconds.'),
  'payout_time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Payout time in epoch seconds.'),
  'payout?': type('string').describe('Formatted payout amount.'),
  'price_increment?': type('string').describe('Formatted price increment amount.'),
  'exchange_timezone?': type('string').describe('Exchange timezone.'),
})

export type ForecastRulesResponse = typeof ForecastRulesResponseSchema.infer

export const ForecastSchedulesResponseSchema = type({
  'timezone?': type('string').describe('Exchange timezone of event contract.'),
  'trading_schedules?': type(
    type({
      'day_of_week?': type('string').describe(
        'Provides the day of the week corresponding to the trading schedule.',
      ),
      'trading_times?': type(
        type({
          'open?': type('string').describe('The opening time for the given trading session.'),
          'close?': type('string').describe('The closing time for the given trading session.'),
        }),
      )
        .array()
        .describe(
          'List containing the opening times for the event contract. Multiple trading blocks may be returned if the contract has an intraday trading closure.',
        ),
    }),
  )
    .array()
    .describe('List containing trading objects for each date.'),
})

export type ForecastSchedulesResponse = typeof ForecastSchedulesResponseSchema.infer

export const FyiEnableDeviceOptionSchema = type({
  'deviceName?': 'string',
  'deviceId?': 'string',
  'uiName?': 'string',
  'enabled?': type('boolean').describe('enable or disable device'),
})

export type FyiEnableDeviceOption = typeof FyiEnableDeviceOptionSchema.infer

export const FyiSettingsSchema = type(
  type({
    'A?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe(
        'Returns ony if the subscription can be disabled/enabled manually. See /fyi/settings/{typecode} for how to enable/disable.\n',
      ),
    'FC?': type('string').describe('Fyi code for enabling or disabling the notification.'),
    'H?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Disclaimer if the notification was read.'),
    'FD?': type('string').describe('Returns a detailed description of the topic.'),
    'FN?': type('string').describe('Returns a human readable title for the notification.'),
  }),
).array()

export type FyiSettings = typeof FyiSettingsSchema.infer

export const FyiVTSchema = type({
  'V?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Returns 1 to state message was acknowledged.'),
  'T?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Returns the time in ms to complete the edit.'),
})

export type FyiVT = typeof FyiVTSchema.infer

export const GetInvestedAccountsSummarySchema = type({
  'accountList?': type(
    type({
      'account?': type('string').describe('Account identifier (account number)'),
      'accountModelNlv?': type('string').describe(
        'Net liquidation value for positions in the current model portfolio',
      ),
      'accountOtherModelsNlv?': type('string').describe(
        'Net liquidation value for positions in other model portfolios',
      ),
      'alias?': type('string').describe(
        'User-defined alias for the account (empty string if not set)',
      ),
      'baseCcyAccount?': type('string').describe(
        'Base currency for this account (ISO 4217 currency code)',
      ),
      'baseCcyAccountPrecision?': type('string').describe(
        'Precision for the account base currency (decimal places)',
      ),
      'exchangeRate?': type('number').describe(
        'Exchange rate from account base currency to master base currency',
      ),
      'cashInIndependentNlv?': type('string').describe(
        'Individual cash net liquidation value in base currency',
      ),
      'positionsInIndependentNlv?': type('string').describe(
        'Individual position net liquidation value in base currency',
      ),
      'nlv?': type('string').describe(
        'Total net liquidation value (cash + positions) in base currency',
      ),
    }),
  )
    .array()
    .describe('Array of account details with net liquidation values and currency information'),
  'baseCcyMaster?': type('string').describe(
    'Base currency for the master account (ISO 4217 currency code)',
  ),
  'baseCcyMasterPrecision?': type('string').describe(
    'Precision for the master account base currency (decimal places)',
  ),
  'model?': type('string').describe('Model portfolio identifier associated with this account list'),
  'reqID?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unique request identifier for tracking API calls'),
  'subscriptionStatus?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .to('0n | 1n')
    .describe('Market data subscription status (1 = active, 0 = inactive)'),
})

export type GetInvestedAccountsSummary = typeof GetInvestedAccountsSummarySchema.infer

export const IndividualPositionSchema = type({
  'acctId?': type('string').describe(
    'IB accountId of an account with a position in the requested conid.',
  ),
  'allExchanges?': type('string').describe(
    'Comma separated all exchanges on which the instrument trades.',
  ),
  'assetClass?': type('string').describe('Asset class of the requested instrument.'),
  'avgCost?': type('number').describe("The account's average cost for its position."),
  'avgPrice?': type('number').describe("The account's average price for its position."),
  'baseAvgCost?': type('number').describe("Average cost in the account's base currency."),
  'baseAvgPrice?': type('number').describe("Average price in the account's base currency."),
  'baseMktPrice?': type('number').describe(
    "Market price of instrument in the account's base currency.",
  ),
  'baseMktValue?': type('number').describe(
    "Market value of the position in the account's base currency.",
  ),
  'baseRealizedPnl?': type('number').describe(
    "Realized PnL for the instrument in the account's base currency.",
  ),
  'baseUnrealizedPnl?': type('number').describe(
    "Unrealized PnL for the instrument in the account's base currency.",
  ),
  'chineseName?': type('string').describe('Chinese name of the instrument.'),
  'conExchMap?': 'unknown[]',
  'conid?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('IB contract ID for the instrument.'),
  'contractDesc?': type('string').describe('Human-readable description of the instrument.'),
  'countryCode?': type('string').describe('Country in which the instrument is issued.'),
  'currency?': type('string').describe('Currency in which the instrument trades.'),
  'displayRule?': type({
    'displayRuleStep?': type(
      type({
        'decimalDigits?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of decimal digits to display.'),
        'lowerEdge?': type('number').describe(
          'Lower edge from which the display rule is effective.',
        ),
        'wholeDigits?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Number of integer digits to display.'),
      }).describe('A single display rule increment.'),
    )
      .array()
      .describe('Array containing objects corresponding to display rule increments.'),
    'magnification?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Magnifier applied to pricing, if applicable.'),
  }).describe(
    'Object defining minimum increments used in displaying market data for the instrument.',
  ),
  'exchs?': type(type({})).or('null'),
  'exerciseStyle?': type('string | null').describe('Style of exercise for options.'),
  'expiry?': type('string | null').describe('Expiration of instrument, if applicable.'),
  'fullName?': type('string').describe('Full display name of the instrument.'),
  'group?': type('string').describe('Industry sub-categorization of the instrument.'),
  'hasOptions?': type('boolean').describe(
    'Indicates whether instrument has options contracts available for trading at IB.',
  ),
  'incrementRules?': type(
    type({
      'increment?': type('number').describe('The pricing increment.'),
      'lowerEdge?': type('number').describe(
        'Lower edge from which the price increment rule is effective.',
      ),
    }).describe('Objects describing a single increment rule.'),
  )
    .array()
    .describe('Array containing increment rules used when pricing orders for the instrument.'),
  'isEventContract?': type('boolean').describe(
    'Indicates whether the instrument is an Event Contract.',
  ),
  'isUS?': type('boolean').describe('Indicates whether the instrument is issued in the US.'),
  'lastTradingDay?': type('string').describe(
    'Last day of trading in the instrument, if applicable. Formatted `YYYYMMDD`.',
  ),
  'listingExchange?': type('string').describe(
    'The exchange on which the instrument is listed, or the primary exchange recognized by IB for the instrument.',
  ),
  'mktPrice?': type('number').describe(
    "Current market price of the instrument, in the instrument's currency.",
  ),
  'mktValue?': type('number').describe(
    "Current market value of the account's position in the instrument, in the instrument's currency.",
  ),
  'model?': type('string').describe(
    'Name of the model portfolio in which the account is invested that contributes this position.',
  ),
  'multiplier?': type('number').describe("Instrument's multiplier, if applicable."),
  'name?': type('string').describe(
    'Formal name of the entity or asset to which the instrument relates.',
  ),
  'pageSize?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Maximum number of accounts that can be returned in a single request.'),
  'position?': type('number').describe('Size of position in units of instrument.'),
  'putOrCall?': type("'P' | 'C'").describe('The right of an options contract, if applicable.'),
  'realizedPnl?': type('number').describe(
    "Realized PnL for the instrument in the instrument's currency.",
  ),
  'sector?': type('string').describe('Industry sector categorization of the instrument.'),
  'sectorGroup?': type('string').describe('Industry sub-categorization of the instrument.'),
  'strike?': type('string').describe('Strike price, if applicable. Returned as string.'),
  'ticker?': type('string').describe('Symbol associated with the instrument.'),
  'time?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Time taken to retrieve position data in milliseconds.'),
  'type?': type('string').describe(
    'Description of instrument, used to differentiate classes, if applicable.',
  ),
  'undConid?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Contract ID of underlying instrument, if applicable.'),
  'unrealizedPnl?': type('number').describe('Unrealized PnL for the instrument in the account.'),
}).describe("A specific account's position in the requested conid.")

export type IndividualPosition = typeof IndividualPositionSchema.infer

export const IndividualPositionArraySchema = type(IndividualPositionSchema).array()

export type IndividualPositionArray = typeof IndividualPositionArraySchema.infer

export const SingleHistoricalBarBidAskSchema = type({
  'o?': type('number').describe(
    'Opening value of the bar. Indicates the time average bid during the bar.',
  ),
  'c?': type('number').describe(
    'Closing value of the bar. Indicates the time average ask during the bar.',
  ),
  'h?': type('number').describe(
    'High value of the bar. Indicates the highest ask price during the bar.',
  ),
  'l?': type('number').describe(
    'Low value of the bar. Indicates the lowest bid price during the bar.',
  ),
  'v?': type('number').describe('Volume value of the bar. Always returns 0.'),
  't?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of the start (chronologically earlier) of the bar.'),
}).describe('Object containing Bid and Ask data for a single OHLC bar.')

export type SingleHistoricalBarBidAsk = typeof SingleHistoricalBarBidAskSchema.infer

export const IserverHistoryBidAskResponseSchema = type({
  'serverId?': type('string').describe('Internal use. Identifier of the request.'),
  'symbol?': type('string').describe('Symbol of the request instrument.'),
  'text?': type('string').describe('Description or company name of the instrument.'),
  'priceFactor?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Internal use. Used to scale Client Portal chart Y-axis.'),
  'startTime?': type('string').describe(
    'UTC date and time of the start (chronologically earlier) of the complete period in format YYYYMMDD-hh:mm:ss.',
  ),
  'high?': type('string').describe(
    "Internal use. Delivers highest price value in total interval. Used for chart scaling. A string constructed as 'highestPrice*priceFactor/totalVolume*volumeFactor/minutesFromStartTime'.",
  ),
  'low?': type('string').describe(
    "Internal use. Delivers lowest price value in total interval. Used for chart scaling. A string constructed as 'lowestPrice*priceFactor/totalVolume*volumeFactor/minutesFromStartTime'.",
  ),
  'timePeriod?': type('string').describe('The client-specified period value.'),
  'barLength?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The client-specified bar width, represented in seconds.'),
  'mdAvailability?': type('string').describe(
    'A three-character string reflecting the nature of available data. R = Realtime, D = Delayed, Z = Frozen, Y = Frozen Delayed, N = Not Subscribed. P = Snapshot, p = Consolidated. B = Top of book.',
  ),
  'outsideRth?': type('boolean').describe(
    'Indicates whether data from outside regular trading hours is included in the response.',
  ),
  'tradingDayDuration?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe("Length of instrument's trading day in seconds."),
  'volumeFactor?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Internal use. Used to scale volume histograms.'),
  'priceDisplayRule?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Internal use. Governs application of pricing display rule.'),
  'priceDisplayValue?': type('string').describe(
    'Internal use. Governs rendering of displayed pricing.',
  ),
  'chartPanStartTime?': type('string').describe(
    'Internal use. UTC datetime string used to center Client Portal charts. Format YYYYMMDD-hh:mm:ss.',
  ),
  'direction?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .to('-1n')
    .describe(
      'Indicates how the period is applied in relation to the startTime. Value will always be -1, indicating that the period extends from the startTime forward into the future.',
    ),
  'negativeCapable?': type('boolean').describe(
    'Indicates whether instrument is capable of negative pricing.',
  ),
  'messageVersion?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Internal use. Reflects the version of the response schema used.'),
  'travelTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Internal time in flight to serve the request.'),
  'data?': type(SingleHistoricalBarBidAskSchema)
    .array()
    .describe('Array containing OHLC bars for the requested period.'),
  'points?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Count of the number of bars returned in the data array.'),
  'mktDataDelay?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of milliseconds taken to satisfy this historical data request.'),
}).describe('Object containing the requested historical data and related metadata.')

export type IserverHistoryBidAskResponse = typeof IserverHistoryBidAskResponseSchema.infer

export const SingleHistoricalBarLastSchema = type({
  'o?': type('number').describe(
    'Opening value of the bar. Indicates first traded price of the bar.',
  ),
  'c?': type('number').describe(
    'Closing value of the bar. Indicates the final traded price of the bar.',
  ),
  'h?': type('number').describe(
    'High value of the bar. Indicates the highest traded price of the bar.',
  ),
  'l?': type('number').describe(
    'Low value of the bar. Indicates the lowest traded price of the bar.',
  ),
  'v?': type('number').describe('Volume value of the bar, returned only for "Last" barType.'),
  't?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of the start (chronologically earlier) of the bar.'),
}).describe('Object containing Last or Trades data for a single OHLC bar.')

export type SingleHistoricalBarLast = typeof SingleHistoricalBarLastSchema.infer

export const IserverHistoryLastResponseSchema = type({
  'serverId?': type('string').describe('Internal use. Identifier of the request.'),
  'symbol?': type('string').describe('Symbol of the request instrument.'),
  'text?': type('string').describe('Description or company name of the instrument.'),
  'priceFactor?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Internal use. Used to scale Client Portal chart Y-axis.'),
  'startTime?': type('string').describe(
    'UTC date and time of the start (chronologically earlier) of the complete period in format YYYYMMDD-hh:mm:ss.',
  ),
  'high?': type('string').describe(
    "Internal use. Delivers highest price value in total interval. Used for chart scaling. A string constructed as 'highestPrice*priceFactor/totalVolume*volumeFactor/minutesFromStartTime'.",
  ),
  'low?': type('string').describe(
    "Internal use. Delivers lowest price value in total interval. Used for chart scaling. A string constructed as 'lowestPrice*priceFactor/totalVolume*volumeFactor/minutesFromStartTime'.",
  ),
  'timePeriod?': type('string').describe('The client-specified period value.'),
  'barLength?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The client-specified bar width, represented in seconds.'),
  'mdAvailability?': type('string').describe(
    'A three-character string reflecting the nature of available data. R = Realtime, D = Delayed, Z = Frozen, Y = Frozen Delayed, N = Not Subscribed. P = Snapshot, p = Consolidated. B = Top of book.',
  ),
  'outsideRth?': type('boolean').describe(
    'Indicates whether data from outside regular trading hours is included in the response.',
  ),
  'tradingDayDuration?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe("Length of instrument's trading day in seconds."),
  'volumeFactor?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Internal use. Used to scale volume histograms.'),
  'priceDisplayRule?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Internal use. Governs application of pricing display rule.'),
  'priceDisplayValue?': type('string').describe(
    'Internal use. Governs rendering of displayed pricing.',
  ),
  'chartPanStartTime?': type('string').describe(
    'Internal use. UTC datetime string used to center Client Portal charts. Format YYYYMMDD-hh:mm:ss.',
  ),
  'direction?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .to('-1n')
    .describe(
      'Indicates how the period is applied in relation to the startTime. Value will always be -1, indicating that the period extends from the startTime forward into the future.',
    ),
  'negativeCapable?': type('boolean').describe(
    'Indicates whether instrument is capable of negative pricing.',
  ),
  'messageVersion?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Internal use. Reflects the version of the response schema used.'),
  'travelTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Internal time in flight to serve the request.'),
  'data?': type(SingleHistoricalBarLastSchema)
    .array()
    .describe('Array containing OHLC bars for the requested period.'),
  'points?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Count of the number of bars returned in the data array.'),
  'mktDataDelay?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of milliseconds taken to satisfy this historical data request.'),
}).describe('Object containing the requested historical data and related metadata.')

export type IserverHistoryLastResponse = typeof IserverHistoryLastResponseSchema.infer

export const SingleHistoricalBarMidpointSchema = type({
  'o?': type('number').describe(
    'Opening value of the bar. Indicates the starting midpoint price traded price during the bar.',
  ),
  'c?': type('number').describe(
    'Closing value of the bar. Indicates the last midpoint price traded price during the bar.',
  ),
  'h?': type('number').describe(
    'High value of the bar. Indicates the highest midpoint price traded price during the bar.',
  ),
  'l?': type('number').describe(
    'Low value of the bar. Indicates the lowest midpoint price traded price during the bar.',
  ),
  'v?': type('number').describe('Volume value of the bar. Always returns 0.'),
  't?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp of the start (chronologically earlier) of the bar.'),
}).describe('Object containing Midpoint data for a single OHLC bar.')

export type SingleHistoricalBarMidpoint = typeof SingleHistoricalBarMidpointSchema.infer

export const IserverHistoryMidpointResponseSchema = type({
  'serverId?': type('string').describe('Internal use. Identifier of the request.'),
  'symbol?': type('string').describe('Symbol of the request instrument.'),
  'text?': type('string').describe('Description or company name of the instrument.'),
  'priceFactor?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Internal use. Used to scale Client Portal chart Y-axis.'),
  'startTime?': type('string').describe(
    'UTC date and time of the start (chronologically earlier) of the complete period in format YYYYMMDD-hh:mm:ss.',
  ),
  'high?': type('string').describe(
    "Internal use. Delivers highest price value in total interval. Used for chart scaling. A string constructed as 'highestPrice*priceFactor/totalVolume*volumeFactor/minutesFromStartTime'.",
  ),
  'low?': type('string').describe(
    "Internal use. Delivers lowest price value in total interval. Used for chart scaling. A string constructed as 'lowestPrice*priceFactor/totalVolume*volumeFactor/minutesFromStartTime'.",
  ),
  'timePeriod?': type('string').describe('The client-specified period value.'),
  'barLength?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The client-specified bar width, represented in seconds.'),
  'mdAvailability?': type('string').describe(
    'A three-character string reflecting the nature of available data. R = Realtime, D = Delayed, Z = Frozen, Y = Frozen Delayed, N = Not Subscribed. P = Snapshot, p = Consolidated. B = Top of book.',
  ),
  'outsideRth?': type('boolean').describe(
    'Indicates whether data from outside regular trading hours is included in the response.',
  ),
  'tradingDayDuration?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe("Length of instrument's trading day in seconds."),
  'volumeFactor?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Internal use. Used to scale volume histograms.'),
  'priceDisplayRule?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Internal use. Governs application of pricing display rule.'),
  'priceDisplayValue?': type('string').describe(
    'Internal use. Governs rendering of displayed pricing.',
  ),
  'chartPanStartTime?': type('string').describe(
    'Internal use. UTC datetime string used to center Client Portal charts. Format YYYYMMDD-hh:mm:ss.',
  ),
  'direction?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .to('-1n')
    .describe(
      'Indicates how the period is applied in relation to the startTime. Value will always be -1, indicating that the period extends from the startTime forward into the future.',
    ),
  'negativeCapable?': type('boolean').describe(
    'Indicates whether instrument is capable of negative pricing.',
  ),
  'messageVersion?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Internal use. Reflects the version of the response schema used.'),
  'travelTime?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Internal time in flight to serve the request.'),
  'data?': type(SingleHistoricalBarMidpointSchema)
    .array()
    .describe('Array containing OHLC bars for the requested period.'),
  'points?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Count of the number of bars returned in the data array.'),
  'mktDataDelay?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Number of milliseconds taken to satisfy this historical data request.'),
}).describe('Object containing the requested historical data and related metadata.')

export type IserverHistoryMidpointResponse = typeof IserverHistoryMidpointResponseSchema.infer

export const IserverScannerParamsSchema = type({
  'scan_type_list?': type(
    type({
      'display_name?': type('string').describe('Human readable name for the scanner "type"'),
      'code?': type('string').describe('Value used for the market scanner request.'),
      'instruments?': type('unknown[]').describe(
        'Returns all instruments the scanner type can be used with.',
      ),
    }),
  )
    .array()
    .describe('Contains all values used as the scanner "type" in the request.'),
  'instrument_list?': type(
    type({
      'display_name?': type('string').describe(
        'Human readable representation of the instrument type.',
      ),
      'type?': type('string').describe('Value used for the market scanner request.'),
      'filters?': type('unknown[]').describe(
        'Returns an array of all filters uniquely avaliable to that instrument type.',
      ),
    }),
  )
    .array()
    .describe('Contains all values relevant to the scanner "instrument" request field.'),
  'filter_list?': type(
    type({
      'group?': type('string').describe(
        'Returns the group of filters the request is affiliated with.',
      ),
      'display_name?': type('string').describe(
        'Returns the human-readable identifier for the filter.',
      ),
      'code?': type('string').describe('Value used for the market scanner request.'),
      'type?': type('string').describe(
        'Returns the type of value to be used in the request. This can indicate a range based value, or if it should be a single value.',
      ),
      'combo_values?': type(type({ 'default?': 'boolean', 'vendor?': type({}) }))
        .array()
        .describe('combo values when type equals to combo'),
    }),
  ).array(),
  'location_tree?': type(
    type({
      'display_name?': type('string').describe(
        'Returns the overarching instrument type to designate the location.',
      ),
      'type?': type('string').describe(
        'Returns the code value of the market scanner instrument type value.',
      ),
      'locations?': type(
        type({
          'display_name?': type('string').describe(
            "Returns the human-readable value of the market scanner's location value.",
          ),
          'type?': type('string').describe(
            'Returns the code value of the market scanner location value.',
          ),
          'locations?': type(type({ 'display_name?': 'string', 'type?': 'string' })).array(),
        }),
      ).array(),
    }),
  )
    .array()
    .describe('Contains all values relevant to the location field of the market scanner request.'),
})

export type IserverScannerParams = typeof IserverScannerParamsSchema.infer

export const IserverScannerRunRequestSchema = type({
  'instrument?': type('string').describe(
    'Instrument type as the target of the market scanner request. Found in the "instrument_list" section of the /iserver/scanner/params response.',
  ),
  'type?': type('string').describe(
    'Scanner value the market scanner is sorted by. Based on the "scan_type_list" section of the /iserver/scanner/params response.',
  ),
  'location?': type('string').describe(
    'Location value the market scanner is searching through. Based on the "location_tree" section of the /iserver/scanner/params response.',
  ),
  'filter?': type(
    type({
      'code?': type('string').describe(
        'Code value of the filter. Based on the "code" value within the "filter_list" section of the /iserver/scanner/params response.',
      ),
      'value?': type(
        type(
          type('string').or(
            type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          ),
        ).or('boolean'),
      )
        .or('number')
        .describe('Value corresponding to the input for "code".'),
    }),
  )
    .array()
    .describe('Contains any additional filters that should apply to response.'),
})

export type IserverScannerRunRequest = typeof IserverScannerRunRequestSchema.infer

export const IserverScannerRunResponseSchema = type({
  'contracts?': type(
    type({
      'server_id?': type('string').describe(
        "Contract's index in relation to the market scanner type's sorting priority.",
      ),
      'column_name?': type('string').describe('Always returned for the first contract.'),
      'symbol?': type('string').describe("Returns the contract's ticker symbol."),
      'conidex?': type('string').describe('Returns the contract ID of the contract.'),
      'con_id?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Returns the contract ID of the contract.'),
      'available_chart_periods?': type('string').describe('Internal Use Only'),
      'company_name?': type('string').describe('Returns the company long name.'),
      'contract_description_1?': type('string').describe(
        'For derivatives like Futures, the local symbol of the contract will be returned.',
      ),
      'listing_exchange?': type('string').describe(
        'Returns the primary listing exchange of the contract.',
      ),
      'sec_type?': type('string').describe('Returns the security type of the contract.'),
    }),
  )
    .array()
    .describe('Contains contracts related to the market scanner request.'),
  'scan_data_column_name?': type('string').describe('Internal Use Only'),
})

export type IserverScannerRunResponse = typeof IserverScannerRunResponseSchema.infer

export const IserverSnapshotSchema = type('unknown[]').describe(
  'Returns an object for each conId requested.',
)

export type IserverSnapshot = typeof IserverSnapshotSchema.infer

export const LedgerSchema = type({
  '[string]': type({
    'acctcode?': type('string').describe('The Account ID of the requested account.'),
    'cashbalance?': type('number').describe("The given account's cash balance in this currency."),
    'cashbalancefxsegment?': type('number').describe(
      "The given account's cash balance in its dedicated forex segment in this currency, if applicable.",
    ),
    'commoditymarketvalue?': type('number').describe(
      "Market value of the given account's commodity positions in this currency.",
    ),
    'corporatebondsmarketvalue?': type('number').describe(
      "Market value of the given account's corporate bond positions in this currency.",
    ),
    'currency?': type('string').describe(
      "Three-letter name of the currency reflected by this object, or 'BASE' for the account's base currency.",
    ),
    'dividends?': type('number').describe(
      "The given account's receivable (not yet disbursed) dividend balance in this currency.",
    ),
    'exchangerate?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe("Exchange rate of this currency relative to the account's base currency."),
    'funds?': type('number').describe(
      "The value of the given account's mutual fund holdings in this currency.",
    ),
    'futuremarketvalue?': type('number').describe(
      "Market value of the given account's futures positions in this currency.",
    ),
    'futureoptionmarketvalue?': type('number').describe(
      "Market value of the given account's futures options positions in this currency.",
    ),
    'futuresonlypnl?': type('number').describe(
      "PnL of the given account's futures positions in this currency.",
    ),
    'interest?': type('number').describe(
      "The given account's receivable interest balance in this currency.",
    ),
    'issueroptionsmarketvalue?': type('number').describe(
      "Market value of the given account's issuer options positions in this currency.",
    ),
    'key?': type("'LedgerList'").describe(
      "Identifies the nature of data. Always takes values 'LedgerList'.",
    ),
    'moneyfunds?': type('number').describe(
      "The value of the given account's money market fund holdings in this currency.",
    ),
    'netliquidationvalue?': type('number').describe(
      "The given account's net liquidation value of positions in this currency.",
    ),
    'realizedpnl?': type('number').describe(
      "The given account's realized PnL for positions in this currency.",
    ),
    'secondkey?': type('string').describe(
      "Additional identifier of the currency reflected in this object. Always matches 'currency' field.",
    ),
    'sessionid?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'settledcash?': type('number').describe(
      "The given account's settled cash balance in this currency.",
    ),
    'severity?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'stockmarketvalue?': type('number').describe(
      "Market value of the given account's stock positions in this currency.",
    ),
    'stockoptionmarketvalue?': type('number').describe(
      "Market value of the given account's stock options positions in this currency.",
    ),
    'tbillsmarketvalue?': type('number').describe(
      "Market value of the given account's treasury bill positions in this currency.",
    ),
    'tbondsmarketvalue?': type('number').describe(
      "Market value of the given account's treasury bond positions in this currency.",
    ),
    'timestamp?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Timestamp of retrievable of this account ledger data.'),
    'unrealizedpnl?': type('number').describe(
      "The given account's unrealied PnL for positions in this currency.",
    ),
    'warrantsmarketvalue?': type('number').describe(
      "Market value of the given account's warrant positions in this currency.",
    ),
  }).describe(
    "Object describing the account's balances in its base currency, by asset class and account segments. Will be duplicated by another object in response bearing the currency's name.",
  ),
}).describe("Contains objects reflecting all currencies in which the account's positions trade.")

export type Ledger = typeof LedgerSchema.infer

export const LiveOrdersResponseSchema = type({
  'orders?': type(
    type({
      'account?': type('string').describe('IB account ID to which the order was placed.'),
      'acct?': type('string').describe('IB account ID to which the order was placed.'),
      'avgPrice?': type('string').describe('Average price of fills against the order, if any.'),
      'bgColor?': type('string').describe("Internal use. IB's UI background color in hex."),
      'cashCcy?': type('string').describe(
        "Currency of the order ticket's Cash Quantity, if applicable.",
      ),
      'companyName?': type('string').describe(
        'Name of business associated with instrument, or otherwise description of instrument.',
      ),
      'conid?': type('string').describe("Contract ID of the order's instrument."),
      'conidex?': type('string').describe(
        'Contract ID and routing destination in format 123456@EXCHANGE.',
      ),
      'description1?': type('string').describe(
        'Descriptive text, or additional details that specific the instrument.',
      ),
      'description2?': type('string').describe(
        'Only present for derivatives. Shows Expiry, Strike, Right, And Exchange information.',
      ),
      'exchange?': type('string').describe('Routing destination of the order ticket.'),
      'fgColor?': type('string').describe("Internal use. IB's UI foreground color in hex."),
      'filledQuantity?': type('string').describe('Quantity filled in units of the instrument.'),
      'isEventTrading?': type("'0' | '1'").describe(
        'Indicates whether the order ticket is an Event Trading order.',
      ),
      'lastExecutionTime?': type('string').describe(
        'Time of last execution against the order in format YYMMDDhhmmss.',
      ),
      'lastExecutionTime_r?': type('string').describe(
        'Unix timestamp of the last execution against the order.',
      ),
      'listingExchange?': type('string').describe('Exchange on which the instrument is listed.'),
      'orderDesc?': type('string').describe(
        'Human-readable shorthand rendering of the order ticket.',
      ),
      'orderId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('IB-assigned order identifier.'),
      'orderType?': type('string').describe('Order type of a working order ticket.'),
      'order_cancellation_by_system_reason?': type('string').describe(
        'Only present for Cancelled orders. Provides the reason for order to have been cancelled or rejected by the system.\n',
      ),
      'order_ccp_status?': type('string').describe('IB internal order status.'),
      'origOrderType?': type('string').describe('Order type of a filled order.'),
      'price?': type('string').describe('Price of the order, if applicable to the order type.'),
      'remainingQuantity?': type('string').describe(
        'Quantity remaining to be filled in units of the instrument.',
      ),
      'secType?': type('string').describe('Asset class of the instrument.'),
      'side?': type('string').describe('Side of the order.'),
      'sizeAndFills?': type('string').describe(
        'Human-readable shorthand rendering of the filled and total quantities of the order.',
      ),
      'status?': type(
        "'Inactive' | 'PendingSubmit' | 'PreSubmitted' | 'Submitted' | 'Filled' | 'PendingCancel' | 'Cancelled' | 'WarnState'",
      ).describe('Status of the order ticket.'),
      'supportsTaxOpt?': type("'0' | '1'").describe(
        "Indicates whether the order is supported by IB's Tax Optimization tool.",
      ),
      'taxOptimizerId?': type('string').describe(
        'Tax Optimizer id, identifies set of tax lots selected, for gains and losses management.',
      ),
      'ticker?': type('string').describe('Symbol or base product code of the instrument.'),
      'timeInForce?': type('string').describe('Time of force of the order.'),
      'totalCashSize?': type('string').describe('Total size of a cash quantity order.'),
      'totalSize?': type('string').describe("Total size of an order in the instrument's units."),
    }).describe('Object representing one order.'),
  )
    .array()
    .describe(
      'Array of orders that are currently working, or were filled/cancelled in the current brokerage session.',
    ),
  'snapshot?': type('boolean').describe('Whether the response is a snapshot.'),
})

export type LiveOrdersResponse = typeof LiveOrdersResponseSchema.infer

export const MdFieldsSchema = type('string').describe(
  "Market Data fields enumerating tick ids to their respective value. May provide a comma-separated series of fields. A maximum of 50 fields may be specified at one time.\n  * `31` - Last Price. The last price at which the contract traded. May contain one of the following prefixes: C - Previous day's closing price. H - Trading has halted.\n  * `55` - Symbol. \n  * `58` - Text. \n  * `70` - High. Current day high price\n  * `71` - Low. Current day low price\n  * `73` - Market Value. The current market value of your position in the security. Market Value is calculated with real time market data (even when not subscribed to market data).\n  * `74` - Avg Price. The average price of the position.\n  * `75` - Unrealized PnL. Unrealized profit or loss. Unrealized PnL is calculated with real time market data (even when not subscribed to market data).\n  * `76` - Formatted position. \n  * `77` - Formatted Unrealized PnL. \n  * `78` - Daily PnL. Your profit or loss of the day since prior close. Daily PnL is calculated with real time market data (even when not subscribed to market data).\n  * `79` - Realized PnL. Realized profit or loss. Realized PnL is calculated with real time market data (even when not subscribed to market data).\n  * `80` - Unrealized PnL %. Unrealized profit or loss expressed in percentage.\n  * `82` - Change. The difference between the last price and the close on the previous trading day\n  * `83` - Change %. The difference between the last price and the close on the previous trading day in percentage.\n  * `84` - Bid Price. The highest-priced bid on the contract.\n  * `85` - Ask Size. The number of contracts or shares offered at the ask price. For US stocks\n  * `86` - Ask Price. The lowest-priced offer on the contract.\n  * `87` - Volume. Volume for the day\n  * `88` - Bid Size. The number of contracts or shares bid for at the bid price. For US stocks\n  * `201` - Right. Declares the Right of the Option, Call or Put.\n  * `6004` - Exchange. \n  * `6008` - Conid. Contract identifier from IBKR's database.\n  * `6070` - SecType. The asset class of the instrument.\n  * `6072` - Months. \n  * `6073` - Regular Expiry. \n  * `6119` - Marker for market data delivery method (similar to request id). \n  * `6457` - Underlying Conid. Use /trsrv/secdef to get more information about the security. \n  * `6508` - Service Params.. \n  * `6509` - Market Data Availability. The field may contain three chars. First char defines: R = RealTime, D = Delayed, Z = Frozen, Y = Frozen Delayed, N = Not Subscribed, i - incomplete, v - VDR Exempt (Vendor Display Rule 603c). Second char defines: P = Snapshot, p = Consolidated. Third char defines: B = Book. RealTime Data is relayed back in real time without delay, market data subscription(s) are required. Delayed - Data is relayed back 15-20 min delayed. Frozen - Last recorded data at market close.  relayed back in real time. Frozen Delayed - Last recorded data at market close, relayed back delayed. Not Subscribed - User does not have the required market data subscription(s) to relay back either real time or delayed data. Snapshot - Snapshot request is available for contract. Consolidated - Market data is aggregated across multiple exchanges or venues. Book - Top of the book data is available for contract.\n  * `7051` - Company name. \n  * `7057` - Ask Exch. Displays the exchange(s) offering the SMART price. A=AMEX, C=CBOE, I=ISE, X=PHLX, N=PSE, B=BOX, Q=NASDAQOM, Z=BATS, W=CBOE2, T=NASDAQBX, M=MIAX, H=GEMINI, E=EDGX, J=MERCURY\n  * `7058` - Last Exch. Displays the exchange(s) offering the SMART price. A=AMEX, C=CBOE, I=ISE, X=PHLX, N=PSE, B=BOX, Q=NASDAQOM, Z=BATS, W=CBOE2, T=NASDAQBX, M=MIAX, H=GEMINI, E=EDGX, J=MERCURY\n  * `7059` - Last Size. The number of unites traded at the last price\n  * `7068` - Bid Exch. Displays the exchange(s) offering the SMART price. A=AMEX, C=CBOE, I=ISE, X=PHLX, N=PSE, B=BOX, Q=NASDAQOM, Z=BATS, W=CBOE2, T=NASDAQBX, M=MIAX, H=GEMINI, E=EDGX, J=MERCURY\n  * `7084` - Implied Vol./Hist. Vol %. The ratio of the implied volatility over the historical volatility, expressed as a percentage.\n  * `7085` - Total Put option open interest divided by the Call option open interest for the trading day. May only be used on underlyings.\n  * `7086` - Put/Call Volume. Put option volume/call option volume for the trading day.\n  * `7087` - Hist. Vol. %. 30-day real-time historical volatility.\n  * `7088` - Hist. Vol. Close %. Shows the historical volatility based on previous close price.\n  * `7089` - Opt. Volume. Option Volume\n  * `7094` - Conid + Exchange.\n  * `7184` - canBeTraded. If contract is a trade-able instrument. Returns 1(true) or 0(false).\n  * `7219` - Contract Description.\n  * `7220` - Contract Description.\n  * `7221` - Listing Exchange.\n  * `7280` - Industry. Displays the type of industry under which the underlying company can be categorized.\n  * `7281` - Category. Displays a more detailed level of description within the industry under which the underlying company can be categorized.\n  * `7282` - Average Volume. The average daily trading volume over 90 days.\n  * `7283` - Option Implied Vol. %. A prediction of how volatile an underlying will be in the future.At the market volatility estimated for a maturity thirty calendar days forward of the current trading day, and based on option prices from two consecutive expiration months. To query the Implied Vol. % of a specific strike refer to field 7633.\n  * `7284` - Historical volatility %. Deprecated\n  * `7285` - Put/Call Ratio.\n  * `7292` - Cost Basis. Your current position in this security multiplied by the average price and multiplier.        \n  * `7293` - 52 Week High. The highest price for the past 52 weeks.\n  * `7294` - 52 Week Low. The lowest price for the past 52 weeks.\n  * `7295` - Open. Today's opening price.\n  * `7296` - Close. Today's closing price.\n  * `7308` - Delta. The ratio of the change in the price of the option to the corresponding change in the price of the underlying.\n  * `7309` - Gamma. The rate of change for the delta with respect to the underlying asset's price.\n  * `7310` - Theta. A measure of the rate of decline the value of an option due to the passage of time.\n  * `7311` - Vega. The amount that the price of an option changes compared to a 1% change in the volatility.\n  * `7607` - Opt. Volume Change %. Today's option volume as a percentage of the average option volume.\n  * `7633` - Implied Vol. %. The implied volatility for the specific strike of the option in percentage. To query the Option Implied Vol. % from the underlying refer to field 7283.\n  * `7635` - Mark. The mark price is\n  * `7636` - Shortable Shares. Number of shares available for shorting.\n  * `7637` - Fee Rate. Interest rate charged on borrowed shares.\n  * `7638` - Option Open Interest. Available for Underlyings and Derivatives.\n  * `7639` - % of Mark Value. Displays the market value of the contract as a percentage of the total market value of the account. Mark Value is calculated with real time market data (even when not subscribed to market data).\n  * `7644` - Shortable. Describes the level of difficulty with which the security can be sold short.       \n  * `7671` - Dividends. This value is the total of the expected dividend payments over the next twelve months per share.\n  * `7672` - Dividends TTM. This value is the total of the expected dividend payments over the last twelve months per share.\n  * `7674` - EMA(200). Exponential moving average (N=200).\n  * `7675` - EMA(100). Exponential moving average (N=100).\n  * `7676` - EMA(50). Exponential moving average (N=50).\n  * `7677` - EMA(20). Exponential moving average (N=20).\n  * `7678` - Price/EMA(200). Price to Exponential moving average (N=200) ratio -1\n  * `7679` - Price/EMA(100). Price to Exponential moving average (N=100) ratio -1\n  * `7724` - Price/EMA(50). Price to Exponential moving average (N=50) ratio -1\n  * `7681` - Price/EMA(20). Price to Exponential moving average (N=20) ratio -1\n  * `7682` - Change Since Open. The difference between the last price and the open price.\n  * `7683` - Upcoming Event. Shows the next major company event. Requires Wall Street Horizon subscription.\n  * `7684` - Upcoming Event Date. The date of the next major company event. Requires Wall Street Horizon subscription. \n  * `7685` - Upcoming Analyst Meeting. The date and time of the next scheduled analyst meeting. Requires Wall Street Horizon subscription.\n  * `7686` - Upcoming Earnings. The date and time of the next scheduled earnings/earnings call event. Requires Wall Street Horizon subscription.\n  * `7687` - Upcoming Misc Event. The date and time of the next shareholder meeting\n  * `7688` - Recent Analyst Meeting. The date and time of the most recent analyst meeting. Requires Wall Street Horizon subscription.\n  * `7689` - Recent Earnings. The date and time of the most recent earnings/earning call event. Requires Wall Street Horizon subscription.\n  * `7690` - Recent Misc Event. The date and time of the most recent shareholder meeting\n  * `7694` - Probability of Max Return. Customer implied probability of maximum potential gain.\n  * `7695` - Break Even. Break even points\n  * `7696` - SPX Delta. Beta Weighted Delta is calculated using the formula; Delta x dollar adjusted beta\n  * `7697` - Futures Open Interest. Total number of outstanding futures contracts\n  * `7698` - Last Yield. Implied yield of the bond if it is purchased at the current last price. Last yield is calculated using the Last price on all possible call dates. It is assumed that prepayment occurs if the bond has call or put provisions and the issuer can offer a lower coupon rate based on current market rates. The yield to worst will be the lowest of the yield to maturity or yield to call (if the bond has prepayment provisions). Yield to worse may be the same as yield to maturity but never higher.\n  * `7699` - Bid Yield. Implied yield of the bond if it is purchased at the current bid price. Bid yield is calculated using the Ask on all possible call dates. It is assumed that prepayment occurs if the bond has call or put provisions and the issuer can offer a lower coupon rate based on current market rates. The yield to worst will be the lowest of the yield to maturity or yield to call (if the bond has prepayment provisions). Yield to worse may be the same as yield to maturity but never higher.\n  * `7700` - Probability of Max Return. Customer implied probability of maximum potential gain.\n  * `7702` - Probability of Max Loss. Customer implied probability of maximum potential loss.\n  * `7703` - Profit Probability. Customer implied probability of any gain.\n  * `7704` - Organization Type.\n  * `7705` - Debt Class.\n  * `7706` - Ratings. Ratings issued for bond contract.\n  * `7707` - Bond State Code.\n  * `7708` - Bond Type.\n  * `7714` - Last Trading Date.\n  * `7715` - Issue Date.\n  * `7720` - Ask Yield. Implied yield of the bond if it is purchased at the current offer. Ask yield is calculated using the Bid on all possible call dates. It is assumed that prepayment occurs if the bond has call or put provisions and the issuer can offer a lower coupon rate based on current market rates. The yield to worst will be the lowest of the yield to maturity or yield to call (if the bond has prepayment provisions). Yield to worse may be the same as yield to maturity but never higher.\n  * `7741` - Prior Close. Yesterday's closing price\n  * `7762` - Volume Long. High precision volume for the day. For formatted volume refer to field 87.\n  * `7768` - hasTradingPermissions. if user has trading permissions for specified contract. Returns 1(true) or 0(false).\n  * `7899` - Stock Type. Determines the stock type. Includes: Common, CORP, ADR, ETF, ETN, EFN, REIT, CEF, ETMF.\n  * `7920` - Daily PnL Raw. Your profit or loss of the day since prior close. Daily PnL is calculated with real-time market data (even when not subscribed to market data).\n  * `7921` - Cost Basis Raw. Your current position in this security multiplied by the average price and and multiplier.\n  * `7943` - Rebate Rate. Fed funds or other currency-relevant Benchmark rate minus the interest rate charged on borrowed shares.\n",
)

export type MdFields = typeof MdFieldsSchema.infer

export const ModelListResponseSchema = type({
  'baseCcy?': type('string').describe('Base currency of the established model.'),
  'masterAccount?': type('string').describe('Advisor account responsible for the model.'),
  'models?': type(
    type({
      'bootstrapped?': type('boolean').describe(
        'Used internally for client portal designation. Should be ignored.',
      ),
      'customIndex?': type('boolean').describe(
        'Used internally for client portal. Should be ignored.',
      ),
      'desc?': type('string').describe(
        'Personal description of model to read in IBKR GUI elements.',
      ),
      'isStatic?': type('boolean').describe(
        'Determine if investing and rebalancing should be handled statically or dynamically. * `true` - Static models will always use the original targets. * `false` - Dynamic models will adjust allocation in response to market movements.\n',
      ),
      'mismatch?': type('boolean').describe(
        'Notes if the Actual allocation has become misalligned with the Target.',
      ),
      'model?': type('string').describe('Name of the model.'),
      'nlv?': type('number').describe('Market value of the model.'),
      'numAccounts?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Lists the number of accounts held within the model.'),
    }),
  )
    .array()
    .describe('List of all models held under the masterAccount.'),
  'reqID?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Request identifier to uniquely track a request.'),
  'subscriptionStatus?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Describes if the model is in polling mode.'),
})

export type ModelListResponse = typeof ModelListResponseSchema.infer

export const ModelPositionResponseSchema = type({
  'cash?': type(
    type({
      'actual?': type('number').describe('Actual percent of the model held in the postion.'),
      'ccy?': type('string').describe('Currency symbol.'),
      'exchangeRate?': type('number').describe(
        'Exchange rate of the account base currency to the model base currency.',
      ),
      'instrumentImbalance?': type('number').describe(
        'Describes the percentage of imbalance of the actual allocation from the model.',
      ),
      'mv?': type('number').describe('Market value of the position.'),
      'target?': type('number').describe('Target percentage of the model to hold in the position.'),
    }),
  )
    .array()
    .describe('An object representing each currency held in the model.'),
  'mismatched?': type('boolean').describe(
    'Notes if the Actual allocation has become misalligned with the Target.',
  ),
  'model?': type('string').describe('Name of the model.'),
  'nlv?': type('number').describe('Market value of the model.'),
  'positionList?': type(
    type({
      'actual?': type('number').describe('Actual percent of the model held in the postion.'),
      'actualRangeMax?': type('number').describe('Maximum accepted tolerance above the target.'),
      'actualRangeMin?': type('number').describe('Minimum accepted tolerance below the target.'),
      'ccy?': type('string').describe('Currency symbol.'),
      'conid?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Contract identifier for the instrument.'),
      'dlv?': type('number').describe('Displayed liquidation value.'),
      'exchangeRate?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Used internally for client portal. Should be ignored.'),
      'flags?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Used internally for client portal. Should be ignored.'),
      'instrumentImbalance?': type('number').describe(
        'Describes the percentage of imbalance of the actual allocation from the model.',
      ),
      'instrument?': type('string').describe('Symbol of the position.'),
      'mismatchType?': type('number').describe(
        'Used internally for client portal. Should be ignored.',
      ),
      'mv?': type('number').describe('Market Value.'),
      'position?': type('number').describe('The total size of the position held in the model.'),
      'target?': type('number').describe(
        'The desired allocation percentage of the position in the model.',
      ),
    }),
  )
    .array()
    .describe('List of object containing each equity in the model.'),
  'positionTs?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Epoch timestamp when the position was retrieved.'),
  'reqID?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Request identifier to uniquely track a request.'),
  'stkOnly?': type('boolean').describe('Describes if the model contains only stocks.'),
  'subscriptionStatus?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Describes if the model is in polling mode.'),
  'totalDlv?': type('number').describe('Diplayed total liquidation value of the model.'),
  'totalMv?': type('number').describe('Market value of the entire position.'),
})

export type ModelPositionResponse = typeof ModelPositionResponseSchema.infer

export const ModelPresetsResponseSchema = type({
  'avoidNegativeCashInIndependent?': type('boolean').describe(
    'Avoid negative offsetting cash in Independent',
  ),
  'closeDivestIndependentPosition?': type('boolean').describe(
    'Close out the full position while divesting.',
  ),
  'fullyInvestExistingLongPositions?': type('boolean').describe(
    'Use the maximum avialble funds to increase long positions.',
  ),
  'keepModelOpen?': type('boolean').describe('Keep model open for fully divested accounts.'),
  'preferCrossWithIndependent?': type('boolean').describe(
    'Transfer positions to Independent instead of liquidating.',
  ),
  'preferTransferFromIndependent?': type('boolean').describe(
    'Transfer positions from Independent structure when possible.',
  ),
  'reqID?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Request identifier to uniquely track a request.'),
  'roundAllocationQuantityToExchangeBoardLot?': type('boolean').describe(
    'Determine if allocation quantities should be handled by lot size.',
  ),
  'subscriptionStatus?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Describes if the model is in polling mode.'),
  'useNonBaseCcy?': type('boolean').describe('Use non-base balances when available.'),
  'useToleranceRange?': type('boolean').describe(
    'Designate of tolerance ranges should be used for rebalancing.',
  ),
})

export type ModelPresetsResponse = typeof ModelPresetsResponseSchema.infer

export const ModelSummaryResponseSchema = type({
  'bootstrapped?': type('boolean').describe(
    'Used internally for client portal designation. Should be ignored.',
  ),
  'customIndex?': type('boolean').describe('Used internally for client portal. Should be ignored.'),
  'desc?': type('string').describe('Personal description of model to read in IBKR GUI elements.'),
  'isStatic?': type('boolean').describe(
    'Determine if investing and rebalancing should be handled statically or dynamically. * `true` - Static models will always use the original targets. * `false` - Dynamic models will adjust allocation in response to market movements.\n',
  ),
  'mismatch?': type('boolean').describe(
    'Notes if the Actual allocation has become misalligned with the Target.',
  ),
  'model?': type('string').describe('Name of the model.'),
  'nlv?': type('number').describe('Net Liquidation of the model.'),
  'numAccounts?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Lists the number of accounts held within the model.'),
  'reqID?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Request identifier to uniquely track a request.'),
  'subscriptionStatus?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Describes if the model is in polling mode.'),
})

export type ModelSummaryResponse = typeof ModelSummaryResponseSchema.infer

export const NotificationReadAcknowledgeSchema = type({
  'V?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Returns 1 to state message was acknowledged.'),
  'T?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Returns the time in ms to complete the edit.'),
  'P?': type({
    'R?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Returns if the message was read (1) or unread (0).'),
    'ID?': type('string').describe('Returns the ID for the notification.'),
  }).describe('Returns details about the notification read status.'),
})

export type NotificationReadAcknowledge = typeof NotificationReadAcknowledgeSchema.infer

export const NotificationsSchema = type(
  type({
    'R?': type('string').describe(
      'Return if the notification was read or not. Value Format: 0: Disabled; 1: Enabled.\n',
    ),
    'D?': type('string').describe('Notification date as an epoch string.'),
    'MS?': type('string').describe('Title of notification.'),
    'MD?': type('string').describe('Content of notification.'),
    'ID?': type('string').describe('Unique way to reference the notification.'),
    'HT?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('HT'),
    'FC?': type('string').describe(
      'FYI code, we can use it to find whether the disclaimer is accepted or not in settings',
    ),
  }),
).array()

export type Notifications = typeof NotificationsSchema.infer

export const OrderCancelSuccessSchema = type({
  'msg?': type("'Request was submitted'").describe(
    "Indicates success with value 'Request was submitted'",
  ),
  'order_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('IB order ID of the order ticket requested for cancellation.'),
  'conid?': type('string').describe("IB contract ID of the order ticket's instrument."),
  'account?': type('string | null').describe(
    'IB account to which the order was originally set to clear.',
  ),
}).describe(
  "Acknowledges IB's acceptance of the request to cancel the order. Does not report whether the cancellation can or will ultimately be enacted.",
)

export type OrderCancelSuccess = typeof OrderCancelSuccessSchema.infer

export const OrderPreviewSchema = type({
  'amount?': type({
    'amount?': type('string').describe(
      'Projected cost of the order, current reference price times total quantity.',
    ),
    'commission?': type('string').describe(
      'Projected commissions and fees associated with the order.',
    ),
    'total?': type('string').describe('Sum of projected cost and commission values for the order.'),
  }).describe('Describes the projected costs associated with the order ticket.'),
  'equity?': type({
    'current?': type('string').describe('Current equity.'),
    'change?': type('string').describe('Difference between current and projected equity values.'),
    'after?': type('string').describe('Projected equity after execution of the order.'),
  }).describe("Describes the projected change to the account's equity."),
  'initial?': type({
    'current?': type('string').describe('Current initial margin.'),
    'change?': type('string').describe(
      'Difference between current and projected initial margin values.',
    ),
    'after?': type('string').describe('Projected initial margin after execution of the order.'),
  }).describe('Describes the projected change to initial margin.'),
  'maintenance?': type({
    'current?': type('string').describe('Current maintenance margin.'),
    'change?': type('string').describe(
      'Difference between current and projected maintenance margin values.',
    ),
    'after?': type('string').describe('Projected maintenance margin after execution of the order.'),
  }).describe('Describes the projected change to maintenance margin.'),
  'position?': type({
    'current?': type('string').describe('Current position in the instrument.'),
    'change?': type('string').describe('Difference between current and projected position sizes.'),
    'after?': type('string').describe('Projected position size after execution of the order.'),
  }).describe("Describes the projected change to the account's position in the instrument."),
  'warn?': type('string').describe(
    'Human-readable text of warning message, if applicable. Otherwise null.',
  ),
  'error?': type('string | null').describe(
    'Human-readable text of an error message, if applicable. Otherwise null.',
  ),
}).describe(
  'Projected costs and changes to margin and equity values in the account, if the order ticket were executed in full.',
)

export type OrderPreview = typeof OrderPreviewSchema.infer

export const OrderReplyMessageSchema = type(
  type({
    'id?': type('string').describe(
      "The replyId UUID of the order ticket's emitted order reply messages, used to confirm them and proceed. Use the POST /iserver/reply/{replyId} endpoint to confirm an order reply message.\n",
    ),
    'isSuppressed?': type('boolean').describe("Internal use. Always delivers value 'false'."),
    'message?': type(type('string').describe('A single human-readable order reply message.'))
      .array()
      .describe(
        'An array containing the human-readable text of all order reply messages emitted for the order ticket.',
      ),
    'messageIds?': type(type('string').describe('A single messageId identifier.'))
      .array()
      .describe(
        "An array containing identifiers that categorize the types of order reply messages that have been emitted.  Elements of this array are ordered so that indicies match the corresponding human-readable text strings in the 'message' array. A messageId can typically be passed in the POST /iserver/questions/suppress endpoint to auto-accept a given warning message.\n",
      ),
  }).describe('An object containing order reply messages emitted against a single order ticket.'),
)
  .array()
  .describe(
    "An array containing objects that each deliver the order reply messages emitted against one order ticket in the submission request's array.  Indicies of the order reply message objects in this array correspond to the indicies of the order tickets in the submission request's array.\n",
  )

export type OrderReplyMessage = typeof OrderReplyMessageSchema.infer

export const OrderReplyNotFoundSchema = type({
  'error?': type('string').describe('Message indicating that order reply id was not found.'),
}).describe('Indicates that the order reply ID does not exist.')

export type OrderReplyNotFound = typeof OrderReplyNotFoundSchema.infer

export const OrderStatusSchema = type({
  'sub_type?': type('string | null').describe('Internal use only.'),
  'request_id?': type('string').describe(
    'Internal use only. IB-assigned identifier for the status request.',
  ),
  'server_id?': type('string').describe(
    'IB-assigned meta-identifier used to associate rejected and resubmitted orders following Server Prompts.',
  ),
  'order_id?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The IB-assigned order identifier of the order, as provided in the request path.'),
  'conidex?': type('string').describe(
    'Contract ID and routing destination in format 123456@EXCHANGE.',
  ),
  'conid?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe("Contract ID of the order's instrument."),
  'symbol?': type('string').describe("Symbol of the order ticket's instrument."),
  'side?': type("'BUY' | 'SELL'").describe('Side of the order ticket.'),
  'contract_description_1?': type('string').describe(
    "Human-readable description of the order's instrument.",
  ),
  'listing_exchange?': type('string').describe(
    "Primary listing exchange of the order ticket's instrument.",
  ),
  'option_acct?': type('string').describe('Internal use only.'),
  'company_name?': type('string').describe(
    'Name of the company or asset associated with the instrument.',
  ),
  'size?': type('string').describe(
    'Remaining unfilled size of the order ticket. Will reflect 0.0 if order is filled in full, cancelled, or otherwise resolved and no longer working.',
  ),
  'total_size?': type('string').describe('The total size of the order ticket.'),
  'currency?': type('string').describe(
    'The currency in which the instrument trades and executions are conducted.',
  ),
  'account?': type('string').describe(
    'The account receiving executions against this order ticket.',
  ),
  'order_type?': type('string').describe("The order's  IB order type."),
  'cum_fill?': type('string').describe(
    'Cumulative filled quantity of the instrument against the order ticket.',
  ),
  'order_status?': type(
    "'Inactive' | 'PendingSubmit' | 'PreSubmitted' | 'Submitted' | 'Filled' | 'PendingCancel' | 'Cancelled' | 'WarnState'",
  ).describe('Status of the order ticket.'),
  'order_ccp_status?': type('string').describe('IB internal order status.'),
  'order_status_description?': type('string').describe(
    "Human-readable rendering of the order's status meant for presentation in UI.",
  ),
  'tif?': type("'DAY' | 'IOC' | 'GTC' | 'OPG' | 'PAX' | 'ERL' | 'EPD'").describe(
    'Time in force of the order ticket.',
  ),
  'fgColor?': type('string').describe("Internal use. IB's UI foreground color in hex."),
  'bgColor?': type('string').describe("Internal use. IB's UI background color in hex."),
  'order_not_editable?': type('boolean').describe(
    'Indicates whether the order ticket can be modified.',
  ),
  'editable_fields?': type('string').describe(
    'Indicates which fields of the order ticket can be modified currently.',
  ),
  'cannot_cancel_order?': type('boolean').describe(
    'Indicates whether the order ticket can be cancelled.',
  ),
  'deactivate_order?': type('boolean').describe(
    'Indicates whether the order ticket can be deactivated.',
  ),
  'sec_type?': type(
    "'STK' | 'OPT' | 'FUT' | 'FOP' | 'CASH' | 'CRYPTO' | 'BOND' | 'WAR' | 'FUND'",
  ).describe('IB asset class identifier.'),
  'available_chart_periods?': type('string').describe(
    'Internal use. Indicates chart periods available for the instrument.',
  ),
  'order_description?': type('string').describe(
    'Human-readable description of the status or current result of the order ticket, meant for UI presentation.',
  ),
  'order_description_with_contract?': type('string').describe(
    'Human-readable description of the status or current result of the order ticket, meant for UI presentation. Includes instrument name.',
  ),
  'alert_active?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .to('0n | 1n')
    .describe('Indicates that an alert is active for the order ticket.'),
  'child_order_type?': type("'0' | 'A' | 'B'").describe(
    'Indicates if the order ticket is hedged, and if so, in what way. 0 = No hedge, A = Attached child hedge order, B = Beta/portfolio hedge',
  ),
  'order_clearing_account?': type('string').describe(
    'The IB account to which the order ticket clears.',
  ),
  'size_and_fills?': type('string').describe(
    'A string reflecting the cumulative fills and total size of the order.',
  ),
  'exit_strategy_display_price?': type('string').describe(
    'Internal use. The UI-displayed price associated with a Client Portal exist strategy.',
  ),
  'exit_strategy_chart_description?': type('string').describe(
    'Internal use. A string describing an active Client Portal exit strategy, or the result of its execution.',
  ),
  'average_price?': type('string').describe('Average price of fills against the order, if any.'),
  'exit_strategy_tool_availability?': type('string').describe(
    'Internal use. Indicates the availability of Client Portal exit strategy tool for the order.',
  ),
  'allowed_duplicate_opposite?': type('boolean').describe(
    'Indicates whether an identical order on the opposite side can be placed.',
  ),
  'order_time?': type('string').describe("Time of the order's submission in format YYMMDDhhmmss."),
}).describe('Object containing information about the status of an order ticket.')

export type OrderStatus = typeof OrderStatusSchema.infer

export const OrderSubmitErrorSchema = type({
  'error?': type('string').describe('Message indicating that order submission was not successful.'),
}).describe('Indicates that the order reply message or submission was not accepted.')

export type OrderSubmitError = typeof OrderSubmitErrorSchema.infer

export const OrderSubmitSuccessSchema = type(
  type({
    'order_id?': type('string').describe(
      'The order ID assigned to your order ticket by IB. Contains only numerals.',
    ),
    'order_status?': type('string').describe(
      'Status describing where the order stands in its lifecycle.',
    ),
    'encrypt_message?': type('string').describe('Internal use only.'),
  }).describe('Result of successful submission of one order ticket.'),
)
  .array()
  .describe('A successful submission of one or more order tickets.')

export type OrderSubmitSuccess = typeof OrderSubmitSuccessSchema.infer

export const SingleOrderSubmissionRequestSchema = type({
  'acctId?': type('string').describe('Receiving account of the order ticket.'),
  conid: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('IB contract ID of the instrument.'),
  'conidex?': type('string').describe(
    'Contract ID and routing destination together in format 123456@EXCHANGE.',
  ),
  'secType?': type('string').describe('IB asset class identifier.'),
  'cOID?': type('string').describe(
    'Client-configurable order identifier. The value must be unique for a 24 hour span. The value can be no longer than 64 characters. Should not be set for the child of a bracket order.\n',
  ),
  'parentId?': type('string').describe(
    'If the order ticket is a child order in a bracket, the parentId field must be set equal to the cOID provided for the parent order.',
  ),
  'listingExchange?': type('string').describe('The listing exchange of the instrument.'),
  'isSingleGroup?': type('boolean').describe(
    'Indicates that all orders in the containing array are to be treated as an OCA group.',
  ),
  'outsideRTH?': type('boolean').describe(
    'Instructs IB to permit the order to execute outside of regular trading hours.',
  ),
  'allOrNone?': type('boolean').describe(
    'Instructs IB to execute the order  entirely or not execute at all.',
  ),
  'auxPrice?': type('number').describe(
    'Additional price value used in certain order types, such as stop orders.',
  ),
  'ticker?': type('string').describe('Ticker symbol of the instrument.'),
  'trailingAmt?': type('number').describe('Offset used with Trailing orders.'),
  'trailingType?': type("'amt' | '%'").describe(
    'Specifies the type of trailing used with a Trailing order.',
  ),
  'referrer?': type('string').describe('IB internal identifier for order entry UI element.'),
  'cashQty?': type('number').describe('Quantity of currency used with cash quantity orders.'),
  'useAdaptive?': type('boolean').describe('Instructs IB to apply the Price Management Algo.'),
  'isCcyConv?': type('boolean').describe(
    'Indicates that a forex order is for currency conversion and should not entail a virtual forex position in the account, where applicable.',
  ),
  orderType: type('string').describe('IB order type identifier.'),
  'price?': type('number').describe('Price of the order ticket, where applicable.'),
  side: type("'BUY' | 'SELL'").describe('Side of the order ticket.'),
  tif: type("'DAY' | 'IOC' | 'GTC' | 'OPG' | 'PAX' | 'ERL' | 'EPD'").describe(
    'Time in force of the order ticket.',
  ),
  quantity: type('number').describe('Quantity of the order ticket in units of the instrument.'),
  'strategy?': type('string').describe('The name of an execution algorithm.'),
  'strategyParameters?': type({
    'PLACEHOLDER?': type('string').describe(
      'Placeholder -- these vary by algo (and not always type string, sometimes bool)',
    ),
  }).describe('Parameters governing the selected algorithm, if applicable.'),
  'extOperator?': type('string').describe('ExtOperator is used to identify external operator'),
  'manualIndicator?': type('boolean').describe(
    'For all orders for US Futures products, clients must submit this flag to indicate whether the order was originated manually (by a natural person) or automatically (by an automated trading system transmitting orders without human intervention). Submit a True value to indicate a manually originated order, and submit a False value to indicate an automated order. Orders for USFUT products that do not include this field will be rejected.',
  ),
  'taxOptimizerId?': type('string').describe(
    'Identifies set of tax lots selected, for gains and losses management.',
  ),
  'jsonPayload?': type({
    'allocation_profile?': type({
      'alloc_type?': type("'SHARE' | 'CASH'").describe(
        'The allocation type to define how shares should be distributed.  A warning message to be pre-approved.\n   * `SHARE` - Designate the allocation amounts as a quantity of shares.\n   * `CASH` - Designate the allocation amounts as a quantity of a cash quantity to allocate.\n',
      ),
      'allocations?': type(
        type({
          'account?': type('string').describe('Account to allocate trades to.'),
          'amount?': type('number').describe(
            'Allocation to the given account based on the alloc_type.',
          ),
        }),
      )
        .array()
        .describe('List of accounts to allocate a trade and the affiliated quantity.'),
    }).describe(
      'The assigned contents for how the order should be allocated amongst subaccount(s).',
    ),
  }),
}).describe('A single order ticket.')

export type SingleOrderSubmissionRequest = typeof SingleOrderSubmissionRequestSchema.infer

export const OrdersSubmissionRequestSchema = type({
  'orders?': type(SingleOrderSubmissionRequestSchema)
    .array()
    .describe(
      'Array of order tickets objects. Only one order ticket object may be submitted per request, unless constructing a bracket.',
    ),
})

export type OrdersSubmissionRequest = typeof OrdersSubmissionRequestSchema.infer

export const PerformanceResponseSchema = type({
  'currencyType?': type('string').describe(
    'Confirms if the currency type. If trading exclusively in your base currency, "base" will be returned.',
  ),
  'rc?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Returns the data identifier (Internal Use Only).'),
  'nav?': type({
    'data?': type(
      type({
        'idType?': type('string').describe('Returns how identifiers are determined.'),
        'navs?': type('unknown[]').describe(
          'Returns sequential data points corresponding to the net asset value between the "start" and "end" days.',
        ),
        'start?': type('string').describe('Returns the first available date for data.'),
        'end?': type('string').describe('Returns the end of the available frequency.'),
        'id?': type('string').describe('Returns the account identifier.'),
        'startNAV?': type({
          'date?': type('string').describe('Returns the starting date for the request.'),
          'val?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Returns the Net Asset Value of the account.'),
        }).describe('Returns the intiial NAV available.'),
        'baseCurrency?': type('string').describe('Returns the base currency used in the account.'),
      }),
    )
      .array()
      .describe("Contains the affiliated 'nav' data."),
    'freq?': type('string').describe('Displays the values corresponding to a given frequency.'),
    'dates?': type('unknown[]').describe(
      'Returns the array of dates formatted as strings corresponding to your frequency, the length should be same as the length of returns inside data.',
    ),
  }).describe(
    'Net asset value data for the account or consolidated accounts. NAV data is not applicable to benchmarks.',
  ),
  'nd?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Returns the total data points.'),
  'cps?': type({
    'data?': type(
      type({
        'idType?': type('string').describe('Returns the key value of the request.'),
        'start?': type('string').describe('Returns the starting value of the value range.'),
        'end?': type('string').describe('Returns the ending value of the value range.'),
        'returns?': type('unknown[]').describe(
          'Returns all cps values in order between the start and end times.',
        ),
        'id?': type('string').describe('Returns the account identifier.'),
        'baseCurrency?': type('string').describe('Returns the base curency for the account.'),
      }),
    )
      .array()
      .describe('Returns the array of cps data available.'),
    'freq?': type('string').describe('Returns the determining frequency of the data range.'),
    'dates?': type('unknown[]').describe(
      'Returns the dates corresponding to the frequency of data.',
    ),
  }).describe('Returns the object containing the Cumulative performance data.'),
  'tpps?': type({
    'data?': type(
      type({
        'idType?': type('string').describe('Returns the key value of the request.'),
        'start?': type('string').describe('Returns the starting value of the value range.'),
        'end?': type('string').describe('Returns the ending value of the value range.'),
        'returns?': type('unknown[]').describe(
          'Returns all cps values in order between the start and end times.',
        ),
        'id?': type('string').describe('Returns the account identifier.'),
        'baseCurrency?': type('string').describe('Returns the base curency for the account.'),
      }),
    )
      .array()
      .describe('Object containing all data about tpps.'),
    'freq?': type('string').describe('Returns the determining frequency of the data range.'),
    'dates?': type('unknown[]').describe(
      'Returns the dates corresponding to the frequency of data.',
    ),
  }).describe('Returns the time period performance data.'),
  'id?': type('string').describe('Returns the request identifier, getPerformanceData.'),
  'included?': type('unknown[]').describe('Returns an array containing accounts reviewed.'),
  'pm?': type('string').describe('Portfolio Measure. Used to indicate TWR or MWR values returned.'),
})

export type PerformanceResponse = typeof PerformanceResponseSchema.infer

export const PnlPartitionedResponseSchema = type({
  'upnl?': type({
    'U1234567.Core?': type({
      'rowType?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Returns the positional value of the returned account. Always returns 1 for individual accounts.',
        ),
      'dpl?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Daily PnL for the specified account profile.'),
      'nl?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Net Liquidity for the specified account profile.'),
      'upl?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Unrealized PnL for the specified account profile.'),
      'el?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Excess Liquidity for the specified account profile.'),
      'mv?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Margin value for the specified account profile.'),
    }).describe("The account or model's Profit and Loss."),
  }).describe('Refers to the U accounts PnL. This does reference Realized Profit and Loss.'),
})

export type PnlPartitionedResponse = typeof PnlPartitionedResponseSchema.infer

export const Portfolio2PositionsSchema = type(
  type({
    'assetClass?': type('string').describe('Asset class of the requested instrument.'),
    'avgCost?': type('unknown').describe("The account's average cost for its position."),
    'avgPrice?': type('number').describe("The account's average price for its position."),
    'conid?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('IB contract ID for the instrument.'),
    'currency?': type('string').describe('Currency in which the instrument trades.'),
    'description?': type('string').describe("Contract's local symbol"),
    'group?': type('string').describe('Industry sub-categorization of the instrument.'),
    'isLastToLoq?': 'boolean',
    'marketPrice?': type('number').describe(
      "Current market price of the instrument, in the instrument's currency.",
    ),
    'marketValue?': type('number').describe(
      "Current market value of the account's position in the instrument, in the instrument's currency.",
    ),
    'model?': type('string').describe(
      'Name of the model portfolio in which the account is invested that contributes this position.',
    ),
    'position?': type('number').describe('Size of position in units of instrument.'),
    'realizedPnl?': type('number').describe(
      "Realized PnL for the instrument in the instrument's currency.",
    ),
    'secType?': type('string').describe('The security type of the instrument.'),
    'sector?': type('string').describe('Industry sector categorization of the instrument.'),
    'timestamp?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Time taken to retrieve position data in milliseconds.'),
    'unrealizedPnl?': type('number').describe('Unrealized PnL for the instrument in the account.'),
  }),
)
  .array()
  .describe('Array of position objects, each defining a position held in the account.')

export type Portfolio2Positions = typeof Portfolio2PositionsSchema.infer

export const PortfolioAllocationsSchema = type({
  'assetClass?': type({
    'long?': type({
      '[string]': type('number').describe(
        'Value of long position in account for specific asset class.',
      ),
    }).describe(
      'Object containing value of long positions in the account aggregated by asset class.',
    ),
    'short?': type({
      '[string]': type('number').describe(
        'Value of short positions in account for specfic asset class.',
      ),
    }).describe(
      'Object containing value of short positions in the account aggregated by asset class.',
    ),
  }).describe('Object containing values of positions sorted by long/short and asset class.'),
  'group?': type({
    'long?': type({
      '[string]': type('number').describe(
        'Value of long positions in account for specfic Sector Group.',
      ),
    }).describe(
      'Object containing value of long positions in the account aggregated by Sector Group.',
    ),
    'short?': type({
      '[string]': type('number').describe(
        'Value of short positions in account for specfic Sector Group.',
      ),
    }).describe(
      'Object containing value of short positions in the account aggregated by Sector Group.',
    ),
  }).describe('Object containing values of positions sorted by long/short and Sector Group.'),
  'sector?': type({
    'long?': type({
      '[string]': type('number').describe('Value of long positions in account for specfic Sector.'),
    }).describe('Object containing value of long positions in the account aggregated by Sector.'),
    'short?': type({
      '[string]': type('number').describe(
        'Value of short positions in account for specfic Sector.',
      ),
    }).describe('Object containing value of short positions in the account aggregated by Sector.'),
  }).describe('Object containing values of positions sorted by long/short and Sector.'),
})

export type PortfolioAllocations = typeof PortfolioAllocationsSchema.infer

export const PortfolioSummaryValueSchema = type({
  'amount?': type('number').describe('Numerical data for the associated key.'),
  'currency?': type('number').describe(
    "The currency in which the value of the 'amount' field is denominated.",
  ),
  'isNull?': type('boolean').describe(
    "Indicates whether the associated key's value does not exist, as opposed to a value of zero.",
  ),
  'severity?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('severity'),
  'timestamp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix epoch timestamp of returned data in milliseconds.'),
  'value?': type('string').describe(
    'String and boolean (non-numerical) data for the associated key.',
  ),
})

export type PortfolioSummaryValue = typeof PortfolioSummaryValueSchema.infer

export const PortfolioSummarySchema = type({
  'accountcode?': type(type({}).describe('The Account ID of the requested account. (value)')).and(
    PortfolioSummaryValueSchema,
  ),
  'accountready?': type(
    type({}).describe('Indicates whether the account is fully open and tradable. (value)'),
  ).and(PortfolioSummaryValueSchema),
  'accounttype?': type(
    type({}).describe(
      'Identifies the type of client with which the account is associated, such as an individual or LLC. (value)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'accruedcash?': type(
    type({}).describe(
      'Amount of cash accrued (not yet disbursed) for all segments in the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'accruedcash-c?': type(
    type({}).describe(
      'Amount of cash accrued (not yet disbursed) for the commodities segment in the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'accruedcash-s?': type(
    type({}).describe(
      'Amount of cash accrued (not yet disbursed) for the securities segment in the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'accrueddividend?': type(
    type({}).describe(
      'Amount of dividends accrued (not yet disbursed) for all segments in the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'accrueddividend-c?': type(
    type({}).describe(
      'Amount of dividends accrued (not yet disbursed) for the commodities segment in the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'accrueddividend-s?': type(
    type({}).describe(
      'Amount of dividends accrued (not yet disbursed) for the securities segment in the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'availablefunds?': type(
    type({}).describe(
      'Available funds (ELV minus Initial Margin) for all segments in the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'availablefunds-c?': type(
    type({}).describe(
      'Available funds (ELV minus Initial Margin) for the commodities segment in the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'availablefunds-s?': type(
    type({}).describe(
      'Available funds (ELV minus Initial Margin) for the securities segment in the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'availabletotrade?': type(
    type({}).describe(
      'Funds available for trading (ELV minus Initial Margin) for all segments in the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'availabletotrade-c?': type(
    type({}).describe(
      'Funds available for trading (ELV minus Initial Margin) for the commodities segment in the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'availabletotrade-s?': type(
    type({}).describe(
      'Funds available for trading (ELV minus Initial Margin) for the securities segment in the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'availabletowithdraw?': type(
    type({}).describe('Funds available for withdrawal for all segments in the account. (amount)'),
  ).and(PortfolioSummaryValueSchema),
  'availabletowithdraw-c?': type(
    type({}).describe(
      'Funds available for withdrawal for the commodities segment in the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'availabletowithdraw-s?': type(
    type({}).describe(
      'Funds available for withdrawal for the securities segment in the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'billable?': type(
    type({}).describe('Billable commissions for all segments in the account. (amount)'),
  ).and(PortfolioSummaryValueSchema),
  'billable-c?': type(
    type({}).describe('Billable commissions for the commodities segment in the account. (amount)'),
  ).and(PortfolioSummaryValueSchema),
  'billable-s?': type(
    type({}).describe('Billable commissions for the securities segment in the account. (amount)'),
  ).and(PortfolioSummaryValueSchema),
  'buyingpower?': type(
    type({}).describe(
      'Buying power (maximum value of securities that can be bought without adding funds) for the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'columnprio-c?': type(type({}).describe('columnprio-c')).and(PortfolioSummaryValueSchema),
  'columnprio-s?': type(type({}).describe('columnprio-s')).and(PortfolioSummaryValueSchema),
  'cushion?': type(
    type({}).describe('Margin cushion as a decimal ratio, (ELV-Maintenance)/ELV. (value)'),
  ).and(PortfolioSummaryValueSchema),
  'daytradesremaining?': type(
    type({}).describe(
      'Number of day trades currently still available for 4-day pattern day trader period. (value)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'daytradesremainingt+1?': type(
    type({}).describe(
      'Number of day trades available tomorrow for 4-day pattern day trader period. (value)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'daytradesremainingt+2?': type(
    type({}).describe(
      'Number of day trades available in two days for 4-day pattern day trader period. (value)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'daytradesremainingt+3?': type(
    type({}).describe(
      'Number of day trades available in three days for 4-day pattern day trader period. (value)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'daytradesremainingt+4?': type(
    type({}).describe(
      'Number of day trades available in four days for 4-day pattern day trader period. (value)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'daytradingstatus-s?': type(type({}).describe('daytradingstatus-s')).and(
    PortfolioSummaryValueSchema,
  ),
  'depositoncredithold?': type(
    type({}).describe('Indicates whether a deposit is on credit hold. (value)'),
  ).and(PortfolioSummaryValueSchema),
  'equitywithloanvalue?': type(
    type({}).describe('Equity with Loan Value for all segments of the account. (amount)'),
  ).and(PortfolioSummaryValueSchema),
  'equitywithloanvalue-c?': type(
    type({}).describe(
      'Equity with Loan Value for the commodities segment of the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'equitywithloanvalue-s?': type(
    type({}).describe('Equity with Loan Value for the securities segment of the account. (amount)'),
  ).and(PortfolioSummaryValueSchema),
  'excessliquidity?': type(
    type({}).describe(
      'Excess liquidity (ELV minus Maintenance Margin) for all segments of the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'excessliquidity-c?': type(
    type({}).describe(
      'Excess liquidity (ELV minus Maintenance Margin) for the commodities segment of the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'excessliquidity-s?': type(
    type({}).describe(
      'Excess liquidity (ELV minus Maintenance Margin) for the securities segment of the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'fullavailablefunds?': type(
    type({}).describe('Full available funds for all segments of the account. (amount)'),
  ).and(PortfolioSummaryValueSchema),
  'fullavailablefunds-c?': type(
    type({}).describe(
      'Full available funds (NLV minus Initial Margin) for the commodities segment of the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'fullavailablefunds-s?': type(
    type({}).describe(
      'Full available funds (ELV minus Initial Margin) for the securities segment of the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'fullexcessliquidity?': type(
    type({}).describe(
      'Full excess liquidity (ELV minus Maintenance Margin) for all segments of the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'fullexcessliquidity-c?': type(
    type({}).describe(
      'Full excess liquidity (ELV minus Maintenance Margin) for the commodities segment of the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'fullexcessliquidity-s?': type(
    type({}).describe(
      'Full excess liquidity (ELV minus Maintenance Margin) for the securities segment of the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'fullinitmarginreq?': type(
    type({}).describe('Full Initial Margin requirement for all segments of the account. (amount)'),
  ).and(PortfolioSummaryValueSchema),
  'fullinitmarginreq-c?': type(
    type({}).describe(
      'Full Initial Margin requirement for the commodities segment of the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'fullinitmarginreq-s?': type(
    type({}).describe(
      'Full Initial Margin requirement for the securities segment of the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'fullmaintmarginreq?': type(
    type({}).describe(
      'Full Maintenance Margin requirement for all segments of the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'fullmaintmarginreq-c?': type(
    type({}).describe(
      'Full Maintenance Margin requirement for the commodities segment of the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'fullmaintmarginreq-s?': type(
    type({}).describe(
      'Full Maintenance Margin requirement for the securities segment of the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'grosspositionvalue?': type(
    type({}).describe(
      'Gross Position Value (sum of Long and Short position values for stocks and options) for all segments of the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'grosspositionvalue-s?': type(type({}).describe('grosspositionvalue-s')).and(
    PortfolioSummaryValueSchema,
  ),
  'guarantee?': type(
    type({}).describe(
      'For accounts that clear away, value of Guarantee for all segments of the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'guarantee-c?': type(
    type({}).describe(
      'For accounts that clear away, value of Guarantee for the commodities segment of the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'guarantee-s?': type(
    type({}).describe(
      'For accounts that clear away, value of Guarantee for the securities segment of the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'highestseverity?': type(type({}).describe('highestseverity')).and(PortfolioSummaryValueSchema),
  'indianstockhaircut?': type(
    type({}).describe('Indian Stock Haircut value for all segments of the account. (amount)'),
  ).and(PortfolioSummaryValueSchema),
  'indianstockhaircut-c?': type(
    type({}).describe(
      'Indian Stock Haircut value for the commodities segment of the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'indianstockhaircut-s?': type(
    type({}).describe(
      'Indian Stock Haircut value for the securities segment of the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'initmarginreq?': type(
    type({}).describe('Initial Margin requirement for all segments of the account. (amount)'),
  ).and(PortfolioSummaryValueSchema),
  'initmarginreq-c?': type(
    type({}).describe(
      'Initial Margin requirement for the commodities segment of the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'initmarginreq-s?': type(
    type({}).describe(
      'Initial Margin requirement for the securities segment of the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'leverage-s?': type(
    type({}).describe('Leverage ratio (GPV/NLV) of the securities segment of the account. (value)'),
  ).and(PortfolioSummaryValueSchema),
  'lookaheadavailablefunds?': type(
    type({}).describe('Look-ahead Available Funds for all segments of the account. (amount)'),
  ).and(PortfolioSummaryValueSchema),
  'lookaheadavailablefunds-c?': type(
    type({}).describe(
      'Look-ahead Available Funds for the commodities segment of the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'lookaheadavailablefunds-s?': type(
    type({}).describe(
      'Look-ahead Available Funds for the securities segment of the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'lookaheadexcessliquidity?': type(
    type({}).describe('Look-ahead Excess Liquidity for all segments of the account. (amount)'),
  ).and(PortfolioSummaryValueSchema),
  'lookaheadexcessliquidity-c?': type(
    type({}).describe(
      'Look-ahead Excess Liquidity for the commodities segment of the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'lookaheadexcessliquidity-s?': type(
    type({}).describe(
      'Look-ahead Excess Liquidity for the securities segment of the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'lookaheadinitmarginreq?': type(
    type({}).describe(
      'Look-ahead Intial Margin requirement (as of next margin period) for all segments of the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'lookaheadinitmarginreq-c?': type(
    type({}).describe(
      'Look-ahead Intial Margin requirement (as of next margin period) for the commodities segment of the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'lookaheadinitmarginreq-s?': type(
    type({}).describe(
      'Look-ahead Intial Margin requirement (as of next margin period) for the securities segment of the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'lookaheadmaintmarginreq?': type(
    type({}).describe(
      'Look-ahead Maintenance Margin requirement (as of next margin period) for all segments of the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'lookaheadmaintmarginreq-c?': type(
    type({}).describe(
      'Look-ahead Maintenance Margin requirement (as of next margin period) for the commodities segment of the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'lookaheadmaintmarginreq-s?': type(
    type({}).describe(
      'Look-ahead Maintenance Margin requirement (as of next margin period) for the securities segment of the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'lookaheadnextchange?': type(
    type({}).describe('Unix epoch timestamp in seconds of start of next margin period. (value)'),
  ).and(PortfolioSummaryValueSchema),
  'maintmarginreq?': type(
    type({}).describe('Maintenance Margin requirement for all segments of the account. (amount)'),
  ).and(PortfolioSummaryValueSchema),
  'maintmarginreq-c?': type(
    type({}).describe(
      'Maintenance Margin requirement for the commodities segment of the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'maintmarginreq-s?': type(
    type({}).describe(
      'Maintenance Margin requirement for the securities segment of the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'netliquidation?': type(
    type({}).describe('Net Liquidation Value (NLV) for all segments of the account. (amount)'),
  ).and(PortfolioSummaryValueSchema),
  'netliquidation-c?': type(
    type({}).describe(
      'Net Liquidation Value (sum of values of cash and commodities options) for the commodities segment of the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'netliquidation-s?': type(
    type({}).describe(
      'Net Liquidation Value (sum of values of cash, stocks, securities options, bonds) for the securities segment of the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'netliquidationuncertainty?': type(
    type({}).describe(
      'Uncertainty of Net Liquidation Value associated with after-hours price changes. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'nlvandmargininreview?': type(
    type({}).describe(
      'Indicates whether the NLV and/or margin values for the account are in review. (value)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'pasharesvalue?': type(
    type({}).describe('Personal Account shares value for all segments of the account. (amount)'),
  ).and(PortfolioSummaryValueSchema),
  'pasharesvalue-c?': type(
    type({}).describe(
      'Personal Account shares value for the commodities segment of the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'pasharesvalue-s?': type(
    type({}).describe(
      'Personal Account shares value for the securities segment of the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'physicalcertificatevalue?': type(
    type({}).describe('Physical Certificate value for all segments of the account. (amount)'),
  ).and(PortfolioSummaryValueSchema),
  'physicalcertificatevalue-c?': type(
    type({}).describe(
      'Physical Certificate value for the commodities segment of the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'physicalcertificatevalue-s?': type(
    type({}).describe(
      'Physical Certificate value for the securities segment of the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'postexpirationexcess?': type(
    type({}).describe(
      'Projected at-expiration Excess Liquidity for all segments of the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'postexpirationexcess-c?': type(
    type({}).describe(
      'Projected at-expiration Excess Liquidity for the commodities segment of the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'postexpirationexcess-s?': type(
    type({}).describe(
      'Projected at-expiration Excess Liquidity for the securities segment of the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'postexpirationmargin?': type(
    type({}).describe(
      'Projected at-expiration margin requirement for all segments of the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'postexpirationmargin-c?': type(
    type({}).describe(
      'Projected at-expiration margin requirement for the commodities segment of the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'postexpirationmargin-s?': type(
    type({}).describe(
      'Projected at-expiration margin requirement for the securities segment of the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'previousdayequitywithloanvalue?': type(
    type({}).describe(
      "Previous day's Equity with Loan Value (as of 16:00 US Eastern) for all segments of the account. (amount)",
    ),
  ).and(PortfolioSummaryValueSchema),
  'previousdayequitywithloanvalue-s?': type(
    type({}).describe(
      "Previous day's Equity with Loan Value (as of 16:00 US Eastern) for the securities segment of the account. (amount)",
    ),
  ).and(PortfolioSummaryValueSchema),
  'regtequity?': type(
    type({}).describe(
      'Value of equity computed under Reg-T rules for all segments of the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'regtequity-s?': type(
    type({}).describe(
      'Value of equity computed under Reg-T rules for the securities segment of the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'regtmargin?': type(
    type({}).describe(
      'Margin computed under Reg-T rules for all segments of the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'regtmargin-s?': type(
    type({}).describe(
      'Margin computed under Reg-T rules for the securities segment of the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'segmenttitle-c?': type(
    type({}).describe(
      "Human-readable title of the commodities account segment to which the '-c' postfix character refers. (value)",
    ),
  ).and(PortfolioSummaryValueSchema),
  'segmenttitle-s?': type(
    type({}).describe(
      "Human-readable title of the securities account segment to which the '-s' postfix character refers. (value)",
    ),
  ).and(PortfolioSummaryValueSchema),
  'sma?': type(
    type({}).describe(
      "Value of the Reg-T Special Memoradum Account for all account segments, reflecting credit extended when the market value of the account's positions increases. (amount)",
    ),
  ).and(PortfolioSummaryValueSchema),
  'sma-s?': type(
    type({}).describe(
      "Value of the Reg-T Special Memoradum Account for the securities account segment, reflecting credit extended when the market value of the account's positions increases. (amount)",
    ),
  ).and(PortfolioSummaryValueSchema),
  'totalcashvalue?': type(
    type({}).describe(
      'Total cash value for all segments of the account (cash balance plus Futures PnL). (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'totalcashvalue-c?': type(
    type({}).describe('Cash value of Futures PnL for the commodities account segment. (amount)'),
  ).and(PortfolioSummaryValueSchema),
  'totalcashvalue-s?': type(
    type({}).describe('Cash balance in the securities account segment. (amount)'),
  ).and(PortfolioSummaryValueSchema),
  'totaldebitcardpendingcharges?': type(
    type({}).describe('Total pending debit card charges for all segments of the account. (amount)'),
  ).and(PortfolioSummaryValueSchema),
  'totaldebitcardpendingcharges-c?': type(
    type({}).describe(
      'Total pending debit card charges for the commodities segment of the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'totaldebitcardpendingcharges-s?': type(
    type({}).describe(
      'Total pending debit card charges for the securities segment of the account. (amount)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'tradingtype-s?': type(
    type({}).describe(
      'Identifier used internally to reflect the trading capabilities of the account, with respect to asset classes. (value)',
    ),
  ).and(PortfolioSummaryValueSchema),
  'whatifpmenabled?': type(
    type({}).describe(
      "Indicates whether 'whatif' order preview functionality is enabled for a Portfolio-Margined account. (value)",
    ),
  ).and(PortfolioSummaryValueSchema),
})

export type PortfolioSummary = typeof PortfolioSummarySchema.infer

export const PresetsSchema = type({
  'group_auto_close_positions?': type('boolean').describe(
    'Determines if allocation groups should prioritize closing positions over equal distribution.',
  ),
  'default_method_for_all?': type("'AvailableEquity' | 'E' | 'N' | 'C' | 'P' | 'R' | 'S'").describe(
    'Interactive Brokers supports two forms of allocation methods. Allocation methods that have calculations completed by Interactive Brokers, and a set of allocation methods calculated by the user and then specified. IB-computed allocation methods:\n  * `A` - Available Equity\n  * `E` - Equal\n  * `N` - Net Liquidation Value\n\nUser-specified allocation methods:\n  * `C` - Cash Quantity\n  * `P` - Percentage\n  * `R` - Ratios\n  * `S` - Shares\n',
  ),
  'profiles_auto_close_positions?': type('boolean').describe(
    'Determines if allocation profiles should prioritize closing positions over equal distribution.',
  ),
  'strict_credit_check?': type('boolean').describe(
    'Determines if the system should always check user credit before beginning the order process every time, or only at the time of order placement and execution.',
  ),
  'group_proportional_allocation?': type('boolean').describe(
    'Determines if the system should keep allocation groups proportional for scaling.',
  ),
})

export type Presets = typeof PresetsSchema.infer

export const RebalanceAllocationSchema = type({
  'account?': type('string').describe(
    'Account identifier the allocation applies to (may be qualified with the model name).',
  ),
  'batchNumber?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Batch grouping used to order the submitted transfers.'),
  'cashQty?': type('string').describe('Cash-denominated quantity for the allocation.'),
  'closePosition?': type('boolean').describe('True if this allocation fully closes the position.'),
  'conid?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Contract identifier for the instrument being allocated.'),
  'fxHedgeConid?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .or('null')
    .describe('Contract identifier for the FX hedge, when applicable.'),
  'fxHedgeQuantity?': type('string | null').describe('Quantity of the FX hedge, when applicable.'),
  'isCashQty?': type('boolean').describe(
    'True if the allocation is expressed as a cash amount rather than a share quantity.',
  ),
  'quantity?': type('string').describe('Share quantity for the allocation.'),
  'secType?': type('string').describe('Security type (e.g. `STK`).'),
}).describe('Individual allocation instruction produced by the rebalancer.')

export type RebalanceAllocation = typeof RebalanceAllocationSchema.infer

export const RebalanceAllocationTotalSchema = type({
  'conid?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Contract identifier for the instrument.'),
  'secType?': type('string').describe('Security type (e.g. `STK`).'),
  'totalBuy?': type('string | null').describe('Total shares to buy across all accounts.'),
  'totalCashQtyBuy?': type('string | null').describe(
    'Total cash-denominated buy quantity across all accounts.',
  ),
  'totalCashQtySell?': type('string | null').describe(
    'Total cash-denominated sell quantity across all accounts.',
  ),
  'totalSell?': type('string | null').describe('Total shares to sell across all accounts.'),
}).describe('Aggregate buy/sell totals for a single instrument in the rebalance preview.')

export type RebalanceAllocationTotal = typeof RebalanceAllocationTotalSchema.infer

export const RebalanceAllocationPreviewSchema = type({
  'accountsCanTradeFractions?': type('string[]').describe(
    'Accounts eligible to trade fractional shares.',
  ),
  'allocationTotals?': type(RebalanceAllocationTotalSchema)
    .array()
    .describe('Aggregate buy/sell totals per instrument.'),
  'allocations?': type(RebalanceAllocationSchema)
    .array()
    .describe('Individual allocation instructions produced by the rebalancer.'),
  'baseCcy?': type('string').describe('Base currency of the model.'),
  'contractsAllocEnabled?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('Contract identifiers for which allocation is enabled.'),
  'contractsCashQtyEnabled?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('Contract identifiers for which cash-quantity allocation is enabled.'),
  'contractsFracEligible?': type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe('Contract identifiers eligible for fractional-share allocation.'),
  'errors?': type('string[]').describe(
    'List of errors produced by the rebalancer. Empty when the preview is successful.',
  ),
  'miPositionTransfers?': type(type({}))
    .array()
    .describe('Position transfers scheduled between managed-independent accounts.'),
  'model?': type('string').describe('Name of the model that was rebalanced.'),
  'positionTransfers?': type(type({}))
    .array()
    .describe('Position transfers scheduled between the model and its accounts.'),
  'reqID?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Request identifier echoed from the originating request.'),
  'subscriptionStatus?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Describes if the model is in polling mode.'),
  'transfersInstructionId?': type('string').describe(
    'Identifier that groups the resulting transfers; supply to downstream submit endpoints.',
  ),
  'warnings?': type('string[]').describe('Non-fatal warnings produced by the rebalancer.'),
}).describe(
  'Fully computed rebalance allocation preview returned by `/fa/model/rebalance/to-specific-targets`. Includes per-account allocations, per-instrument totals, transfer plans, and any warnings/errors produced by the rebalancer.\n',
)

export type RebalanceAllocationPreview = typeof RebalanceAllocationPreviewSchema.infer

export const RebalanceSubscriptionResponseSchema = type({
  'reqID?': type('string').describe('Request identifier echoed from the originating request.'),
  'subscriptionKey?': type('string').describe(
    'Subscription key to include on follow-up poll requests.',
  ),
  'subscriptionStatus?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Polling state indicator.\n * `0` - Result is still being computed; continue polling.\n * `1` - Result is ready.\n',
    ),
}).describe(
  'Envelope returned by the polling-style rebalance endpoints (`/fa/model/rebalance/to-existing-targets` and `/fa/model/rebalance/to-new-targets`). Callers should re-issue the request supplying the returned `subscriptionKey` until `subscriptionStatus` transitions out of the pending state.\n',
)

export type RebalanceSubscriptionResponse = typeof RebalanceSubscriptionResponseSchema.infer

export const ScheduleResponseSchema = type({
  'exchange_time_zone?': type('string').describe('Returns the time zone the exchange trades in.'),
  'schedules?': type({
    'date?': type({
      'extended_hours?': type(
        type({
          'cancel_daily_orders?': type('boolean').describe(
            "Determines if DAY orders are canceled after 'closing' time.",
          ),
          'closing?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe("Epoch timestamp of the exchange's close."),
          'opening?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe("Epoch timestamp of the exchange's open."),
        }),
      ).array(),
      'liquid_hours?': type(
        type({
          'closing?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe("Epoch timestamp of the exchange's close."),
          'opening?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe("Epoch timestamp of the exchange's open."),
        }),
      ).array(),
    }).describe('object containing the  of hours objects detailing extended and liquid trading.'),
  }).describe('Returns a series of date objects of the given contract.'),
})

export type ScheduleResponse = typeof ScheduleResponseSchema.infer

export const SecDefInfoResponseSchema = type({
  'conid?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Contract Identifier of the given contract.'),
  'ticker?': type('string').describe('Ticker symbol for the given contract'),
  'secType?': type('string').describe('Security type for the given contract.'),
  'listingExchange?': type('string').describe('Primary listing exchange for the given contract.'),
  'exchange?': type('string').describe('Exchange requesting data for.'),
  'companyName?': type('string').describe('Name of the company for the given contract.'),
  'currency?': type('string').describe('Traded currency allowed for the given contract.'),
  'validExchanges?': type('string').describe(
    'Series of all valid exchanges the contract can be traded on in a single comma-separated string.',
  ),
  'priceRendering?': 'string | null',
  'maturityDate?': type('string | null').describe('Date of expiration for the given contract.'),
  'right?': type("'P' | 'C'").describe(
    'Set the right for the given contract. * `C` - for Call options. * `P` - for Put options.\n',
  ),
  'strike?': type('number').describe('Returns the given strike value for the given contract.'),
})

export type SecDefInfoResponse = typeof SecDefInfoResponseSchema.infer

export const SecdefSearchResponseSchema = type(
  type({
    'bondid?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('applicable for bonds'),
    'conid?': type('string').describe('Contract identifier for the unique contract.'),
    'companyHeader?': type('string').describe('Company Name - Exchange'),
    'companyName?': type('string | null').describe('Formal name of the company.'),
    'symbol?': type('string').describe('Underlying ticker symbol.'),
    'description?': type('string').describe('Primary exchange of the contract'),
    'restricted?': type('boolean | null').describe(
      'Returns if the contract is available for trading.',
    ),
    'fop?': type('string | null').describe('Returns a string of dates, separated by semicolons.'),
    'opt?': type('string | null').describe('Returns a string of dates, separated by semicolons.'),
    'war?': type('string | null').describe('Returns a string of dates, separated by semicolons.'),
    'sections?': type(
      type({
        'secType?': 'string',
        'months?': type('string').describe('semicolon separated list of months'),
        'exchange?': type('string').describe('semicolon separated list of exchanges'),
      }),
    ).array(),
    'issuers?': type(type({ 'id?': 'string', 'name?': 'string' })).array(),
  }),
).array()

export type SecdefSearchResponse = typeof SecdefSearchResponseSchema.infer

export const SetAccountResponseSchema = type({
  'set?': type('boolean').describe('Confirms that the account change was set'),
  'acctId?': type('string').describe('Confirms the account switched to.'),
})

export type SetAccountResponse = typeof SetAccountResponseSchema.infer

export const User2Schema = type({
  'roleId?': type('string').describe('The role of the username as it relates to the account'),
  'hasRightCodeInd?': type('boolean').describe('Internally used'),
  'userName?': type('string').describe('Identifies the username for the designated entity.'),
  'entity?': type({
    'entityName?': type('string').describe(
      "The full entity's name, concatenating the first and last name fields",
    ),
    'entityType?': type("'INDIVIDUAL' | 'Joint' | 'ORG'").describe(
      'The type of entity assigned to the user',
    ),
    'firstName?': type('string').describe('The first name of the user'),
    'lastName?': type('string').describe('The last name of the user'),
  }).describe('Provide information about the particular entity'),
})

export type User2 = typeof User2Schema.infer

export const SignatureAndOwnersSchema = type({
  'accountId?': type('string').describe('Account identifier'),
  'users?': type(User2Schema).array(),
  'applicant?': type({
    'signatures?': type('string[]').describe('All names attached to the account'),
  }),
})

export type SignatureAndOwners = typeof SignatureAndOwnersSchema.infer

export const SingleWatchlistEntrySchema = type({
  'ST?': type("'STK' | 'OPT' | 'FUT' | 'BOND' | 'FUND' | 'WAR' | 'CASH' | 'CRYPTO'").describe(
    'All-capital, shorthand security type identifier of the instrument.',
  ),
  'C?': type('string').describe('Instrument conid as a string.'),
  'conid?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('IB contract ID of the instrument.'),
  'name?': type('string').describe('Complete display name of the instrument.'),
  'fullName?': type('string').describe('Full display presentation of the instrument symbol.'),
  'assetClass?': type(
    "'STK' | 'OPT' | 'FUT' | 'BOND' | 'FUND' | 'WAR' | 'CASH' | 'CRYPTO'",
  ).describe('All-capital, shorthand security type identifier of the instrument.'),
  'ticker?': type('string').describe('Symbol of the instrument.'),
  'chineseName?': type('string').describe('Rendering of the instrument name in Chinese.'),
}).describe('Object containing watchlist entry for a single instrument.')

export type SingleWatchlistEntry = typeof SingleWatchlistEntrySchema.infer

export const SingleWatchlistSchema = type({
  'id?': type('string').describe('Identifier of the watchlist.'),
  'hash?': type('string').describe('Internal use. Unique hash of the watchlist.'),
  'name?': type('string').describe('Human-readable display name of the watchlist.'),
  'readOnly?': type('boolean').describe('Indicates whether the watchlist can be edited.'),
  'instruments?': type(SingleWatchlistEntrySchema)
    .array()
    .describe('Array of instruments contained in the watchlist.'),
}).describe('Object detailing a single watchlist.')

export type SingleWatchlist = typeof SingleWatchlistSchema.infer

export const SsoValidateResponseSchema = type({
  'USER_ID?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Internal user identifier.'),
  'USER_NAME?': type('string').describe('current username logged in for the session.'),
  'RESULT?': type('boolean').describe(
    'Confirms if validation was successful. True if session was validated; false if not.',
  ),
  'AUTH_TIME?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Returns the time of authentication in epoch time.'),
  'SF_ENABLED?': type('boolean').describe('(Internal use only)'),
  'IS_FREE_TRIAL?': type('boolean').describe(
    'Returns if the account is a trial account or a funded account.',
  ),
  'CREDENTIAL?': type('string').describe('Returns the underlying username of the account.'),
  'IP?': type('string').describe('Internal use only. Does not reflect the IP address of the user.'),
  'EXPIRES?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Returns the time until SSO session expiration in milliseconds.'),
  'QUALIFIED_FOR_MOBILE_AUTH?': type('boolean').describe(
    'Returns if the customer requires two factor authentication.',
  ),
  'LANDING_APP?': type('string').describe('Used for Client Portal (Internal use only)'),
  'IS_MASTER?': type('boolean').describe(
    'Returns whether the account is a master account (true) or subaccount (false).',
  ),
  'lastAccessed?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Returns the last time the user was accessed in epoch time.'),
  'loginType?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Returns the login type. 1 for Live, 2 for Paper'),
  'PAPER_USER_NAME?': type('string').describe('Returns the paper username for the account.'),
  'features?': type({
    'envs?': type('string').describe(
      'Returns the connecting environment to distinguish production or paper.',
    ),
    'wlms?': type('boolean').describe('Internal Use Only'),
    'realtime?': type('boolean').describe('Returns if realtime market data is available'),
    'bond?': type('boolean').describe('Returns if bonds can be traded.'),
    'optionChains?': type('boolean').describe(
      'Returns if option chains can be retrieved in the account.',
    ),
    'calendar?': type('boolean').describe('Returns if trading calendars are enabled'),
    'newMf?': type('boolean').describe('Internal Use Only'),
  }).describe('Returns supported features such as bonds and option trading.'),
  'region?': type('string').describe('Returns the region connected to internally.'),
})

export type SsoValidateResponse = typeof SsoValidateResponseSchema.infer

export const StocksSchema = type({
  '[string]': type(
    type({
      'name?': type('string').describe('Full company name for the given contract.'),
      'chineseName?': type('string').describe('Chinese name for the given company as unicode.'),
      'assetClass?': type('string').describe('Asset class for the given company.'),
      'contracts?': type(
        type({
          'conid?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Contract ID for the specific contract.'),
          'exchange?': type('string').describe('Primary exchange for the given contract.'),
          'isUS?': type('boolean').describe(
            'States whether the contract is hosted in the United States or not.',
          ),
        }),
      )
        .array()
        .describe(
          'A series of arrays pertaining to the same company listed by "name". Typically differentiated based on currency of the primary exchange.\n',
        ),
    }).describe('Contains a series of objects for each symbol that matches the requested'),
  ).array(),
})

export type Stocks = typeof StocksSchema.infer

export const SubAccountsSchema = type({
  'accounts?': type(
    type({
      'data?': type(
        type({
          'value?': type('string').describe('Contains the price value affiliated with the key.'),
          'key?': type("'AvailableEquity' | 'NetLiquidation'").describe(
            'Defines the value of the object\n * `AvailableEquity` - Indicates the value relates to the Available Equity held within the account\n * `NetLiquidation` - Indicates the value relates to the Net Liquidation held within the account\n',
          ),
        }),
      )
        .array()
        .describe('Contains Net liquidation and available equity of the given account Id.'),
      'name?': type('string').describe('Returns the account ID affiliated with the balance data.'),
    }),
  )
    .array()
    .describe('An array containing all sub-accounts held by the advisor.'),
})

export type SubAccounts = typeof SubAccountsSchema.infer

export const Subaccounts2ResponseSchema = type({
  'metadata?': type({
    'pageNum?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The active page number.'),
    'pageSize?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Items contained in the returning page.'),
    'total?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('The total number of accounts returned for the page.'),
  }).describe('Metadata container describing the subaccounts.'),
  'subaccounts?': type(AccountAttributesSchema)
    .array()
    .describe('List containing all subaccounts of the account structure.'),
})

export type Subaccounts2Response = typeof Subaccounts2ResponseSchema.infer

export const SuccessfulTickleResponseSchema = type({
  'session?': type('string').describe('Returns the session token of the contract.'),
  'ssoExpires?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Returns the number of milliseconds until the current sso session expires.'),
  'collission?': type('boolean').describe('(Internal Use Only)'),
  'userId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('(Internal Use Only)'),
  'hmds?': type({
    'error?': type('string').describe('Relays any internal connection errors.'),
    'authStatus?': type({
      'authenticated?': type('boolean').describe(
        'Returns if the brokerage session is authenticated.',
      ),
      'connected?': type('boolean').describe('Returns if the system is connected with HMDS'),
    }).describe('Returns authentication details.'),
  }).describe('Returns connection details for the historical market data server.'),
  'iserver?': type({ 'authStatus?': BrokerageSessionStatusSchema }),
})

export type SuccessfulTickleResponse = typeof SuccessfulTickleResponseSchema.infer

export const SummaryMarketValueResponseSchema = type({
  'currency?': type({
    'total_cash?': type('string').describe('Lists the total cash held for the given currency.'),
    'settled_cash?': type('string').describe(
      'Cash recognized at the time of settlement minus the purchases at time of trade, commissions, taxes, and fees.',
    ),
    'MTD Interest?': type('string').describe('Total Month-to-date interest.'),
    'stock?': type('string').describe('Total cash value of stocks held.'),
    'options?': type('string').describe('Total cash value of options held.'),
    'futures?': type('string').describe('Total cash value of futures held.'),
    'future_options?': type('string').describe('Total cash value of future options held.'),
    'funds?': type('string').describe('Total cash value of funds held.'),
    'dividends_receivable?': type('string').describe('Total cash value of receivable dividends.'),
    'mutual_funds?': type('string').describe('Total cash value of mutual funds held.'),
    'money_market?': type('string').describe('Total cash value of money market securities held.'),
    'bonds?': type('string').describe('Total cash value of bonds held.'),
    'Govt Bonds?': type('string').describe('Total cash value of goverment bonds held.'),
    't_bills?': type('string').describe('Total cash value of t-bill bonds held.'),
    'warrants?': type('string').describe('Total cash value of warrants held.'),
    'issuer_option?': type('string').describe('Total cash value of issuer options held.'),
    'commodity?': type('string').describe('Total cash value of commodities held.'),
    'Notional CFD?': type('string').describe('Total cash value of notional CFDs held.'),
    'cfd?': type('string').describe('Total cash value of CFDs held.'),
    'Cryptocurrency?': type('string').describe('Total cash value of Cryptocurrencies held.'),
    'net_liquidation?': type('string').describe('Total cash value of your net liquidty.'),
    'unrealized_pnl?': type('string').describe('Total daily unrealized profit and loss.'),
    'realized_pnl?': type('string').describe('Total daily realized profit and loss.'),
    'Exchange Rate?': type('string').describe(
      'Exchange rate of the labeled currency to the base currency.',
    ),
  }).describe(
    'Returns an object containing market value details of the currency and positions held using that currency.',
  ),
})

export type SummaryMarketValueResponse = typeof SummaryMarketValueResponseSchema.infer

export const SummaryOfAccountBalancesResponseSchema = type({
  'total?': type({
    'net_liquidation?': type('string').describe(
      'The basis for determining the price of the assets in your account.',
    ),
    'Nt Lqdtn Uncrtnty?': type('string').describe(
      'Displays the uncertainty of the Net Liquidating Value associated with after-hours price changes.',
    ),
    'equity_with_loan?': type('string').describe(
      '* `Cash Accounts` Settled cash\n * `Margin Accounts` Total cash value + stock value + bond value + fund value + European & Asian options value.\n',
    ),
    'Prvs Dy Eqty Wth Ln Vl?': type('string').describe(
      'The accounts equity balance including loan value.',
    ),
    'sec_gross_pos_val?': type('string').describe(
      'Equals the sum of the absolute value of all positions except cash, index futures and US treasuries.',
    ),
    'cash?': type('string').describe('Total cash balance in the account'),
    'MTD Interest?': type('string').describe('Total Month-to-date interest.'),
    'Pndng Dbt Crd Chrgs?': type('string').describe(
      'Any pending charges for the IBKR debit account.',
    ),
  }).describe('Contains total balance details for the account.'),
  'commodities?': type({
    'net_liquidation?': type('string').describe(
      'The basis for determining the price of the assets in your account.',
    ),
    'equity_with_loan?': type('string').describe(
      '* `Cash Accounts` Settled cash\n * `Margin Accounts` Total cash value + stock value + bond value + fund value + European & Asian options value.\n',
    ),
    'cash?': type('string').describe('Total cash balance in the account'),
    'MTD Interest?': type('string').describe('Total Month-to-date interest.'),
    'Pndng Dbt Crd Chrgs?': type('string').describe(
      'Any pending charges for the IBKR debit account.',
    ),
  }).describe('Contains Commodity-specific balance details.'),
  'securities?': type({
    'net_liquidation?': type('string').describe(
      'The basis for determining the price of the assets in your account.',
    ),
    'equity_with_loan?': type('string').describe(
      '* `Cash Accounts` Settled cash\n * `Margin Accounts` Total cash value + stock value + bond value + fund value + European & Asian options value.\n',
    ),
    'Prvs Dy Eqty Wth Ln Vl?': type('string').describe(
      'The accounts equity balance including loan value.',
    ),
    'sec_gross_pos_val?': type('string').describe(
      'Equals the sum of the absolute value of all positions except cash, index futures and US treasuries.',
    ),
    'cash?': type('string').describe('Total cash balance in the account'),
    'MTD Interest?': type('string').describe('Total Month-to-date interest.'),
    'Pndng Dbt Crd Chrgs?': type('string').describe(
      'Any pending charges for the IBKR debit account.',
    ),
  }).describe('Contains Security-specific balance details.'),
})

export type SummaryOfAccountBalancesResponse = typeof SummaryOfAccountBalancesResponseSchema.infer

export const SummaryOfAccountMarginResponseSchema = type({
  'total?': type({
    'current_initial?': type('string').describe(
      'The minimum amount required to open a new position.',
    ),
    'Prdctd Pst-xpry Mrgn @ Opn?': type('string').describe(
      'Provides a projected "at expiration" margin value based on the soon-to-expire contracts in your portfolio.',
    ),
    'current_maint?': type('string').describe(
      'The amount of equity required to maintain your positions.',
    ),
    'projected_liquidity_inital_margin?': type('string').describe(
      'Provides a projected "liquid" initial margin value based on account liquidation value.',
    ),
    'Prjctd Lk Ahd Mntnnc Mrgn?': type('string').describe(
      "If it is 3:00 pm ET, the next calculation you're looking ahead to is after the close, or the Overnight Initial Margin. If it's 3:00 am ET, the next calculation will be at the market's open.\n * `Securities` – Projected maintenance margin requirement as of next period's margin change, in the base currency of the account. \n * `Commodities` – Maintenance margin requirement as of next period's margin change in the base currency of the account based on current margin requirements, which are subject to change. This value depends on when you are viewing your margin requirements.\n",
    ),
    'projected_overnight_initial_margin?': type('string').describe(
      'Overnight refers to the window of time after the local market trading day is closed. \n  * Securities – Projected overnight initial margin requirement in the base currency of the account. \n  * Commodities – Overnight initial margin requirement in the base currency of the account based on current margin requirements, which are subject to change.\n',
    ),
    'Prjctd Ovrnght Mntnnc Mrgn?': type('string').describe(
      'Overnight refers to the window of time after the local market trading day is closed. \n  * `Securities` – Projected overnight maintenance margin requirement in the base currency of the account. \n  * `Commodities` – Overnight maintenance margin requirement in the base currency of the account based on current margin requirements, which are subject to change.\n',
    ),
  }),
  'Crypto at Paxos?': type({
    'current_initial?': type('string').describe(
      'The minimum amount required to open a new position.',
    ),
    'Prdctd Pst-xpry Mrgn @ Opn?': type('string').describe(
      'Provides a projected "at expiration" margin value based on the soon-to-expire contracts in your portfolio.',
    ),
    'current_maint?': type('string').describe(
      'The amount of equity required to maintain your positions.',
    ),
    'projected_liquidity_inital_margin?': type('string').describe(
      'Provides a projected "liquid" initial margin value based on account liquidation value.',
    ),
    'Prjctd Lk Ahd Mntnnc Mrgn?': type('string').describe(
      "If it is 3:00 pm ET, the next calculation you're looking ahead to is after the close, or the Overnight Initial Margin. If it's 3:00 am ET, the next calculation will be at the market's open.\n * `Securities` – Projected maintenance margin requirement as of next period's margin change, in the base currency of the account. \n * `Commodities` – Maintenance margin requirement as of next period's margin change in the base currency of the account based on current margin requirements, which are subject to change. This value depends on when you are viewing your margin requirements.\n",
    ),
    'projected_overnight_initial_margin?': type('string').describe(
      'Overnight refers to the window of time after the local market trading day is closed. \n  * Securities – Projected overnight initial margin requirement in the base currency of the account. \n  * Commodities – Overnight initial margin requirement in the base currency of the account based on current margin requirements, which are subject to change.\n',
    ),
    'Prjctd Ovrnght Mntnnc Mrgn?': type('string').describe(
      'Overnight refers to the window of time after the local market trading day is closed. \n  * `Securities` – Projected overnight maintenance margin requirement in the base currency of the account. \n  * `Commodities` – Overnight maintenance margin requirement in the base currency of the account based on current margin requirements, which are subject to change.\n',
    ),
  }),
  'commodities?': type({
    'RegT Margin?': type('string').describe('The current RegT margin in use.'),
    'current_initial?': type('string').describe(
      'The minimum amount required to open a new position.',
    ),
    'Prdctd Pst-xpry Mrgn @ Opn?': type('string').describe(
      'Provides a projected "at expiration" margin value based on the soon-to-expire contracts in your portfolio.',
    ),
    'current_maint?': type('string').describe(
      'The amount of equity required to maintain your positions.',
    ),
    'projected_liquidity_inital_margin?': type('string').describe(
      'Provides a projected "liquid" initial margin value based on account liquidation value.',
    ),
    'Prjctd Lk Ahd Mntnnc Mrgn?': type('string').describe(
      "If it is 3:00 pm ET, the next calculation you're looking ahead to is after the close, or the Overnight Initial Margin. If it's 3:00 am ET, the next calculation will be at the market's open.\n * `Securities` – Projected maintenance margin requirement as of next period's margin change, in the base currency of the account. \n * `Commodities` – Maintenance margin requirement as of next period's margin change in the base currency of the account based on current margin requirements, which are subject to change. This value depends on when you are viewing your margin requirements.\n",
    ),
    'projected_overnight_initial_margin?': type('string').describe(
      'Overnight refers to the window of time after the local market trading day is closed. \n  * Securities – Projected overnight initial margin requirement in the base currency of the account. \n  * Commodities – Overnight initial margin requirement in the base currency of the account based on current margin requirements, which are subject to change.\n',
    ),
    'Prjctd Ovrnght Mntnnc Mrgn?': type('string').describe(
      'Overnight refers to the window of time after the local market trading day is closed. \n  * `Securities` – Projected overnight maintenance margin requirement in the base currency of the account. \n  * `Commodities` – Overnight maintenance margin requirement in the base currency of the account based on current margin requirements, which are subject to change.\n',
    ),
  }),
  'securities?': type({
    'current_initial?': type('string').describe(
      'The minimum amount required to open a new position.',
    ),
    'Prdctd Pst-xpry Mrgn @ Opn?': type('string').describe(
      'Provides a projected "at expiration" margin value based on the soon-to-expire contracts in your portfolio.',
    ),
    'current_maint?': type('string').describe(
      'The amount of equity required to maintain your positions.',
    ),
    'projected_liquidity_inital_margin?': type('string').describe(
      'Provides a projected "liquid" initial margin value based on account liquidation value.',
    ),
    'Prjctd Lk Ahd Mntnnc Mrgn?': type('string').describe(
      "If it is 3:00 pm ET, the next calculation you're looking ahead to is after the close, or the Overnight Initial Margin. If it's 3:00 am ET, the next calculation will be at the market's open.\n * `Securities` – Projected maintenance margin requirement as of next period's margin change, in the base currency of the account. \n * `Commodities` – Maintenance margin requirement as of next period's margin change in the base currency of the account based on current margin requirements, which are subject to change. This value depends on when you are viewing your margin requirements.\n",
    ),
    'projected_overnight_initial_margin?': type('string').describe(
      'Overnight refers to the window of time after the local market trading day is closed. \n  * Securities – Projected overnight initial margin requirement in the base currency of the account. \n  * Commodities – Overnight initial margin requirement in the base currency of the account based on current margin requirements, which are subject to change.\n',
    ),
    'Prjctd Ovrnght Mntnnc Mrgn?': type('string').describe(
      'Overnight refers to the window of time after the local market trading day is closed. \n  * `Securities` – Projected overnight maintenance margin requirement in the base currency of the account. \n  * `Commodities` – Overnight maintenance margin requirement in the base currency of the account based on current margin requirements, which are subject to change.  \n',
    ),
  }),
})

export type SummaryOfAccountMarginResponse = typeof SummaryOfAccountMarginResponseSchema.infer

export const TickleResponseSchema = type(SuccessfulTickleResponseSchema).or(
  FailedTickleResponseSchema,
)

export type TickleResponse = typeof TickleResponseSchema.infer

export const TradesResponseSchema = type(
  type({
    'execution_id?': type('string').describe('IB-assigned execution identifier.'),
    'symbol?': type('string').describe('Symbol of the instrument involved in the execution.'),
    'supports_tax_opt?': type("'0' | '1'").describe(
      "Indicates whether the order is supported by IB's Tax Optimization tool.",
    ),
    'side?': type("'B' | 'S' | 'N' | 'X' | 'L' | 'A' | 'F' | 'E' | 'U'").describe(
      'Side of the execution. \n * `"B"`: Buy\n * `"S"`: Sell\n * `"N"`: Net - Shares netted from trading Event Contracts.\n * `"X"`: Expiration - Event Contract expired.\n * `"L"` : Lapse\n * `"A"` : Assigned\n * `"F"` : Fund exchange\n * `"E"` : Exercise\n * `"U"` : Automated Exercise\n',
    ),
    'order_description?': type('string').describe(
      'Human-readable description of the outcome of the execution.',
    ),
    'trade_time?': type('string').describe(
      'UTC date and time of the execution in format YYYYMMDD-hh:mm:ss.',
    ),
    'trade_time_r?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Unix timestamp of the execution time in milliseconds.'),
    'size?': type('number').describe('The size of the execution in units of the instrument.'),
    'price?': type('string').describe('The price at which the execution occurred.'),
    'order_ref?': type('string').describe(
      'The client-provided customer order identifier. Specified via cOID during order submission in the Web API.',
    ),
    'submitter?': type('string').describe(
      'The IB username that originated the order ticket against which the execution occurred.',
    ),
    'exchange?': type('string').describe(
      'The exchange or other venue on which the execution occurred.',
    ),
    'commission?': type('string').describe(
      'Commissions incurred by the execution. May also include',
    ),
    'net_amount?': type('number').describe('net_amount'),
    'account?': type('string').describe(
      'The IB account ID of the account that received the execution.',
    ),
    'accountCode?': type('string').describe(
      'The IB account ID of the account that received the execution.',
    ),
    'account_allocation_name?': type('string').describe(
      'The IB account ID of the account that received the execution.',
    ),
    'company_name?': type('string').describe(
      'Name of business associated with instrument, or otherwise description of instrument.',
    ),
    'contract_description_1?': type('string').describe(
      "Human-readable description of the order's instrument.",
    ),
    'sec_type?': type(
      "'STK' | 'OPT' | 'FUT' | 'FOP' | 'CASH' | 'CRYPTO' | 'BOND' | 'WAR' | 'FUND'",
    ).describe('IB asset class identifier.'),
    'listing_exchange?': type('string').describe(
      'The primary exchange on which the instrument is listed.',
    ),
    'conid?': type('string').describe("Contract ID of the order's instrument."),
    'conidEx?': type('string').describe(
      'Contract ID and routing destination in format 123456@EXCHANGE.',
    ),
    'clearing_id?': type('string').describe(
      'Identifier of the firm clearing the trade. Value is "IB" if account is cleared by Interactive Brokers.',
    ),
    'clearing_name?': type('string').describe(
      'Name of the firm clearing the trade. Value is "IB" if account is cleared by Interactive Brokers.',
    ),
    'liquidation_trade?': type("'0' | '1'").describe(
      'Indicates whether the trade is the result of a liquidiation by IB.',
    ),
    'is_event_trading?': type("'0' | '1'").describe(
      'Indicates whether the order ticket is an Event Trading order.',
    ),
    'order_id?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Order ID'),
  }).describe('Object containing details of a single execution.'),
)
  .array()
  .describe('Array of objects representing executions.')

export type TradesResponse = typeof TradesResponseSchema.infer

export const TradingScheduleSchema = type(
  type({
    'id?': type('string').describe('Exchange parameter id'),
    'tradeVenueId?': type('string').describe(
      'Reference on a trade venue of given exchange parameter',
    ),
    'exchange?': type('string').describe('short exchange name'),
    'description?': type('string').describe('exchange description'),
    'timezone?': type('string').describe(
      'References the time zone corresponding to the listed dates and times.',
    ),
    'schedules?': type(
      type({
        'clearingCycleEndTime?': type('string').describe('End time of clearing cycle.'),
        'tradingScheduleDate?': type('string').describe(
          'Date of the clearing schedule. 20000101 stands for any Sat, 20000102 stands for any Sun, … 20000107 stands for any Fri.  Any other date stands for itself.\n',
        ),
        'sessions?': type(
          type({
            'openingTime?': type('string').describe('Opening date time of the session.'),
            'closingTime?': type('string').describe('Closing date time of the sesion.'),
            'prop?': type('string').describe(
              "If the whole trading day is considered LIQUID then the value 'LIQUID' is returned.",
            ),
          }),
        )
          .array()
          .describe(
            "Lists the avialble trading sessions. This displays the regular trading hours. If the LIQUID hours differs from the total trading day then a separate 'session' tag is returned.",
          ),
        'tradingTimes?': type(
          type({
            'openingTime?': type('string').describe('Opening time of the trading day.'),
            'closingTime?': type('string').describe('Closing time of the trading day.'),
            'prop?': 'string',
            'cancelDayOrders?': type('string').describe('Cancel time for day orders.'),
          }),
        )
          .array()
          .describe('Object containing trading times.'),
      }),
    )
      .array()
      .describe("Always contains at least one 'tradingTime' and zero or more 'sessionTime' tags"),
  }),
)
  .array()
  .describe("trading's schedules")

export type TradingSchedule = typeof TradingScheduleSchema.infer

export const TransactionsResponseSchema = type({
  'rc?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Client portal use only'),
  'nd?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Client portal use only'),
  'rpnl?': type({
    'data?': type('unknown[]').describe('Returns an array of realized pnl objects.'),
    'items?': type({
      'date?': type('string').describe('Specifies the date for the transaction.'),
      'cur?': type('string').describe('Specifies the currency of the realized value.'),
      'fxRate?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Returns the foreign exchnage rate.'),
      'side?': type("'L' | 'G'").describe(
        'Determines if the day was a loss or gain * `L` - LOSS * `G` - GAIN\n',
      ),
      'acctid?': type('string').describe('Returns the account ID the trade transacted on.'),
      'amt?': type('string').describe('Returns the amount gained or lost on the day.'),
      'conid?': type('string').describe('Returns the contract ID of the transaction.'),
    }),
    'amt?': type('string').describe(
      'Provides the total amount gained or lost from all days returned',
    ),
  }).describe('Returns the object containing the realized pnl for the contract on the date.'),
  'currency?': type('string').describe('Returns the currency the account is traded in.'),
  'from?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Returns the epoch time for the start of requests.'),
  'id?': type('string').describe('Returns the request identifier, getTransactions.'),
  'to?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Returns the epoch time for the end of requests.'),
  'includesRealTime?': type('boolean').describe('Returns if the trades are up to date or not.'),
  'transactions?': type(
    type({
      'date?': type('string').describe('Reutrns the human-readable datetime of the transaction.'),
      'cur?': type('string').describe('Returns the currency of the traded insturment.'),
      'fxRate?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Returns the forex conversion rate.'),
      'pr?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Returns the price per share of the transaction.'),
      'qty?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Returns the total quantity traded. Will display a negative value for sell orders, and a positive value for buy orders.\n',
        ),
      'acctid?': type('string').describe('Returns the account which made the transaction.'),
      'amt?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Returns the total value of the trade.'),
      'conid?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Returns the contract identifier.'),
      'type?': type('string').describe('Returns the order side.'),
      'desc?': type('string').describe('Returns the long name for the company.'),
    }),
  )
    .array()
    .describe('Lists all supported transaction values.'),
})

export type TransactionsResponse = typeof TransactionsResponseSchema.infer

export const TrsrvSecDefResponseSchema = type({
  'secdef?': type(
    type({
      'conid?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The conID'),
      'currency?': type('string').describe('The traded currency for the contract.'),
      'time?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Amount of time in ms to generate the data.'),
      'chineseName?': type('string').describe('The Chinese characters for the symbol.'),
      'allExchanges?': type('string').describe(
        'A series of exchanges the given symbol can trade on.',
      ),
      'listingExchange?': type('string').describe(
        'The primary or listing exchange the contract is hosted on.',
      ),
      'countryCode?': type('string').describe('The country code the contract is traded on.'),
      'name?': type('string').describe('The company name.'),
      'assetClass?': type('string').describe('The asset class or security type of the contract.'),
      'expiry?': type('string | null').describe(
        'The expiry of the contract. Returns null for non-expiry instruments.',
      ),
      'lastTradingDay?': type('string | null').describe('The last trading day of the contract.'),
      'group?': type('string').describe('The group or industry the contract is affilated with.'),
      'putOrCall?': type('string | null').describe('a Put or Call option.'),
      'sector?': type('string').describe("The contract's sector."),
      'sectorGroup?': type('string').describe("The sector's group."),
      'strike?': type('string').describe('The strike of the contract.'),
      'ticker?': type('string').describe('The ticker symbol of the traded contract.'),
      'undConid?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe("The contract's underlyer."),
      'multiplier?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('The contract multiplier.'),
      'type?': type('string').describe('Stock type.'),
      'hasOptions?': type('boolean').describe('contract has tradable options contracts.'),
      'fullName?': type('string').describe('Returns symbol name for requested contract.'),
      'isUS?': type('boolean').describe('The contract is US based or not.'),
      'incrementRules?': type(
        type({
          'lowerEdge?': type('number').describe(
            'If the current mark price of the instrument is at or above the lower edge, the given increment value is used for order prices.',
          ),
          'increment?': type('number').describe(
            'The price of the instrument must be submitted as a mulitple of the increment value.',
          ),
        }),
      )
        .array()
        .describe('Indicates increment rule values including lowerEdge and increment value.'),
      'displayRule?': type(
        type({
          'magnification?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'If the displayed contract information is multiplied based on a given magnitude, the value will be reflected here.',
            ),
          'displayRuleStep?': type(
            type({
              'decimalDigits?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Displays the total number of digits used after the decimal value.'),
              'lowerEdge?': type('number').describe(
                'The lowerEdge display value to correspond to increment rules.',
              ),
              'wholeDigits?': type('bigint | number.integer')
                .or(/^-?\d+$/)
                .pipe((data) => BigInt(data))
                .narrow(
                  (data, ctx) =>
                    (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                    ctx.mustBe('an int64'),
                )
                .describe('Displays valid display prices for before and after the decimal value.'),
            }),
          ).array(),
        }),
      )
        .array()
        .describe(
          'Returns rules regarding incrementation for order placement. Not functional for all exchanges. Please see /iserver/contract/rules for more accurate rule details.',
        ),
      'isEventContract?': type('boolean').describe('The contract is an event contract or not.'),
      'pageSize?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Returns the content size of the request.'),
    }),
  ).array(),
}).describe("a contract's security definition")

export type TrsrvSecDefResponse = typeof TrsrvSecDefResponseSchema.infer

export const TwsInvestDivestAllocationSchema = type({
  'account?': type('string').describe('Account the allocation applies to.'),
  'batchNumber?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Batch grouping used to order the submitted transfers.'),
  'cashQty?': type('string').describe('Cash-denominated quantity for the allocation.'),
  'closePosition?': type('boolean').describe('True if this allocation fully closes the position.'),
  'conid?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Contract identifier for the instrument being allocated.'),
  'isCashQty?': type('boolean').describe(
    'True if the allocation is expressed as a cash amount rather than a share quantity.',
  ),
  'model?': type('string').describe('Destination model for the allocation.'),
  'price?': type('string').describe('Price used to compute the allocation.'),
  'quantity?': type('string').describe('Share quantity for the allocation.'),
  'relatedRequestAccount?': type('string').describe(
    'Account associated with the related upstream request.',
  ),
  'relatedRequestID?': type('string').describe(
    'Identifier of the related upstream request that produced this allocation.',
  ),
  'secType?': type('string').describe('Security type (e.g. `STK`).'),
}).describe('Allocation instruction produced by the TWS invest/divest planner.')

export type TwsInvestDivestAllocation = typeof TwsInvestDivestAllocationSchema.infer

export const TwsInvestDivestResponseSchema = type({
  'allocations?': type(TwsInvestDivestAllocationSchema)
    .array()
    .describe('Per-instrument allocation instructions produced by the invest/divest planner.'),
  'cashTransfers?': type(TwsInvestDivestCashTransferSchema)
    .array()
    .describe('Cash movements between source and destination models required to fund the plan.'),
  'errors?': type('string[] | null').describe(
    'Errors produced by the planner. `null` when the plan is successful.',
  ),
  'positionTransfers?': type(type({}))
    .array()
    .describe('Position transfers scheduled between the source and destination models.'),
  'reqID?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Request identifier echoed from the originating request.'),
  'subscriptionStatus?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Describes if the model is in polling mode.'),
  'transfersInstructionId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'Identifier that groups the resulting transfers; supply to downstream submit endpoints.',
    ),
}).describe(
  'Response envelope returned by `/fa/model/tws-invest-divest`, containing the computed allocation plan, cash transfers between models, and any errors or pending position transfers.\n',
)

export type TwsInvestDivestResponse = typeof TwsInvestDivestResponseSchema.infer

export const TypecodesSchema = type
  .enumerated(
    'BA',
    'CA',
    'DA',
    'EA',
    'MF',
    'OE',
    'PR',
    'SE',
    'SG',
    'SM',
    'T2',
    'TO',
    'UA',
    'M8',
    'PS',
    'DL',
    'PT',
    'CB',
    'MS',
    'TD',
    'ST',
    'TI',
    'CT',
  )
  .describe(
    'Many FYI endpoints reference a "typecode" value. The table below lists the available codes and what they correspond to.\n  * `BA` - Borrow Availability\n  * `CA` - Comparable Algo\n  * `DA` - Dividends Advisory\n  * `EA` - Upcoming Earnings\n  * `MF` - Mutual Fund Advisory\n  * `OE` - Option Expiration\n  * `PR` - Portfolio Builder Rebalance\n  * `SE` - Suspend Order on Economic Event\n  * `SG` - Short Term Gain turning Long Term\n  * `SM` - System Messages\n  * `T2` - Assignment Realizing Long-Term Gains\n  * `TO` - Takeover\n  * `UA` - User Alert\n  * `M8` - M871 Trades\n  * `PS` - Platform Use Suggestions\n  * `DL` - Unexercised Option Loss Prevention Reminder\n  * `PT` - Position Transfer\n  * `CB` - Missing Cost Basis\n  * `MS` - Milestones\n  * `TD` - MiFID || 10% Deprecation Notice\n  * `ST` - Save Taxes\n  * `TI` - Trade Idea\n  * `CT` - Cash Transfer\n',
  )

export type Typecodes = typeof TypecodesSchema.infer

export const UserAccountsResponseSchema = type({
  'accounts?': type(type('string').describe('An accessible accountId'))
    .array()
    .describe('Returns an array of all accessible accountIds.'),
  'acctProps?': type({
    'U1234567?': type({
      'hasChildAccounts?': 'boolean',
      'supportsCashQty?': 'boolean',
      'liteUnderPro?': 'boolean',
      'noFXConv?': 'boolean',
      'isProp?': 'boolean',
      'supportsFractions?': 'boolean',
      'allowCustomerTime?': 'boolean',
      'autoFx?': 'boolean',
    }),
  }).describe("Returns an json object for each accessible account's properties."),
  'aliases?': type({ 'U1234567?': 'string' }),
  'allowFeatures?': type({
    'showGFIS?': 'boolean',
    'showEUCostReport?': 'boolean',
    'allowEventContract?': 'boolean',
    'allowFXConv?': 'boolean',
    'allowFinancialLens?': 'boolean',
    'allowMTA?': 'boolean',
    'allowTypeAhead?': 'boolean',
    'allowEventTrading?': 'boolean',
    'snapshotRefreshTimeout?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'liteUser?': 'boolean',
    'showWebNews?': 'boolean',
    'research?': 'boolean',
    'debugPnl?': 'boolean',
    'showTaxOpt?': 'boolean',
    'showImpactDashboard?': 'boolean',
    'allowDynAccount?': 'boolean',
    'allowCrypto?': 'boolean',
    'allowedAssetTypes?': 'string',
    'restrictTradeSubscription?': 'boolean',
    'showUkUserLabels?': 'boolean',
    'sideBySide?': 'boolean',
  }),
  'chartPeriods?': type({
    'STK?': 'string[]',
    'CFD?': 'string[]',
    'OPT?': 'string[]',
    'FOP?': 'string[]',
    'WAR?': 'string[]',
    'IOPT?': 'string[]',
    'FUT?': 'string[]',
    'CASH?': 'string[]',
    'IND?': 'string[]',
    'BOND?': 'string[]',
    'FUND?': 'string[]',
    'CMDTY?': 'string[]',
    'PHYSS?': 'string[]',
    'CRYPTO?': 'string[]',
  }),
  'groups?': 'string[]',
  'profiles?': 'string[]',
  'selectedAccount?': 'string',
  'serverInfo?': type({ 'serverName?': 'string', 'serverVersion?': 'string' }),
  'sessionId?': 'string',
  'isFt?': 'boolean',
  'isPaper?': 'boolean',
})

export type UserAccountsResponse = typeof UserAccountsResponseSchema.infer

export const UtcDateTimeSchema = type('string').describe(
  'UTC datetime string in format YYYYMMDD-hh:mm:ss.',
)

export type UtcDateTime = typeof UtcDateTimeSchema.infer

export const WatchlistDeleteSuccessSchema = type({
  'data?': type({ 'deleted?': type('string').describe('Watchlist ID of the deleted watchlist.') }),
  'action?': type("'context'").describe("Internal use. Always has value 'context'."),
  'MID?': type('string').describe(
    'Internal use. Number of times endpoint has been visited during session.',
  ),
}).describe('Object detailing the successful deletion of a watchlist.')

export type WatchlistDeleteSuccess = typeof WatchlistDeleteSuccessSchema.infer

export const WatchlistsResponseSchema = type({
  'data?': type({
    'scanners_only?': type('boolean').describe(
      'Indicates if query results contain only market scanners.',
    ),
    'show_scanners?': type('boolean').describe(
      'Indicates if market scanners are included in query results.',
    ),
    'bulk_delete?': type('boolean').describe(
      "Indicates if username's watchlists can be bulk-deleted.",
    ),
    'user_lists?': type(
      type({
        'is_open?': type('boolean').describe(
          'Internal use. Indicates if the watchlist is currently in use.',
        ),
        'read_only?': type('boolean').describe('Indicates if the watchlist can be edited.'),
        'name?': type('string').describe('Display name of the watchlist.'),
        'modified?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Unix timestamp in milliseconds of the last modification of the watchlist.'),
        'id?': type('string').describe('Watchlist ID of the watchlist.'),
        'type?': type("'watchlist'").describe("Always has value 'watchlist'."),
      }).describe('Details of a single watchlist.'),
    )
      .array()
      .describe(
        'Array of objects detailing the watchlists saved for the username in use in the current Web API session.',
      ),
  }).describe('Contains the watchlist query results.'),
  'action?': type("'content'").describe("Internal use. Always has value 'content'."),
  'MID?': type('string').describe(
    'Internal use. Number of times endpoint has been visited during session.',
  ),
}).describe(
  'Object containing a successful query for watchlists saved for the username in use in the current Web API session.',
)

export type WatchlistsResponse = typeof WatchlistsResponseSchema.infer

export const AccountIdRequestParamParamsSchema = type('string')
export const AuthorizationHeaderParamParamsSchema = type('string')
export const IsEmpTrackParamsSchema = type('string')
export const MasterUserNameParamsSchema = type('string').narrow(
  (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
)
export const TaxYearRequestParamParamsSchema = type('string')
export const ClientIdPathParamParamsSchema = type('string')
export const ClientInstructionIdPathParamParamsSchema = type('string')
  .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
export const InstructionIdPathParamParamsSchema = type('string')
  .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
export const InstructionSetIdPathParamParamsSchema = type('string')
  .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )

export const Oauth2BearerSecurityScheme = {
  type: 'http',
  description: 'RS256-signed JWT access token signed with your registered private key.',
  scheme: 'bearer',
  bearerFormat: 'JWT',
}
export const SsoBearerSecurityScheme = {
  type: 'http',
  description: 'SSO bearer token.',
  scheme: 'bearer',
  bearerFormat: 'JWT',
}

export const CreateBrowserSessionRequestBodyRequestBody = {
  description: 'Create browser session on behalf of end-user.',
  content: { 'application/jwt': { schema: CreateBrowserSessionRequestSchema } },
  required: true,
}
export const CreateSessionRequestBodyRequestBody = {
  description: 'Create session on behalf of end-user.',
  content: { 'application/jwt': { schema: CreateSessionRequestSchema } },
  required: true,
}
export const SignedJwtEchoRequestBodyRequestBody = {
  description: 'Create a Signed JWT echo request.',
  content: { 'application/jwt': { schema: SignedJwtEchoRequestSchema } },
  required: true,
}

export const BadRequestResponse = {
  description:
    'Missing, empty, non-numeric, or out-of-range parameter. The `error` field is always prefixed with `Bad Request:`.',
  content: {
    'application/json': {
      schema: ErrorResponseSchema,
      examples: {
        missingParam: {
          summary: 'Required parameter absent',
          value: { error: 'Bad Request: Missing required param: userName', statusCode: 400 },
        },
        emptyParam: {
          summary: 'String parameter present but empty or whitespace',
          value: { error: 'Bad Request: userName must not be empty', statusCode: 400 },
        },
        tooLong: {
          summary: 'String parameter exceeds maximum length of 64',
          value: {
            error: 'Bad Request: userName exceeds maximum allowed length of 64',
            statusCode: 400,
          },
        },
        notNumeric: {
          summary: 'Non-numeric or decimal value for an integer parameter',
          value: { error: 'Bad Request: restrictionId must be a numeric value', statusCode: 400 },
        },
        restrictionIdOutOfRange: {
          summary: 'restrictionId ≤ 0',
          value: { error: 'Bad Request: restrictionId is out of range', statusCode: 400 },
        },
        listIdOutOfRange: {
          summary: 'listId ≤ 0 or > 2147483647',
          value: { error: 'Bad Request: listId is out of range', statusCode: 400 },
        },
      },
    },
  },
}
export const CSVResultResponse = {
  description:
    'Always HTTP 200. Inspect the `success` field to determine the outcome. All failure conditions — authentication, authorization, validation, and internal errors — return `success: false`.',
  content: {
    'application/json': {
      schema: CSVResponseSchema,
      examples: {
        success: {
          summary: 'Operation succeeded',
          value: { success: true, requestId: 1, message: 'OK' },
        },
        validationError: {
          summary: 'CSV validation failed — plain string message',
          value: { success: false, requestId: 1, message: 'Invalid CSV: Missing RULE_END' },
        },
        bridgeError: {
          summary: 'CSV validation failed — structured bridge message',
          value: {
            success: false,
            requestId: 1,
            message: { errorCode: 'RULE_PARAM_INVALID', detail: 'Unknown parameter for rule type' },
          },
        },
        authFailure: {
          summary: 'Auth or account resolution failure',
          value: {
            success: false,
            requestId: 1,
            message: 'Master account not specified and not emp track',
          },
        },
        earlyFailure: {
          summary: 'Apply only — body token failure before requestId is parsed',
          value: { success: false, message: 'The token is not active' },
        },
      },
    },
  },
}
export const ForbiddenResponse = {
  description:
    'Resource does not belong to the caller, does not exist, or an unsupported HTTP method was used. All cases return an identical body to prevent ID enumeration.',
  content: {
    'application/json': {
      schema: ErrorResponseSchema,
      examples: { forbidden: { value: { error: 'Access denied', statusCode: 403 } } },
    },
  },
}
export const IServerAccountBadRequestResponse = {
  description: 'bad request; passed input cannot pass initial validation and detected right away',
  content: {
    'application/json; charset=utf-8': {
      schema: ErrorResponse2Schema,
      examples: {
        'invalid-account-id': {
          value: { error: 'Bad Request: accountId is not valid: 11110000', statusCode: 400 },
        },
        'account-is-not-set': {
          value: { error: 'Bad Request: Please query /accounts first', statusCode: 400 },
        },
      },
    },
  },
}
export const InternalErrorResponse = {
  description: 'Internal server error.',
  content: {
    'application/json': {
      schema: ErrorResponseSchema,
      examples: {
        internalError: {
          value: {
            error: 'There was an error processing the request. Please try again.',
            statusCode: 500,
          },
        },
      },
    },
  },
}
export const InternalServerErrorResponse = {
  description:
    'internal server error, returned when incoming request cannot be processed. It can sometimes include subset of bad requests.  For example, wrong accountId passed and it can only be detected later in handling request. Error contains reason of the problem.\n',
  content: { 'application/json': { schema: ErrorOnlyResponseSchema } },
}
export const NoContentResponse = { description: 'no content' }
export const ServiceUnavailableResponse = {
  description:
    'service is unavailable. For example if request takes more than 10s due to some internal service unavailability,  request aborted and this status returned\n',
  content: { 'application/json; charset=utf-8': { schema: ErrorResponse2Schema } },
}
export const UnauthorizedResponse = {
  description: 'Missing, invalid, or unparseable Authorization token.',
  content: {
    'application/json': {
      schema: ErrorResponseSchema,
      examples: { unauthorized: { value: { error: 'Unauthorized', statusCode: 401 } } },
    },
  },
}

export const AccountExampleExample = {
  value: [
    {
      'PrepaidCrypto-Z': false,
      'PrepaidCrypto-P': false,
      accountAlias: null,
      accountId: 'DU123456',
      accountStatus: 1590724800000,
      accountTitle: 'John Smith, LLC',
      accountVan: 'DU123456',
      acctCustType: 'LLC',
      brokerageAccess: true,
      businessType: 'IB_SALES',
      category: '',
      clearingStatus: 'O',
      covestor: false,
      currency: 'USD',
      desc: 'DU123456',
      displayName: 'John Smith, LLC',
      faclient: false,
      ibEntity: 'IBLLC-US',
      id: 'DU123456',
      noClientTrading: false,
      parent: { mmc: [], accountId: '', isMParent: false, isMChild: false, isMultiplex: false },
      trackVirtualFXPortfolio: true,
      tradingType: 'STKNOPT',
      type: 'DEMO',
    },
  ],
}
export const DailyHTMLExample = {
  value: { accountId: 'UXXXX', startDate: '20230102', endDate: '20230102', mimeType: 'text/html' },
}
export const DailyHTMLGZipExample = {
  value: {
    accountId: 'UXXXX',
    startDate: '20230102',
    endDate: '20230102',
    mimeType: 'text/html',
    gzip: true,
  },
}
export const MonthlyPDFExample = {
  value: {
    accountId: 'UXXXX',
    startDate: '202301',
    endDate: '202301',
    mimeType: 'application/pdf',
  },
}

export const getGwApiV1AccountsHandler = defineHandler({
  query: { '~standard': type({ 'accountId?': 'string', 'externalId?': 'string' })['~standard'] },
  response: {
    '~standard': type(FileDetailsResponseSchema).or(ResponseFileResponseSchema)['~standard'],
  },
})

export const postGwApiV1AccountsHandler = defineHandler({
  response: { '~standard': type(StatusResponseSchema).or(RequestInfoResponseSchema)['~standard'] },
})

export const patchGwApiV1AccountsHandler = defineHandler({
  response: { '~standard': type(StatusResponseSchema).or(RequestInfoResponseSchema)['~standard'] },
})

export const postGwApiV1AccountsDocumentsHandler = defineHandler({
  response: { '~standard': StatusResponseSchema['~standard'] },
})

export const getGwApiV1AccountsAccountIdTasksHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
  query: { '~standard': type({ 'type?': "'pending' | 'registration'" })['~standard'] },
  response: {
    '~standard': type(RegistrationTasksResponseSchema).or(PendingTasksResponseSchema)['~standard'],
  },
})

export const postGwApiV1AccountsAccountIdTasksHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
  response: { '~standard': type(TaskActionResponseSchema).array()['~standard'] },
})

export const patchGwApiV1AccountsAccountIdTasksHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
  response: { '~standard': type(TaskActionResponseSchema).array()['~standard'] },
})

export const postGwApiV1BalancesQueryHandler = defineHandler({
  param: { '~standard': type({ 'client-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      instructionType: "'QUERY_WITHDRAWABLE_CASH_EQUITY'",
      instruction: QueryWithdrawableCashEquitySchema,
    })['~standard'],
  },
  response: { '~standard': QueryWithdrawableCashEquityResponseSchema['~standard'] },
})

export const postGwApiV1BankInstructionsHandler = defineHandler({
  param: { '~standard': type({ 'client-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      instructionType:
        "'ACH_INSTRUCTION' | 'OPEN_BANKING_INSTRUCTION' | 'WITHDRAWAL_INSTRUCTION' | 'TRADITIONAL_BANK_INSTRUCTION_VERIFICATION' | 'DELETE_BANK_INSTRUCTION' | 'PREDEFINED_DESTINATION_INSTRUCTION' | 'EDDA_INSTRUCTION'",
      instruction: type(
        type(
          type(
            type(
              type(type(TraditionalBankInstructionVerificationSchema).or(AchInstructionSchema)).or(
                OpenBankingInstructionSchema,
              ),
            ).or(WithdrawalBankInstructionSchema),
          ).or(DeleteBankInstructionSchema),
        ).or(PredefinedDestinationInstructionSchema),
      ).or(EddaInstructionSchema),
    })['~standard'],
  },
  response: { '~standard': AsynchronousInstructionResponseSchema['~standard'] },
})

export const postGwApiV1BankInstructionsQueryHandler = defineHandler({
  param: { '~standard': type({ 'client-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      instructionType:
        "'QUERY_BANK_INSTRUCTION' | 'QUERY_RECENT_RECURRING_EVENTS' | 'QUERY_RECURRING_INSTRUCTIONS'",
      instruction: type(type(QueryBankInstructionSchema).or(QueryRecentRecurringEventsSchema)).or(
        QueryRecurringInstructionsSchema,
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(QueryRecentRecurringEventResponseSchema).or(QueryBankInstructionResponseSchema),
    ).or(QueryRecurringInstructionsResponseSchema)['~standard'],
  },
})

export const postGwApiV1BankInstructionsBulkHandler = defineHandler({
  param: { '~standard': type({ 'client-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      instructionType:
        "'ACH_INSTRUCTION' | 'OPEN_BANKING_INSTRUCTION' | 'WITHDRAWAL_INSTRUCTION' | 'TRADITIONAL_BANK_INSTRUCTION_VERIFICATION' | 'DELETE_BANK_INSTRUCTION' | 'PREDEFINED_DESTINATION_INSTRUCTION' | 'EDDA_INSTRUCTION'",
      instructions: 'unknown[]',
    })['~standard'],
  },
  response: {
    '~standard': type(AsynchronousInstructionSetResponseSchema).or(BulkMultiStatusResponseSchema)[
      '~standard'
    ],
  },
})

export const postGwApiV1EchoSignedJwtHandler = defineHandler({
  response: { '~standard': EchoResponseSchema['~standard'] },
})

export const postGwApiV1ExternalAssetTransfersHandler = defineHandler({
  param: { '~standard': type({ 'client-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      instructionType:
        "'DWAC' | 'FOP' | 'COMPLEX_ASSET_TRANSFER' | 'EXTERNAL_POSITION_TRANSFER' | 'ISA_TRANSFER'",
      instruction: type(
        type(
          type(type(FopInstructionSchema).or(DwacInstructionSchema)).or(
            ComplexAssetTransferInstructionSchema,
          ),
        ).or(ExternalPositionTransferSchema),
      ).or(IsaTransferInstructionSchema),
    })['~standard'],
  },
  response: { '~standard': AsynchronousInstructionResponseSchema['~standard'] },
})

export const postGwApiV1ExternalAssetTransfersBulkHandler = defineHandler({
  param: { '~standard': type({ 'client-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      instructionType: "'DWAC' | 'FOP' | 'COMPLEX_ASSET_TRANSFER' | 'EXTERNAL_POSITION_TRANSFER'",
      instructions: 'unknown[]',
    })['~standard'],
  },
  response: {
    '~standard': type(AsynchronousInstructionSetResponseSchema).or(BulkMultiStatusResponseSchema)[
      '~standard'
    ],
  },
})

export const postGwApiV1ExternalCashTransfersHandler = defineHandler({
  param: { '~standard': type({ 'client-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      instructionType: "'DEPOSIT' | 'WITHDRAWAL'",
      instruction: type(DepositFundsInstructionSchema).or(WithdrawFundsInstructionSchema),
    })['~standard'],
  },
  response: { '~standard': AsynchronousInstructionResponseSchema['~standard'] },
})

export const postGwApiV1ExternalCashTransfersQueryHandler = defineHandler({
  param: { '~standard': type({ 'client-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      instructionType: "'QUERY_WITHDRAWABLE_FUNDS' | 'QUERY_IRA_CONTRIBUTIONS'",
      instruction: type(QueryWithdrawableFundsSchema).or(QueryIRAContributionsSchema),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(QueryWithdrawableAmountsResponseSchema).or(
        QueryWithdrawableAmountsWithoutOriginHoldResponseSchema,
      ),
    ).or(AsynchronousInstructionResponseSchema)['~standard'],
  },
})

export const postGwApiV1ExternalCashTransfersBulkHandler = defineHandler({
  param: { '~standard': type({ 'client-id': 'string' })['~standard'] },
  json: {
    '~standard': type({ instructionType: "'DEPOSIT' | 'WITHDRAWAL'", instructions: 'unknown[]' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type(AsynchronousInstructionSetResponseSchema).or(BulkMultiStatusResponseSchema)[
      '~standard'
    ],
  },
})

export const postGwApiV1InstructionsCancelHandler = defineHandler({
  param: { '~standard': type({ 'client-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      instructionType: "'CANCEL_INSTRUCTION'",
      instruction: CancelInstructionSchema,
    })['~standard'],
  },
  response: { '~standard': SynchronousInstructionResponseSchema['~standard'] },
})

export const postGwApiV1InstructionsCancelBulkHandler = defineHandler({
  param: { '~standard': type({ 'client-id': 'string' })['~standard'] },
  json: {
    '~standard': type({ instructionType: "'CANCEL_INSTRUCTION'", instructions: 'unknown[]' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type(AsynchronousInstructionSetResponseSchema).or(BulkMultiStatusResponseSchema)[
      '~standard'
    ],
  },
})

export const postGwApiV1InstructionsQueryHandler = defineHandler({
  param: { '~standard': type({ 'client-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      instructionType: "'QUERY_RECENT_INSTRUCTIONS'",
      instruction: QueryRecentInstructionsSchema,
    })['~standard'],
  },
  response: { '~standard': AsynchronousInstructionResponseSchema['~standard'] },
})

export const postGwApiV1InternalAssetTransfersHandler = defineHandler({
  param: { '~standard': type({ 'client-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      instructionType: "'INTERNAL_POSITION_TRANSFER'",
      instruction: InternalPositionTransferInstructionSchema,
    })['~standard'],
  },
  response: { '~standard': AsynchronousInstructionResponseSchema['~standard'] },
})

export const postGwApiV1InternalAssetTransfersBulkHandler = defineHandler({
  param: { '~standard': type({ 'client-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      instructionType: "'INTERNAL_POSITION_TRANSFER'",
      instructions: 'unknown[]',
    })['~standard'],
  },
  response: {
    '~standard': type(AsynchronousInstructionSetResponseSchema).or(BulkMultiStatusResponseSchema)[
      '~standard'
    ],
  },
})

export const postGwApiV1InternalCashTransfersHandler = defineHandler({
  param: { '~standard': type({ 'client-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      instructionType: "'INTERNAL_CASH_TRANSFER'",
      instruction: InternalCashTransferInstructionSchema,
    })['~standard'],
  },
  response: {
    '~standard': type(SynchronousInstructionResponseSchema).or(
      AsynchronousInstructionResponseSchema,
    )['~standard'],
  },
})

export const postGwApiV1InternalCashTransfersBulkHandler = defineHandler({
  param: { '~standard': type({ 'client-id': 'string' })['~standard'] },
  json: {
    '~standard': type({ instructionType: "'INTERNAL_CASH_TRANSFER'", instructions: 'unknown[]' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type(AsynchronousInstructionSetResponseSchema).or(BulkMultiStatusResponseSchema)[
      '~standard'
    ],
  },
})

export const postGwApiV1RestrictionsHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  response: { '~standard': CSVResponseSchema['~standard'] },
})

export const postGwApiV1RestrictionsVerifyHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  response: { '~standard': CSVResponseSchema['~standard'] },
})

export const postGwApiV1SsoBrowserSessionsHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  response: { '~standard': CreateBrowserSessionResponseSchema['~standard'] },
})

export const postGwApiV1SsoSessionsHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  response: { '~standard': CreateSessionResponseSchema['~standard'] },
})

export const postGwApiV1StatementsHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  json: { '~standard': StmtRequestSchema['~standard'] },
  response: { '~standard': GetStatementsResponseSchema['~standard'] },
})

export const postGwApiV1TaxDocumentsHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  json: { '~standard': TaxFormRequestSchema['~standard'] },
  response: { '~standard': TaxFormResponseSchema['~standard'] },
})

export const postGwApiV1TaxVouchersHandler = defineHandler({
  header: { '~standard': type({ 'x-request-id?': 'string' })['~standard'] },
  response: { '~standard': type(TaxVoucherDTOSchema).array()['~standard'] },
})

export const postGwApiV1TradeConfirmationsHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  json: { '~standard': TradeConfirmationRequestSchema['~standard'] },
  response: { '~standard': TradeConfirmationResponseSchema['~standard'] },
})

export const postGwApiV2ExternalAssetTransfersHandler = defineHandler({
  param: { '~standard': type({ 'client-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      instructionType: "'DWAC' | 'FOP' | 'COMPLEX_ASSET_TRANSFER' | 'EXTERNAL_POSITION_TRANSFER'",
      instruction: type(
        type(type(FopInstructionV2Schema).or(DwacInstructionV2Schema)).or(
          ComplexAssetTransferInstructionV2Schema,
        ),
      ).or(ExternalPositionTransferV2Schema),
    })['~standard'],
  },
  response: { '~standard': AsynchronousInstructionResponseSchema['~standard'] },
})

export const postGwApiV2ExternalAssetTransfersBulkHandler = defineHandler({
  param: { '~standard': type({ 'client-id': 'string' })['~standard'] },
  json: {
    '~standard': type({
      instructionType: "'DWAC' | 'FOP' | 'COMPLEX_ASSET_TRANSFER' | 'EXTERNAL_POSITION_TRANSFER'",
      instructions: 'unknown[]',
    })['~standard'],
  },
  response: {
    '~standard': type(AsynchronousInstructionSetResponseSchema).or(BulkMultiStatusResponseSchema)[
      '~standard'
    ],
  },
})

export const getGwApiV1AccountsAccountIdStatusHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
  response: { '~standard': AccountStatusResponseSchema['~standard'] },
})

export const patchGwApiV1AccountsAccountIdStatusHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
  response: { '~standard': AccountStatusResponseSchema['~standard'] },
})

export const getGwApiV1RequestsRequestIdStatusHandler = defineHandler({
  param: {
    '~standard': type({
      requestId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  query: { '~standard': type({ type: "'response' | 'update'" })['~standard'] },
  response: {
    '~standard': type(AmRequestStatusResponseSchema).or(StatusResponseSchema)['~standard'],
  },
})

export const patchGwApiV1RequestsRequestIdStatusHandler = defineHandler({
  param: {
    '~standard': type({
      requestId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': AmRequestStatusResponseSchema['~standard'] },
})

export const getGwApiV1AccountsLoginMessagesHandler = defineHandler({
  query: {
    '~standard': type({
      loginMessageRequest: type({
        startDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        endDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'status?':
          "'N' | 'O' | 'P' | 'C' | 'A' | 'E' | 'F' | 'I' | 'J' | 'L' | 'M' | 'R' | 'W' | 'Q'",
        'type?': 'string',
      }),
    })['~standard'],
  },
  response: { '~standard': LoginMessageResponseSchema['~standard'] },
})

export const getGwApiV1AccountsStatusHandler = defineHandler({
  query: {
    '~standard': type({
      accountStatusRequest: type({
        startDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        endDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'status?':
          "'N' | 'O' | 'P' | 'C' | 'A' | 'E' | 'F' | 'I' | 'J' | 'L' | 'M' | 'R' | 'W' | 'Q'",
      }),
    })['~standard'],
  },
  response: { '~standard': AccountStatusBulkResponseSchema['~standard'] },
})

export const getGwApiV1AccountsAccountIdDetailsHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
  response: { '~standard': AccountDetailsResponseSchema['~standard'] },
})

export const getGwApiV1AccountsAccountIdKycHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
  response: { '~standard': Au10TixDetailResponseSchema['~standard'] },
})

export const getGwApiV1AccountsAccountIdLoginMessagesHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
  query: { '~standard': type({ 'type?': 'string' })['~standard'] },
  response: { '~standard': LoginMessageResponseSchema['~standard'] },
})

export const getGwApiV1ClientInstructionsClientInstructionIdHandler = defineHandler({
  param: {
    '~standard': type({
      'client-id': 'string',
      clientInstructionId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type(
          type(type(InstructionPollingResponseSchema).or(InstructionResponseSchema)).or(
            QueryRecentInstructionResponseSchema,
          ),
        ).or(DepositFundsPollingResponseSchema),
      ).or(QueryIRAContributionsResponseSchema),
    ).or(InstructionResponseSchema)['~standard'],
  },
})

export const getGwApiV1EchoHttpsHandler = defineHandler({
  response: { '~standard': EchoResponseSchema['~standard'] },
})

export const getGwApiV1EnumerationsComplexAssetTransferHandler = defineHandler({
  param: { '~standard': type({ 'client-id': 'string' })['~standard'] },
  query: { '~standard': type({ instructionType: 'string' })['~standard'] },
  response: { '~standard': GetBrokerListResponseSchema['~standard'] },
})

export const getGwApiV1EnumerationsEnumerationTypeHandler = defineHandler({
  param: { '~standard': type({ enumeration: EnumerationTypeSchema })['~standard'] },
  query: {
    '~standard': type({
      'currency?': 'string',
      'ibEntity?': 'string',
      'mdStatusNonPro?': 'string',
      'form-number?': 'string',
      'language?':
        "'en' | 'ar' | 'de' | 'es' | 'fr' | 'he' | 'hu' | 'it' | 'ja' | 'nl' | 'pt' | 'ru' | 'zh_CN' | 'zh_TW'",
      'accountId?': 'string',
      'userName?': 'string',
      'type?': 'string',
      'citizenship?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    })['~standard'],
  },
  response: { '~standard': EnumerationResponseSchema['~standard'] },
})

export const getGwApiV1FormsHandler = defineHandler({
  query: {
    '~standard': type({
      'formNo?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('string')
            .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            ),
        ).array(),
      ),
      'getDocs?': 'string',
      'fromDate?': 'string',
      'toDate?': 'string',
      'language?': 'string',
      'projection?': "'PAYLOAD' | 'DOCS' | 'NONE'",
    })['~standard'],
  },
  response: { '~standard': FormFileResponseSchema['~standard'] },
})

export const getGwApiV1FormsRequiredFormsHandler = defineHandler({
  query: {
    '~standard': type({
      requiredFormsRequest: type({
        'residenceCountry?': 'string',
        'accountType?': 'string',
        'applicantType?': 'string',
        'processType?': 'string',
        'ira?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'iraType?': 'string',
        'requestedSYEP?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'requestedFCBP?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'additionalAccount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'additionalApplicant?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'mifidCategory?': 'string',
        'tradingPermissions?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'capability?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'faTradingAccount?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    })['~standard'],
  },
  response: { '~standard': RequiredFormsResponseSchema['~standard'] },
})

export const getGwApiV1InstructionSetsInstructionSetIdHandler = defineHandler({
  param: {
    '~standard': type({
      'client-id': 'string',
      instructionSetId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': BulkMultiStatusResponseSchema['~standard'] },
})

export const getGwApiV1InstructionsInstructionIdHandler = defineHandler({
  param: {
    '~standard': type({
      'client-id': 'string',
      instructionId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type(
          type(type(InstructionPollingResponseSchema).or(InstructionResponseSchema)).or(
            QueryRecentInstructionResponseSchema,
          ),
        ).or(DepositFundsPollingResponseSchema),
      ).or(QueryIRAContributionsResponseSchema),
    ).or(InstructionResponseSchema)['~standard'],
  },
})

export const getGwApiV1ParticipatingBanksHandler = defineHandler({
  param: { '~standard': type({ 'client-id': 'string' })['~standard'] },
  query: { '~standard': type({ type: 'string' })['~standard'] },
  response: { '~standard': GetParticipatingListResponseSchema['~standard'] },
})

export const getGwApiV1RequestsHandler = defineHandler({
  query: {
    '~standard': type({
      requestDetails: type({
        startDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        endDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000')),
        'status?':
          "'N' | 'O' | 'P' | 'C' | 'A' | 'E' | 'F' | 'I' | 'J' | 'L' | 'M' | 'R' | 'W' | 'Q'",
      }),
    })['~standard'],
  },
  response: { '~standard': RequestDetailsResponseSchema['~standard'] },
})

export const getGwApiV1RestrictionsAccountHandler = defineHandler({
  query: {
    '~standard': type({
      masterUserName: type('string').narrow(
        (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
      ),
      accountId: type('string').narrow(
        (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
      ),
      'isEmpTrack?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  response: { '~standard': AccountRestrictionsResponseSchema['~standard'] },
})

export const getGwApiV1RestrictionsIdsHandler = defineHandler({
  query: {
    '~standard': type({
      masterUserName: type('string').narrow(
        (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
      ),
      'isEmpTrack?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  response: { '~standard': MasterRestrictionsResponseSchema['~standard'] },
})

export const getGwApiV1RestrictionsListHandler = defineHandler({
  query: {
    '~standard': type({
      masterUserName: type('string').narrow(
        (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
      ),
      listId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 2147483647n || ctx.mustBe('at most 2147483647')),
      'isEmpTrack?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  response: { '~standard': ListDetailsResponseSchema['~standard'] },
})

export const getGwApiV1RestrictionsListsIdsHandler = defineHandler({
  query: {
    '~standard': type({
      masterUserName: type('string').narrow(
        (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
      ),
      'isEmpTrack?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  response: { '~standard': MasterListIdsResponseSchema['~standard'] },
})

export const getGwApiV1RestrictionsRestrictionHandler = defineHandler({
  query: {
    '~standard': type({
      masterUserName: type('string').narrow(
        (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
      ),
      restrictionId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      'isEmpTrack?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  response: { '~standard': RestrictionDetailsResponseSchema['~standard'] },
})

export const getGwApiV1RestrictionsRestrictionScopeHandler = defineHandler({
  query: {
    '~standard': type({
      masterUserName: type('string').narrow(
        (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
      ),
      restrictionId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1')),
      'isEmpTrack?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  response: { '~standard': RestrictionScopeResponseSchema['~standard'] },
})

export const getGwApiV1RestrictionsUserHandler = defineHandler({
  query: {
    '~standard': type({
      masterUserName: type('string').narrow(
        (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
      ),
      userName: type('string').narrow(
        (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
      ),
      'isEmpTrack?': 'string',
    })['~standard'],
  },
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  response: { '~standard': UserRestrictionsResponseSchema['~standard'] },
})

export const getGwApiV1StatementsAvailableHandler = defineHandler({
  query: { '~standard': type({ accountId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  response: { '~standard': GetAvailableStmtDatesResponseSchema['~standard'] },
})

export const getGwApiV1TaxDocumentsAvailableHandler = defineHandler({
  query: { '~standard': type({ accountId: 'string', year: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  response: { '~standard': GetAvailableTaxFormsResponseSchema['~standard'] },
})

export const getGwApiV1TaxVouchersActiveCountriesHandler = defineHandler({
  header: { '~standard': type({ 'x-request-id?': 'string' })['~standard'] },
  response: { '~standard': type(CountrySchema).array()['~standard'] },
})

export const getGwApiV1TaxVouchersDividendsHandler = defineHandler({
  query: {
    '~standard': type({ custAcctId: 'string', year: 'string', countryCode: 'string' })['~standard'],
  },
  header: { '~standard': type({ 'x-request-id?': 'string' })['~standard'] },
  response: { '~standard': type(DividendDTOSchema).array()['~standard'] },
})

export const getGwApiV1TaxVouchersYearsHandler = defineHandler({
  header: { '~standard': type({ 'x-request-id?': 'string' })['~standard'] },
  response: {
    '~standard': type(
      type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    ).array()['~standard'],
  },
})

export const getGwApiV1TaxVouchersRequestIdDownloadHandler = defineHandler({
  param: { '~standard': type({ requestPublicId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-request-id?': 'string' })['~standard'] },
})

export const getGwApiV1TaxVouchersRequestIdStateHandler = defineHandler({
  param: { '~standard': type({ requestPublicId: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-request-id?': 'string' })['~standard'] },
  response: { '~standard': TaxVoucherDTOSchema['~standard'] },
})

export const getGwApiV1TradeConfirmationsAvailableHandler = defineHandler({
  query: { '~standard': type({ accountId: 'string' })['~standard'] },
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  response: { '~standard': GetAvailableTradeConfirmationDatesResponseSchema['~standard'] },
})

export const getGwApiV1ValidationsUsernamesUsernameHandler = defineHandler({
  param: { '~standard': type({ username: 'string' })['~standard'] },
  response: { '~standard': UserNameAvailableResponseSchema['~standard'] },
})

export const postOauth2ApiV1TokenHandler = defineHandler({
  form: { '~standard': TokenRequestSchema['~standard'] },
  response: { '~standard': TokenResponseSchema['~standard'] },
})

export const postV1ApiFaFaPresetGetHandler = defineHandler({
  json: {
    '~standard': type({
      reqID: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Request identifier to uniquely track a request.'),
    })['~standard'],
  },
  response: { '~standard': ModelPresetsResponseSchema['~standard'] },
})

export const postV1ApiFaFaPresetSaveHandler = defineHandler({
  json: { '~standard': ModelPresetsResponseSchema['~standard'] },
  response: {
    '~standard': type({
      'error?': type('string').describe('Report the behavior when attempting to save.'),
      'reqID?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Request identifier to uniquely track a request.'),
      'subscriptionStatus?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Describes if the model is in polling mode.'),
      'success?': type('boolean').describe(
        'Signifies that the request was successfully submitted.',
      ),
    })['~standard'],
  },
})

export const postV1ApiFaIsFullMasterHandler = defineHandler({
  json: {
    '~standard': type({
      reqID: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Request identifier to uniquely track a request.'),
      'subscriptionKey?': type('string').describe(
        'Subscription key. Send an empty string on the initial request.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'isFullMaster?': type('boolean').describe(
        'True if the authenticated advisor is a full master account.',
      ),
      'reqID?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Request identifier to uniquely track a request.'),
      'subscriptionStatus?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Describes if the model is in polling mode.'),
    })['~standard'],
  },
})

export const postV1ApiFaModelAccountsDetailsHandler = defineHandler({
  json: {
    '~standard': type({
      'calcPnls?': type('boolean').describe('Determine if Profit and Loss values'),
      'model?': type('string').describe('Request model to pull account details from.'),
      'reqID?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Request identifier to uniquely track a request.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'accountInfoList?': type(
        type({
          'account?': type('string').describe('Account identifier.'),
          'accountImbalance?': type('string').describe(
            "Account's imbalance from the target allocation.",
          ),
          'alias?': type('string').describe('Account alias.'),
          'baseCcyAccount?': type('string').describe('Base currency of the account.'),
          'costBasis?': type('string').describe('Cost basis.'),
          'exchangeRate?': type('number').describe(
            'Exchange rate of the account base currency to the model base currency.',
          ),
          'nlv?': type('string').describe('The net liquidation value of the instrument.'),
          'numInstrumentsOutsideRange?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The number of instruments held by the account outside of the alloted range from the presets.',
            ),
          'unrealizedPnL?': type('string').describe(
            'The unrealized profit and loss of the model within the account.',
          ),
        }),
      )
        .array()
        .describe('Collection of accounts held in the model.'),
      'baseCcyMaster?': type('string').describe('Base currency of the model.'),
      'model?': type('string').describe('Model retrieving accounts from.'),
      'reqID?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Unique identifier for the request.'),
    })['~standard'],
  },
})

export const postV1ApiFaModelCashAnalyzerHandler = defineHandler({
  json: {
    '~standard': type({
      reqID: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Request identifier to uniquely track a request.'),
      'subscriptionKey?': type('string').describe(
        'Subscription key. Send an empty string on the initial request.',
      ),
    })['~standard'],
  },
  response: { '~standard': CashAnalyzerResponseSchema['~standard'] },
})

export const postV1ApiFaModelInvestDivestHandler = defineHandler({
  json: {
    '~standard': type({
      'reqID?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Request identifier to uniquely track a request.'),
      'model?': type('string').describe('Define the model to invest accounts into.'),
      'accountList?': type(
        type({
          'account?': type('string').describe('Account identifier to invest.'),
          'amtToInvest?': type('number').describe(
            'Amount of cash to invest in the model from the account.',
          ),
        }),
      )
        .array()
        .describe('Collection of accounts to invest in a model.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'reqID?': type('string').describe('Request identifier to uniquely track a request.'),
      'subscriptionStatus?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Describes if the model is in polling mode.'),
    })['~standard'],
  },
})

export const postV1ApiFaModelInvestDivestPositionsHandler = defineHandler({
  json: {
    '~standard': type({
      'reqID?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Request identifier to uniquely track a request.'),
      'model?': type('string').describe('Define the model to retrieve accounts from.'),
      'subscriptionStatus?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Describes if the model is in polling mode.'),
    })['~standard'],
  },
  response: { '~standard': GetInvestedAccountsSummarySchema['~standard'] },
})

export const postV1ApiFaModelListHandler = defineHandler({
  json: {
    '~standard': type({
      reqID: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Request identifier to uniquely track a request.'),
    })['~standard'],
  },
  response: { '~standard': ModelListResponseSchema['~standard'] },
})

export const postV1ApiFaModelPositionsHandler = defineHandler({
  json: {
    '~standard': type({
      'reqID?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Request identifier to uniquely track a request.'),
      'model?': type('string').describe('Name of your model.'),
      'sortField?': type(
        "'actual' | 'actualRangeMax' | 'actualRangeMin' | 'ccy' | 'conid' | 'dlv' | 'instrumentImbalance' | 'instrument' | 'mismatchType' | 'mv' | 'position' | 'target'",
      ).describe(
        "Field to sort the response by.\n  * `actual` - Current actual model allocation for the instrument.\n  * `actualRangeMax` - Maximum actual model allocation allowed for the instrument.\n  * `actualRangeMin` - Minimum actual model allocation allowed for the instrument.\n  * `ccy` - Currency of the instrument.\n  * `conid` - Contract identifier, or conid.\n  * `dlv` - Market value.\n  * `instrumentImbalance` - How far an instrument's actual allocation is from its model.\n  * `instrument` - Symbol of the security.\n  * `mv` - Market value of the model position.\n  * `position` - Number of shares held by the model.\n  * `target` - Target percentage of an instrument held within a model.\n",
      ),
      'sortDirection?': type("'ASC' | 'DESC'").describe(
        'Direction to sort the request by.\n * `ASC` - Sort from greatest to smallest.\n * `DESC` - Sort from smallest to greatest.\n',
      ),
      'limit?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Maximum number of positions to return.'),
    })['~standard'],
  },
  response: { '~standard': ModelPositionResponseSchema['~standard'] },
})

export const postV1ApiFaModelRebalanceToExistingTargetsHandler = defineHandler({
  json: {
    '~standard': type({
      reqID: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Request identifier to uniquely track a request.'),
      model: type('string').describe('Name of the model to rebalance.'),
      'subscriptionKey?': type('string').describe(
        'Subscription key returned by a prior polling response. Send an empty string on the initial request; supply the returned key on follow-up poll requests.\n',
      ),
    })['~standard'],
  },
  response: { '~standard': RebalanceSubscriptionResponseSchema['~standard'] },
})

export const postV1ApiFaModelRebalanceToNewTargetsHandler = defineHandler({
  json: {
    '~standard': type({
      reqID: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Request identifier to uniquely track a request.'),
      model: type('string').describe('Name of the model to rebalance.'),
      positionTargets: type(
        type({
          'conid?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Contract identifier for the instrument to target.'),
          'target?': type('number').describe(
            'Target allocation for the instrument, expressed as a fraction of the model (e.g. `0.3` = 30%).',
          ),
          'locked?': type('boolean').describe(
            'Whether the target is locked and should not be adjusted by the rebalancer.',
          ),
        }),
      )
        .array()
        .describe('Full replacement list of position targets for the model.'),
      cashTargets: type(
        type({
          'ccy?': type('string').describe('Currency code of the cash target (ISO 4217).'),
          'target?': type('number').describe(
            'Target allocation for the currency, expressed as a fraction of the model.',
          ),
          'locked?': type('boolean').describe(
            'Whether the cash target is locked and should not be adjusted by the rebalancer.',
          ),
        }),
      )
        .array()
        .describe('Full replacement list of currency cash targets for the model.'),
      'subscriptionKey?': type('string').describe(
        'Subscription key returned by a prior polling response. Send an empty string on the initial request; supply the returned key on follow-up poll requests.\n',
      ),
    })['~standard'],
  },
  response: { '~standard': RebalanceSubscriptionResponseSchema['~standard'] },
})

export const postV1ApiFaModelRebalanceToSpecificTargetsHandler = defineHandler({
  json: {
    '~standard': type({
      reqID: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Request identifier to uniquely track a request.'),
      model: type('string').describe('Name of the model to rebalance.'),
      positionTargets: type(
        type({
          'conid?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Contract identifier for the instrument to target.'),
          'target?': type('number').describe(
            'Target allocation for the instrument, expressed as a fraction of the model.',
          ),
          'locked?': type('boolean').describe(
            'Whether the target is locked and should not be adjusted by the rebalancer.',
          ),
        }),
      )
        .array()
        .describe(
          'Position targets to override for the model. Only these instruments are adjusted; the rest of the model is preserved.',
        ),
      'subscriptionKey?': type('string').describe(
        'Subscription key. Send an empty string on the initial request.',
      ),
    })['~standard'],
  },
  response: { '~standard': RebalanceAllocationPreviewSchema['~standard'] },
})

export const postV1ApiFaModelSaveHandler = defineHandler({
  json: {
    '~standard': type({
      cashTargets: type(
        type({
          'ccy?': type('string').describe('Currency code to hold positions.'),
          'target?': type('number').describe(
            'Percentage of model to distribute to the given currency.',
          ),
        }),
      )
        .array()
        .describe('Array target cash objects'),
      desc: type('string').describe('Personal description of model to read in IBKR GUI elements.'),
      isStatic: type('boolean').describe(
        'Determine if investing and rebalancing should be handled statically or dynamically.\n * `true` - Static models will always use the original targets.\n * `false` - Dynamic models will adjust allocation in response to market movements.\n',
      ),
      model: type('string').describe('Name of your model.'),
      positionTargets: type(
        type({
          'conid?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Contract identifier, conid, to designate which security to hold.'),
          'target?': type('number').describe(
            'Percentage of model to distribute to the given currency.',
          ),
        }),
      )
        .array()
        .describe('List containing all contracts to hold in the model.'),
      reqID: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Request identifier to uniquely track a request.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'reqID?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Request identifier to uniquely track a request.'),
      'success?': type('boolean').describe(
        'Signifies that the request was successfully submitted.',
      ),
    })['~standard'],
  },
})

export const postV1ApiFaModelSubmitTransfersHandler = defineHandler({
  json: {
    '~standard': type({
      'reqID?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Request identifier to uniquely track a request.'),
      'fpOrderId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Order identifier to monitor the order transmissions. Will be set to a valid id if and only if any transfers are present in the response. Otherwise, -1 is returned.',
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'reqID?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Request identifier to uniquely track a request.'),
      'success?': type('boolean').describe(
        'Signifies that the request was successfully submitted.',
      ),
    })['~standard'],
  },
})

export const postV1ApiFaModelSummaryHandler = defineHandler({
  json: {
    '~standard': type({
      'reqID?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Request identifier to uniquely track a request.'),
      'model?': type('string').describe('Name of your model.'),
    })['~standard'],
  },
  response: { '~standard': ModelSummaryResponseSchema['~standard'] },
})

export const postV1ApiFaModelTwsInvestDivestHandler = defineHandler({
  json: {
    '~standard': type({
      reqID: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Request identifier to uniquely track a request.'),
      'account?': type('string').describe(
        'Single U-account identifier submitting the invest/divest instructions. Mutually exclusive with `accountList` and `group`.\n',
      ),
      'accountList?': type('string[]').describe(
        'Explicit list of U-account identifiers to invest/divest. Each `amtToInvest` value in `modelList` is divided equally across the listed accounts. Mutually exclusive with `account` and `group`.\n',
      ),
      'group?': type('string').describe(
        'Name of an FA pre-trade allocation group whose member accounts should receive the invest/divest instructions. Use `"All"` to target every account under the advisor. When supplied, each `amtToInvest` value in `modelList` is divided equally across the resolved group members. Mutually exclusive with `account` and `accountList`.\n',
      ),
      modelList: type(
        type({
          'investCurrency?': type('string').describe(
            'Currency (ISO 4217) of the invest/divest amount.',
          ),
          'amtToInvest?': type('number').describe(
            'Amount of cash to invest into the model. Use a negative value to divest.',
          ),
          'model?': type('string').describe('Destination model for the invest/divest instruction.'),
        }),
      )
        .array()
        .describe('List of invest/divest instructions, one per model destination.'),
      'subscriptionKey?': type('string').describe(
        'Subscription key. Send an empty string on the initial request.',
      ),
    })['~standard'],
  },
  response: { '~standard': TwsInvestDivestResponseSchema['~standard'] },
})

export const postV1ApiFyiDeliveryoptionsDeviceHandler = defineHandler({
  json: { '~standard': FyiEnableDeviceOptionSchema['~standard'] },
  response: { '~standard': FyiVTSchema['~standard'] },
})

export const postV1ApiFyiSettingsTypecodeHandler = defineHandler({
  param: { '~standard': type({ typecode: TypecodesSchema })['~standard'] },
  json: {
    '~standard': type({
      'enabled?': type('boolean').describe('the notification should be enabled or disabled.'),
    })['~standard'],
  },
  response: { '~standard': FyiVTSchema['~standard'] },
})

export const postV1ApiIserverAccountHandler = defineHandler({
  json: {
    '~standard': type({
      'acctId?': type('string').describe(
        'Identifier for the unique account to retrieve information from.',
      ),
    })['~standard'],
  },
  response: { '~standard': SetAccountResponseSchema['~standard'] },
})

export const getV1ApiIserverAccountAllocationGroupHandler = defineHandler({
  response: { '~standard': AllocationGroupsSchema['~standard'] },
})

export const putV1ApiIserverAccountAllocationGroupHandler = defineHandler({
  json: {
    '~standard': type({
      name: type('string').describe(
        'Name used to refer to your allocation group. If prev_name is specified, this will become the new name of the group.',
      ),
      'prev_name?': type('string').describe(
        'Can be used to rename a group. Using this field will recognize the previous name, while the "name" filed will mark the updated name.',
      ),
      accounts: type(
        type({
          name: type('string').describe('The accountId of a given sub-account.'),
          'amount?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The total distribution value for each sub-account for user-defined allocation methods.',
            ),
        }),
      )
        .array()
        .describe(
          'An array of accounts that should be held in the allocation group and, if using a User-specified allocaiton method, the value correlated to the allocation.',
        ),
      default_method: AllocationMethodSchema,
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postV1ApiIserverAccountAllocationGroupHandler = defineHandler({
  json: {
    '~standard': type({
      name: type('string').describe(
        'Name used to refer to your allocation group. If prev_name is specified, this will become the new name of the group.',
      ),
      accounts: type(
        type({
          name: type('string').describe('The accountId of a given sub-account.'),
          'amount?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe(
              'The total distribution value for each sub-account for user-defined allocation methods.',
            ),
        }),
      )
        .array()
        .describe(
          'An array of accounts that should be held in the allocation group and, if using a User-specified allocaiton method, the value correlated to the allocation.',
        ),
      default_method: AllocationMethodSchema,
    })['~standard'],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postV1ApiIserverAccountAllocationGroupDeleteHandler = defineHandler({
  json: {
    '~standard': type({ name: type('string').describe('Name of an existing allocation group.') })[
      '~standard'
    ],
  },
  response: { '~standard': type({ 'success?': 'boolean' })['~standard'] },
})

export const postV1ApiIserverAccountAllocationGroupSingleHandler = defineHandler({
  json: {
    '~standard': type({ name: type('string').describe('Name of an existing allocation group.') })[
      '~standard'
    ],
  },
  response: { '~standard': AllocationGroupSchema['~standard'] },
})

export const getV1ApiIserverAccountAllocationPresetsHandler = defineHandler({
  response: { '~standard': PresetsSchema['~standard'] },
})

export const postV1ApiIserverAccountAllocationPresetsHandler = defineHandler({
  json: { '~standard': PresetsSchema['~standard'] },
  response: {
    '~standard': type({
      'success?': type('boolean').describe(
        'Signifies that the request was successfully submitted.',
      ),
    })['~standard'],
  },
})

export const postV1ApiIserverAccountAccountIdAlertHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
  json: { '~standard': AlertCreationRequestSchema['~standard'] },
  response: { '~standard': AlertCreationResponseSchema['~standard'] },
})

export const postV1ApiIserverAccountAccountIdAlertActivateHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
  json: { '~standard': AlertActivationRequestSchema['~standard'] },
  response: { '~standard': AlertActivationResponseSchema['~standard'] },
})

export const postV1ApiIserverAccountAccountIdOrderOrderIdHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', orderId: 'string' })['~standard'] },
  json: { '~standard': SingleOrderSubmissionRequestSchema['~standard'] },
  response: {
    '~standard': type(
      type(type(OrderSubmitSuccessSchema).or(OrderSubmitErrorSchema)).or(OrderReplyMessageSchema),
    ).or(AdvancedOrderRejectSchema)['~standard'],
  },
})

export const deleteV1ApiIserverAccountAccountIdOrderOrderIdHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', orderId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'extOperator?': 'string',
      'manualIndicator?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'manualCancelTime?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(OrderCancelSuccessSchema).or(OrderSubmitErrorSchema)['~standard'] },
})

export const postV1ApiIserverAccountAccountIdOrdersHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
  json: { '~standard': OrdersSubmissionRequestSchema['~standard'] },
  response: {
    '~standard': type(
      type(type(OrderSubmitSuccessSchema).or(OrderReplyMessageSchema)).or(OrderSubmitErrorSchema),
    ).or(AdvancedOrderRejectSchema)['~standard'],
  },
})

export const postV1ApiIserverAccountAccountIdOrdersWhatifHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
  json: { '~standard': OrdersSubmissionRequestSchema['~standard'] },
  response: { '~standard': OrderPreviewSchema['~standard'] },
})

export const postV1ApiIserverAccountModelCodeOrdersHandler = defineHandler({
  param: { '~standard': type({ modelCode: 'string' })['~standard'] },
  json: {
    '~standard': type({
      orders: type(
        type({
          'acctId?': type('string').describe(
            'Sub-account identifier the order applies to under the model.',
          ),
          'conid?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Contract identifier for the instrument to trade.'),
          'conidex?': type('string').describe(
            'Combined contract identifier and routing destination in the form `<conid>@<exchange>`. Optional; if omitted, IBKR default routing is used.\n',
          ),
          'secType?': type('string').describe('Security type (e.g. `STK`, `OPT`, `FUT`, `CASH`).'),
          'cOID?': type('string').describe(
            'Client order identifier. Must be unique per order and can be used to correlate submissions with downstream events.\n',
          ),
          'parentId?': type('string').describe(
            '`cOID` of the parent order when submitting child orders in a bracket or OCA group.\n',
          ),
          'orderType?': type(
            "'MKT' | 'LMT' | 'STP' | 'STOP_LIMIT' | 'MIDPRICE' | 'TRAIL' | 'TRAILLMT'",
          ).describe('Order type.'),
          'listingExchange?': type('string').describe(
            'Preferred listing exchange for the instrument.',
          ),
          'isSingleGroup?': type('boolean').describe(
            'True to submit the order set as a single OCA group.',
          ),
          'outsideRTH?': type('boolean').describe(
            'True to allow the order to execute outside regular trading hours.',
          ),
          'price?': type('number').describe(
            'Limit price. Required for `LMT` and `STOP_LIMIT` order types.',
          ),
          'auxPrice?': type('number').describe(
            'Stop or trailing price. Required for `STP`, `STOP_LIMIT`, and trailing order types.',
          ),
          'side?': type("'BUY' | 'SELL'").describe('Order side.'),
          'ticker?': type('string').describe('Instrument ticker symbol.'),
          'tif?': type("'DAY' | 'IOC' | 'GTC' | 'OPG' | 'PAX' | 'ERL' | 'EPD'").describe(
            'Time in force for the order.',
          ),
          'trailingAmt?': type('number').describe(
            'Trailing amount for `TRAIL` / `TRAILLMT` order types.',
          ),
          'trailingType?': type("'amt' | '%'").describe('Trailing amount type.'),
          'referrer?': type('string').describe(
            'Optional referrer identifier used for internal tracking.',
          ),
          'quantity?': type('number').describe(
            'Share quantity to trade. Mutually exclusive with `cashQty`.',
          ),
          'cashQty?': type('number').describe(
            'Cash-denominated quantity to trade. Mutually exclusive with `quantity`.',
          ),
          'fxQty?': type('number').describe('FX quantity for currency conversion orders.'),
          'useAdaptive?': type('boolean').describe(
            'True to route the order using the IB Adaptive algorithm.',
          ),
          'isCcyConv?': type('boolean').describe(
            'True if the order is a currency conversion order.',
          ),
          'allocationMethod?': type('string').describe(
            "FA allocation method used to distribute the order across the model's sub-accounts (e.g. `AvailableEquity`, `NetLiq`, `EqualQuantity`, `PctChange`).\n",
          ),
          'strategy?': type('string').describe('Optional algorithmic execution strategy name.'),
          'strategyParameters?': type({}).describe(
            'Parameters passed to the selected algorithmic strategy.',
          ),
        }),
      )
        .array()
        .describe('Collection of order instructions to submit against the model portfolio.'),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'order_id?': type('string').describe('Identifier of the submitted model portfolio order.'),
        'order_status?': type('string').describe(
          'Current status of the submitted order (e.g. `PreSubmitted`, `Submitted`, `Filled`).',
        ),
        'encrypt_message?': type('string').describe(
          'Internal encrypted acknowledgement of the submission.',
        ),
        'id?': type('string').describe(
          'Reply identifier returned when the order requires additional confirmation. Supply this value to `/iserver/reply/{replyId}` to continue submission.\n',
        ),
        'message?': type('string[]').describe(
          'Confirmation prompts that must be acknowledged before the order is transmitted.',
        ),
        'isSuspended?': type('boolean').describe(
          'True if the order is suspended pending reply confirmation.',
        ),
      }),
    ).array()['~standard'],
  },
})

export const postV1ApiIserverAuthSsodhInitHandler = defineHandler({
  json: { '~standard': BrokerageSessionInitRequestSchema['~standard'] },
  response: { '~standard': BrokerageSessionStatusSchema['~standard'] },
})

export const postV1ApiIserverAuthStatusHandler = defineHandler({
  response: { '~standard': BrokerageSessionStatusSchema['~standard'] },
})

export const postV1ApiIserverContractRulesHandler = defineHandler({
  json: {
    '~standard': type({
      conid: type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Contract identifier for the interested contract.'),
      'isBuy?': type('boolean').describe(
        'Side of the market rules apply too. Set to true for Buy Orders, set to false for Sell orders.',
      ),
      'modifyOrder?': type('boolean').describe(
        'Used to find trading rules related to an existing order.',
      ),
      'orderId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Specify the order identifier used for tracking a given order.'),
    })['~standard'],
  },
  response: { '~standard': ContractRulesSchema['~standard'] },
})

export const postV1ApiIserverDynaccountHandler = defineHandler({
  json: {
    '~standard': type({
      acctId: type('string').describe('The account ID that should be set for future requests.'),
    })['~standard'],
  },
  response: { '~standard': SetAccountResponseSchema['~standard'] },
})

export const postV1ApiIserverMarketdataUnsubscribeHandler = defineHandler({
  json: {
    '~standard': type({
      'conid?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'The IB contract ID of the instrument whose market data feed is to be unsubscribed.',
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'success?': type('boolean').describe("The sole key 'success' will have boolean value true."),
    }).describe('Acknowledges a successful request.')['~standard'],
  },
})

export const postV1ApiIserverNotificationHandler = defineHandler({
  json: {
    '~standard': type({
      'orderId?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'IB-assigned order identifier obtained from the ntf websocket message that delivered the server prompt.',
        ),
      'reqId?': type('string').describe(
        'IB-assigned request identifier obtained from the ntf websocket message that delivered the server prompt.',
      ),
      'text?': type('string').describe(
        'The selected value from the "options" array delivered in the server prompt ntf websocket message.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type('string').describe('Confirms successful reply to the server prompt.')[
      '~standard'
    ],
  },
})

export const postV1ApiIserverQuestionsSuppressHandler = defineHandler({
  json: {
    '~standard': type({
      'messageIds?': type(
        type
          .enumerated(
            'o163',
            'o354',
            'o382',
            'o383',
            'o403',
            'o451',
            'o2136',
            'o2137',
            'o2165',
            'o10082',
            'o10138',
            'o10151',
            'o10152',
            'o10153',
            'o10164',
            'o10223',
            'o10288',
            'o10331',
            'o10332',
            'o10333',
            'o10334',
            'o10335',
            'o10336',
            'p6',
            'p12',
          )
          .describe(
            'A warning message to be pre-approved.\n  * `o163` - The following order exceeds the price percentage limit\n  * `o354` - """You are submitting an order without market data. We strongly recommend against this as it may result in erroneous and unexpected trades. Are you sure you want to submit this order?"""\n  * `o382` - The following value exceeds the tick size limit\n  * `o383` - """The following order \\""BUY 650 AAPL NASDAQ.NMS\\"" size exceeds the Size Limit of 500.\\nAre you sure you want to submit this order?"""\n  * `o403` - """This order will most likely trigger and fill immediately.\\nAre you sure you want to submit this order?"""\n  * `o451` - """The following order \\""BUY 650 AAPL NASDAQ.NMS\\"" value estimate of 124,995.00 USD exceeds \\nthe Total Value Limit of 100,000 USD.\\nAre you sure you want to submit this order?"""\n  * `o2136` - Mixed allocation order warning\n  * `o2137` - Cross side order warning\n  * `o2165` - Warns that instrument does not support trading in fractions outside regular trading hours\n  * `o10082` - Called Bond warning\n  * `o10138` - The following order size modification exceeds the size modification limit.\n  * `o10151` - Warns about risks with Market Orders\n  * `o10152` - Warns about risks associated with stop orders once they become active\n  * `o10153` - <h4>Confirm Mandatory Cap Price</h4>To avoid trading at a price that is not consistent with a fair and orderly market, IB may set a cap (for a buy order) or sell order). THIS MAY CAUSE AN ORDER THAT WOULD OTHERWISE BE MARKETABLE TO NOT BE TRADED.\n  * `o10164` - """Traders are responsible for understanding cash quantity details, which are provided on a best efforts basis only."""\n  * `o10223` - """<h4>Cash Quantity Order Confirmation</h4>Orders that express size using a monetary value (cash quantity) are provided on a non-guaranteed basis. The system simulates the order by cancelling it once the specified amount is spent (for buy orders) or collected (for sell orders). In addition to the monetary value, the order uses a maximum size that is calculated using the Cash Quantity Estimate Factor, which you can modify in Presets."""\n  * `o10288` - Warns about risks associated with market orders for Crypto\n  * `o10331` - """You are about to submit a stop order. Please be aware of the various stop order types available and the risks associated with each one.\\nAre you sure you want to submit this order?"""\n  * `o10332` - OSL Digital Securities LTD Crypto Order Warning\n  * `o10333` - Option Exercise at the Money warning\n  * `o10334` - Warns that order will be placed into current omnibus account instead of currently selected global account.\n  * `o10335` - Serves internal Rapid Entry window.\n  * `o10336` - This security has limited liquidity. If you choose to trade this security, there is a heightened risk that you may not be able to close your position at the time you wish, at a price you wish, and/or without incurring a loss. Confirm that you understand the risks of trading illiquid securities.\n  * `Are you sure you want to submit this order?\n  * `p6` - This order will be distributed over multiple accounts. We strongly suggest you familiarize yourself with our allocation facilities before submitting orders.\n  * `p12` - "If your order is not immediately executable, our systems may, depending on market conditions, reject your order if its limit price is more than the allowed amount away from the reference price at that time. If this happens, you will not receive a fill. This is a control designed to ensure that we comply with our regulatory obligations to avoid submitting disruptive orders to the marketplace.\\\\nUse the Price Management Algo?"\n',
          ),
      )
        .array()
        .describe('Array of order reply messageId identifier strings to be suppressed.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'status?': type('string').describe(
        'Confirms the successful suppression of specified messageIds. Always returns "Submitted".',
      ),
    }).describe('Confirms successful reply to the server prompt.')['~standard'],
  },
})

export const postV1ApiIserverQuestionsSuppressResetHandler = defineHandler({
  response: {
    '~standard': type({
      'status?': type('string').describe(
        'Confirms the successful removal of suppression. Always returns "Submitted".',
      ),
    }).describe('Confirms successful removal of suppression.')['~standard'],
  },
})

export const postV1ApiIserverReplyReplyIdHandler = defineHandler({
  param: { '~standard': type({ replyId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'confirmed?': type('boolean').describe(
        'Value of true answers the question in the affirmative and proceeds with order submission.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type(type(OrderSubmitSuccessSchema).or(OrderReplyMessageSchema)).or(OrderSubmitErrorSchema),
      ).or(OrderReplyNotFoundSchema),
    ).or(AdvancedOrderRejectSchema)['~standard'],
  },
})

export const postV1ApiIserverScannerRunHandler = defineHandler({
  json: { '~standard': IserverScannerRunRequestSchema['~standard'] },
  response: { '~standard': IserverScannerRunResponseSchema['~standard'] },
})

export const getV1ApiIserverSecdefSearchHandler = defineHandler({
  query: {
    '~standard': type({
      'symbol?': type('string').describe(
        'The ticker symbol, bond issuer type, or company name of the equity you are looking to trade.',
      ),
      'secType?': "'STK' | 'IND' | 'BOND'",
      'name?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          "Denotes if the symbol value is the ticker symbol or part of the company's name.",
        ),
      'more?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fund?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('fund search'),
      'fundFamilyConidEx?': 'string',
      'pattern?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('pattern search'),
      'referrer?': 'string',
    })['~standard'],
  },
  response: { '~standard': SecdefSearchResponseSchema['~standard'] },
})

export const postV1ApiIserverSecdefSearchHandler = defineHandler({
  json: {
    '~standard': type({
      symbol: type('string').describe(
        'The ticker symbol, bond issuer type, or company name of the equity you are looking to trade.',
      ),
      'secType?': type("'STK' | 'IND' | 'BOND'").describe(
        'Available underlying security types:\n  * `STK` - Represents an underlying as a Stock security type.\n  * `IND` - Represents an underlying as an Index security type.\n  * `BOND` - Represents an underlying as a Bond security type.\n',
      ),
      'name?': type('boolean').describe(
        "Denotes if the symbol value is the ticker symbol or part of the company's name.",
      ),
      'more?': 'boolean',
      'fund?': type('boolean').describe('fund search'),
      'fundFamilyConidEx?': 'string',
      'pattern?': type('boolean').describe('pattern search'),
      'referrer?': 'string',
    })['~standard'],
  },
  response: { '~standard': SecdefSearchResponseSchema['~standard'] },
})

export const getV1ApiIserverWatchlistHandler = defineHandler({
  query: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': SingleWatchlistSchema['~standard'] },
})

export const postV1ApiIserverWatchlistHandler = defineHandler({
  json: {
    '~standard': type({
      id: type('string').describe(
        'Must be a number, digits 0-9 only. Must be unique relative to other watchlist IDs.',
      ),
      name: type('string').describe(
        'Arbitrary human-readable name to be displayed in TWS and Client Portal.',
      ),
      rows: type(type({ 'C?': type('string').describe('Conid as string.') }))
        .array()
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
        .describe('Array of JSON objects corresponding to watchlist rows, one per instruments.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'id?': type('string').describe('The submitted watchlist ID.'),
      'hash?': type('string').describe("IB's internal hash of the submitted watchlist."),
      'name?': type('string').describe('The submitted human-readable watchlist name.'),
      'readOnly?': type('boolean').describe(
        'Indicates whether watchlist is write-restricted. User-created watchlists will always show false.',
      ),
      'instruments?': type('unknown[]')
        .and(type('unknown[] <= 0'))
        .describe(
          'Array will always be empty. Contents can be queried via `GET /iserver/watchlist?id=`',
        ),
    })['~standard'],
  },
})

export const deleteV1ApiIserverWatchlistHandler = defineHandler({
  query: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': WatchlistDeleteSuccessSchema['~standard'] },
})

export const postV1ApiLogoutHandler = defineHandler({
  response: {
    '~standard': type({
      'status?': type('boolean').describe(
        'Confirms that the logout action was performed successfully.',
      ),
    })['~standard'],
  },
})

export const postV1ApiOauthAccessTokenHandler = defineHandler({
  header: { '~standard': type({ 'authorization?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'is_true?': type('boolean').describe(
        'Indicates whether the authorizing username is paper or not.',
      ),
      'oauth_token?': type('string').describe(
        'Permanent OAuth access token for the consumer with respect to the authorizing username. 20 character hex value.',
      ),
      'oauth_token_secret?': type('string').describe(
        'OAuth token secret value. Base64-encoded string.',
      ),
    })['~standard'],
  },
})

export const postV1ApiOauthLiveSessionTokenHandler = defineHandler({
  header: { '~standard': type({ 'authorization?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'diffie_hellman_challenge?': type('string').describe(
        'Diffie-Hellman challenge value used to compute live session token locally by client.',
      ),
      'live_session_token_signature?': type('string').describe(
        'Signature value used to validate successful client-side computation of live session token.',
      ),
      'live_session_token_expiration?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Unix timestamp in milliseconds of time of live session token computation by IB. Live session tokens are valid for 24 hours from this time.',
        ),
    })['~standard'],
  },
})

export const postV1ApiOauthRequestTokenHandler = defineHandler({
  header: { '~standard': type({ 'authorization?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'oauth_token?': type('string').describe(
        'Temporary OAuth access token. 20 character hex value.',
      ),
    })['~standard'],
  },
})

export const postV1ApiPaAllocationHandler = defineHandler({
  json: {
    '~standard': type({
      acctIds: type(
        type('string').describe('Include each account ID as a string to receive data for.'),
      ).array(),
      type: type(
        "'FINANCIAL_INSTRUMENT' | 'ASSET_CLASS' | 'SECTOR' | 'REGION' | 'COUNTRY' | 'ALL'",
      ).describe(
        'The allocation category type. One of FINANCIAL_INSTRUMENT, ASSET_CLASS, SECTOR, REGION, COUNTRY, or ALL. Case insensitive. When ALL is specified, the response includes allocations for every category type.\n',
      ),
      'currency?': type('string').describe(
        'Three character currency code. The base currency to use for the NAV calculation in the response.\n',
      ),
      'date?': type('string').describe(
        'Optional. Formatted as yyyymmdd. If specified, should be prior to the current day. If not specified, request will be for the current day. If the request is for current day and current day data is not available, then the response will be for the previous business day.\n',
      ),
      'model?': type('string').describe(
        'Optional. Model portfolio name to use for the allocation calculation.',
      ),
    })['~standard'],
  },
  response: { '~standard': AllocationResponseSchema['~standard'] },
})

export const postV1ApiPaAllperiodsHandler = defineHandler({
  query: {
    '~standard': type({
      'param?': type('string').describe(
        'only one account. If defined, accounts passed in request body ignored',
      ),
    })['~standard'],
  },
  json: {
    '~standard': type({
      'acctIds?': type('string[]').describe(
        'An array of strings containing each account identifier to retrieve performance details for.',
      ),
    })['~standard'],
  },
  response: { '~standard': DetailedContractInformationSchema['~standard'] },
})

export const postV1ApiPaPerformanceHandler = defineHandler({
  json: {
    '~standard': type({
      'acctIds?': type('unknown[]').describe(
        'An array of strings containing each account identifier to retrieve performance details for.',
      ),
      'period?': type("'1D' | '7D' | 'MTD' | '1M' | '3M' | '6M' | '12M' | 'YTD'").describe(
        'Specify the period for which the account should be analyzed. Available period lengths:\n  * `1D` - The last 24 hours.\n  * `7D` - The last 7 full days.\n  * `MTD` - Performance since the 1st of the month.\n  * `1M` - A full calendar month from the last full trade day.\n  * `3M` - 3 full calendar months from the last full trade day.\n  * `6M` - 6 full calendar months from the last full trade day.\n  * `12M` - 12 full calendar month from the last full trade day.\n  * `YTD` - Performance since January 1st.\n',
      ),
    })['~standard'],
  },
  response: { '~standard': PerformanceResponseSchema['~standard'] },
})

export const postV1ApiPaTransactionsHandler = defineHandler({
  json: {
    '~standard': type({
      'acctIds?': type(
        type('string').describe('Include each account ID as a string to receive data for.'),
      ).array(),
      'conids?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe(
            'Include contract ID to receive data for.  Conids may be passed as integers or strings. Only supports one contract id at a time.\n',
          ),
      ).array(),
      'currency?': type('string').describe('Define the currency to display price amounts with.'),
      'days?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Specify the number of days to receive transaction data for.'),
    })['~standard'],
  },
  response: { '~standard': TransactionsResponseSchema['~standard'] },
})

export const postV1ApiPortfolioAccountIdPositionsInvalidateHandler = defineHandler({
  param: {
    '~standard': type({
      accountId: type('string').describe(
        'Account ID whose cached portfolio positions will be discarded.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'message?': type('string').describe(
        'Indicates success or failure of request to discard cached positions.',
      ),
    })['~standard'],
  },
})

export const postV1ApiTickleHandler = defineHandler({
  response: { '~standard': TickleResponseSchema['~standard'] },
})

export const getV1ApiAceswsAccountIdSignaturesAndOwnersHandler = defineHandler({
  param: {
    '~standard': type({
      accountId: type('string').describe('The account identifier to receive information for'),
    })['~standard'],
  },
  response: { '~standard': SignatureAndOwnersSchema['~standard'] },
})

export const getV1ApiContractTradingScheduleHandler = defineHandler({
  query: {
    '~standard': type({
      conid: type('string').describe(
        'Provide the contract identifier to retrieve the trading schedule for.',
      ),
      'exchange?': type('string').describe(
        'Accepts the exchange to retrieve data from. Primary exchange is assumed by default.',
      ),
    })['~standard'],
  },
  response: { '~standard': ScheduleResponseSchema['~standard'] },
})

export const getV1ApiForecastCategoryTreeHandler = defineHandler({
  response: { '~standard': CategoryTreeResponseSchema['~standard'] },
})

export const getV1ApiForecastContractDetailsHandler = defineHandler({
  query: {
    '~standard': type({
      conid: type('string').describe(
        'Provide the contract identifier to retrieve the information for.',
      ),
    })['~standard'],
  },
  response: { '~standard': ForecastDetailsResponseSchema['~standard'] },
})

export const getV1ApiForecastContractMarketHandler = defineHandler({
  query: {
    '~standard': type({
      underlyingConid: type('string').describe('Underlying event index contract identifier.'),
      'exchange?': type('string').describe('Exchange to filter contract by.'),
    })['~standard'],
  },
  response: { '~standard': ForecastMarketResponseSchema['~standard'] },
})

export const getV1ApiForecastContractRulesHandler = defineHandler({
  query: {
    '~standard': type({
      conid: type('string').describe('Provide the contract identifier to retrieve rules for.'),
    })['~standard'],
  },
  response: { '~standard': ForecastRulesResponseSchema['~standard'] },
})

export const getV1ApiForecastContractSchedulesHandler = defineHandler({
  query: {
    '~standard': type({
      conid: type('string').describe(
        'Provide the contract identifier to retrieve the trading schedule for.',
      ),
    })['~standard'],
  },
  response: { '~standard': ForecastSchedulesResponseSchema['~standard'] },
})

export const getV1ApiFyiDeliveryoptionsHandler = defineHandler({
  response: { '~standard': DeliveryOptionsSchema['~standard'] },
})

export const getV1ApiFyiDisclaimerTypecodeHandler = defineHandler({
  param: { '~standard': type({ typecode: TypecodesSchema })['~standard'] },
  response: { '~standard': DisclaimerInfoSchema['~standard'] },
})

export const putV1ApiFyiDisclaimerTypecodeHandler = defineHandler({
  param: { '~standard': type({ typecode: TypecodesSchema })['~standard'] },
  response: { '~standard': FyiVTSchema['~standard'] },
})

export const getV1ApiFyiNotificationsHandler = defineHandler({
  query: {
    '~standard': type({
      max: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Specify the maximum number of notifications to receive. Can request a maximum of 10 notifications.\n',
        ),
      'include?': type('unknown').describe(
        'Include only the specified typecode notifications in the request.',
      ),
      'exclude?': type('unknown').describe(
        'Include all subscribed notifications except the typecodes passed here.',
      ),
      'id?': type('unknown').describe(
        'if more required, notifcationId of last notification should be used to define next batch border',
      ),
    })['~standard'],
  },
  response: { '~standard': NotificationsSchema['~standard'] },
})

export const getV1ApiFyiSettingsHandler = defineHandler({
  response: { '~standard': FyiSettingsSchema['~standard'] },
})

export const getV1ApiFyiUnreadnumberHandler = defineHandler({
  response: {
    '~standard': type({
      'BN?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Returns the number of unread notifications.'),
    })['~standard'],
  },
})

export const getV1ApiIserverAccountAlertAlertIdHandler = defineHandler({
  param: {
    '~standard': type({
      alertId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('alert identifier, internally referenced as order id'),
    })['~standard'],
  },
  query: { '~standard': type({ type: type("'Q'").describe('queryType') })['~standard'] },
  response: { '~standard': AlertDetailsSchema['~standard'] },
})

export const getV1ApiIserverAccountAllocationAccountsHandler = defineHandler({
  response: { '~standard': SubAccountsSchema['~standard'] },
})

export const getV1ApiIserverAccountAllocationModelsHandler = defineHandler({
  response: {
    '~standard': type({
      '[string]': type('string').describe(
        'Delimited descriptor string for the model, containing the master account, model name, and internal designator/flag tokens separated by `\\x1d`.\n',
      ),
    }).describe(
      'Map of model name to a delimited descriptor string. Each descriptor is a `\\x1d` (ASCII 0x1D group separator) delimited value with the format `<masterAccount>\\x1d<modelName>\\x1d<modelDesignator>\\x1d<modelFlag>`.\n',
    )['~standard'],
  },
})

export const getV1ApiIserverAccountMtaHandler = defineHandler({
  response: { '~standard': AlertDetailsSchema['~standard'] },
})

export const getV1ApiIserverAccountOrderStatusOrderIdHandler = defineHandler({
  param: {
    '~standard': type({
      orderId: type('string').describe('The IB-assigned order ID of the desired order ticket.'),
    })['~standard'],
  },
  response: { '~standard': OrderStatusSchema['~standard'] },
})

export const getV1ApiIserverAccountOrdersHandler = defineHandler({
  query: {
    '~standard': type({
      'filters?':
        "'inactive' | 'pending_submit' | 'pre_submitted' | 'submitted' | 'filled' | 'pending_cancel' | 'cancelled' | 'warn_state' | 'sort_by_time'",
      'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': LiveOrdersResponseSchema['~standard'] },
})

export const getV1ApiIserverAccountPnlPartitionedHandler = defineHandler({
  response: { '~standard': PnlPartitionedResponseSchema['~standard'] },
})

export const getV1ApiIserverAccountSearchSearchPatternHandler = defineHandler({
  param: {
    '~standard': type({
      searchPattern: type('string').describe(
        'The pattern used to describe credentials to search for. Including part of part of an account ID will return the full value.',
      ),
    })['~standard'],
  },
  response: { '~standard': DynAccountSearchResponseSchema['~standard'] },
})

export const getV1ApiIserverAccountTradesHandler = defineHandler({
  query: {
    '~standard': type({
      'days?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': TradesResponseSchema['~standard'] },
})

export const getV1ApiIserverAccountAccountIdAlertsHandler = defineHandler({
  param: {
    '~standard': type({
      accountId: type('string').describe(
        'Identifier for the unique account to retrieve information from.',
      ),
    })['~standard'],
  },
  response: { '~standard': AlertsSchema['~standard'] },
})

export const getV1ApiIserverAccountAccountIdSummaryHandler = defineHandler({
  param: {
    '~standard': type({
      accountId: type('string').describe('Pass the account identifier to receive information for.'),
    })['~standard'],
  },
  response: { '~standard': AccountSummaryResponseSchema['~standard'] },
})

export const getV1ApiIserverAccountAccountIdSummaryAvailableFundsHandler = defineHandler({
  param: {
    '~standard': type({
      accountId: type('string').describe('Pass the account identifier to receive information for.'),
    })['~standard'],
  },
  response: { '~standard': AvailableFundsResponseSchema['~standard'] },
})

export const getV1ApiIserverAccountAccountIdSummaryBalancesHandler = defineHandler({
  param: {
    '~standard': type({
      accountId: type('string').describe('Pass the account identifier to receive information for.'),
    })['~standard'],
  },
  response: { '~standard': SummaryOfAccountBalancesResponseSchema['~standard'] },
})

export const getV1ApiIserverAccountAccountIdSummaryMarginsHandler = defineHandler({
  param: {
    '~standard': type({
      accountId: type('string').describe('Pass the account identifier to receive information for.'),
    })['~standard'],
  },
  response: { '~standard': SummaryOfAccountMarginResponseSchema['~standard'] },
})

export const getV1ApiIserverAccountAccountIdSummaryMarketValueHandler = defineHandler({
  param: {
    '~standard': type({
      accountId: type('string').describe('Pass the account identifier to receive information for.'),
    })['~standard'],
  },
  response: { '~standard': SummaryMarketValueResponseSchema['~standard'] },
})

export const getV1ApiIserverAccountsHandler = defineHandler({
  response: { '~standard': UserAccountsResponseSchema['~standard'] },
})

export const getV1ApiIserverContractConidAlgosHandler = defineHandler({
  param: {
    '~standard': type({
      conid: type('string').describe('Contract identifier for the requested contract of interest.'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'algos?': type("'Adaptive' | 'Vwap'").describe(
        'List of algo ids delimited by ";" to filter by. Max of 8 algos ids can be specified. Case sensitive to algo id.\n',
      ),
      'addDescription?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .to('0n | 1n')
        .describe(
          'Whether or not to add algo descriptions to response. Set to 1 for yes, 0 for no.',
        ),
      'addParams?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .to('0n | 1n')
        .describe('Whether or not to show algo parameters. Set to 1 for yes, 0 for no.'),
    })['~standard'],
  },
  response: { '~standard': AlgosResponseSchema['~standard'] },
})

export const getV1ApiIserverContractConidInfoHandler = defineHandler({
  param: {
    '~standard': type({
      conid: type('string').describe('Contract identifier for the requested contract of interest.'),
    })['~standard'],
  },
  response: { '~standard': ContractInfoSchema['~standard'] },
})

export const getV1ApiIserverContractConidInfoAndRulesHandler = defineHandler({
  param: {
    '~standard': type({
      conid: type('string').describe('Contract identifier for the requested contract of interest.'),
    })['~standard'],
  },
  response: {
    '~standard': type(ContractInfoSchema).and(type({ 'rules?': ContractRulesSchema }))['~standard'],
  },
})

export const getV1ApiIserverCurrencyPairsHandler = defineHandler({
  query: {
    '~standard': type({
      currency: type('string').describe(
        'Specify the target currency you would like to receive official pairs of.',
      ),
    })['~standard'],
  },
  response: { '~standard': CurrencyPairsSchema['~standard'] },
})

export const getV1ApiIserverExchangerateHandler = defineHandler({
  query: {
    '~standard': type({
      target: type('string').describe('Specify the quote currency to request data for.'),
      source: type('string').describe('Specify the base currency to request data for.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'rate?': type('number').describe('Returns the exchange rate for the currency pair.'),
    })['~standard'],
  },
})

export const getV1ApiIserverMarketdataHistoryHandler = defineHandler({
  query: {
    '~standard': type({
      conid: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      period: 'string',
      bar: 'string',
      'exchange?': 'string',
      'outsideRth?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'startTime?': UtcDateTimeSchema,
      'direction?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .to('-1n | 1n'),
      'source?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(IserverHistoryBidAskResponseSchema).or(IserverHistoryLastResponseSchema),
    ).or(IserverHistoryMidpointResponseSchema)['~standard'],
  },
})

export const getV1ApiIserverMarketdataSnapshotHandler = defineHandler({
  query: {
    '~standard': type({
      conids: type('string').describe(
        'Contract identifiers for the contracts of interest. May provide a comma-separated series of contract identifiers. A maximum of 100 conids may be specified at one time.\n',
      ),
      'fields?': MdFieldsSchema,
    })['~standard'],
  },
  response: { '~standard': IserverSnapshotSchema['~standard'] },
})

export const getV1ApiIserverMarketdataUnsubscribeallHandler = defineHandler({
  response: {
    '~standard': type({
      'unsubscribed?': type('boolean').describe(
        "The sole key 'unsubscribed' will have boolean value true.",
      ),
    }).describe('Indicates a successful request to unsubscribe all streams.')['~standard'],
  },
})

export const getV1ApiIserverScannerParamsHandler = defineHandler({
  response: { '~standard': IserverScannerParamsSchema['~standard'] },
})

export const getV1ApiIserverSecdefBondFiltersHandler = defineHandler({
  query: {
    '~standard': type({
      symbol: type('string').describe('This should always be set to "BOND"'),
      issuerId: type('string').describe(
        'Specifies the issuerId of the bond issuer type. IssuerId can be retrieved from the /iserver/secdef/search endpoint searching for a genric bond symbol and using the BOND secType.\n',
      ),
    })['~standard'],
  },
  response: { '~standard': BondFiltersResponseSchema['~standard'] },
})

export const getV1ApiIserverSecdefInfoHandler = defineHandler({
  query: {
    '~standard': type({
      'conid?': type('string').describe(
        'Contract identifier of the underlying. May also pass the final derivative conid directly.',
      ),
      'sectype?': type('unknown').describe('Security type of the requested contract of interest.'),
      'month?': type('unknown').describe('Expiration month for the given derivative.'),
      'exchange?': type('unknown').describe(
        'Designate the exchange you wish to receive information for in relation to the contract.',
      ),
      'strike?': type('unknown').describe(
        'Set the strike price for the requested contract details',
      ),
      'right?': type("'C' | 'P'").describe(
        'Set the right for the given contract. * `C` - for Call options. * `P` - for Put options.\n',
      ),
      'issuerId?': type('string').describe('Set the issuerId for the given bond issuer type.'),
      'filters?': type('unknown').describe(
        'comma separted list of additional filters. Applicable when SecTyp is BOND',
      ),
    })['~standard'],
  },
  response: { '~standard': SecDefInfoResponseSchema['~standard'] },
})

export const getV1ApiIserverSecdefStrikesHandler = defineHandler({
  query: {
    '~standard': type({
      conid: type('string').describe(
        'Contract identifier of the underlying. May also pass the final derivative conid directly.',
      ),
      sectype: type("'OPT' | 'FOP' | 'WAR'").describe(
        'Security type of the requested contract of interest. Valid asset classes are:\n * `FOP` - Futures Option\n * `OPT` - Option\n * `WAR` - Warrant\n',
      ),
      month: type('string').describe(
        'Expiration month for the given derivative. Expiration months can be retrieved from /iserver/secdef/search under an {object}/sections/{object}/months\n',
      ),
      'exchange?': type('string').describe(
        'Exchange from which derivatives should be retrieved from. This field is mandatory when requesting Futures Options strikes.\n',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'call?': type(type('number').describe('strike price'))
        .array()
        .describe(
          'Array containing a series of comma separated values representing potential call strikes for the instrument.',
        ),
      'put?': type(type('number').describe('strike price'))
        .array()
        .describe(
          'Array containing a series of comma separated values representing potential put strikes for the instrument.',
        ),
    })['~standard'],
  },
})

export const getV1ApiIserverWatchlistsHandler = defineHandler({
  query: { '~standard': type({ 'SC?': "'USER_WATCHLIST'" })['~standard'] },
  response: { '~standard': WatchlistsResponseSchema['~standard'] },
})

export const getV1ApiPortfolioAccountsHandler = defineHandler({
  response: {
    '~standard': type(AccountAttributesSchema)
      .array()
      .describe('Array of objects representing accounts in the structure.')['~standard'],
  },
})

export const getV1ApiPortfolioPositionsConidHandler = defineHandler({
  param: {
    '~standard': type({
      conid: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Conid of the instrument for which positions are requested.'),
    })['~standard'],
  },
  response: { '~standard': type({ '[string]': IndividualPositionSchema })['~standard'] },
})

export const getV1ApiPortfolioSubaccountsHandler = defineHandler({
  response: { '~standard': type(AccountAttributesSchema).array()['~standard'] },
})

export const getV1ApiPortfolioSubaccounts2Handler = defineHandler({
  param: { '~standard': type({ accountId: type('string').describe('accountId') })['~standard'] },
  query: {
    '~standard': type({
      'nocache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Set if request should be made without caching.'),
      'page?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .describe(
          'Page number of sub-accounts to return. Indexed from 0. Sub-accounts returned per page depends on pageSize.',
        ),
      'pageSize?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 1000n || ctx.mustBe('at most 1000'))
        .describe('Number of accounts to return per page.'),
    })['~standard'],
  },
  response: { '~standard': Subaccounts2ResponseSchema['~standard'] },
})

export const getV1ApiPortfolioAccountIdAllocationHandler = defineHandler({
  param: {
    '~standard': type({
      accountId: type('string').describe('Account ID whose allocations are requested.'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'model?': type('string').describe(
        'Model code to be used with the request. Use syntax model=MP.{modelCode} to query allocations within a specific model portfolio.',
      ),
    })['~standard'],
  },
  response: { '~standard': PortfolioAllocationsSchema['~standard'] },
})

export const getV1ApiPortfolioAccountIdComboPositionsHandler = defineHandler({
  query: {
    '~standard': type({
      'nocache?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Set if request should be made without caching.'),
    })['~standard'],
  },
  response: { '~standard': ComboPositionResponseSchema['~standard'] },
})

export const getV1ApiPortfolioAccountIdLedgerHandler = defineHandler({
  param: {
    '~standard': type({
      accountId: type('string').describe('Account ID whose ledger data is requested.'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'model?': type('string').describe(
        'Model code to be used with the request. Use syntax model=MP.{modelCode} to query ledger data within a specific model portfolio.',
      ),
    })['~standard'],
  },
  response: { '~standard': LedgerSchema['~standard'] },
})

export const getV1ApiPortfolioAccountIdMetaHandler = defineHandler({
  param: {
    '~standard': type({
      accountId: type('string').describe('Account ID whose attributes are requested.'),
    })['~standard'],
  },
  response: { '~standard': AccountAttributesSchema['~standard'] },
})

export const getV1ApiPortfolioAccountIdPositionConidHandler = defineHandler({
  param: {
    '~standard': type({
      accountId: type('string').describe(
        'Account ID whose position in the given instrument is requested.',
      ),
      conid: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Conid of the instrument whose position in the account is requested.'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'model?': type('string').describe(
        'Model code to be used with the request. Use syntax model=MP.{modelCode} to query positions within a specific model portfolio.',
      ),
    })['~standard'],
  },
  response: { '~standard': IndividualPositionArraySchema['~standard'] },
})

export const getV1ApiPortfolioAccountIdPositionsPageIdHandler = defineHandler({
  param: {
    '~standard': type({
      accountId: type('string').describe('Account ID whose positions are requested.'),
      pageId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe(
          'Paginates positions response. Indexed from 0. Max 100 positions returned per page. Defaulted to 0.',
        ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'model?': type('string').describe(
        'Model code to be used with the request. Use syntax model=MP.{modelCode} to query positions within a specific model portfolio.',
      ),
      'sort?': type('unknown').describe(
        'sorting of result positions by specified field. Defaulted to "name" field.',
      ),
      'direction?': type('unknown').describe(
        'Sorting direction. Possible values "a" - ascending, "d" - descending. Defaulted to "a"',
      ),
      'waitForSecDef?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe(
          'Forcing to wait for all security definition to be received. If false, position may not have secDef portion',
        ),
    })['~standard'],
  },
  response: {
    '~standard': type(IndividualPositionSchema)
      .array()
      .describe('Array of objects reflecting all positions in the given account.')['~standard'],
  },
})

export const getV1ApiPortfolioAccountIdSummaryHandler = defineHandler({
  param: { '~standard': type({ accountId: type('string').describe('accountId') })['~standard'] },
  query: {
    '~standard': type({
      'model?': type('string').describe(
        'Model code to be used with the request. Use syntax model=MP.{modelCode} to query summary data within a specific model portfolio.',
      ),
    })['~standard'],
  },
  response: { '~standard': PortfolioSummarySchema['~standard'] },
})

export const getV1ApiPortfolio2AccountIdPositionsHandler = defineHandler({
  param: { '~standard': type({ accountId: type('string').describe('accountId') })['~standard'] },
  query: {
    '~standard': type({
      'model?': type('string').describe(
        'Model code to be used with the request. Use syntax model=MP.{modelCode} to query positions within a specific model portfolio.',
      ),
      'direction?': type("'a' | 'd'").describe(
        'The chronologic order of orders to sort by.\n  * `a` - Display in ascending order.\n  * `d` - Display in descending order.\n',
      ),
    })['~standard'],
  },
  response: { '~standard': Portfolio2PositionsSchema['~standard'] },
})

export const getV1ApiSsoValidateHandler = defineHandler({
  response: { '~standard': SsoValidateResponseSchema['~standard'] },
})

export const getV1ApiTrsrvAllConidsHandler = defineHandler({
  query: {
    '~standard': type({
      exchange: type('string').describe(
        'Exchange from which derivatives should be retrieved from.',
      ),
      'assetClass?': type('unknown').describe('asset class'),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'ticker?': type('string').describe('The ticker symbol of the contract.'),
        'conid?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('The contract identifier of the returned contract.'),
        'exchange?': type('string').describe('The primary exchange of the returned contract.'),
      }),
    ).array()['~standard'],
  },
})

export const getV1ApiTrsrvFuturesHandler = defineHandler({
  query: {
    '~standard': type({
      symbols: type('string').describe(
        'Indicate the symbol(s) of the underlier you are trying to retrieve futures on. Accepts comma delimited string of symbols.',
      ),
      'exchange?': type('string').describe('Primary listing exchange for the Future.'),
    })['~standard'],
  },
  response: { '~standard': FeaturesSchema['~standard'] },
})

export const getV1ApiTrsrvSecdefHandler = defineHandler({
  query: {
    '~standard': type({
      conids: type('string').describe('A comma separated series of contract IDs.'),
    })['~standard'],
  },
  response: { '~standard': TrsrvSecDefResponseSchema['~standard'] },
})

export const getV1ApiTrsrvSecdefScheduleHandler = defineHandler({
  query: {
    '~standard': type({
      assetClass: type(
        "'STK' | 'OPT' | 'FUT' | 'CFD' | 'WAR' | 'SWP' | 'FND' | 'BND' | 'ICS'",
      ).describe(
        'Specify the security type of the given contract. Valid asset classes are:\n * `STK` - Stock\n * `OPT` - Option\n * `FUT` - Future\n * `CFD` - Contract for Difference\n * `WAR` - Warrant\n * `SWP` - Forex\n * `FND` - Mutual Fund\n * `BND` - Bond\n * `ICS` - Inter-Commodity Spread\n',
      ),
      symbol: type('string').describe('Specify the symbol for your contract.'),
      'exchange?': type('string').describe('Specify the primary exchange of your contract.'),
      'exchangeFilter?': type('string').describe(
        'Specify all exchanges you want to retrieve data from.',
      ),
    })['~standard'],
  },
  response: { '~standard': TradingScheduleSchema['~standard'] },
})

export const getV1ApiTrsrvStocksHandler = defineHandler({
  query: {
    '~standard': type({
      symbols: type('string').describe(
        'Comma-separated list of stock symbols. Symbols must contain only capitalized letters.',
      ),
    })['~standard'],
  },
  response: { '~standard': StocksSchema['~standard'] },
})

export const getV1ApiWsHandler = defineHandler({
  query: {
    '~standard': type({ 'bearer_token?': 'string', 'oauth_token?': 'string' })['~standard'],
  },
  header: { '~standard': type({ connection: "'Upgrade'", upgrade: "'websocket'" })['~standard'] },
  cookie: { '~standard': type({ api: 'string' })['~standard'] },
})

export const putV1ApiFyiDeliveryoptionsEmailHandler = defineHandler({
  query: {
    '~standard': type({
      enabled: type('unknown').describe(
        'Enable or disable your email. Value format: true: Enable; false: Disable\n',
      ),
    })['~standard'],
  },
  response: { '~standard': FyiVTSchema['~standard'] },
})

export const putV1ApiFyiNotificationsNotificationIdHandler = defineHandler({
  param: {
    '~standard': type({
      notificationId: type('unknown').describe(
        'Code used to signify a specific notification to mark. Value received from /fyi/notifications',
      ),
    })['~standard'],
  },
  response: { '~standard': NotificationReadAcknowledgeSchema['~standard'] },
})

export const deleteV1ApiFyiDeliveryoptionsDeviceIdHandler = defineHandler({
  param: {
    '~standard': type({
      deviceId: type('unknown').describe(
        "Display the device identifier to delete from IB's saved list. Can be retrieved from /fyi/deliveryoptions.\n",
      ),
    })['~standard'],
  },
})

export const deleteV1ApiIserverAccountAccountIdAlertAlertIdHandler = defineHandler({
  param: {
    '~standard': type({
      accountId: 'string',
      alertId: type('string').describe(
        'order_id returned from the original alert creation, or from the list of available alerts.',
      ),
    })['~standard'],
  },
  json: { '~standard': type({})['~standard'] },
  response: { '~standard': AlertDeletionResponseSchema['~standard'] },
})
