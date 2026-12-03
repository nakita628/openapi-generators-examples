import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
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

export const ACHDetailsSchema = Type.Object(
  { custInitAch: Type.Optional(Type.Boolean()), bankName: Type.Optional(Type.String()) },
  { ref: 'ACHDetails' },
)

export type ACHDetails = Static<typeof ACHDetailsSchema>

export const AUSExposureDetailsTypeSchema = Type.Object(
  {
    ausExposureRelationship: Type.Optional(Type.String()),
    personName: Type.Optional(Type.String()),
    licenseNumber: Type.Optional(Type.Integer()),
  },
  { ref: 'AUSExposureDetailsType' },
)

export type AUSExposureDetailsType = Static<typeof AUSExposureDetailsTypeSchema>

export const AbandonAccountSchema = Type.Object(
  { accountId: Type.Optional(Type.String()) },
  { ref: 'AbandonAccount' },
)

export type AbandonAccount = Static<typeof AbandonAccountSchema>

export const AcatsPositionV2Schema = Type.Union(
  [
    Type.Object({ conid: Type.Number({ examples: [459200101] }) }),
    Type.Object({
      tradingInstrumentDescription: Type.Object(
        {
          securityIdType: Type.Union(
            [Type.Literal('CUSIP'), Type.Literal('ISIN'), Type.Literal('CASH')],
            { examples: ['ISIN'] },
          ),
          securityId: Type.String({ examples: ['459200101'] }),
          assetType: Type.Union(
            [
              Type.Literal('STK'),
              Type.Literal('CASH'),
              Type.Literal('UNKNOWN'),
              Type.Literal('BILL'),
              Type.Literal('BOND'),
              Type.Literal('FUND'),
              Type.Literal('OPT'),
              Type.Literal('WAR'),
            ],
            { examples: ['STK'] },
          ),
        },
        { maxProperties: 3 },
      ),
    }),
  ],
  { ref: 'AcatsPositionV2' },
)

export type AcatsPositionV2 = Static<typeof AcatsPositionV2Schema>

export const AccountConfigurationTypeSchema = Type.Object(
  { type: Type.Optional(Type.String()), value: Type.Optional(Type.Boolean()) },
  { ref: 'AccountConfigurationType' },
)

export type AccountConfigurationType = Static<typeof AccountConfigurationTypeSchema>

export const TradingPermissionSchema = Type.Object(
  {
    assetClass: Type.Optional(
      Type.Union([
        Type.Literal('BILL'),
        Type.Literal('BOND'),
        Type.Literal('CASH'),
        Type.Literal('CFD'),
        Type.Literal('COMB'),
        Type.Literal('FOP'),
        Type.Literal('FUND'),
        Type.Literal('FUT'),
        Type.Literal('OPT'),
        Type.Literal('SSF'),
        Type.Literal('STK'),
        Type.Literal('WAR'),
        Type.Literal('MRGN'),
        Type.Literal('CLP'),
      ]),
    ),
    exchangeGroup: Type.Optional(Type.String()),
    country: Type.Optional(
      Type.Union([
        Type.Literal('ALL'),
        Type.Literal('AUSTRALIA'),
        Type.Literal('AUSTRIA'),
        Type.Literal('BELGIUM'),
        Type.Literal('CANADA'),
        Type.Literal('FRANCE'),
        Type.Literal('GERMANY'),
        Type.Literal('HONG KONG'),
        Type.Literal('ITALY'),
        Type.Literal('JAPAN'),
        Type.Literal('KOREA'),
        Type.Literal('MEXICO'),
        Type.Literal('NORWAY'),
        Type.Literal('SINGAPORE'),
        Type.Literal('SPAIN'),
        Type.Literal('SWEDEN'),
        Type.Literal('SWITZERLAND'),
        Type.Literal('THE NETHERLANDS'),
        Type.Literal('UNITED KINGDOM'),
        Type.Literal('UNITED STATES'),
        Type.Literal('HK-CHINA'),
      ]),
    ),
    product: Type.Optional(
      Type.Union([
        Type.Literal('BONDS'),
        Type.Literal('FUTURES'),
        Type.Literal('FOREX'),
        Type.Literal('FUTURES OPTIONS'),
        Type.Literal('MUTUAL FUNDS'),
        Type.Literal('STOCKS'),
        Type.Literal('SINGLE STOCK FUTURES'),
        Type.Literal('OPTIONS'),
        Type.Literal('STOCK OPTIONS'),
        Type.Literal('WARRANTS'),
      ]),
    ),
  },
  { ref: 'TradingPermission' },
)

export type TradingPermission = Static<typeof TradingPermissionSchema>

export const CommissionConfigSchema = Type.Object(
  {
    style: Type.Optional(Type.Union([Type.Literal('Bundled'), Type.Literal('Unbundled')])),
    type: Type.Optional(Type.Union([Type.Literal('Commodities'), Type.Literal('Securities')])),
  },
  { ref: 'CommissionConfig' },
)

export type CommissionConfig = Static<typeof CommissionConfigSchema>

export const ExchangeAccessSchema = Type.Object(
  {
    assetClass: Type.Optional(
      Type.Union([
        Type.Literal('BILL'),
        Type.Literal('BOND'),
        Type.Literal('CASH'),
        Type.Literal('CFD'),
        Type.Literal('COMB'),
        Type.Literal('FOP'),
        Type.Literal('FUND'),
        Type.Literal('FUT'),
        Type.Literal('OPT'),
        Type.Literal('SSF'),
        Type.Literal('STK'),
        Type.Literal('WAR'),
        Type.Literal('MRGN'),
        Type.Literal('CLP'),
      ]),
    ),
    exchange: Type.Optional(
      Type.Union([
        Type.Literal('NYSE'),
        Type.Literal('AMEX'),
        Type.Literal('NASDAQ'),
        Type.Literal('CBOE'),
        Type.Literal('ISE'),
        Type.Literal('BOX'),
        Type.Literal('PHLX'),
        Type.Literal('PSE'),
      ]),
    ),
  },
  { ref: 'ExchangeAccess' },
)

export type ExchangeAccess = Static<typeof ExchangeAccessSchema>

export const DVPInstructionSchema = Type.Object(
  {
    id: Type.Optional(Type.String()),
    externalId: Type.Optional(Type.String()),
    externalAccountID: Type.Optional(Type.String()),
    accountID: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('DTCID'),
        Type.Literal('NSCC'),
        Type.Literal('CMTA'),
        Type.Literal('GUS'),
        Type.Literal('OCCSSF'),
      ]),
    ),
    role: Type.Optional(Type.Union([Type.Literal('E'), Type.Literal('C'), Type.Literal('B')])),
    agentID: Type.Optional(Type.String()),
    firmID: Type.Optional(Type.String()),
    agentName: Type.Optional(Type.String()),
    accountName: Type.Optional(Type.String()),
    dayDoID: Type.Optional(Type.String()),
    txGroupCode: Type.Optional(
      Type.Union([Type.Literal('G'), Type.Literal('Z'), Type.Literal('R'), Type.Literal('N')]),
    ),
    brokerCode: Type.Optional(Type.String()),
    assetClass: Type.Optional(
      Type.Union([
        Type.Literal('BILL'),
        Type.Literal('BOND'),
        Type.Literal('CASH'),
        Type.Literal('CFD'),
        Type.Literal('COMB'),
        Type.Literal('FOP'),
        Type.Literal('FUND'),
        Type.Literal('FUT'),
        Type.Literal('OPT'),
        Type.Literal('SSF'),
        Type.Literal('STK'),
        Type.Literal('WAR'),
        Type.Literal('MRGN'),
        Type.Literal('CLP'),
      ]),
    ),
    exchange: Type.Optional(
      Type.Union([
        Type.Literal('NYSE'),
        Type.Literal('AMEX'),
        Type.Literal('NASDAQ'),
        Type.Literal('CBOE'),
        Type.Literal('ISE'),
        Type.Literal('BOX'),
        Type.Literal('PHLX'),
        Type.Literal('PSE'),
      ]),
    ),
    prepayTax: Type.Optional(Type.Boolean()),
    prepayCommission: Type.Optional(Type.Boolean()),
    expiry: Type.Optional(Type.String({ format: 'date' })),
    default: Type.Optional(Type.Boolean()),
  },
  { ref: 'DVPInstruction' },
)

export type DVPInstruction = Static<typeof DVPInstructionSchema>

export const OrderValueLimitsSchema = Type.Object(
  {
    maxOrderValue: Type.Optional(Type.Number()),
    maxGrossValue: Type.Optional(Type.Number()),
    maxNetValue: Type.Optional(Type.Number()),
    netContractLimit: Type.Optional(Type.Number()),
  },
  { ref: 'OrderValueLimits' },
)

export type OrderValueLimits = Static<typeof OrderValueLimitsSchema>

export const EFPQuantityLimitsSchema = Type.Object(
  {
    maxNominalEfpPerOrder: Type.Optional(Type.Integer()),
    maxNetEfpTrades: Type.Optional(Type.Integer()),
    maxGrossEfpTrades: Type.Optional(Type.Integer()),
  },
  { ref: 'EFPQuantityLimits' },
)

export type EFPQuantityLimits = Static<typeof EFPQuantityLimitsSchema>

export const OrderQuantityLimitSchema = Type.Object(
  {
    asset: Type.Optional(
      Type.Union([
        Type.Literal('BILL'),
        Type.Literal('BOND'),
        Type.Literal('CASH'),
        Type.Literal('CFD'),
        Type.Literal('COMB'),
        Type.Literal('FOP'),
        Type.Literal('FUND'),
        Type.Literal('FUT'),
        Type.Literal('OPT'),
        Type.Literal('SSF'),
        Type.Literal('STK'),
        Type.Literal('WAR'),
        Type.Literal('MRGN'),
        Type.Literal('CLP'),
      ]),
    ),
    quantity: Type.Optional(Type.Integer()),
  },
  { ref: 'OrderQuantityLimit' },
)

export type OrderQuantityLimit = Static<typeof OrderQuantityLimitSchema>

export const DayQuantityLimitSchema = Type.Object(
  {
    asset: Type.Optional(
      Type.Union([
        Type.Literal('BILL'),
        Type.Literal('BOND'),
        Type.Literal('CASH'),
        Type.Literal('CFD'),
        Type.Literal('COMB'),
        Type.Literal('FOP'),
        Type.Literal('FUND'),
        Type.Literal('FUT'),
        Type.Literal('OPT'),
        Type.Literal('SSF'),
        Type.Literal('STK'),
        Type.Literal('WAR'),
        Type.Literal('MRGN'),
        Type.Literal('CLP'),
      ]),
    ),
    quantity: Type.Optional(Type.Integer()),
  },
  { ref: 'DayQuantityLimit' },
)

export type DayQuantityLimit = Static<typeof DayQuantityLimitSchema>

export const TradingLimitsSchema = Type.Object(
  {
    orderValueLimits: Type.Optional(OrderValueLimitsSchema),
    efpQuantityLimits: Type.Optional(EFPQuantityLimitsSchema),
    orderQuantityLimits: Type.Optional(Type.Array(OrderQuantityLimitSchema)),
    dayQuantityLimits: Type.Optional(Type.Array(DayQuantityLimitSchema)),
  },
  { ref: 'TradingLimits' },
)

export type TradingLimits = Static<typeof TradingLimitsSchema>

export const MarkupStaircaseTypeSchema = Type.Object(
  { amount: Type.Optional(Type.Number()), break: Type.Optional(Type.Number()) },
  { ref: 'MarkupStaircaseType' },
)

export type MarkupStaircaseType = Static<typeof MarkupStaircaseTypeSchema>

export const CommissionMarkupTypeSchema = Type.Object(
  {
    stairs: Type.Optional(Type.Array(MarkupStaircaseTypeSchema)),
    code: Type.Optional(Type.String()),
    minimum: Type.Optional(Type.Number()),
    maximum: Type.Optional(Type.Number()),
    type: Type.Optional(Type.Union([Type.Literal('FA'), Type.Literal('FM'), Type.Literal('PM')])),
    amount: Type.Optional(Type.Number()),
    plusCost: Type.Optional(Type.Boolean()),
    ticketCharge: Type.Optional(Type.Number()),
  },
  { ref: 'CommissionMarkupType' },
)

export type CommissionMarkupType = Static<typeof CommissionMarkupTypeSchema>

export const CommissionScheduleTypeSchema = Type.Object(
  {
    markups: Type.Optional(Type.Array(CommissionMarkupTypeSchema)),
    pricingStructure: Type.Optional(Type.Union([Type.Literal('FIXED'), Type.Literal('TIERED')])),
  },
  { ref: 'CommissionScheduleType' },
)

export type CommissionScheduleType = Static<typeof CommissionScheduleTypeSchema>

export const AnnualBlendedPercentageSchema = Type.Object(
  {
    blendedFrom: Type.Optional(Type.String()),
    blendedTo: Type.Optional(Type.String()),
    percentage: Type.Optional(Type.String()),
  },
  { ref: 'AnnualBlendedPercentage' },
)

export type AnnualBlendedPercentage = Static<typeof AnnualBlendedPercentageSchema>

export const NAVRangeTypeSchema = Type.Object(
  {
    min: Type.Optional(Type.Number()),
    max: Type.Optional(Type.Number()),
    maxFee: Type.Optional(Type.Number()),
  },
  { ref: 'NAVRangeType' },
)

export type NAVRangeType = Static<typeof NAVRangeTypeSchema>

export const AutomatedWrapFeeDetailsTypeSchema = Type.Object(
  {
    perTradeMarkups: Type.Optional(CommissionScheduleTypeSchema),
    annualBlendedPercentages: Type.Optional(Type.Array(AnnualBlendedPercentageSchema)),
    navRanges: Type.Optional(Type.Array(NAVRangeTypeSchema)),
    type: Type.Optional(
      Type.Union([
        Type.Literal('ANNUALFLATFEE'),
        Type.Literal('ANNUALFLATFEE_MONTHLY'),
        Type.Literal('ANNUALFLATFEE_QUATERLY'),
        Type.Literal('PERCENTOFEQUITY'),
        Type.Literal('PERCENTOFEQUITY_MONTHLY'),
        Type.Literal('PERCENTOFEQUITY_EOM'),
        Type.Literal('PERCENTOFEQUITY_QUATERLY'),
        Type.Literal('PERCENTOFEQUITY_QUARTERLY'),
        Type.Literal('PERCENTOFEQUITY_EOQ'),
        Type.Literal('BLENDEDPERCENTOFEQUITY'),
        Type.Literal('BLENDEDPERCENTOFEQUITY_MONTHLY'),
        Type.Literal('BLENDEDPERCENTOFEQUITY_EOM'),
        Type.Literal('BLENDEDPERCENTOFEQUITY_QUARTERLY'),
        Type.Literal('BLENDEDPERCENTOFEQUITY_EOQ'),
        Type.Literal('INVOICE_LIMIT'),
        Type.Literal('INVOICE_LIMIT_Q'),
        Type.Literal('PERCENTOFPROFIT'),
        Type.Literal('PERCENTOFPROFIT_QUARTER'),
        Type.Literal('PERTRADE'),
        Type.Literal('PERCENTOFNLV_CAP'),
        Type.Literal('PERCENTOFNLV_CAP_EOPEQTY'),
        Type.Literal('PERCENTOFNLV_CAP_Q'),
        Type.Literal('PERCENTOFNLV_CAP_EOPEQTY_Q'),
      ]),
    ),
    maxFee: Type.Optional(Type.Number()),
    numContracts: Type.Optional(Type.Integer()),
    postFrequency: Type.Optional(Type.String()),
    percentOfNLVCap: Type.Optional(Type.String()),
    percentOfNLVCapQ: Type.Optional(Type.String()),
  },
  { ref: 'AutomatedWrapFeeDetailsType' },
)

export type AutomatedWrapFeeDetailsType = Static<typeof AutomatedWrapFeeDetailsTypeSchema>

export const HighWaterMarkConfigurationTypeSchema = Type.Object(
  {
    numberOfPeriods: Type.Optional(Type.Integer()),
    prorateForWithdrawals: Type.Optional(Type.Boolean()),
  },
  { ref: 'HighWaterMarkConfigurationType' },
)

export type HighWaterMarkConfigurationType = Static<typeof HighWaterMarkConfigurationTypeSchema>

export const PreviousLossesTypeSchema = Type.Object(
  {
    loss: Type.Optional(Type.Integer()),
    quarter: Type.Optional(Type.Integer()),
    year: Type.Optional(Type.Integer()),
    currency: Type.Optional(Type.String()),
  },
  { ref: 'PreviousLossesType' },
)

export type PreviousLossesType = Static<typeof PreviousLossesTypeSchema>

export const HighWaterMarkTypeSchema = Type.Object(
  {
    hwm: Type.Optional(HighWaterMarkConfigurationTypeSchema),
    previousLosses: Type.Optional(Type.Array(PreviousLossesTypeSchema)),
  },
  { ref: 'HighWaterMarkType' },
)

export type HighWaterMarkType = Static<typeof HighWaterMarkTypeSchema>

export const AdvisorWrapFeesTypeSchema = Type.Object(
  {
    automatedFeesDetails: Type.Optional(Type.Array(AutomatedWrapFeeDetailsTypeSchema)),
    highWaterMarkConfigHwma: Type.Optional(HighWaterMarkTypeSchema),
    highWaterMarkConfigHwmq: Type.Optional(HighWaterMarkTypeSchema),
    strategy: Type.Optional(
      Type.Union([
        Type.Literal('AUTOMATED'),
        Type.Literal('DIRECTBILLING'),
        Type.Literal('NO_FEE'),
      ]),
    ),
    chargeAdvisor: Type.Optional(Type.Boolean()),
    chargeOtherFeesToAdvisor: Type.Optional(Type.Boolean()),
  },
  { ref: 'AdvisorWrapFeesType' },
)

export type AdvisorWrapFeesType = Static<typeof AdvisorWrapFeesTypeSchema>

export const InterestMarkupTypeSchema = Type.Object(
  {
    currency: Type.Optional(
      Type.Union([
        Type.Literal('USD'),
        Type.Literal('EUR'),
        Type.Literal('GBP'),
        Type.Literal('CAD'),
        Type.Literal('JPY'),
        Type.Literal('HKD'),
        Type.Literal('AUD'),
        Type.Literal('CHF'),
        Type.Literal('MXN'),
        Type.Literal('SEK'),
        Type.Literal('NZD'),
        Type.Literal('HUF'),
        Type.Literal('CZK'),
        Type.Literal('CNH'),
        Type.Literal('DKK'),
        Type.Literal('RUB'),
        Type.Literal('ILS'),
        Type.Literal('NOK'),
        Type.Literal('SGD'),
        Type.Literal('PLN'),
        Type.Literal('ZAR'),
        Type.Literal('AED'),
        Type.Literal('KRW'),
        Type.Literal('SAR'),
        Type.Literal('TRY'),
        Type.Literal('RON'),
        Type.Literal('BGN'),
      ]),
    ),
    debitMarkup: Type.Optional(Type.Number()),
    ibDebitMarkup: Type.Optional(Type.Number()),
    creditMarkdown: Type.Optional(Type.Number()),
    shortCreditMarkdown: Type.Optional(Type.Number()),
    shortCfdCreditMarkdown: Type.Optional(Type.Number()),
    longCfdDebitMarkdown: Type.Optional(Type.Number()),
    shortIndexCfdCreditMarkdown: Type.Optional(Type.Number()),
    longIndexCfdDebitMarkdown: Type.Optional(Type.Number()),
    shortFxCfdMarkup: Type.Optional(Type.Number()),
    longFxCfdMarkdown: Type.Optional(Type.Number()),
  },
  { ref: 'InterestMarkupType' },
)

export type InterestMarkupType = Static<typeof InterestMarkupTypeSchema>

export const IndividualNameSchema = Type.Object(
  {
    salutation: Type.Optional(
      Type.Union([
        Type.Literal('Mr.'),
        Type.Literal('Mrs.'),
        Type.Literal('Ms.'),
        Type.Literal('Dr.'),
        Type.Literal('Mx.'),
        Type.Literal('Ind.'),
      ]),
    ),
    first: Type.Optional(Type.String()),
    last: Type.Optional(Type.String()),
    middle: Type.Optional(Type.String()),
    suffix: Type.Optional(
      Type.Union([
        Type.Literal('Jr.'),
        Type.Literal('Sr.'),
        Type.Literal('I'),
        Type.Literal('II'),
        Type.Literal('III'),
        Type.Literal('IV'),
        Type.Literal('V'),
      ]),
    ),
    title: Type.Optional(Type.String()),
  },
  { ref: 'IndividualName' },
)

export type IndividualName = Static<typeof IndividualNameSchema>

export const ResidenceAddressSchema = Type.Object(
  {
    street1: Type.Optional(
      Type.String({ description: 'Street which applicant resides', examples: ['1 Tester Street'] }),
    ),
    street2: Type.Optional(Type.String({ description: 'Street which applicant resides' })),
    city: Type.Optional(
      Type.String({ description: 'City which the applicant resides.', examples: ['London'] }),
    ),
    state: Type.Optional(
      Type.String({
        description: 'State/Province which the applicant resides.',
        examples: ['GB-ENG'],
      }),
    ),
    country: Type.Optional(
      Type.String({ description: 'Country which the applicant resides.', examples: ['GBR'] }),
    ),
    postalCode: Type.Optional(
      Type.String({
        description:
          'Postal / Zip code.For countries that do not provide postal code, please enter 00000',
        examples: ['SW10 9QL'],
      }),
    ),
  },
  {
    ref: 'ResidenceAddress',
    description:
      'Provide the residential address where the applicant physically resides. <br><ul><li>If the mailing address is different from the address provided in Residence element, THEN you will also include MailingAddress element.</li><li>Post Office Box is not accepted for Residential Address.</li><li>Our system validates street_1 and street_2 included within Residence attribute to ensure Post Office Box address is not provided.</li><li>An error will be thrown if the below combinations are included within street_1 OR street_2:</li><ul><li>PB</li><li>PO Box</li><li>Post Office Box</li><li>P.O. Box</li><li>In care of</li><li>General Delivery</li><li>Regular Expression to validate street_1 and street_2:</li></ul></ul>English: (?:P(?:ost(?:al)?)?[\\.\\-\\s]*(?:(?:O(?:ffice)?[\\.\\s]*)?B(?:ox|in|\\b|\\d)|o(?:ffice|\\b)(?:[-\\s]*\\d)|code)|box[-\\s]*\\d)<br>Chinese Simplified: PO Box    (?i)\\b((邮政信箱) [0-9]*)\\bChinese Traditional: PO Box   (?i)\\b((郵政信箱) [0-9]*)\\b',
  },
)

export type ResidenceAddress = Static<typeof ResidenceAddressSchema>

export const AddressSchema = Type.Object(
  {
    street1: Type.Optional(Type.String()),
    street2: Type.Optional(Type.String()),
    city: Type.Optional(Type.String()),
    state: Type.Optional(Type.String()),
    country: Type.Optional(Type.String()),
    postalCode: Type.Optional(Type.String()),
  },
  { ref: 'Address' },
)

export type Address = Static<typeof AddressSchema>

export const PhoneInfoSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union([
        Type.Literal('Work'),
        Type.Literal('Home'),
        Type.Literal('Fax'),
        Type.Literal('Mobile'),
        Type.Literal('Mobile (work)'),
        Type.Literal('Mobile (other)'),
        Type.Literal('Business'),
        Type.Literal('Other (voice)'),
      ]),
    ),
    number: Type.Optional(Type.String()),
    country: Type.Optional(Type.String()),
    verified: Type.Optional(Type.Boolean()),
  },
  { ref: 'PhoneInfo' },
)

export type PhoneInfo = Static<typeof PhoneInfoSchema>

export const IdentityDocumentSchema = Type.Object(
  {
    issuingCountry: Type.String({
      description: 'ISO alpha-3 country code of the issuing country.',
      examples: ['AUS'],
    }),
    docType: Type.Union(
      [
        Type.Literal('DRIVERS_LICENSE'),
        Type.Literal('PROOF_OF_AGE'),
        Type.Literal('NATIONAL_ID'),
        Type.Literal('PASSPORT'),
        Type.Literal('ALIEN_ID'),
        Type.Literal('MEDICARE_CARD'),
        Type.Literal('TAX_ID'),
        Type.Literal('HK_AND_MACAU_ENTRY_PERMIT'),
        Type.Literal('SSN'),
        Type.Literal('SIN'),
      ],
      { description: 'Type of identity document.' },
    ),
    docId: Type.String({ description: 'Primary document number.' }),
    docId2: Type.Optional(
      Type.String({
        description:
          'Secondary document number, required when the document type mandates a secondary number.',
      }),
    ),
    issuingState: Type.Optional(
      Type.String({
        description:
          'State or province code of issuance (ISO 3166-2). Required for DRIVERS_LICENSE issued by AUS.',
      }),
    ),
    cardColor: Type.Optional(
      Type.Union([Type.Literal('BLUE'), Type.Literal('GREEN'), Type.Literal('YELLOW')], {
        description:
          'Colour of the MEDICARE_CARD. Required for MEDICARE_CARD, ignored for other document types.',
      }),
    ),
    expirationDate: Type.Optional(
      Type.String({ format: 'date', description: 'Expiration date of the identity document.' }),
    ),
  },
  { ref: 'IdentityDocument', description: 'List of identity documents for MiFIR compliance.' },
)

export type IdentityDocument = Static<typeof IdentityDocumentSchema>

export const IdentificationSchema = Type.Object(
  {
    citizenship: Type.Optional(
      Type.String({
        description:
          "Citizenship of the applicant.<br>If citizenship, citizenship2, OR citizenship3 is classified as a ‘Prohibited Country', THEN ProhibitedCountryQuestionnaire is required.<br>List of Prohibited Countries an be obtained using /getEnumerations<br>Preferred id document by IssuingCountry",
        examples: ['AUS'],
      }),
    ),
    citizenship2: Type.Optional(
      Type.String({
        description:
          "If the applicant has multiple citizenship, provide the additional citizenship of the applicant.<br>If citizenship, citizenship2, OR citizenship3 is classified as a ‘Prohibited Country', THEN ProhibitedCountryQuestionnaire is required.<br>List of Prohibited Countries an be obtained using /getEnumerations<br>Preferred id document by IssuingCountry",
      }),
    ),
    citizenship3: Type.Optional(
      Type.String({
        description:
          "If the applicant has multiple citizenship, provide the additional citizenship of the applicant.<br>If citizenship, citizenship2, OR citizenship3 is classified as a ‘Prohibited Country', THEN ProhibitedCountryQuestionnaire is required.<br>List of Prohibited Countries an be obtained using /getEnumerations<br>Preferred id document by IssuingCountry",
      }),
    ),
    ssn: Type.Optional(
      Type.String({
        description: 'Social security number, required for US Residents and citizens.',
      }),
    ),
    sin: Type.Optional(
      Type.String({
        description: 'Social insurance number, required for Canada Residents and citizens.',
      }),
    ),
    driversLicense: Type.Optional(
      Type.String({
        description:
          'Drivers License<br>Pattern for AUS: ^.{0,64}$<br>Pattern for NZL: ^[A-Z]{2}\\d{6}$',
        examples: ['989444798'],
      }),
    ),
    passport: Type.Optional(Type.String({ description: 'Passport' })),
    alienCard: Type.Optional(Type.String({ description: 'Alien Card' })),
    hkTravelPermit: Type.Optional(Type.String({ description: 'HK and Macao Travel Permit' })),
    medicareCard: Type.Optional(
      Type.String({ description: 'Only applicable for Australia residents.' }),
    ),
    cardColor: Type.Optional(
      Type.Union([Type.Literal('BLUE'), Type.Literal('GREEN'), Type.Literal('YELLOW')], {
        description: 'Required if MedicareCard is provided.',
      }),
    ),
    medicareReference: Type.Optional(
      Type.String({ description: 'Required if MedicareCard is provided.' }),
    ),
    nationalCard: Type.Optional(
      Type.String({
        description:
          'National Identification Card<br>Pattern by Country-<br> ARG: ^\\d{8}$<br>AUS: ^(\\d{8}|\\d{9})$<br>BRA: ^\\d{11}$<br>CHN: ^\\d{17}(\\d|X)$<br>DNK: ^\\d{10}$<br>ESP: ^\\d{8}[A-Z]$<br>FRA: ^\\d{15}$<br>FRA: ^\\d{4}([A-Z]|\\d){3}\\d{5}$<br>ITA: ^([A-Z]{2}\\d{7}|\\d{7}[A-Z]{2}|[A-Z]{2}\\d{5}[A-Z]{2})$<br>ITA: ^[A-Z]{6}\\d{2}[A-Z]\\d{2}[A-Z]\\d{3}[A-Z]$<br>MEX: ^[A-Z]{4}\\d{6}[A-Z]{6}\\d{2}$<br>MYZ: ^\\d{12}$<br>RUS: ^\\d{10}$<br>RUS: ^\\d{9}$<br>SGP: ^[A-Z]\\d{7}[A-Z]$<br>SWE: ^(\\d{10}|\\d{12})$<br>TUR: ^\\d{11}$<br>ZAF: ^\\d{13}$',
      }),
    ),
    issuingCountry: Type.Optional(
      Type.String({ description: 'Issuing country of the ID document.', examples: ['AUS'] }),
    ),
    issuingState: Type.Optional(Type.String({ description: 'Issuing state of the ID document.' })),
    rta: Type.Optional(
      Type.String({
        description: 'Only applicable IF ID_Type=DriversLicense AND IssuingCountry=AUS',
      }),
    ),
    legalResidenceCountry: Type.Optional(Type.String()),
    legalResidenceState: Type.Optional(Type.String()),
    educationalQualification: Type.Optional(Type.String()),
    fathersName: Type.Optional(Type.String()),
    greenCard: Type.Optional(Type.Boolean()),
    panNumber: Type.Optional(
      Type.String({ description: 'India PanCard, required for India Residents and citizens.' }),
    ),
    taxId: Type.Optional(
      Type.String({
        description: 'Tax ID TIN within <TaxResidencies>foreign_tax_id within <W8Ben>',
      }),
    ),
    proofOfAgeCard: Type.Optional(Type.String()),
    expire: Type.Optional(
      Type.Boolean({ description: 'Indicate IF ID document has an ExpirationDate.' }),
    ),
    expirationDate: Type.Optional(
      Type.String({
        format: 'date',
        description: 'Provide expiration date of the ID document. Cannot be past date.',
      }),
    ),
    identityDocuments: Type.Optional(
      Type.Array(IdentityDocumentSchema, {
        description: 'List of identity documents for MiFIR compliance.',
      }),
    ),
  },
  { ref: 'Identification', description: 'Identification information of the associated person.' },
)

export type Identification = Static<typeof IdentificationSchema>

export const EmploymentDetailsSchema = Type.Object(
  {
    employer: Type.Optional(Type.String()),
    occupation: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    employerBusiness: Type.Optional(Type.String()),
    employerAddress: Type.Optional(AddressSchema),
    employerPhone: Type.Optional(Type.String()),
    emplCountryResCountryDetails: Type.Optional(Type.String()),
    businessDescription: Type.Optional(Type.String()),
  },
  { ref: 'EmploymentDetails' },
)

export type EmploymentDetails = Static<typeof EmploymentDetailsSchema>

export const TaxResidencySchema = Type.Object(
  {
    country: Type.Optional(Type.String()),
    tin: Type.Optional(Type.String()),
    tinType: Type.Optional(
      Type.Union([Type.Literal('SSN'), Type.Literal('EIN'), Type.Literal('NonUS_NationalId')]),
    ),
  },
  { ref: 'TaxResidency' },
)

export type TaxResidency = Static<typeof TaxResidencySchema>

export const LocalTaxFormSchema = Type.Object(
  {
    taxAuthority: Type.Optional(
      Type.Union([
        Type.Literal('ISRAEL_TA'),
        Type.Literal('CANADA_TA'),
        Type.Literal('RUSSIA_TA'),
        Type.Literal('SWEDEN_TA'),
        Type.Literal('AUSTRALIA_TA'),
      ]),
    ),
    qualified: Type.Optional(Type.Boolean()),
    treatyCountry: Type.Optional(Type.String()),
  },
  { ref: 'LocalTaxForm' },
)

export type LocalTaxForm = Static<typeof LocalTaxFormSchema>

export const FormW9Schema = Type.Object(
  {
    localTaxForms: Type.Optional(Type.Array(LocalTaxFormSchema)),
    name: Type.Optional(Type.String()),
    businessName: Type.Optional(Type.String()),
    customerType: Type.Optional(
      Type.Union([
        Type.Literal('Individual'),
        Type.Literal('Corporation'),
        Type.Literal('Partnership'),
        Type.Literal('LLC'),
        Type.Literal('Other'),
      ]),
    ),
    taxClassification: Type.Optional(Type.String()),
    otherCustomerType: Type.Optional(Type.String()),
    tin: Type.Optional(Type.String()),
    tinType: Type.Optional(
      Type.Union([Type.Literal('SSN'), Type.Literal('EIN'), Type.Literal('NonUS_NationalId')]),
    ),
    cert1: Type.Optional(Type.Boolean()),
    cert2: Type.Optional(Type.Boolean()),
    cert3: Type.Optional(Type.Boolean()),
    cert4: Type.Optional(Type.Boolean()),
    signatureType: Type.Optional(
      Type.Union([Type.Literal('Electronic'), Type.Literal('Physical')]),
    ),
    blankForm: Type.Optional(Type.Boolean()),
    taxFormFile: Type.Optional(Type.String()),
    proprietaryFormNumber: Type.Optional(Type.Integer()),
  },
  { ref: 'FormW9' },
)

export type FormW9 = Static<typeof FormW9Schema>

export const FormW8BENSchema = Type.Object(
  {
    localTaxForms: Type.Optional(Type.Array(LocalTaxFormSchema)),
    name: Type.Optional(Type.String()),
    tin: Type.Optional(Type.String()),
    foreignTaxId: Type.Optional(Type.String()),
    tinOrExplanationRequired: Type.Optional(Type.Boolean()),
    explanation: Type.Optional(
      Type.Union([
        Type.Literal('US_TIN'),
        Type.Literal('TIN_NOT_DISCLOSED'),
        Type.Literal('TIN_NOT_REQUIRED'),
        Type.Literal('TIN_NOT_ISSUED'),
      ]),
    ),
    referenceNumber: Type.Optional(Type.Integer()),
    part29ACountry: Type.Optional(Type.String()),
    cert: Type.Optional(Type.Boolean()),
    signatureType: Type.Optional(
      Type.Union([Type.Literal('Electronic'), Type.Literal('Physical')]),
    ),
    blankForm: Type.Optional(Type.Boolean()),
    taxFormFile: Type.Optional(Type.String()),
    proprietaryFormNumber: Type.Optional(Type.Integer()),
    electronicFormat: Type.Optional(Type.Boolean()),
    submitDate: Type.Optional(Type.String()),
  },
  { ref: 'FormW8BEN' },
)

export type FormW8BEN = Static<typeof FormW8BENSchema>

export const FormCRSSchema = Type.Object(
  {
    controllingPersonDesignation: Type.Optional(
      Type.Union([
        Type.Literal('SENIOR_MGMT_OFFICER'),
        Type.Literal('BY_OWNERSHIP'),
        Type.Literal('BY_OTHER_MEANS'),
      ]),
    ),
    oecdStatus: Type.Optional(
      Type.Union([
        Type.Literal('DEPOSITORY_INSTITUTION'),
        Type.Literal('CUSTODIAL_INSTITUTION'),
        Type.Literal('SPECIFIED_INSURANCE_COMPANY'),
        Type.Literal('INVESTMENT_ENTITY_IN_NONPARTICIPATING_JURISDICTION'),
        Type.Literal('INVESTMENT_ENTITY_NOT_LISTED'),
        Type.Literal('PUBLICLY_TRADED_CORPORATION_OR_AFFILIATE'),
        Type.Literal('OTHER_ACTIVE_NON_FINANCIAL_ENTITY'),
        Type.Literal('PASSIVE_NON_FINANCIAL_ENTITY'),
        Type.Literal('EXEMPT_RETIREMENT_PLAN'),
        Type.Literal('NON_REPORTING_FI'),
        Type.Literal('OTHER_INVESTMENT_ENTITY'),
        Type.Literal('FINANCIAL_INSTITUTION'),
        Type.Literal('NON_REPORTING_FINANCIAL_INSTITUTION'),
      ]),
    ),
  },
  { ref: 'FormCRS' },
)

export type FormCRS = Static<typeof FormCRSSchema>

export const ProhibitedQuestionnaireDetailSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Union([
        Type.Literal('PASSPORT'),
        Type.Literal('CITIZENSHIP'),
        Type.Literal('BUSINESSDEALINGS'),
        Type.Literal('FINANCIALACCOUNTS'),
        Type.Literal('RESIDENT'),
        Type.Literal('MULTI'),
        Type.Literal('BIRTH'),
      ]),
    ),
    status: Type.Optional(Type.Boolean()),
    details: Type.Optional(Type.String()),
  },
  { ref: 'ProhibitedQuestionnaireDetail' },
)

export type ProhibitedQuestionnaireDetail = Static<typeof ProhibitedQuestionnaireDetailSchema>

export const ProhibitedCountryQuestionnaireListSchema = Type.Object(
  {
    prohibitedQuestionnaireDetail: Type.Optional(Type.Array(ProhibitedQuestionnaireDetailSchema)),
    accountId: Type.Optional(Type.String()),
    externalId: Type.Optional(Type.String()),
    entityId: Type.Optional(Type.String()),
  },
  { ref: 'ProhibitedCountryQuestionnaireList' },
)

export type ProhibitedCountryQuestionnaireList = Static<
  typeof ProhibitedCountryQuestionnaireListSchema
>

export const TitleSchema = Type.Object(
  {
    value: Type.Optional(Type.String()),
    code: Type.Optional(
      Type.Union([
        Type.Literal('Account Holder'),
        Type.Literal('FIRST HOLDER'),
        Type.Literal('SECOND HOLDER'),
        Type.Literal('TRADER'),
        Type.Literal('CEO'),
        Type.Literal('SECRETARY'),
        Type.Literal('TREASURER'),
        Type.Literal('OWNER'),
        Type.Literal('PRINCIPAL'),
        Type.Literal('SHAREHOLDER'),
        Type.Literal('TRUSTEE'),
        Type.Literal('BENEFICIARY'),
        Type.Literal('GRANTOR'),
        Type.Literal('Employee'),
        Type.Literal('CONTINGENT'),
        Type.Literal('IRA_BENEFICIARY'),
        Type.Literal('IRA DECEDENT'),
        Type.Literal('COMP_OFFICER'),
        Type.Literal('Other Officer'),
        Type.Literal('Controlling Officer'),
        Type.Literal('SIGNATORY'),
        Type.Literal('NON-EMPLOYEE'),
        Type.Literal('CUSTODIAN'),
        Type.Literal('SUCCESSOR_CUSTODIAN'),
        Type.Literal('DIRECTOR'),
        Type.Literal('PARTNER'),
        Type.Literal('CUSTODIAN EMPLOYEE'),
        Type.Literal('SUCCESSOR CUSTODIAN EMPLOYEE'),
        Type.Literal('SPOUSE'),
        Type.Literal('Successor Holder'),
        Type.Literal('Registered Contact'),
      ]),
    ),
  },
  { ref: 'Title' },
)

export type Title = Static<typeof TitleSchema>

export const IRADecedentSchema = Type.Object(
  {
    name: Type.Optional(IndividualNameSchema),
    nativeName: Type.Optional(IndividualNameSchema),
    birthName: Type.Optional(IndividualNameSchema),
    motherMaidenName: Type.Optional(IndividualNameSchema),
    dateOfBirth: Type.Optional(
      Type.String({
        description:
          'Date of birth of the applicant. The applicant must be 18 years or older to open an account. <br><ul><li>If the YYY-MM-DD < 18 years error will be triggered and the account will not be created.</li><li>If YYYY-MM-DD < 21 the applicant is restricted to opening a CASH account only.</li><li>UGMA and UTMA accounts are available for minors 18 years of age or younger. An individual or entity who manages an account for a minor until that minor reaches a specific age. Available to US residents only.</li><li>This application must be opened using the front-end application which is available within the IBKR Portal.</li><li>Assets held in a single account managed by a single Custodian user.</li><li>Error will be thrown if dateOfBirth is any value other than YYYY-MM-DD.</li></ul>',
        examples: ['1990-08-14'],
      }),
    ),
    countryOfBirth: Type.Optional(Type.String()),
    cityOfBirth: Type.Optional(Type.String()),
    gender: Type.Optional(
      Type.Union([
        Type.Literal('M'),
        Type.Literal('F'),
        Type.Literal('Male'),
        Type.Literal('Female'),
      ]),
    ),
    maritalStatus: Type.Optional(
      Type.Union([
        Type.Literal('S'),
        Type.Literal('M'),
        Type.Literal('W'),
        Type.Literal('D'),
        Type.Literal('C'),
      ]),
    ),
    numDependents: Type.Optional(Type.Integer()),
    residenceAddress: Type.Optional(ResidenceAddressSchema),
    mailingAddress: Type.Optional(AddressSchema),
    phones: Type.Optional(Type.Array(PhoneInfoSchema)),
    email: Type.Optional(Type.String()),
    identification: Type.Optional(IdentificationSchema),
    employmentType: Type.Optional(Type.String()),
    employmentDetails: Type.Optional(EmploymentDetailsSchema),
    employeeTitle: Type.Optional(Type.String()),
    taxResidencies: Type.Optional(Type.Array(TaxResidencySchema)),
    w9: Type.Optional(FormW9Schema),
    w8Ben: Type.Optional(FormW8BENSchema),
    crs: Type.Optional(FormCRSSchema),
    prohibitedCountryQuestionnaire: Type.Optional(ProhibitedCountryQuestionnaireListSchema),
    id: Type.Optional(Type.String()),
    externalId: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    sameMailAddress: Type.Optional(Type.Boolean()),
    authorizedToSignOnBehalfOfOwner: Type.Optional(Type.Boolean()),
    authorizedTrader: Type.Optional(Type.Boolean()),
    usTaxResident: Type.Optional(Type.Boolean()),
    translated: Type.Optional(Type.Boolean()),
    primaryTrustee: Type.Optional(Type.Boolean()),
    dateOfDeath: Type.Optional(Type.String({ format: 'date' })),
    title: Type.Optional(TitleSchema),
    inheritorType: Type.Optional(
      Type.Union([Type.Literal('S'), Type.Literal('I'), Type.Literal('T'), Type.Literal('O')]),
    ),
    relationship: Type.Optional(
      Type.Union([
        Type.Literal('Other'),
        Type.Literal('Trust'),
        Type.Literal('Spouse'),
        Type.Literal('Individual'),
      ]),
    ),
  },
  { ref: 'IRADecedent' },
)

export type IRADecedent = Static<typeof IRADecedentSchema>

export const IRAPrimaryBeneficiarySchema = Type.Object(
  {
    name: Type.Optional(IndividualNameSchema),
    nativeName: Type.Optional(IndividualNameSchema),
    birthName: Type.Optional(IndividualNameSchema),
    motherMaidenName: Type.Optional(IndividualNameSchema),
    dateOfBirth: Type.Optional(
      Type.String({
        description:
          'Date of birth of the applicant. The applicant must be 18 years or older to open an account. <br><ul><li>If the YYY-MM-DD < 18 years error will be triggered and the account will not be created.</li><li>If YYYY-MM-DD < 21 the applicant is restricted to opening a CASH account only.</li><li>UGMA and UTMA accounts are available for minors 18 years of age or younger. An individual or entity who manages an account for a minor until that minor reaches a specific age. Available to US residents only.</li><li>This application must be opened using the front-end application which is available within the IBKR Portal.</li><li>Assets held in a single account managed by a single Custodian user.</li><li>Error will be thrown if dateOfBirth is any value other than YYYY-MM-DD.</li></ul>',
        examples: ['1990-08-14'],
      }),
    ),
    countryOfBirth: Type.Optional(Type.String()),
    cityOfBirth: Type.Optional(Type.String()),
    gender: Type.Optional(
      Type.Union([
        Type.Literal('M'),
        Type.Literal('F'),
        Type.Literal('Male'),
        Type.Literal('Female'),
      ]),
    ),
    maritalStatus: Type.Optional(
      Type.Union([
        Type.Literal('S'),
        Type.Literal('M'),
        Type.Literal('W'),
        Type.Literal('D'),
        Type.Literal('C'),
      ]),
    ),
    numDependents: Type.Optional(Type.Integer()),
    residenceAddress: Type.Optional(ResidenceAddressSchema),
    mailingAddress: Type.Optional(AddressSchema),
    phones: Type.Optional(Type.Array(PhoneInfoSchema)),
    email: Type.Optional(Type.String()),
    identification: Type.Optional(IdentificationSchema),
    employmentType: Type.Optional(Type.String()),
    employmentDetails: Type.Optional(EmploymentDetailsSchema),
    employeeTitle: Type.Optional(Type.String()),
    taxResidencies: Type.Optional(Type.Array(TaxResidencySchema)),
    w9: Type.Optional(FormW9Schema),
    w8Ben: Type.Optional(FormW8BENSchema),
    crs: Type.Optional(FormCRSSchema),
    prohibitedCountryQuestionnaire: Type.Optional(ProhibitedCountryQuestionnaireListSchema),
    id: Type.Optional(Type.String()),
    externalId: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    sameMailAddress: Type.Optional(Type.Boolean()),
    authorizedToSignOnBehalfOfOwner: Type.Optional(Type.Boolean()),
    authorizedTrader: Type.Optional(Type.Boolean()),
    usTaxResident: Type.Optional(Type.Boolean()),
    translated: Type.Optional(Type.Boolean()),
    primaryTrustee: Type.Optional(Type.Boolean()),
    ownershipPercentage: Type.Optional(Type.Number()),
    title: Type.Optional(TitleSchema),
    relationship: Type.Optional(
      Type.Union([
        Type.Literal('Brother'),
        Type.Literal('Daughter'),
        Type.Literal('Estate'),
        Type.Literal('Father'),
        Type.Literal('Husband'),
        Type.Literal('Mother'),
        Type.Literal('Other'),
        Type.Literal('Sister'),
        Type.Literal('Son'),
        Type.Literal('Wife'),
        Type.Literal('Charity'),
        Type.Literal('Trust'),
        Type.Literal('Spouse'),
        Type.Literal('Child'),
        Type.Literal('Sibling'),
        Type.Literal('Parent'),
        Type.Literal('Grandchild'),
        Type.Literal('Common Law Partner'),
      ]),
    ),
  },
  { ref: 'IRAPrimaryBeneficiary' },
)

export type IRAPrimaryBeneficiary = Static<typeof IRAPrimaryBeneficiarySchema>

export const IndividualSchema = Type.Object(
  {
    name: Type.Optional(IndividualNameSchema),
    nativeName: Type.Optional(IndividualNameSchema),
    birthName: Type.Optional(IndividualNameSchema),
    motherMaidenName: Type.Optional(IndividualNameSchema),
    dateOfBirth: Type.Optional(
      Type.String({
        description:
          'Date of birth of the applicant. The applicant must be 18 years or older to open an account. <br><ul><li>If the YYY-MM-DD < 18 years error will be triggered and the account will not be created.</li><li>If YYYY-MM-DD < 21 the applicant is restricted to opening a CASH account only.</li><li>UGMA and UTMA accounts are available for minors 18 years of age or younger. An individual or entity who manages an account for a minor until that minor reaches a specific age. Available to US residents only.</li><li>This application must be opened using the front-end application which is available within the IBKR Portal.</li><li>Assets held in a single account managed by a single Custodian user.</li><li>Error will be thrown if dateOfBirth is any value other than YYYY-MM-DD.</li></ul>',
        examples: ['1990-08-14'],
      }),
    ),
    countryOfBirth: Type.Optional(Type.String()),
    cityOfBirth: Type.Optional(Type.String()),
    gender: Type.Optional(
      Type.Union([
        Type.Literal('M'),
        Type.Literal('F'),
        Type.Literal('Male'),
        Type.Literal('Female'),
      ]),
    ),
    maritalStatus: Type.Optional(
      Type.Union([
        Type.Literal('S'),
        Type.Literal('M'),
        Type.Literal('W'),
        Type.Literal('D'),
        Type.Literal('C'),
      ]),
    ),
    numDependents: Type.Optional(Type.Integer()),
    residenceAddress: Type.Optional(ResidenceAddressSchema),
    mailingAddress: Type.Optional(AddressSchema),
    phones: Type.Optional(Type.Array(PhoneInfoSchema)),
    email: Type.Optional(Type.String()),
    identification: Type.Optional(IdentificationSchema),
    employmentType: Type.Optional(Type.String()),
    employmentDetails: Type.Optional(EmploymentDetailsSchema),
    employeeTitle: Type.Optional(Type.String()),
    taxResidencies: Type.Optional(Type.Array(TaxResidencySchema)),
    w9: Type.Optional(FormW9Schema),
    w8Ben: Type.Optional(FormW8BENSchema),
    crs: Type.Optional(FormCRSSchema),
    prohibitedCountryQuestionnaire: Type.Optional(ProhibitedCountryQuestionnaireListSchema),
    id: Type.Optional(Type.String()),
    externalId: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    sameMailAddress: Type.Optional(Type.Boolean()),
    authorizedToSignOnBehalfOfOwner: Type.Optional(Type.Boolean()),
    authorizedTrader: Type.Optional(Type.Boolean()),
    usTaxResident: Type.Optional(Type.Boolean()),
    translated: Type.Optional(Type.Boolean()),
    primaryTrustee: Type.Optional(Type.Boolean()),
  },
  { ref: 'Individual' },
)

export type Individual = Static<typeof IndividualSchema>

export const IRAPrimaryBeneficiaryEntitySchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    address: Type.Optional(AddressSchema),
    id: Type.Optional(Type.String()),
    externalId: Type.Optional(Type.String()),
    ownershipPercentage: Type.Optional(Type.Number()),
    title: Type.Optional(TitleSchema),
    relationship: Type.Optional(
      Type.Union([
        Type.Literal('Brother'),
        Type.Literal('Daughter'),
        Type.Literal('Estate'),
        Type.Literal('Father'),
        Type.Literal('Husband'),
        Type.Literal('Mother'),
        Type.Literal('Other'),
        Type.Literal('Sister'),
        Type.Literal('Son'),
        Type.Literal('Wife'),
        Type.Literal('Charity'),
        Type.Literal('Trust'),
        Type.Literal('Spouse'),
        Type.Literal('Child'),
        Type.Literal('Sibling'),
        Type.Literal('Parent'),
        Type.Literal('Grandchild'),
        Type.Literal('Common Law Partner'),
      ]),
    ),
    executor: Type.Optional(IndividualSchema),
    executionDate: Type.Optional(Type.String({ format: 'date' })),
    articleOfWill: Type.Optional(Type.String()),
    entityType: Type.Optional(
      Type.Union([Type.Literal('Trust'), Type.Literal('Estate'), Type.Literal('Charity')]),
    ),
    charityNumber: Type.Optional(Type.String()),
  },
  { ref: 'IRAPrimaryBeneficiaryEntity' },
)

export type IRAPrimaryBeneficiaryEntity = Static<typeof IRAPrimaryBeneficiaryEntitySchema>

export const IRAContingentBeneficiarySchema = Type.Object(
  {
    name: Type.Optional(IndividualNameSchema),
    nativeName: Type.Optional(IndividualNameSchema),
    birthName: Type.Optional(IndividualNameSchema),
    motherMaidenName: Type.Optional(IndividualNameSchema),
    dateOfBirth: Type.Optional(
      Type.String({
        description:
          'Date of birth of the applicant. The applicant must be 18 years or older to open an account. <br><ul><li>If the YYY-MM-DD < 18 years error will be triggered and the account will not be created.</li><li>If YYYY-MM-DD < 21 the applicant is restricted to opening a CASH account only.</li><li>UGMA and UTMA accounts are available for minors 18 years of age or younger. An individual or entity who manages an account for a minor until that minor reaches a specific age. Available to US residents only.</li><li>This application must be opened using the front-end application which is available within the IBKR Portal.</li><li>Assets held in a single account managed by a single Custodian user.</li><li>Error will be thrown if dateOfBirth is any value other than YYYY-MM-DD.</li></ul>',
        examples: ['1990-08-14'],
      }),
    ),
    countryOfBirth: Type.Optional(Type.String()),
    cityOfBirth: Type.Optional(Type.String()),
    gender: Type.Optional(
      Type.Union([
        Type.Literal('M'),
        Type.Literal('F'),
        Type.Literal('Male'),
        Type.Literal('Female'),
      ]),
    ),
    maritalStatus: Type.Optional(
      Type.Union([
        Type.Literal('S'),
        Type.Literal('M'),
        Type.Literal('W'),
        Type.Literal('D'),
        Type.Literal('C'),
      ]),
    ),
    numDependents: Type.Optional(Type.Integer()),
    residenceAddress: Type.Optional(ResidenceAddressSchema),
    mailingAddress: Type.Optional(AddressSchema),
    phones: Type.Optional(Type.Array(PhoneInfoSchema)),
    email: Type.Optional(Type.String()),
    identification: Type.Optional(IdentificationSchema),
    employmentType: Type.Optional(Type.String()),
    employmentDetails: Type.Optional(EmploymentDetailsSchema),
    employeeTitle: Type.Optional(Type.String()),
    taxResidencies: Type.Optional(Type.Array(TaxResidencySchema)),
    w9: Type.Optional(FormW9Schema),
    w8Ben: Type.Optional(FormW8BENSchema),
    crs: Type.Optional(FormCRSSchema),
    prohibitedCountryQuestionnaire: Type.Optional(ProhibitedCountryQuestionnaireListSchema),
    id: Type.Optional(Type.String()),
    externalId: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    sameMailAddress: Type.Optional(Type.Boolean()),
    authorizedToSignOnBehalfOfOwner: Type.Optional(Type.Boolean()),
    authorizedTrader: Type.Optional(Type.Boolean()),
    usTaxResident: Type.Optional(Type.Boolean()),
    translated: Type.Optional(Type.Boolean()),
    primaryTrustee: Type.Optional(Type.Boolean()),
    ownershipPercentage: Type.Optional(Type.Number()),
    title: Type.Optional(TitleSchema),
    relationship: Type.Optional(
      Type.Union([
        Type.Literal('Brother'),
        Type.Literal('Daughter'),
        Type.Literal('Estate'),
        Type.Literal('Father'),
        Type.Literal('Husband'),
        Type.Literal('Mother'),
        Type.Literal('Other'),
        Type.Literal('Sister'),
        Type.Literal('Son'),
        Type.Literal('Wife'),
        Type.Literal('Charity'),
        Type.Literal('Trust'),
        Type.Literal('Spouse'),
        Type.Literal('Child'),
        Type.Literal('Sibling'),
        Type.Literal('Parent'),
        Type.Literal('Grandchild'),
        Type.Literal('Common Law Partner'),
      ]),
    ),
  },
  { ref: 'IRAContingentBeneficiary' },
)

export type IRAContingentBeneficiary = Static<typeof IRAContingentBeneficiarySchema>

export const IRAContingentBeneficiaryEntitySchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    address: Type.Optional(AddressSchema),
    id: Type.Optional(Type.String()),
    externalId: Type.Optional(Type.String()),
    ownershipPercentage: Type.Optional(Type.Number()),
    title: Type.Optional(TitleSchema),
    relationship: Type.Optional(
      Type.Union([
        Type.Literal('Brother'),
        Type.Literal('Daughter'),
        Type.Literal('Estate'),
        Type.Literal('Father'),
        Type.Literal('Husband'),
        Type.Literal('Mother'),
        Type.Literal('Other'),
        Type.Literal('Sister'),
        Type.Literal('Son'),
        Type.Literal('Wife'),
        Type.Literal('Charity'),
        Type.Literal('Trust'),
        Type.Literal('Spouse'),
        Type.Literal('Child'),
        Type.Literal('Sibling'),
        Type.Literal('Parent'),
        Type.Literal('Grandchild'),
        Type.Literal('Common Law Partner'),
      ]),
    ),
    executor: Type.Optional(IndividualSchema),
    executionDate: Type.Optional(Type.String({ format: 'date' })),
    articleOfWill: Type.Optional(Type.String()),
    entityType: Type.Optional(
      Type.Union([Type.Literal('Trust'), Type.Literal('Estate'), Type.Literal('Charity')]),
    ),
  },
  { ref: 'IRAContingentBeneficiaryEntity' },
)

export type IRAContingentBeneficiaryEntity = Static<typeof IRAContingentBeneficiaryEntitySchema>

export const IRABeneficiariesTypeSchema = Type.Object(
  {
    primaryBeneficiaries: Type.Optional(Type.Array(IRAPrimaryBeneficiarySchema)),
    primaryBeneficiaryEntities: Type.Optional(Type.Array(IRAPrimaryBeneficiaryEntitySchema)),
    contingentBeneficiaries: Type.Optional(Type.Array(IRAContingentBeneficiarySchema)),
    contingentBeneficiaryEntities: Type.Optional(Type.Array(IRAContingentBeneficiaryEntitySchema)),
    spousePrimaryBeneficary: Type.Optional(Type.Boolean()),
    successor: Type.Optional(Type.Boolean()),
  },
  { ref: 'IRABeneficiariesType' },
)

export type IRABeneficiariesType = Static<typeof IRABeneficiariesTypeSchema>

export const PartialStockPositionSchema = Type.Object(
  {
    symbol: Type.Optional(Type.String()),
    numberOfShares: Type.Optional(Type.Integer()),
    all: Type.Optional(Type.Boolean()),
    position: Type.Optional(Type.Union([Type.Literal('LONG'), Type.Literal('SHORT')])),
    exchange: Type.Optional(Type.String()),
  },
  { ref: 'PartialStockPosition' },
)

export type PartialStockPosition = Static<typeof PartialStockPositionSchema>

export const PartialBondPositionSchema = Type.Object(
  {
    cusipNumber: Type.Optional(Type.String()),
    numberOfBonds: Type.Optional(Type.Integer()),
    all: Type.Optional(Type.Boolean()),
  },
  { ref: 'PartialBondPosition' },
)

export type PartialBondPosition = Static<typeof PartialBondPositionSchema>

export const PartialOptionPositionSchema = Type.Object(
  {
    symbol: Type.Optional(Type.String()),
    numberOfContracts: Type.Optional(Type.Integer()),
    all: Type.Optional(Type.Boolean()),
    position: Type.Optional(Type.Union([Type.Literal('LONG'), Type.Literal('SHORT')])),
    optionType: Type.Optional(Type.Union([Type.Literal('CALL'), Type.Literal('PUT')])),
    strikePrice: Type.Optional(Type.Integer()),
    expirationDate: Type.Optional(Type.String()),
  },
  { ref: 'PartialOptionPosition' },
)

export type PartialOptionPosition = Static<typeof PartialOptionPositionSchema>

export const PartialWarrantPositionSchema = Type.Object(
  {
    symbol: Type.Optional(Type.String()),
    numberOfShares: Type.Optional(Type.Integer()),
    all: Type.Optional(Type.Boolean()),
    position: Type.Optional(Type.Union([Type.Literal('LONG'), Type.Literal('SHORT')])),
    optionType: Type.Optional(Type.Union([Type.Literal('CALL'), Type.Literal('PUT')])),
    strikePrice: Type.Optional(Type.Integer()),
    expirationDate: Type.Optional(Type.String()),
  },
  { ref: 'PartialWarrantPosition' },
)

export type PartialWarrantPosition = Static<typeof PartialWarrantPositionSchema>

export const PartialFundPositionSchema = Type.Object(
  {
    symbol: Type.Optional(Type.String()),
    numberOfShares: Type.Optional(Type.Integer()),
    all: Type.Optional(Type.Boolean()),
  },
  { ref: 'PartialFundPosition' },
)

export type PartialFundPosition = Static<typeof PartialFundPositionSchema>

export const PartialCashPositionSchema = Type.Object(
  {
    amount: Type.Optional(Type.Number()),
    marginLoan: Type.Optional(Type.Boolean()),
    fullCash: Type.Optional(Type.Boolean()),
  },
  { ref: 'PartialCashPosition' },
)

export type PartialCashPosition = Static<typeof PartialCashPositionSchema>

export const ExtPositionsTransferTypeSchema = Type.Object(
  {
    partialStockPositions: Type.Optional(Type.Array(PartialStockPositionSchema)),
    partialBondPositions: Type.Optional(Type.Array(PartialBondPositionSchema)),
    partialOptionPositions: Type.Optional(Type.Array(PartialOptionPositionSchema)),
    partialWarrantPositions: Type.Optional(Type.Array(PartialWarrantPositionSchema)),
    partialFundPositions: Type.Optional(Type.Array(PartialFundPositionSchema)),
    partialCashPositions: Type.Optional(Type.Array(PartialCashPositionSchema)),
    type: Type.Optional(Type.Union([Type.Literal('FULL'), Type.Literal('PARTIAL')])),
    subType: Type.Optional(Type.Union([Type.Literal('ACATS'), Type.Literal('ATON')])),
    brokerId: Type.Optional(Type.String()),
    brokerName: Type.Optional(Type.String()),
    accountAtBroker: Type.Optional(Type.String()),
    srcIRAType: Type.Optional(
      Type.Union([
        Type.Literal('RI'),
        Type.Literal('RO'),
        Type.Literal('RT'),
        Type.Literal('SP'),
        Type.Literal('ED'),
        Type.Literal('TH'),
        Type.Literal('RH'),
        Type.Literal('SH'),
        Type.Literal('RRSP'),
        Type.Literal('SRRSP'),
        Type.Literal('TFSA'),
        Type.Literal('SIMPLE'),
        Type.Literal('ISA'),
        Type.Literal('JISA'),
      ]),
    ),
    marginLoan: Type.Optional(Type.Boolean()),
    shortPos: Type.Optional(Type.Boolean()),
    optionPos: Type.Optional(Type.Boolean()),
    ibAccount: Type.Optional(Type.String()),
    thirdPartyType: Type.Optional(Type.String()),
    approximateAccountValue: Type.Optional(Type.Integer()),
    ssn: Type.Optional(Type.String()),
    ein: Type.Optional(Type.String()),
    signature: Type.Optional(Type.String()),
    authorizeToRemoveFund: Type.Optional(Type.Boolean()),
  },
  { ref: 'ExtPositionsTransferType' },
)

export type ExtPositionsTransferType = Static<typeof ExtPositionsTransferTypeSchema>

export const CheckDetailsSchema = Type.Object(
  {
    checkNumber: Type.Optional(Type.String()),
    routingNumber: Type.Optional(Type.String()),
    accountNumber: Type.Optional(Type.String()),
  },
  { ref: 'CheckDetails' },
)

export type CheckDetails = Static<typeof CheckDetailsSchema>

export const WireDetailsSchema = Type.Object(
  {
    bankName: Type.Optional(Type.String()),
    bankAccountNumber: Type.Optional(Type.String()),
    bankCode: Type.Optional(Type.String()),
    routingNumber: Type.Optional(Type.String()),
    instruction: Type.Optional(Type.String()),
    countryCode: Type.Optional(Type.String()),
    referenceNumber: Type.Optional(Type.String()),
  },
  { ref: 'WireDetails' },
)

export type WireDetails = Static<typeof WireDetailsSchema>

export const IRADepositDetailsSchema = Type.Object(
  {
    depositType: Type.Optional(
      Type.Union([Type.Literal('contribution'), Type.Literal('rollover')]),
    ),
    taxYear: Type.Optional(Type.Union([Type.Literal('current'), Type.Literal('prior')])),
    fromIraType: Type.Optional(
      Type.Union([
        Type.Literal('RI'),
        Type.Literal('RO'),
        Type.Literal('RT'),
        Type.Literal('SP'),
        Type.Literal('ED'),
        Type.Literal('TH'),
        Type.Literal('RH'),
        Type.Literal('SH'),
        Type.Literal('RRSP'),
        Type.Literal('SRRSP'),
        Type.Literal('TFSA'),
        Type.Literal('SIMPLE'),
        Type.Literal('ISA'),
        Type.Literal('JISA'),
      ]),
    ),
  },
  { ref: 'IRADepositDetails' },
)

export type IRADepositDetails = Static<typeof IRADepositDetailsSchema>

export const DepositNotificationSchema = Type.Object(
  {
    checkDetails: Type.Optional(CheckDetailsSchema),
    wireDetails: Type.Optional(WireDetailsSchema),
    achDetails: Type.Optional(ACHDetailsSchema),
    iraDepositDetails: Type.Optional(IRADepositDetailsSchema),
    type: Type.Optional(
      Type.Union([
        Type.Literal('CHECK'),
        Type.Literal('WIRE'),
        Type.Literal('ACH'),
        Type.Literal('SKIP_DEPOSIT'),
      ]),
    ),
    amount: Type.Optional(Type.Number()),
    currency: Type.Optional(
      Type.Union([
        Type.Literal('USD'),
        Type.Literal('EUR'),
        Type.Literal('GBP'),
        Type.Literal('CAD'),
        Type.Literal('JPY'),
        Type.Literal('HKD'),
        Type.Literal('AUD'),
        Type.Literal('CHF'),
        Type.Literal('MXN'),
        Type.Literal('SEK'),
        Type.Literal('NZD'),
        Type.Literal('HUF'),
        Type.Literal('CZK'),
        Type.Literal('CNH'),
        Type.Literal('DKK'),
        Type.Literal('RUB'),
        Type.Literal('ILS'),
        Type.Literal('NOK'),
        Type.Literal('SGD'),
        Type.Literal('PLN'),
        Type.Literal('ZAR'),
        Type.Literal('AED'),
        Type.Literal('KRW'),
        Type.Literal('SAR'),
        Type.Literal('TRY'),
        Type.Literal('RON'),
        Type.Literal('BGN'),
      ]),
    ),
    ibAccount: Type.Optional(Type.String()),
  },
  { ref: 'DepositNotification' },
)

export type DepositNotification = Static<typeof DepositNotificationSchema>

export const LegalEntityIdentificationSchema = Type.Object(
  {
    placeOfBusinessAddress: Type.Optional(AddressSchema),
    mailingAddress: Type.Optional(AddressSchema),
    identification: Type.Optional(Type.String()),
    identificationCountry: Type.Optional(Type.String()),
    formationCountry: Type.Optional(Type.String()),
    formationType: Type.Optional(
      Type.Union([Type.Literal('PUBLIC'), Type.Literal('PRIVATE'), Type.Literal('OTHER')]),
    ),
    exchangeCode: Type.Optional(Type.String()),
    exchangeSymbol: Type.Optional(Type.String()),
    sameMailAddress: Type.Optional(Type.Boolean()),
  },
  { ref: 'LegalEntityIdentification' },
)

export type LegalEntityIdentification = Static<typeof LegalEntityIdentificationSchema>

export const LegalEntitySchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    address: Type.Optional(AddressSchema),
    phones: Type.Optional(Type.Array(PhoneInfoSchema)),
    email: Type.Optional(Type.String()),
    legalEntityIdentification: Type.Optional(LegalEntityIdentificationSchema),
    taxResidencies: Type.Optional(Type.Array(TaxResidencySchema)),
    id: Type.Optional(Type.String()),
    externalId: Type.Optional(Type.String()),
    usTaxResident: Type.Optional(Type.Boolean()),
    translated: Type.Optional(Type.Boolean()),
  },
  { ref: 'LegalEntity' },
)

export type LegalEntity = Static<typeof LegalEntitySchema>

export const CustodianTypeSchema = Type.Object(
  {
    individual: Type.Optional(IndividualSchema),
    legalEntity: Type.Optional(LegalEntitySchema),
    employee: Type.Optional(IndividualSchema),
  },
  { ref: 'CustodianType' },
)

export type CustodianType = Static<typeof CustodianTypeSchema>

export const RepDetailSchema = Type.Object(
  { repId: Type.Optional(Type.String()), percentage: Type.Optional(Type.Integer()) },
  { ref: 'RepDetail' },
)

export type RepDetail = Static<typeof RepDetailSchema>

export const AccountRepSchema = Type.Object(
  {
    repDetails: Type.Optional(Type.Array(RepDetailSchema)),
    included: Type.Optional(Type.Boolean()),
  },
  { ref: 'AccountRep' },
)

export type AccountRep = Static<typeof AccountRepSchema>

export const AccountSchema = Type.Object(
  {
    accountConfiguration: Type.Optional(AccountConfigurationTypeSchema),
    investmentObjectives: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('Trading'),
          Type.Literal('Growth'),
          Type.Literal('Speculation'),
          Type.Literal('Hedging'),
          Type.Literal('Preservation'),
          Type.Literal('Income'),
        ]),
      ),
    ),
    brokerageServiceCodes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('IBClearing'),
          Type.Literal('IBExecution'),
          Type.Literal('IBPrime'),
        ]),
      ),
    ),
    capabilities: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('BOND'),
          Type.Literal('FOP'),
          Type.Literal('FUND'),
          Type.Literal('FUT'),
          Type.Literal('MRGN'),
          Type.Literal('MULT'),
          Type.Literal('OPT'),
          Type.Literal('SSF'),
          Type.Literal('CFD'),
          Type.Literal('STK'),
          Type.Literal('CLP'),
          Type.Literal('LEVFX'),
          Type.Literal('CMDTY'),
        ]),
      ),
    ),
    optionLevel: Type.Optional(Type.Integer()),
    tradingPermissions: Type.Optional(Type.Array(TradingPermissionSchema)),
    commissionConfigs: Type.Optional(Type.Array(CommissionConfigSchema)),
    allExchangeAccess: Type.Optional(Type.Array(ExchangeAccessSchema)),
    dvpInstructions: Type.Optional(Type.Array(DVPInstructionSchema)),
    tradingLimits: Type.Optional(TradingLimitsSchema),
    advisorWrapFees: Type.Optional(AdvisorWrapFeesTypeSchema),
    feesTemplateName: Type.Optional(Type.String()),
    clientCommissionSchedule: Type.Optional(CommissionScheduleTypeSchema),
    clientInterestMarkupSchedules: Type.Optional(Type.Array(InterestMarkupTypeSchema)),
    decendent: Type.Optional(IRADecedentSchema),
    iraBeneficiaries: Type.Optional(IRABeneficiariesTypeSchema),
    extPositionsTransfers: Type.Optional(Type.Array(ExtPositionsTransferTypeSchema)),
    depositNotification: Type.Optional(DepositNotificationSchema),
    custodian: Type.Optional(CustodianTypeSchema),
    successorCustodian: Type.Optional(CustodianTypeSchema),
    accountRep: Type.Optional(AccountRepSchema),
    id: Type.Optional(Type.String()),
    externalId: Type.Optional(Type.String()),
    propertyProfile: Type.Optional(Type.String()),
    baseCurrency: Type.Optional(
      Type.Union([
        Type.Literal('USD'),
        Type.Literal('EUR'),
        Type.Literal('GBP'),
        Type.Literal('CAD'),
        Type.Literal('JPY'),
        Type.Literal('HKD'),
        Type.Literal('AUD'),
        Type.Literal('CHF'),
        Type.Literal('MXN'),
        Type.Literal('SEK'),
        Type.Literal('NZD'),
        Type.Literal('HUF'),
        Type.Literal('CZK'),
        Type.Literal('CNH'),
        Type.Literal('DKK'),
        Type.Literal('RUB'),
        Type.Literal('ILS'),
        Type.Literal('NOK'),
        Type.Literal('SGD'),
        Type.Literal('PLN'),
        Type.Literal('ZAR'),
        Type.Literal('AED'),
        Type.Literal('KRW'),
        Type.Literal('SAR'),
        Type.Literal('TRY'),
        Type.Literal('RON'),
        Type.Literal('BGN'),
      ]),
    ),
    employeePlan: Type.Optional(Type.String()),
    multiCurrency: Type.Optional(Type.Boolean()),
    migration: Type.Optional(Type.Boolean()),
    sourceAccountId: Type.Optional(Type.String()),
    margin: Type.Optional(Type.String()),
    ira: Type.Optional(Type.Boolean()),
    iraType: Type.Optional(
      Type.Union([
        Type.Literal('RI'),
        Type.Literal('RO'),
        Type.Literal('RT'),
        Type.Literal('SP'),
        Type.Literal('ED'),
        Type.Literal('TH'),
        Type.Literal('RH'),
        Type.Literal('SH'),
        Type.Literal('RRSP'),
        Type.Literal('SRRSP'),
        Type.Literal('TFSA'),
        Type.Literal('SIMPLE'),
        Type.Literal('ISA'),
        Type.Literal('JISA'),
      ]),
    ),
    iraOfficialTitle: Type.Optional(Type.String()),
    clientActiveTrading: Type.Optional(Type.Boolean()),
    duplicate: Type.Optional(Type.Boolean()),
    numberOfDuplicates: Type.Optional(Type.Integer()),
    stockYieldProgram: Type.Optional(Type.Boolean()),
    alias: Type.Optional(Type.String()),
    accountType: Type.Optional(
      Type.Union([Type.Literal('Investment'), Type.Literal('Trading'), Type.Literal('SMSF')]),
    ),
    drip: Type.Optional(Type.Boolean()),
    qiSubType: Type.Optional(
      Type.Union([Type.Literal('ISA'), Type.Literal('JISA'), Type.Literal('SIPP')]),
    ),
  },
  { ref: 'Account' },
)

export type Account = Static<typeof AccountSchema>

export const AccountCloseSchema = Type.Object(
  { accountId: Type.Optional(Type.String()), closeReason: Type.Optional(Type.String()) },
  { ref: 'AccountClose' },
)

export type AccountClose = Static<typeof AccountCloseSchema>

export const AccountConfigurationSchema = Type.Object(
  {
    accountId: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
    value: Type.Optional(Type.Boolean()),
  },
  { ref: 'AccountConfiguration' },
)

export type AccountConfiguration = Static<typeof AccountConfigurationSchema>

export const AccountDataSchema = Type.Object(
  {
    accountId: Type.Optional(Type.String()),
    masterAccountId: Type.Optional(Type.String()),
    mainAccount: Type.Optional(Type.String()),
    sourceAccountId: Type.Optional(Type.String()),
    primaryUser: Type.Optional(Type.String()),
    clearingStatus: Type.Optional(Type.String()),
    clearingStatusDescription: Type.Optional(Type.String()),
    stateCode: Type.Optional(Type.String()),
    optionLevel: Type.Optional(Type.Integer()),
    baseCurrency: Type.Optional(Type.String()),
    dateBegun: Type.Optional(Type.String({ format: 'date-time' })),
    dateApproved: Type.Optional(Type.String({ format: 'date-time' })),
    dateOpened: Type.Optional(Type.String({ format: 'date-time' })),
    dateFunded: Type.Optional(Type.String({ format: 'date-time' })),
    dateClosed: Type.Optional(Type.String({ format: 'date-time' })),
    dateLinked: Type.Optional(Type.String({ format: 'date-time' })),
    dateDelinked: Type.Optional(Type.String({ format: 'date-time' })),
    accountTitle: Type.Optional(Type.String()),
    officialTitle: Type.Optional(Type.String()),
    accountAlias: Type.Optional(Type.String()),
    emailAddress: Type.Optional(Type.String()),
    margin: Type.Optional(Type.String()),
    applicantType: Type.Optional(Type.String()),
    subType: Type.Optional(Type.String()),
    stockYieldProgram: Type.Optional(Type.Record(Type.String(), Type.String())),
    feeTemplate: Type.Optional(Type.Record(Type.String(), Type.String())),
    capabilities: Type.Optional(
      Type.Record(Type.String(), Type.Array(Type.String(), { uniqueItems: true })),
    ),
    limitedOptionTrading: Type.Optional(Type.String()),
    investmentObjectives: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    dividendReinvestment: Type.Optional(Type.Record(Type.String(), Type.Boolean())),
    externalId: Type.Optional(Type.String()),
    mifidCategory: Type.Optional(Type.String()),
    mifirStatus: Type.Optional(Type.String()),
    equity: Type.Optional(Type.Number()),
    household: Type.Optional(Type.String()),
    propertyProfile: Type.Optional(Type.String()),
    processType: Type.Optional(Type.String()),
    riskScore: Type.Optional(Type.Integer()),
    class_action_program: Type.Optional(Type.String()),
    trustType: Type.Optional(Type.String()),
    orgType: Type.Optional(Type.String()),
    businessDescription: Type.Optional(Type.String()),
    usTaxPurposeType: Type.Optional(Type.String()),
    tradeIntentionType: Type.Optional(Type.String()),
    registeredAddress: Type.Optional(Type.Record(Type.String(), Type.String())),
    mailing: Type.Optional(Type.Record(Type.String(), Type.String())),
    countryOfCorporation: Type.Optional(Type.String()),
    lei: Type.Optional(Type.String()),
    taxIds: Type.Optional(Type.Array(Type.Record(Type.String(), Type.String()))),
    taxTreatyDetails: Type.Optional(Type.Array(Type.Record(Type.String(), Type.String()))),
    signatures: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'AccountData' },
)

export type AccountData = Static<typeof AccountDataSchema>

export const ErrorResponseSchema = Type.Object(
  {
    status: Type.Optional(Type.Integer()),
    error: Type.Optional(Type.String()),
    message: Type.Optional(Type.String()),
  },
  { ref: 'ErrorResponse' },
)

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const AssociatedPersonSchema = Type.Object(
  {
    entityId: Type.Optional(Type.Integer()),
    externalCode: Type.Optional(Type.String()),
    firstName: Type.Optional(Type.String()),
    middleName: Type.Optional(Type.String()),
    middleInitial: Type.Optional(Type.String()),
    lastName: Type.Optional(Type.String()),
    suffix: Type.Optional(Type.String()),
    username: Type.Optional(Type.String()),
    passwordDate: Type.Optional(Type.String()),
    userStatus: Type.Optional(Type.String()),
    userStatusTrading: Type.Optional(Type.String()),
    lastLogin: Type.Optional(Type.String()),
    gender: Type.Optional(Type.String()),
    maritalStatus: Type.Optional(Type.String()),
    salutation: Type.Optional(Type.String()),
    ownershipPercentage: Type.Optional(Type.Number()),
    email: Type.Optional(Type.String()),
    countryOfCitizenship: Type.Optional(Type.String()),
    countryOfBirth: Type.Optional(Type.String()),
    dateOfBirth: Type.Optional(Type.String()),
    motersMaidenName: Type.Optional(Type.String()),
    numberOfDependents: Type.Optional(Type.Integer()),
    securityDevice: Type.Optional(Type.String()),
    commercial: Type.Optional(Type.String()),
    countryOfLegalResidence: Type.Optional(Type.String()),
    stateOfLegalResidence: Type.Optional(Type.String()),
    mdSubscriberStatus: Type.Optional(Type.String()),
    phones: Type.Optional(Type.Record(Type.String(), Type.String())),
    residence: Type.Optional(Type.Record(Type.String(), Type.String())),
    mailing: Type.Optional(Type.Record(Type.String(), Type.String())),
    associations: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    identityDocuments: Type.Optional(Type.Array(Type.Record(Type.String(), Type.String()))),
    employmentType: Type.Optional(Type.String()),
    employmentDetails: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    subscribedServices: Type.Optional(Type.Array(Type.Record(Type.String(), Type.Object({})))),
    taxTreatyDetails: Type.Optional(Type.Array(Type.Record(Type.String(), Type.String()))),
  },
  { ref: 'AssociatedPerson' },
)

export type AssociatedPerson = Static<typeof AssociatedPersonSchema>

export const AssociatedEntitySchema = Type.Object(
  {
    entityId: Type.Optional(Type.Integer()),
    externalCode: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    email: Type.Optional(Type.String()),
    organizationCountry: Type.Optional(Type.String()),
    phones: Type.Optional(Type.Record(Type.String(), Type.String())),
    residence: Type.Optional(Type.Record(Type.String(), Type.String())),
    mailing: Type.Optional(Type.Record(Type.String(), Type.String())),
    associations: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
    identityDocuments: Type.Optional(Type.Array(Type.Record(Type.String(), Type.String()))),
    taxTreatyDetails: Type.Optional(Type.Array(Type.Record(Type.String(), Type.String()))),
    AssociatedPersons: Type.Optional(Type.Array(AssociatedPersonSchema)),
  },
  { ref: 'AssociatedEntity' },
)

export type AssociatedEntity = Static<typeof AssociatedEntitySchema>

export const IndividualIRABeneSchema = Type.Object(
  {
    firstName: Type.Optional(Type.String()),
    lastName: Type.Optional(Type.String()),
    dateOfBirth: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
    identification: Type.Optional(Type.Record(Type.String(), Type.String())),
    location: Type.Optional(Type.Record(Type.String(), Type.String())),
    relationship: Type.Optional(Type.String()),
    ownership: Type.Optional(Type.Number()),
    perStripes: Type.Optional(Type.String()),
  },
  { ref: 'IndividualIRABene' },
)

export type IndividualIRABene = Static<typeof IndividualIRABeneSchema>

export const EntityIRABeneSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    entityType: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
    location: Type.Optional(Type.Record(Type.String(), Type.String())),
    articleOfWill: Type.Optional(Type.String()),
  },
  { ref: 'EntityIRABene' },
)

export type EntityIRABene = Static<typeof EntityIRABeneSchema>

export const RestrictionInfoSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    byIB: Type.Optional(Type.Boolean()),
    name: Type.Optional(Type.String()),
  },
  { ref: 'RestrictionInfo' },
)

export type RestrictionInfo = Static<typeof RestrictionInfoSchema>

export const AccountDetailsResponseSchema = Type.Object(
  {
    error: Type.Optional(ErrorResponseSchema),
    hasError: Type.Optional(Type.Boolean()),
    errorDescription: Type.Optional(Type.String()),
    account: Type.Optional(AccountDataSchema),
    associatedPersons: Type.Optional(Type.Array(AssociatedPersonSchema)),
    associatedEntities: Type.Optional(Type.Array(AssociatedEntitySchema)),
    withHoldingStatement: Type.Optional(Type.Record(Type.String(), Type.String())),
    marketData: Type.Optional(Type.Array(Type.Record(Type.String(), Type.String()))),
    financialInformation: Type.Optional(Type.Record(Type.String(), Type.Object({}))),
    sourcesOfWealth: Type.Optional(Type.Array(Type.Record(Type.String(), Type.Object({})))),
    tradeBundles: Type.Optional(Type.Array(Type.String())),
    individualIRABeneficiaries: Type.Optional(Type.Array(IndividualIRABeneSchema)),
    entityIRABeneficiaries: Type.Optional(Type.Array(EntityIRABeneSchema)),
    decedents: Type.Optional(Type.Array(Type.Record(Type.String(), Type.String()))),
    restrictions: Type.Optional(Type.Array(RestrictionInfoSchema, { uniqueItems: true })),
  },
  { ref: 'AccountDetailsResponse' },
)

export type AccountDetailsResponse = Static<typeof AccountDetailsResponseSchema>

export const UpdateExternalIdSchema = Type.Object(
  { accountId: Type.Optional(Type.String()), newExternalId: Type.Optional(Type.String()) },
  { ref: 'UpdateExternalId' },
)

export type UpdateExternalId = Static<typeof UpdateExternalIdSchema>

export const UpdatePropertyProfileSchema = Type.Object(
  { accountId: Type.Optional(Type.String()), propertyProfile: Type.Optional(Type.String()) },
  { ref: 'UpdatePropertyProfile' },
)

export type UpdatePropertyProfile = Static<typeof UpdatePropertyProfileSchema>

export const UpdateAccountAliasSchema = Type.Object(
  { accountId: Type.Optional(Type.String()), accountAlias: Type.Optional(Type.String()) },
  { ref: 'UpdateAccountAlias' },
)

export type UpdateAccountAlias = Static<typeof UpdateAccountAliasSchema>

export const ChangeBaseCurrencySchema = Type.Object(
  { accountId: Type.Optional(Type.String()), newBaseCurrency: Type.Optional(Type.String()) },
  { ref: 'ChangeBaseCurrency' },
)

export type ChangeBaseCurrency = Static<typeof ChangeBaseCurrencySchema>

export const UserDetailsSchema = Type.Object(
  {
    name: Type.Optional(IndividualNameSchema),
    nativeName: Type.Optional(IndividualNameSchema),
    birthName: Type.Optional(IndividualNameSchema),
    motherMaidenName: Type.Optional(IndividualNameSchema),
    dateOfBirth: Type.Optional(
      Type.String({
        description:
          'Date of birth of the applicant. The applicant must be 18 years or older to open an account. <br><ul><li>If the YYY-MM-DD < 18 years error will be triggered and the account will not be created.</li><li>If YYYY-MM-DD < 21 the applicant is restricted to opening a CASH account only.</li><li>UGMA and UTMA accounts are available for minors 18 years of age or younger. An individual or entity who manages an account for a minor until that minor reaches a specific age. Available to US residents only.</li><li>This application must be opened using the front-end application which is available within the IBKR Portal.</li><li>Assets held in a single account managed by a single Custodian user.</li><li>Error will be thrown if dateOfBirth is any value other than YYYY-MM-DD.</li></ul>',
        examples: ['1990-08-14'],
      }),
    ),
    countryOfBirth: Type.Optional(Type.String()),
    cityOfBirth: Type.Optional(Type.String()),
    gender: Type.Optional(
      Type.Union([
        Type.Literal('M'),
        Type.Literal('F'),
        Type.Literal('Male'),
        Type.Literal('Female'),
      ]),
    ),
    maritalStatus: Type.Optional(
      Type.Union([
        Type.Literal('S'),
        Type.Literal('M'),
        Type.Literal('W'),
        Type.Literal('D'),
        Type.Literal('C'),
      ]),
    ),
    numDependents: Type.Optional(Type.Integer()),
    residenceAddress: Type.Optional(ResidenceAddressSchema),
    mailingAddress: Type.Optional(AddressSchema),
    phones: Type.Optional(Type.Array(PhoneInfoSchema)),
    email: Type.Optional(Type.String()),
    identification: Type.Optional(IdentificationSchema),
    employmentType: Type.Optional(Type.String()),
    employmentDetails: Type.Optional(EmploymentDetailsSchema),
    employeeTitle: Type.Optional(Type.String()),
    taxResidencies: Type.Optional(Type.Array(TaxResidencySchema)),
    w9: Type.Optional(FormW9Schema),
    w8Ben: Type.Optional(FormW8BENSchema),
    crs: Type.Optional(FormCRSSchema),
    prohibitedCountryQuestionnaire: Type.Optional(ProhibitedCountryQuestionnaireListSchema),
    id: Type.Optional(Type.String()),
    externalId: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    sameMailAddress: Type.Optional(Type.Boolean()),
    authorizedToSignOnBehalfOfOwner: Type.Optional(Type.Boolean()),
    authorizedTrader: Type.Optional(Type.Boolean()),
    usTaxResident: Type.Optional(Type.Boolean()),
    translated: Type.Optional(Type.Boolean()),
    primaryTrustee: Type.Optional(Type.Boolean()),
    ownershipPercentage: Type.Optional(Type.Number()),
    title: Type.Optional(Type.Array(TitleSchema)),
    authorizedPerson: Type.Optional(Type.Boolean()),
    referenceUsername: Type.Optional(Type.String()),
  },
  { ref: 'UserDetails' },
)

export type UserDetails = Static<typeof UserDetailsSchema>

export const AddNewUserSchema = Type.Object(
  {
    accountId: Type.Optional(Type.String()),
    prefix: Type.Optional(Type.String()),
    userDetails: Type.Optional(UserDetailsSchema),
    userName: Type.Optional(Type.String()),
    inputLanguage: Type.Optional(
      Type.Union([
        Type.Literal('en'),
        Type.Literal('zh-Hans'),
        Type.Literal('ja'),
        Type.Literal('ru'),
        Type.Literal('fr'),
        Type.Literal('pt'),
        Type.Literal('es'),
        Type.Literal('it'),
        Type.Literal('ar-AE'),
        Type.Literal('de'),
        Type.Literal('he-IL'),
        Type.Literal('hu'),
      ]),
    ),
    translation: Type.Optional(Type.Boolean()),
  },
  { ref: 'AddNewUser' },
)

export type AddNewUser = Static<typeof AddNewUserSchema>

export const AddLEVFXCapabilitySchema = Type.Object(
  { accountId: Type.Optional(Type.String()) },
  { ref: 'AddLEVFXCapability' },
)

export type AddLEVFXCapability = Static<typeof AddLEVFXCapabilitySchema>

export const AddMiFIRDataSchema = Type.Object(
  {
    accountId: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
    identifications: Type.Optional(Type.Array(IdentificationSchema)),
  },
  { ref: 'AddMiFIRData' },
)

export type AddMiFIRData = Static<typeof AddMiFIRDataSchema>

export const AttachedFileTypeSchema = Type.Object(
  {
    fileName: Type.String({
      description:
        'File name of the PDF document submitted to IBKR. fileName included within the documents request must match the fileName of the PDF file that is included within the signed request. <br> &bull;    Acceptable Formats: .jpeg, .jpg, .pdf, .png <br> &bull;    Max size: 10 MB',
      examples: ['Form5001.pdf'],
    }),
    fileLength: Type.Integer({ description: 'Length of the PDF form', examples: [432177] }),
    sha1Checksum: Type.String({
      description:
        "SHA-1 is crypto algorithm that is used to verify that a file has been unaltered. This is done by producing a checksum before the file has been transmitted, and then once it reaches it's destination. ",
      examples: ['03D899BA757F617C907A1F021D7046AC1DAC8707'],
    }),
  },
  {
    ref: 'AttachedFileType',
    examples: [
      {
        fileName: 'Form5001.pdf',
        fileLength: 432177,
        sha1Checksum: '03D899BA757F617C907A1F021D7046AC1DAC8707',
      },
    ],
  },
)

export type AttachedFileType = Static<typeof AttachedFileTypeSchema>

export const FilePayloadSchema = Type.Object(
  {
    mimeType: Type.String({ description: 'Format of the file.', examples: ['application/pdf'] }),
    data: Type.String({
      description: 'Includes document encoded in base64.',
      examples: ["pm.collectionVariables.get('form5001')"],
    }),
  },
  { ref: 'FilePayload' },
)

export type FilePayload = Static<typeof FilePayloadSchema>

export const DocumentSchema = Type.Object(
  {
    signedBy: Type.Optional(
      Type.Array(
        Type.String({
          description:
            'signedBy must match the submitted: name (first + middle initial (if applicable) + last).<br/>*Data is case and space sensitive.<br/>Object is required if submitting documents for the following endpoints: <br/><ul><li>Client Registration: [POST]: https://api.ibkr.com/gw/api/v1/accounts</li><li>Updating Account Information: [PATCH] https://api.ibkr.com/gw/api/v1/account</li></ul>',
          examples: ['Jane L Doe'],
        }),
        {
          description:
            'signedBy must match the submitted: name (first + middle initial (if applicable) + last).<br/>*Data is case and space sensitive.<br/>Object is required if submitting documents for the following endpoints: <br/><ul><li>Client Registration: [POST]: https://api.ibkr.com/gw/api/v1/accounts</li><li>Updating Account Information: [PATCH] https://api.ibkr.com/gw/api/v1/account</li></ul>',
          examples: ['Jane L Doe'],
        },
      ),
    ),
    attachedFile: AttachedFileTypeSchema,
    formNumber: Type.Integer({
      description: 'Form number of the pendingTask OR Document submitted.',
    }),
    validAddress: Type.Optional(
      Type.Boolean({
        description:
          'If Driver License is provided as proofOfIdentityType AND validAddress=true, single document can be used to satisfy Proof of Identity and Proof of Address.',
      }),
    ),
    execLoginTimestamp: Type.Integer({
      description:
        'Login timestamp for the session (when the client logged in and acknowledged the agreement).',
      examples: [-1186971863],
    }),
    execTimestamp: Type.Integer({
      description:
        'Timestamp of the execution of the agreement by the customer (i.e. the time that the client signed the agreement).',
      examples: [-1186971863],
    }),
    documentType: Type.Optional(
      Type.Union(
        [
          Type.Literal('Check'),
          Type.Literal('Company Ownership'),
          Type.Literal('Divorce Settlement'),
          Type.Literal('Employer Confirmation'),
          Type.Literal('Entitlement to Payments'),
          Type.Literal('Letter'),
          Type.Literal('Ownership'),
          Type.Literal('Pay Slip'),
          Type.Literal('Proof of Sale'),
          Type.Literal('Proof of Winnings'),
          Type.Literal('Severance'),
          Type.Literal('Tax Return'),
          Type.Literal('Will'),
          Type.Literal('Bank Statement'),
          Type.Literal('Brokerage Statement'),
          Type.Literal('Current Lease'),
          Type.Literal('Financial Statement'),
          Type.Literal('Certificate of Incorporation/Formation'),
          Type.Literal('Certificate of Registratios'),
          Type.Literal('Company Charter'),
          Type.Literal('Certificate of Good Standing'),
          Type.Literal('Government-issued Business License'),
          Type.Literal('Corporate Charter'),
          Type.Literal('Articles of Incorporation'),
          Type.Literal('Bank Passbook/Statement'),
          Type.Literal('Certified Proof of Identity'),
          Type.Literal('Certified Proof of Address'),
          Type.Literal('Income Tax Return'),
          Type.Literal('Additional Proof of Identity Document'),
          Type.Literal('Proof of Principal Place of Business and Registration'),
          Type.Literal('Utility Bill'),
          Type.Literal('Evidence of Ownership of Property'),
          Type.Literal('Authorization to Open Account - Evidence'),
          Type.Literal('Authorization to Open Account - Certification'),
          Type.Literal('Italian Health Card (Tessera Sanitaria)'),
          Type.Literal('CRS card of Lombardy'),
          Type.Literal('Italian Electronic ID Card - CIE'),
          Type.Literal('Court- or Govt-issued document'),
          Type.Literal("Copy of Passport, National Id or Driver's License"),
          Type.Literal('Passport'),
          Type.Literal('National ID'),
        ],
        {
          description: 'Acceptable documents will vary based on the formNumber.',
          examples: ['Brokerage Statement'],
        },
      ),
    ),
    signature: Type.Optional(Type.String()),
    externalAccountId: Type.Optional(Type.String()),
    externalIndividualId: Type.Optional(
      Type.String({
        description:
          'Identifier at the external entity for the individual executing the agreement. Must be an individual listed on the application. Ignored for INDIVIDUAL applications as the agreements must be executed by the Account Holder. Required for JOINT accounts created via ECA for POI and POA submission. For the JOINT holder created via ECA, external id of the account holder needs to be provided for which POI/POA is being submitted.',
        examples: ['Test_22'],
      }),
    ),
    proofOfIdentityType: Type.Optional(
      Type.Union(
        [
          Type.Literal('Driver License'),
          Type.Literal('Passport'),
          Type.Literal('Alien ID Card'),
          Type.Literal('National ID Card'),
          Type.Literal('Bank Statement'),
          Type.Literal('Evidence of Ownership of Property'),
          Type.Literal('Credit Card Statement'),
          Type.Literal('Utility Bill'),
          Type.Literal('Brokerage Statement'),
          Type.Literal('T4 Statement'),
          Type.Literal('CRA Assessment'),
          Type.Literal('Hong Kong and Macao Entry Permit'),
        ],
        {
          description: 'Description of document submitted to satisfy Proof of Identity.',
          examples: ['Driver License'],
        },
      ),
    ),
    expirationDate: Type.Optional(
      Type.String({ format: 'date', description: 'Expiration date of the ID Document.' }),
    ),
    proofOfAddressType: Type.Optional(
      Type.Union(
        [
          Type.Literal('Driver License'),
          Type.Literal('Bank Statement'),
          Type.Literal('Brokerage Statement'),
          Type.Literal('Homeowner Insurance Policy Bill'),
          Type.Literal('Homeowner Insurance Policy Document'),
          Type.Literal('Renter Insurance Policy bill'),
          Type.Literal('Renter Insurance Policy Document'),
          Type.Literal('Security System Bill'),
          Type.Literal('Government Issued Letters'),
          Type.Literal('Utility Bill'),
          Type.Literal('Current Lease'),
          Type.Literal('Evidence of Ownership of Property'),
          Type.Literal('Other Document'),
        ],
        {
          description: 'Description of document submitted to satisfy Proof of Address.',
          examples: ['Bank Statement'],
        },
      ),
    ),
    payload: Type.Optional(FilePayloadSchema),
  },
  { ref: 'Document' },
)

export type Document = Static<typeof DocumentSchema>

export const DocumentSubmissionSchema = Type.Object(
  {
    documents: Type.Optional(Type.Array(DocumentSchema)),
    accountId: Type.Optional(Type.String()),
    inputLanguage: Type.Optional(
      Type.Union([
        Type.Literal('en'),
        Type.Literal('zh-Hans'),
        Type.Literal('ja'),
        Type.Literal('ru'),
        Type.Literal('fr'),
        Type.Literal('pt'),
        Type.Literal('es'),
        Type.Literal('it'),
        Type.Literal('ar-AE'),
        Type.Literal('de'),
        Type.Literal('he-IL'),
        Type.Literal('hu'),
      ]),
    ),
    translation: Type.Optional(Type.Boolean()),
  },
  { ref: 'DocumentSubmission' },
)

export type DocumentSubmission = Static<typeof DocumentSubmissionSchema>

export const AddTradingPermissionsSchema = Type.Object(
  {
    tradingPermissions: Type.Optional(Type.Array(TradingPermissionSchema)),
    documentSubmission: Type.Optional(DocumentSubmissionSchema),
    accountId: Type.Optional(Type.String()),
    optionLevel: Type.Optional(Type.Integer()),
  },
  { ref: 'AddTradingPermissions' },
)

export type AddTradingPermissions = Static<typeof AddTradingPermissionsSchema>

export const RemoveTradingPermissionsSchema = Type.Object(
  {
    tradingPermissions: Type.Optional(Type.Array(TradingPermissionSchema)),
    accountId: Type.Optional(Type.String()),
  },
  { ref: 'RemoveTradingPermissions' },
)

export type RemoveTradingPermissions = Static<typeof RemoveTradingPermissionsSchema>

export const ChangeMarginTypeSchema = Type.Object(
  {
    documentSubmission: Type.Optional(DocumentSubmissionSchema),
    accountId: Type.Optional(Type.String()),
    operation: Type.Optional(Type.String()),
    newMargin: Type.Optional(Type.String()),
  },
  { ref: 'ChangeMarginType' },
)

export type ChangeMarginType = Static<typeof ChangeMarginTypeSchema>

export const AddCLPCapabilitySchema = Type.Object(
  { accountId: Type.Optional(Type.String()), documents: Type.Optional(Type.Array(DocumentSchema)) },
  { ref: 'AddCLPCapability' },
)

export type AddCLPCapability = Static<typeof AddCLPCapabilitySchema>

export const AssetExperienceSchema = Type.Object(
  {
    assetClass: Type.Optional(
      Type.Union([
        Type.Literal('BILL'),
        Type.Literal('BOND'),
        Type.Literal('CASH'),
        Type.Literal('CFD'),
        Type.Literal('COMB'),
        Type.Literal('FOP'),
        Type.Literal('FUND'),
        Type.Literal('FUT'),
        Type.Literal('OPT'),
        Type.Literal('SSF'),
        Type.Literal('STK'),
        Type.Literal('WAR'),
        Type.Literal('MRGN'),
        Type.Literal('CLP'),
      ]),
    ),
    yearsTrading: Type.Optional(Type.Integer()),
    tradesPerYear: Type.Optional(Type.Integer()),
    knowledgeLevel: Type.Optional(
      Type.Union([
        Type.Literal('Extensive'),
        Type.Literal('Good'),
        Type.Literal('Limited'),
        Type.Literal('None'),
      ]),
    ),
  },
  { ref: 'AssetExperience' },
)

export type AssetExperience = Static<typeof AssetExperienceSchema>

export const SourceOfIncomeTypeSchema = Type.Object(
  {
    sourceType: Type.Optional(
      Type.Union([
        Type.Literal('CONSULTING'),
        Type.Literal('DISABILITY'),
        Type.Literal('INHERITANCE'),
        Type.Literal('INTEREST'),
        Type.Literal('REALESTATE'),
        Type.Literal('RENTAL'),
        Type.Literal('SEVERANCE'),
        Type.Literal('SPOUSE'),
        Type.Literal('TRADINGANDINVESTMENTS'),
        Type.Literal('PENSIONANDSOCIALSECURITY'),
        Type.Literal('UNEMPLOYMENT'),
        Type.Literal('OTHER'),
      ]),
    ),
    percentage: Type.Optional(Type.Integer()),
    description: Type.Optional(Type.String()),
  },
  { ref: 'SourceOfIncomeType' },
)

export type SourceOfIncomeType = Static<typeof SourceOfIncomeTypeSchema>

export const SourceOfWealthTypeSchema = Type.Object(
  {
    sourceType: Type.Optional(
      Type.Union([
        Type.Literal('SOW-IND-Allowance'),
        Type.Literal('SOW-IND-Disability'),
        Type.Literal('SOW-IND-Income'),
        Type.Literal('SOW-IND-Inheritance'),
        Type.Literal('SOW-IND-Interest'),
        Type.Literal('SOW-IND-MarketProfit'),
        Type.Literal('SOW-IND-Other'),
        Type.Literal('SOW-IND-Pension'),
        Type.Literal('SOW-IND-Property'),
        Type.Literal('SOW-ORG-Business'),
        Type.Literal('SOW-ORG-MarketTradingProfits'),
        Type.Literal('SOW-ORG-Other'),
        Type.Literal('SOW-ORG-OwnerEquity'),
        Type.Literal('SOW-ORG-Property'),
        Type.Literal('SOW-ORG-RetainedEarnings'),
      ]),
    ),
    percentage: Type.Optional(Type.Integer()),
    usedForFunds: Type.Optional(Type.Boolean()),
    description: Type.Optional(Type.String()),
  },
  { ref: 'SourceOfWealthType' },
)

export type SourceOfWealthType = Static<typeof SourceOfWealthTypeSchema>

export const SOIQuestionnaireSchema = Type.Object(
  { details: Type.Optional(Type.String()) },
  { ref: 'SOIQuestionnaire' },
)

export type SOIQuestionnaire = Static<typeof SOIQuestionnaireSchema>

export const QuestionnaireTypeSchema = Type.Object(
  { formNumber: Type.Optional(Type.Integer()), detail: Type.Optional(Type.String()) },
  { ref: 'QuestionnaireType' },
)

export type QuestionnaireType = Static<typeof QuestionnaireTypeSchema>

export const FinancialInformationSchema = Type.Object(
  {
    investmentExperience: Type.Optional(Type.Array(AssetExperienceSchema)),
    investmentObjectives: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('Trading'),
          Type.Literal('Growth'),
          Type.Literal('Speculation'),
          Type.Literal('Hedging'),
          Type.Literal('Preservation'),
          Type.Literal('Income'),
        ]),
      ),
    ),
    additionalSourcesOfIncome: Type.Optional(Type.Array(SourceOfIncomeTypeSchema)),
    sourcesOfWealth: Type.Optional(Type.Array(SourceOfWealthTypeSchema)),
    soiQuestionnaire: Type.Optional(SOIQuestionnaireSchema),
    questionnaires: Type.Optional(Type.Array(QuestionnaireTypeSchema)),
    netWorth: Type.Optional(Type.Number()),
    liquidNetWorth: Type.Optional(Type.Number()),
    annualNetIncome: Type.Optional(Type.Number()),
    totalAssets: Type.Optional(Type.Number()),
    sourceOfFunds: Type.Optional(Type.String()),
    translated: Type.Optional(Type.Boolean()),
  },
  { ref: 'FinancialInformation' },
)

export type FinancialInformation = Static<typeof FinancialInformationSchema>

export const ChangeFinancialInformationSchema = Type.Object(
  {
    accountId: Type.Optional(Type.String()),
    referenceUserName: Type.Optional(Type.String()),
    newFinancialInformation: Type.Optional(FinancialInformationSchema),
  },
  { ref: 'ChangeFinancialInformation' },
)

export type ChangeFinancialInformation = Static<typeof ChangeFinancialInformationSchema>

export const ResetAbandonedAccountSchema = Type.Object(
  { accountId: Type.Optional(Type.String()) },
  { ref: 'ResetAbandonedAccount' },
)

export type ResetAbandonedAccount = Static<typeof ResetAbandonedAccountSchema>

export const UpdateEmailSchema = Type.Object(
  {
    email: Type.Optional(Type.String()),
    token: Type.Optional(Type.String()),
    access: Type.Optional(Type.Boolean()),
    externalId: Type.Optional(Type.String()),
    entityId: Type.Optional(Type.String()),
  },
  { ref: 'UpdateEmail' },
)

export type UpdateEmail = Static<typeof UpdateEmailSchema>

export const UpdatePasswordSchema = Type.Object(
  {
    encryptedPassword: Type.Optional(Type.String()),
    encryptedKeyName: Type.Optional(Type.String()),
    token: Type.Optional(Type.String()),
  },
  { ref: 'UpdatePassword' },
)

export type UpdatePassword = Static<typeof UpdatePasswordSchema>

export const UpdateCredentialsSchema = Type.Object(
  {
    updateEmail: Type.Optional(UpdateEmailSchema),
    updatePassword: Type.Optional(UpdatePasswordSchema),
    accountId: Type.Optional(Type.String()),
    referenceUserName: Type.Optional(Type.String()),
  },
  { ref: 'UpdateCredentials' },
)

export type UpdateCredentials = Static<typeof UpdateCredentialsSchema>

export const RepresentativeDetailSchema = Type.Object(
  { representativeId: Type.Optional(Type.String()), percentage: Type.Optional(Type.Integer()) },
  { ref: 'RepresentativeDetail' },
)

export type RepresentativeDetail = Static<typeof RepresentativeDetailSchema>

export const UpdateAccountRepresentativesSchema = Type.Object(
  {
    representativeDetails: Type.Optional(Type.Array(RepresentativeDetailSchema)),
    accountId: Type.Optional(Type.String()),
  },
  { ref: 'UpdateAccountRepresentatives' },
)

export type UpdateAccountRepresentatives = Static<typeof UpdateAccountRepresentativesSchema>

export const CompleteLoginMessageSchema = Type.Object(
  {
    loginMessageIds: Type.Optional(Type.Array(Type.Integer())),
    accountId: Type.Optional(Type.String()),
  },
  { ref: 'CompleteLoginMessage' },
)

export type CompleteLoginMessage = Static<typeof CompleteLoginMessageSchema>

export const ReopenAccountSchema = Type.Object(
  { accountId: Type.Optional(Type.String()) },
  { ref: 'ReopenAccount' },
)

export type ReopenAccount = Static<typeof ReopenAccountSchema>

export const EnrollInSYEPSchema = Type.Object(
  { accountId: Type.Optional(Type.String()), documents: Type.Optional(Type.Array(DocumentSchema)) },
  { ref: 'EnrollInSYEP' },
)

export type EnrollInSYEP = Static<typeof EnrollInSYEPSchema>

export const LeaveSYEPSchema = Type.Object(
  { accountId: Type.Optional(Type.String()) },
  { ref: 'LeaveSYEP' },
)

export type LeaveSYEP = Static<typeof LeaveSYEPSchema>

export const EnrollInDRIPSchema = Type.Object(
  { accountId: Type.Optional(Type.String()) },
  { ref: 'EnrollInDRIP' },
)

export type EnrollInDRIP = Static<typeof EnrollInDRIPSchema>

export const LeaveDRIPSchema = Type.Object(
  { accountId: Type.Optional(Type.String()) },
  { ref: 'LeaveDRIP' },
)

export type LeaveDRIP = Static<typeof LeaveDRIPSchema>

export const TaxPayerDetailsSchema = Type.Object(
  { w8Ben: Type.Optional(FormW8BENSchema), userName: Type.Optional(Type.String()) },
  { ref: 'TaxPayerDetails' },
)

export type TaxPayerDetails = Static<typeof TaxPayerDetailsSchema>

export const UpdateW8BENSchema = Type.Object(
  {
    taxPayerDetails: Type.Optional(TaxPayerDetailsSchema),
    documents: Type.Optional(Type.Array(DocumentSchema)),
    inputLanguage: Type.Optional(
      Type.Union([
        Type.Literal('en'),
        Type.Literal('zh-Hans'),
        Type.Literal('ja'),
        Type.Literal('ru'),
        Type.Literal('fr'),
        Type.Literal('pt'),
        Type.Literal('es'),
        Type.Literal('it'),
        Type.Literal('ar-AE'),
        Type.Literal('de'),
        Type.Literal('he-IL'),
        Type.Literal('hu'),
      ]),
    ),
    translation: Type.Optional(Type.Boolean()),
    accountId: Type.Optional(Type.String()),
  },
  { ref: 'UpdateW8BEN', description: 'Use UpdateTaxForm instead.', deprecated: true },
)

export type UpdateW8BEN = Static<typeof UpdateW8BENSchema>

export const EnableAccountInBrokerageSchema = Type.Object(
  { accountId: Type.Optional(Type.String()) },
  { ref: 'EnableAccountInBrokerage', deprecated: true },
)

export type EnableAccountInBrokerage = Static<typeof EnableAccountInBrokerageSchema>

export const DisableAccountInBrokerageSchema = Type.Object(
  { accountId: Type.Optional(Type.String()) },
  { ref: 'DisableAccountInBrokerage', deprecated: true },
)

export type DisableAccountInBrokerage = Static<typeof DisableAccountInBrokerageSchema>

export const LinkDuplicateAccountSchema = Type.Object(
  {
    accountId: Type.Optional(Type.String()),
    externalAccountId: Type.Optional(Type.String()),
    clientActiveTrading: Type.Optional(Type.Boolean()),
  },
  { ref: 'LinkDuplicateAccount', deprecated: true },
)

export type LinkDuplicateAccount = Static<typeof LinkDuplicateAccountSchema>

export const DuplicateAccountSchema = Type.Object(
  { accountId: Type.Optional(Type.String()), numberOfDuplicates: Type.Optional(Type.Integer()) },
  { ref: 'DuplicateAccount' },
)

export type DuplicateAccount = Static<typeof DuplicateAccountSchema>

export const ProcessDocumentsSchema = Type.Object(
  {
    documents: Type.Optional(Type.Array(DocumentSchema)),
    inputLanguage: Type.Optional(
      Type.Union([
        Type.Literal('en'),
        Type.Literal('zh-Hans'),
        Type.Literal('ja'),
        Type.Literal('ru'),
        Type.Literal('fr'),
        Type.Literal('pt'),
        Type.Literal('es'),
        Type.Literal('it'),
        Type.Literal('ar-AE'),
        Type.Literal('de'),
        Type.Literal('he-IL'),
        Type.Literal('hu'),
      ]),
    ),
    translation: Type.Optional(Type.Boolean()),
  },
  { ref: 'ProcessDocuments' },
)

export type ProcessDocuments = Static<typeof ProcessDocumentsSchema>

export const UpdateBCANSchema = Type.Object(
  {
    accountId: Type.Optional(Type.String()),
    bcan: Type.Optional(Type.String()),
    ceNumber: Type.Optional(Type.String()),
  },
  { ref: 'UpdateBCAN' },
)

export type UpdateBCAN = Static<typeof UpdateBCANSchema>

export const ProhibitedCountryQuestionnaireSchema = Type.Object(
  {
    prohibitedQuestionnaireDetails: Type.Optional(Type.Array(ProhibitedQuestionnaireDetailSchema)),
    accountId: Type.Optional(Type.String()),
    externalId: Type.Optional(Type.String()),
    entityId: Type.Optional(Type.String()),
  },
  { ref: 'ProhibitedCountryQuestionnaire' },
)

export type ProhibitedCountryQuestionnaire = Static<typeof ProhibitedCountryQuestionnaireSchema>

export const UpdateWithholdingStatementSchema = Type.Object(
  {
    accountId: Type.Optional(Type.String()),
    fatcaCompliantType: Type.Optional(
      Type.Union([
        Type.Literal('FATCA_COMPLIANT'),
        Type.Literal('NON_CONSENTING_US_ACCOUNT'),
        Type.Literal('NON_COOPERATIVE_ACCOUNT'),
      ]),
    ),
    usIncomeTax: Type.Optional(Type.Boolean()),
    treatyCountry: Type.Optional(Type.String()),
    certW8Imy: Type.Optional(Type.Boolean()),
    effectiveDate: Type.Optional(Type.String({ format: 'date' })),
  },
  { ref: 'UpdateWithholdingStatement' },
)

export type UpdateWithholdingStatement = Static<typeof UpdateWithholdingStatementSchema>

export const QualifiedPurchaserDetailsSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Union([Type.Literal('InvestmentCompanyAct'), Type.Literal('DiscretionaryBasis')]),
    ),
    status: Type.Optional(Type.Boolean()),
  },
  { ref: 'QualifiedPurchaserDetails' },
)

export type QualifiedPurchaserDetails = Static<typeof QualifiedPurchaserDetailsSchema>

export const QualifiedPurchaserSchema = Type.Object(
  {
    qualifiedPurchaserDetails: Type.Optional(Type.Array(QualifiedPurchaserDetailsSchema)),
    status: Type.Optional(Type.Boolean()),
  },
  { ref: 'QualifiedPurchaser' },
)

export type QualifiedPurchaser = Static<typeof QualifiedPurchaserSchema>

export const EligibleContractParticipantDetailsSchema = Type.Object(
  {
    code: Type.Optional(Type.Union([Type.Literal('DiscretionaryBasis'), Type.Literal('HighRisk')])),
    status: Type.Optional(Type.Boolean()),
  },
  { ref: 'EligibleContractParticipantDetails' },
)

export type EligibleContractParticipantDetails = Static<
  typeof EligibleContractParticipantDetailsSchema
>

export const EligibleContractParticipantSchema = Type.Object(
  {
    eligibleContractParticipantDetails: Type.Optional(
      Type.Array(EligibleContractParticipantDetailsSchema),
    ),
    status: Type.Optional(Type.Boolean()),
  },
  { ref: 'EligibleContractParticipant' },
)

export type EligibleContractParticipant = Static<typeof EligibleContractParticipantSchema>

export const AccreditedInvestorSchema = Type.Object(
  {
    qualifiedPurchaser: Type.Optional(QualifiedPurchaserSchema),
    eligibleContractParticipant: Type.Optional(EligibleContractParticipantSchema),
    signedBy: Type.Optional(Type.Array(Type.String())),
    accountId: Type.Optional(Type.String()),
    status: Type.Optional(Type.Boolean()),
    signature: Type.Optional(Type.String()),
  },
  { ref: 'AccreditedInvestor' },
)

export type AccreditedInvestor = Static<typeof AccreditedInvestorSchema>

export const AssociatedIndividualSchema = Type.Object(
  {
    name: Type.Optional(IndividualNameSchema),
    nativeName: Type.Optional(IndividualNameSchema),
    birthName: Type.Optional(IndividualNameSchema),
    motherMaidenName: Type.Optional(IndividualNameSchema),
    dateOfBirth: Type.Optional(
      Type.String({
        description:
          'Date of birth of the applicant. The applicant must be 18 years or older to open an account. <br><ul><li>If the YYY-MM-DD < 18 years error will be triggered and the account will not be created.</li><li>If YYYY-MM-DD < 21 the applicant is restricted to opening a CASH account only.</li><li>UGMA and UTMA accounts are available for minors 18 years of age or younger. An individual or entity who manages an account for a minor until that minor reaches a specific age. Available to US residents only.</li><li>This application must be opened using the front-end application which is available within the IBKR Portal.</li><li>Assets held in a single account managed by a single Custodian user.</li><li>Error will be thrown if dateOfBirth is any value other than YYYY-MM-DD.</li></ul>',
        examples: ['1990-08-14'],
      }),
    ),
    countryOfBirth: Type.Optional(Type.String()),
    cityOfBirth: Type.Optional(Type.String()),
    gender: Type.Optional(
      Type.Union([
        Type.Literal('M'),
        Type.Literal('F'),
        Type.Literal('Male'),
        Type.Literal('Female'),
      ]),
    ),
    maritalStatus: Type.Optional(
      Type.Union([
        Type.Literal('S'),
        Type.Literal('M'),
        Type.Literal('W'),
        Type.Literal('D'),
        Type.Literal('C'),
      ]),
    ),
    numDependents: Type.Optional(Type.Integer()),
    residenceAddress: Type.Optional(ResidenceAddressSchema),
    mailingAddress: Type.Optional(AddressSchema),
    phones: Type.Optional(Type.Array(PhoneInfoSchema)),
    email: Type.Optional(Type.String()),
    identification: Type.Optional(IdentificationSchema),
    employmentType: Type.Optional(Type.String()),
    employmentDetails: Type.Optional(EmploymentDetailsSchema),
    employeeTitle: Type.Optional(Type.String()),
    taxResidencies: Type.Optional(Type.Array(TaxResidencySchema)),
    w9: Type.Optional(FormW9Schema),
    w8Ben: Type.Optional(FormW8BENSchema),
    crs: Type.Optional(FormCRSSchema),
    prohibitedCountryQuestionnaire: Type.Optional(ProhibitedCountryQuestionnaireListSchema),
    id: Type.Optional(Type.String()),
    externalId: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    sameMailAddress: Type.Optional(Type.Boolean()),
    authorizedToSignOnBehalfOfOwner: Type.Optional(Type.Boolean()),
    authorizedTrader: Type.Optional(Type.Boolean()),
    usTaxResident: Type.Optional(Type.Boolean()),
    translated: Type.Optional(Type.Boolean()),
    primaryTrustee: Type.Optional(Type.Boolean()),
    ownerType: Type.Optional(
      Type.Union([Type.Literal('INDIVIDUAL'), Type.Literal('LEGAL_ENTITY'), Type.Literal('TRUST')]),
    ),
    ownershipPercentage: Type.Optional(Type.Number()),
    titles: Type.Optional(Type.Array(TitleSchema)),
    authorizedPerson: Type.Optional(Type.Boolean()),
    referenceUsername: Type.Optional(Type.String()),
  },
  { ref: 'AssociatedIndividual' },
)

export type AssociatedIndividual = Static<typeof AssociatedIndividualSchema>

export const ChangeAccountHolderDetailSchema = Type.Object(
  {
    newAccountHolderDetails: Type.Optional(Type.Array(AssociatedIndividualSchema)),
    documents: Type.Optional(DocumentSubmissionSchema),
    accountId: Type.Optional(Type.String()),
    referenceUserName: Type.Optional(Type.String()),
    inputLanguage: Type.Optional(
      Type.Union([
        Type.Literal('en'),
        Type.Literal('zh-Hans'),
        Type.Literal('ja'),
        Type.Literal('ru'),
        Type.Literal('fr'),
        Type.Literal('pt'),
        Type.Literal('es'),
        Type.Literal('it'),
        Type.Literal('ar-AE'),
        Type.Literal('de'),
        Type.Literal('he-IL'),
        Type.Literal('hu'),
      ]),
    ),
    translation: Type.Optional(Type.Boolean()),
  },
  { ref: 'ChangeAccountHolderDetail' },
)

export type ChangeAccountHolderDetail = Static<typeof ChangeAccountHolderDetailSchema>

export const UpdateUserAccessRightsSchema = Type.Object(
  {
    subAccounts: Type.Optional(Type.Array(Type.String())),
    repId: Type.Optional(Type.String()),
    action: Type.Optional(Type.String()),
  },
  { ref: 'UpdateUserAccessRights' },
)

export type UpdateUserAccessRights = Static<typeof UpdateUserAccessRightsSchema>

export const AddRelationshipSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Union([
        Type.Literal('Account_Holder'),
        Type.Literal('Spouse'),
        Type.Literal('Firstholder'),
        Type.Literal('Secondholder'),
        Type.Literal('Trader'),
        Type.Literal('Secretary'),
        Type.Literal('Treasurer'),
        Type.Literal('Ceo'),
        Type.Literal('Owner'),
        Type.Literal('Trustee'),
        Type.Literal('Beneficiary'),
        Type.Literal('Grantor'),
        Type.Literal('Director'),
        Type.Literal('Principal'),
        Type.Literal('Shareholder'),
        Type.Literal('Partner'),
        Type.Literal('Controlling_Officer'),
        Type.Literal('Beneficialowner'),
        Type.Literal('Signatory'),
        Type.Literal('Comp_Officer'),
        Type.Literal('Superv_Broker'),
        Type.Literal('Pooled_User'),
        Type.Literal('Financial_User'),
        Type.Literal('Contingent'),
        Type.Literal('Ira_Beneficiary'),
        Type.Literal('Employee'),
        Type.Literal('Non_Employee'),
        Type.Literal('Fund_Admin'),
        Type.Literal('Fund_Contact'),
        Type.Literal('Firm_Admin'),
        Type.Literal('Firm_Billing'),
        Type.Literal('Firm_Clearing'),
        Type.Literal('Firm_Sales'),
        Type.Literal('Firm_Trading'),
        Type.Literal('Firm_User'),
        Type.Literal('Account_Admin'),
        Type.Literal('Account_Billing'),
        Type.Literal('Account_Clearing'),
        Type.Literal('Account_Sales'),
        Type.Literal('Account_Trading'),
        Type.Literal('User_Individual'),
        Type.Literal('Fund_Manager'),
        Type.Literal('Investment_Advisor'),
        Type.Literal('Shf_Investmanager'),
        Type.Literal('Advisory_Principal'),
        Type.Literal('Advisory_Signatory'),
        Type.Literal('Associated_Fund'),
        Type.Literal('Primary_Contributor'),
        Type.Literal('Administrator'),
        Type.Literal('Contact'),
        Type.Literal('Lead_Compliance_Officer'),
        Type.Literal('Compliance_Officer'),
        Type.Literal('Other_Officer'),
        Type.Literal('Apply_User'),
        Type.Literal('Transfer_On_Death_Legator'),
        Type.Literal('Tod_Primary_Beneficiary'),
        Type.Literal('Tod_Contingent_Beneficiary'),
        Type.Literal('Nominee'),
        Type.Literal('Nominee_Guardian'),
        Type.Literal('Ira_Decedent'),
        Type.Literal('Authorized_Person'),
        Type.Literal('Promoter'),
        Type.Literal('Wholetime_Director'),
        Type.Literal('Nominee_Owner'),
        Type.Literal('Third_Party_Admin'),
        Type.Literal('Compliance_Contact'),
        Type.Literal('Trust_Controller'),
        Type.Literal('Trust_Applicant'),
        Type.Literal('Organization_Applicant'),
        Type.Literal('Mm_Contact'),
        Type.Literal('Reg_Rep'),
        Type.Literal('Plan_Sponsor'),
        Type.Literal('Plan_Sponsor_Officer'),
        Type.Literal('Pension_Admin'),
        Type.Literal('Pension_Admin_Contact'),
        Type.Literal('Accountant'),
        Type.Literal('Joint_Applicant'),
        Type.Literal('Custodian_Employee'),
        Type.Literal('Successor_Custodian'),
        Type.Literal('Custodian'),
        Type.Literal('Successor_Custodian_Employee'),
        Type.Literal('Chief_Compliance_Officer'),
        Type.Literal('Chief_Financial_Officer'),
        Type.Literal('Trading_Officer'),
        Type.Literal('Child'),
        Type.Literal('Parent'),
        Type.Literal('Sibling'),
        Type.Literal('Estate'),
        Type.Literal('As_Interest_May_Appear'),
        Type.Literal('Ira_Present_Trust'),
        Type.Literal('Other'),
        Type.Literal('Life_Partner'),
        Type.Literal('Common_Law_Partner'),
        Type.Literal('Grandchild'),
        Type.Literal('Charity'),
        Type.Literal('Trust_Ira'),
        Type.Literal('Successor_Holder'),
        Type.Literal('Head_Of_Desk'),
        Type.Literal('Cftc_Non_Applicant_Ocr_Contact'),
        Type.Literal('Ocr_Account_Controller'),
        Type.Literal('Cftc_Applicant_Ocr_Contact'),
      ]),
    ),
    ownershipPercentage: Type.Optional(Type.Integer()),
  },
  { ref: 'AddRelationship' },
)

export type AddRelationship = Static<typeof AddRelationshipSchema>

export const OrganizationIdentificationSchema = Type.Object(
  {
    placeOfBusinessAddress: Type.Optional(AddressSchema),
    mailingAddress: Type.Optional(AddressSchema),
    phones: Type.Optional(Type.Array(PhoneInfoSchema)),
    name: Type.Optional(Type.String()),
    businessDescription: Type.Optional(Type.String()),
    websiteAddress: Type.Optional(Type.String()),
    identification: Type.Optional(Type.String()),
    identificationCountry: Type.Optional(Type.String()),
    formationCountry: Type.Optional(Type.String()),
    formationState: Type.Optional(Type.String()),
    sameMailAddress: Type.Optional(Type.Boolean()),
    translated: Type.Optional(Type.Boolean()),
  },
  { ref: 'OrganizationIdentification' },
)

export type OrganizationIdentification = Static<typeof OrganizationIdentificationSchema>

export const RegulatoryDetailSchema = Type.Object(
  {
    code: Type.Optional(
      Type.Union([
        Type.Literal('CRIMINAL'),
        Type.Literal('AFFILIATION'),
        Type.Literal('CFTCREGISTERED'),
        Type.Literal('IBACCOUNTS'),
        Type.Literal('REGULATORYCONTROL'),
        Type.Literal('EmployeePubTrade'),
        Type.Literal('ControlPubTraded'),
        Type.Literal('BROKERDEALER'),
        Type.Literal('EXCHANGEMEMBERSHIP'),
        Type.Literal('STOCKCONTROL'),
        Type.Literal('DISPUTE'),
        Type.Literal('INVESTIGATION'),
        Type.Literal('MEMBERSHIP'),
        Type.Literal('AUSEXPOSURE'),
        Type.Literal('CONTROLLER'),
        Type.Literal('POLITICALMILITARYDIPLOMATIC'),
        Type.Literal('FOREIGN_BANK'),
        Type.Literal('BROKER_DEALER'),
        Type.Literal('FUTURES_COMMISSION_MERCHANT'),
        Type.Literal('MUTUAL_FUND'),
        Type.Literal('FOREIGN_EXCHANGE'),
        Type.Literal('MONEY_TRANSMITTER'),
        Type.Literal('EMPLOYEE_BENEFIT_PLAN'),
        Type.Literal('US_BANK'),
        Type.Literal('US_SWAP_DEALER'),
        Type.Literal('US_SWAP_PARTICIPANT'),
        Type.Literal('US_INSURANCE_COMPANY'),
        Type.Literal('NON_US_INSURANCE_COMPANY'),
        Type.Literal('US_DEPT'),
        Type.Literal('FINANCIAL_ADVISOR'),
        Type.Literal('HIGH_RISK_CONTRIBUTION'),
      ]),
    ),
    status: Type.Optional(Type.Boolean()),
    details: Type.Optional(Type.String()),
    detail: Type.Optional(Type.String()),
    externalIndividualId: Type.Optional(Type.String()),
  },
  { ref: 'RegulatoryDetail' },
)

export type RegulatoryDetail = Static<typeof RegulatoryDetailSchema>

export const SelfRegulatedMembershipTypeSchema = Type.Object(
  { exchanges: Type.Optional(Type.String()), organizations: Type.Optional(Type.String()) },
  { ref: 'SelfRegulatedMembershipType' },
)

export type SelfRegulatedMembershipType = Static<typeof SelfRegulatedMembershipTypeSchema>

export const AffiliationDetailsTypeSchema = Type.Object(
  {
    affiliationRelationship: Type.Optional(
      Type.Union([
        Type.Literal('Self'),
        Type.Literal('Spouse'),
        Type.Literal('Parent'),
        Type.Literal('Child'),
        Type.Literal('Other'),
      ]),
    ),
    personName: Type.Optional(Type.String()),
    companyId: Type.Optional(Type.Integer()),
    company: Type.Optional(Type.String()),
    companyMailingAddress: Type.Optional(AddressSchema),
    companyPhone: Type.Optional(Type.String()),
    companyEmailAddress: Type.Optional(Type.String()),
    duplicateStmtRequired: Type.Optional(Type.Boolean()),
  },
  { ref: 'AffiliationDetailsType' },
)

export type AffiliationDetailsType = Static<typeof AffiliationDetailsTypeSchema>

export const PublicCompanyInfoTypeSchema = Type.Object(
  { exchangeTradedOn: Type.Optional(Type.String()), quotedSymbol: Type.Optional(Type.String()) },
  { ref: 'PublicCompanyInfoType' },
)

export type PublicCompanyInfoType = Static<typeof PublicCompanyInfoTypeSchema>

export const ORGRegulatorTypeSchema = Type.Object(
  {
    regulatorName: Type.Optional(Type.String()),
    regulatorCountry: Type.Optional(Type.String()),
    regulatedInCapacity: Type.Optional(Type.String()),
    regulatorId: Type.Optional(Type.String()),
  },
  { ref: 'ORGRegulatorType' },
)

export type ORGRegulatorType = Static<typeof ORGRegulatorTypeSchema>

export const ORGRegulatoryInfoTypeSchema = Type.Object(
  {
    publicCompanyInfo: Type.Optional(PublicCompanyInfoTypeSchema),
    orgRegulators: Type.Optional(Type.Array(ORGRegulatorTypeSchema)),
    regulated: Type.Optional(Type.Boolean()),
    public: Type.Optional(Type.Boolean()),
  },
  { ref: 'ORGRegulatoryInfoType' },
)

export type ORGRegulatoryInfoType = Static<typeof ORGRegulatoryInfoTypeSchema>

export const PoliticalMilitaryDiplomaticDetailsTypeSchema = Type.Object(
  {
    personName: Type.Optional(Type.String()),
    title: Type.Optional(Type.String()),
    organization: Type.Optional(Type.String()),
    country: Type.Optional(Type.String()),
  },
  { ref: 'PoliticalMilitaryDiplomaticDetailsType' },
)

export type PoliticalMilitaryDiplomaticDetailsType = Static<
  typeof PoliticalMilitaryDiplomaticDetailsTypeSchema
>

export const RegulatoryInformationSchema = Type.Object(
  {
    regulatoryDetails: Type.Optional(Type.Array(RegulatoryDetailSchema)),
    regulatoryDetail: Type.Optional(Type.Array(RegulatoryDetailSchema)),
    selfRegulatedMembership: Type.Optional(SelfRegulatedMembershipTypeSchema),
    affiliationDetails: Type.Optional(AffiliationDetailsTypeSchema),
    financialOrgTypes: Type.Optional(Type.Array(Type.String())),
    orgRegulatoryInfo: Type.Optional(ORGRegulatoryInfoTypeSchema),
    ausExposureDetails: Type.Optional(AUSExposureDetailsTypeSchema),
    controllerExchangeCode: Type.Optional(Type.String()),
    politicalMilitaryDiplomaticDetails: Type.Optional(PoliticalMilitaryDiplomaticDetailsTypeSchema),
    translated: Type.Optional(Type.Boolean()),
  },
  { ref: 'RegulatoryInformation' },
)

export type RegulatoryInformation = Static<typeof RegulatoryInformationSchema>

export const AssociatedEntitiesSchema = Type.Object(
  {
    associatedIndividuals: Type.Optional(Type.Array(AssociatedIndividualSchema)),
    associatedEntities: Type.Optional(Type.Array(AssociatedEntitySchema)),
  },
  { ref: 'AssociatedEntities' },
)

export type AssociatedEntities = Static<typeof AssociatedEntitiesSchema>

export const OrganizationSchema = Type.Object(
  {
    identification: Type.Optional(OrganizationIdentificationSchema),
    regulatoryInformation: Type.Optional(RegulatoryInformationSchema),
    associatedEntities: Type.Optional(AssociatedEntitiesSchema),
  },
  { ref: 'Organization' },
)

export type Organization = Static<typeof OrganizationSchema>

export const AddEntitySchema = Type.Object(
  {
    addRelationships: Type.Optional(Type.Array(AddRelationshipSchema)),
    individual: Type.Optional(IndividualSchema),
    legalEntity: Type.Optional(LegalEntitySchema),
    organization: Type.Optional(OrganizationSchema),
    documents: Type.Optional(Type.Array(DocumentSchema)),
  },
  { ref: 'AddEntity' },
)

export type AddEntity = Static<typeof AddEntitySchema>

export const DeleteRelationshipSchema = Type.Object(
  {
    name: Type.Optional(
      Type.Union([
        Type.Literal('Account_Holder'),
        Type.Literal('Spouse'),
        Type.Literal('Firstholder'),
        Type.Literal('Secondholder'),
        Type.Literal('Trader'),
        Type.Literal('Secretary'),
        Type.Literal('Treasurer'),
        Type.Literal('Ceo'),
        Type.Literal('Owner'),
        Type.Literal('Trustee'),
        Type.Literal('Beneficiary'),
        Type.Literal('Grantor'),
        Type.Literal('Director'),
        Type.Literal('Principal'),
        Type.Literal('Shareholder'),
        Type.Literal('Partner'),
        Type.Literal('Controlling_Officer'),
        Type.Literal('Beneficialowner'),
        Type.Literal('Signatory'),
        Type.Literal('Comp_Officer'),
        Type.Literal('Superv_Broker'),
        Type.Literal('Pooled_User'),
        Type.Literal('Financial_User'),
        Type.Literal('Contingent'),
        Type.Literal('Ira_Beneficiary'),
        Type.Literal('Employee'),
        Type.Literal('Non_Employee'),
        Type.Literal('Fund_Admin'),
        Type.Literal('Fund_Contact'),
        Type.Literal('Firm_Admin'),
        Type.Literal('Firm_Billing'),
        Type.Literal('Firm_Clearing'),
        Type.Literal('Firm_Sales'),
        Type.Literal('Firm_Trading'),
        Type.Literal('Firm_User'),
        Type.Literal('Account_Admin'),
        Type.Literal('Account_Billing'),
        Type.Literal('Account_Clearing'),
        Type.Literal('Account_Sales'),
        Type.Literal('Account_Trading'),
        Type.Literal('User_Individual'),
        Type.Literal('Fund_Manager'),
        Type.Literal('Investment_Advisor'),
        Type.Literal('Shf_Investmanager'),
        Type.Literal('Advisory_Principal'),
        Type.Literal('Advisory_Signatory'),
        Type.Literal('Associated_Fund'),
        Type.Literal('Primary_Contributor'),
        Type.Literal('Administrator'),
        Type.Literal('Contact'),
        Type.Literal('Lead_Compliance_Officer'),
        Type.Literal('Compliance_Officer'),
        Type.Literal('Other_Officer'),
        Type.Literal('Apply_User'),
        Type.Literal('Transfer_On_Death_Legator'),
        Type.Literal('Tod_Primary_Beneficiary'),
        Type.Literal('Tod_Contingent_Beneficiary'),
        Type.Literal('Nominee'),
        Type.Literal('Nominee_Guardian'),
        Type.Literal('Ira_Decedent'),
        Type.Literal('Authorized_Person'),
        Type.Literal('Promoter'),
        Type.Literal('Wholetime_Director'),
        Type.Literal('Nominee_Owner'),
        Type.Literal('Third_Party_Admin'),
        Type.Literal('Compliance_Contact'),
        Type.Literal('Trust_Controller'),
        Type.Literal('Trust_Applicant'),
        Type.Literal('Organization_Applicant'),
        Type.Literal('Mm_Contact'),
        Type.Literal('Reg_Rep'),
        Type.Literal('Plan_Sponsor'),
        Type.Literal('Plan_Sponsor_Officer'),
        Type.Literal('Pension_Admin'),
        Type.Literal('Pension_Admin_Contact'),
        Type.Literal('Accountant'),
        Type.Literal('Joint_Applicant'),
        Type.Literal('Custodian_Employee'),
        Type.Literal('Successor_Custodian'),
        Type.Literal('Custodian'),
        Type.Literal('Successor_Custodian_Employee'),
        Type.Literal('Chief_Compliance_Officer'),
        Type.Literal('Chief_Financial_Officer'),
        Type.Literal('Trading_Officer'),
        Type.Literal('Child'),
        Type.Literal('Parent'),
        Type.Literal('Sibling'),
        Type.Literal('Estate'),
        Type.Literal('As_Interest_May_Appear'),
        Type.Literal('Ira_Present_Trust'),
        Type.Literal('Other'),
        Type.Literal('Life_Partner'),
        Type.Literal('Common_Law_Partner'),
        Type.Literal('Grandchild'),
        Type.Literal('Charity'),
        Type.Literal('Trust_Ira'),
        Type.Literal('Successor_Holder'),
        Type.Literal('Head_Of_Desk'),
        Type.Literal('Cftc_Non_Applicant_Ocr_Contact'),
        Type.Literal('Ocr_Account_Controller'),
        Type.Literal('Cftc_Applicant_Ocr_Contact'),
      ]),
    ),
  },
  { ref: 'DeleteRelationship' },
)

export type DeleteRelationship = Static<typeof DeleteRelationshipSchema>

export const TrustIdentificationSchema = Type.Object(
  {
    address: Type.Optional(AddressSchema),
    mailingAddress: Type.Optional(AddressSchema),
    phones: Type.Optional(Type.Array(PhoneInfoSchema)),
    name: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    typeOfTrust: Type.Optional(
      Type.Union([
        Type.Literal('IRREVOC'),
        Type.Literal('SMSF'),
        Type.Literal('REVOCABLE'),
        Type.Literal('TESTAMENTARY'),
        Type.Literal('RETIREMENT'),
        Type.Literal('ERISA'),
        Type.Literal('OTHER'),
      ]),
    ),
    purposeOfTrust: Type.Optional(Type.String()),
    dateFormed: Type.Optional(Type.String({ format: 'date' })),
    formationCountry: Type.Optional(Type.String()),
    formationState: Type.Optional(Type.String()),
    registrationNumber: Type.Optional(Type.String()),
    registrationType: Type.Optional(
      Type.Union([Type.Literal('SSN'), Type.Literal('EIN'), Type.Literal('NonUS_NationalId')]),
    ),
    registrationCountry: Type.Optional(Type.String()),
    sameMailAddress: Type.Optional(Type.Boolean()),
    translated: Type.Optional(Type.Boolean()),
  },
  { ref: 'TrustIdentification' },
)

export type TrustIdentification = Static<typeof TrustIdentificationSchema>

export const TrustSchema = Type.Object(
  {
    identification: Type.Optional(TrustIdentificationSchema),
    regulatoryInformation: Type.Optional(RegulatoryInformationSchema),
  },
  { ref: 'Trust' },
)

export type Trust = Static<typeof TrustSchema>

export const UpdateEntitySchema = Type.Object(
  {
    addRelationships: Type.Optional(Type.Array(AddRelationshipSchema)),
    deleteRelationships: Type.Optional(Type.Array(DeleteRelationshipSchema)),
    individual: Type.Optional(IndividualSchema),
    legalEntity: Type.Optional(LegalEntitySchema),
    trust: Type.Optional(TrustSchema),
    organization: Type.Optional(OrganizationSchema),
    documents: Type.Optional(Type.Array(DocumentSchema)),
    ibEntityId: Type.Optional(Type.Integer()),
    externalId: Type.Optional(Type.String()),
  },
  { ref: 'UpdateEntity' },
)

export type UpdateEntity = Static<typeof UpdateEntitySchema>

export const DeleteEntitySchema = Type.Object(
  { ibEntityId: Type.Optional(Type.Integer()), externalId: Type.Optional(Type.String()) },
  { ref: 'DeleteEntity' },
)

export type DeleteEntity = Static<typeof DeleteEntitySchema>

export const InformationChangeSchema = Type.Object(
  {
    addEntities: Type.Optional(Type.Array(AddEntitySchema)),
    updateEntities: Type.Optional(Type.Array(UpdateEntitySchema)),
    deleteEntities: Type.Optional(Type.Array(DeleteEntitySchema)),
    ibAccountId: Type.Optional(Type.String()),
  },
  { ref: 'InformationChange' },
)

export type InformationChange = Static<typeof InformationChangeSchema>

export const PrimaryContributorTypeSchema = Type.Object(
  {
    firstName: Type.Optional(Type.String()),
    middleInitial: Type.Optional(Type.String()),
    lastName: Type.Optional(Type.String()),
    suffix: Type.Optional(
      Type.Union([
        Type.Literal('Jr.'),
        Type.Literal('Sr.'),
        Type.Literal('I'),
        Type.Literal('II'),
        Type.Literal('III'),
        Type.Literal('IV'),
        Type.Literal('V'),
      ]),
    ),
    employer: Type.Optional(Type.String()),
    occupation: Type.Optional(Type.String()),
    address: Type.Optional(AddressSchema),
    sourceOfFunds: Type.Optional(Type.String()),
  },
  { ref: 'PrimaryContributorType' },
)

export type PrimaryContributorType = Static<typeof PrimaryContributorTypeSchema>

export const AdministratorTypeSchema = Type.Object(
  {
    firstName: Type.Optional(Type.String()),
    middleInitial: Type.Optional(Type.String()),
    lastName: Type.Optional(Type.String()),
    suffix: Type.Optional(
      Type.Union([
        Type.Literal('Jr.'),
        Type.Literal('Sr.'),
        Type.Literal('I'),
        Type.Literal('II'),
        Type.Literal('III'),
        Type.Literal('IV'),
        Type.Literal('V'),
      ]),
    ),
    address: Type.Optional(AddressSchema),
  },
  { ref: 'AdministratorType' },
)

export type AdministratorType = Static<typeof AdministratorTypeSchema>

export const AdministratorContactPersonTypeSchema = Type.Object(
  {
    firstName: Type.Optional(Type.String()),
    middleInitial: Type.Optional(Type.String()),
    lastName: Type.Optional(Type.String()),
    suffix: Type.Optional(
      Type.Union([
        Type.Literal('Jr.'),
        Type.Literal('Sr.'),
        Type.Literal('I'),
        Type.Literal('II'),
        Type.Literal('III'),
        Type.Literal('IV'),
        Type.Literal('V'),
      ]),
    ),
    phoneNumber: Type.Optional(Type.String()),
  },
  { ref: 'AdministratorContactPersonType' },
)

export type AdministratorContactPersonType = Static<typeof AdministratorContactPersonTypeSchema>

export const AccountSupportTypeSchema = Type.Object(
  {
    businessDescription: Type.Optional(Type.String()),
    primaryContributor: Type.Optional(PrimaryContributorTypeSchema),
    administrator: Type.Optional(AdministratorTypeSchema),
    administratorContactPerson: Type.Optional(AdministratorContactPersonTypeSchema),
    ownersResideUS: Type.Optional(Type.Boolean()),
    solicitOwnersResideUS: Type.Optional(Type.Boolean()),
    acceptOwnersResideUS: Type.Optional(Type.Boolean()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('FINANCIALINSTITUTION'),
        Type.Literal('PROPRIETARYTRADING'),
        Type.Literal('FAMILYINVVEHICLE'),
        Type.Literal('OPERATINGBUSINESS'),
        Type.Literal('BROKERDEALER'),
        Type.Literal('LICENSEDADVISOR'),
      ]),
    ),
  },
  { ref: 'AccountSupportType' },
)

export type AccountSupportType = Static<typeof AccountSupportTypeSchema>

export const AccreditedInvestorInformationSchema = Type.Object(
  {
    q1: Type.Optional(Type.Boolean()),
    q2: Type.Optional(Type.Boolean()),
    q3: Type.Optional(Type.Boolean()),
    q4: Type.Optional(Type.Boolean()),
    q5: Type.Optional(Type.Boolean()),
  },
  { ref: 'AccreditedInvestorInformation' },
)

export type AccreditedInvestorInformation = Static<typeof AccreditedInvestorInformationSchema>

export const ManagingOwnerSchema = Type.Object(
  { externalId: Type.Optional(Type.String()), is25PercentOwner: Type.Optional(Type.Boolean()) },
  { ref: 'ManagingOwner' },
)

export type ManagingOwner = Static<typeof ManagingOwnerSchema>

export const RegulatedMembershipSchema = Type.Object(
  { organizationCode: Type.Optional(Type.String()), membershipId: Type.Optional(Type.String()) },
  { ref: 'RegulatedMembership' },
)

export type RegulatedMembership = Static<typeof RegulatedMembershipSchema>

export const FormW8BENESchema = Type.Object(
  {
    substantialUsOwnerExternalIds: Type.Optional(Type.Array(Type.String())),
    name: Type.Optional(Type.String()),
    countryOfOrganization: Type.Optional(Type.String()),
    disregardedEntityName: Type.Optional(Type.String()),
    entityType: Type.Optional(
      Type.Union([
        Type.Literal('CORPORATION'),
        Type.Literal('DISREGARDED_ENTITY'),
        Type.Literal('PARTNERSHIP'),
        Type.Literal('SIMPLE_TRUST'),
        Type.Literal('GRANTOR_TRUST'),
        Type.Literal('COMPLEX_TRUST'),
        Type.Literal('ESTATE'),
        Type.Literal('GOVERNMENT'),
        Type.Literal('CENTRAL_BANK_OF_ISSUE'),
        Type.Literal('TAX_EXEMPT_ORGANIZATION'),
        Type.Literal('PRIVATE_FOUNDATION'),
      ]),
    ),
    fatcaStatus: Type.Optional(
      Type.Union([
        Type.Literal('NONPARTICIPATING_FFI'),
        Type.Literal('PARICIPATING_FFI'),
        Type.Literal('REPORTING_MODEL_1_FFI'),
        Type.Literal('REPORTING_MODEL_2_FFI'),
        Type.Literal('REGISTERED_DEEMED_COMPLIANT_FFI'),
        Type.Literal('SPONSORED_FFI'),
        Type.Literal('CERTIFIED_DEEMED_COMPLIANT_NONREGISTERING_LOCAL_BANK'),
        Type.Literal('CERTIFIED_DEEMED_COMPLIANT_FFI'),
        Type.Literal('CERTIFIED_DEEMED_COMPLIANT_SPONSORED_VEHICLE'),
        Type.Literal('CERTIFIED_DEEMED_COMPLIANT_LIMITED_LIFE_DEBT'),
        Type.Literal('CERTIFIED_DEEMED_COMPLIANT_INVESTMENT_ADVISORS'),
        Type.Literal('OWNER_DOCUMENTED_FFI'),
        Type.Literal('RESTRICTED_DISTRIBUTOR'),
        Type.Literal('NONREPORTING_IGA_FFI'),
        Type.Literal('FOREIGN_GOVERNMENT'),
        Type.Literal('INTERNATIONAL_ORGANIZATION'),
        Type.Literal('EXEMPT_RETIREMENT_PLANS'),
        Type.Literal('ENTITY_OWNED_BY_EXEMPT_BENEFICIAL_OWNERS'),
        Type.Literal('TERRITORY_FINANCIAL_INSTITUTION'),
        Type.Literal('NONFINANCIAL_GROUP'),
        Type.Literal('EXCEPTED_NONFINANCIAL_STARTUP'),
        Type.Literal('EXCEPTED_NONFINANCIAL_ENTITY'),
        Type.Literal('AN_501_C_ORGANIZATION'),
        Type.Literal('NONPROFIT_ORGANIZATION'),
        Type.Literal('PUBLICLY_TRADED_NFFE'),
        Type.Literal('EXCEPTED_TERRITORY_NFFE'),
        Type.Literal('ACTIVE_NFFE'),
        Type.Literal('PASSIVE_NFFE'),
        Type.Literal('EXCEPTED_INTER_AFFILIATE_FFI'),
        Type.Literal('DIRECT_REPORTING_NFFE'),
        Type.Literal('SPONSORED_DIRECT_REPORTING_NFFE'),
      ]),
    ),
    usTin: Type.Optional(Type.String()),
    giin: Type.Optional(Type.String()),
    foreignTin: Type.Optional(Type.String()),
    tinOrExplanationRequired: Type.Optional(Type.Boolean()),
    explanation: Type.Optional(
      Type.Union([
        Type.Literal('US_TIN'),
        Type.Literal('TIN_NOT_DISCLOSED'),
        Type.Literal('TIN_NOT_REQUIRED'),
        Type.Literal('TIN_NOT_ISSUED'),
      ]),
    ),
    referenceNumber: Type.Optional(Type.Integer()),
    submitDate: Type.Optional(Type.String()),
    box11Status: Type.Optional(
      Type.Union([
        Type.Literal('LIMITED_BRANCH'),
        Type.Literal('US_BRANCH'),
        Type.Literal('PARTICIPATING_FFI'),
        Type.Literal('REPORTING_MODEL_1_FFI'),
        Type.Literal('REPORTING_MODEL_2_FFI'),
      ]),
    ),
    part314A: Type.Optional(Type.Boolean()),
    part314ACountry: Type.Optional(Type.String()),
    part314B: Type.Optional(
      Type.Union([
        Type.Literal('CompanyMeetsOwnershipAndBaseErosionTest'),
        Type.Literal('TaxExemptPensionTrustOrPensionFund'),
        Type.Literal('CompanyMeetsDerivativeBenefitsTest'),
        Type.Literal('TaxExemptOrganization'),
        Type.Literal('CompanyWithIncomeActiveBusiness'),
        Type.Literal('PubliclyTradedCorporation'),
        Type.Literal('FavorableDiscretionaryDetermination'),
        Type.Literal('SubsidiaryOfAPubliclyTradedCorporation'),
        Type.Literal('Government'),
        Type.Literal('NoLobArticleInTreaty'),
        Type.Literal('Other'),
      ]),
    ),
    part314C: Type.Optional(Type.Boolean()),
    part416: Type.Optional(Type.String()),
    part417I: Type.Optional(Type.Boolean()),
    part417Ii: Type.Optional(Type.Boolean()),
    part518: Type.Optional(Type.Boolean()),
    part619: Type.Optional(Type.Boolean()),
    part720: Type.Optional(Type.String()),
    part721: Type.Optional(Type.Boolean()),
    part822: Type.Optional(Type.Boolean()),
    part923: Type.Optional(Type.Boolean()),
    part1024A: Type.Optional(Type.Boolean()),
    part1024B: Type.Optional(Type.Boolean()),
    part1024C: Type.Optional(Type.Boolean()),
    part1024D: Type.Optional(Type.Boolean()),
    part1125A: Type.Optional(Type.Boolean()),
    part1125B: Type.Optional(Type.Boolean()),
    part1125C: Type.Optional(Type.Boolean()),
    part1226: Type.Optional(Type.Boolean()),
    part1226Desc1: Type.Optional(Type.String()),
    part1226Desc2: Type.Optional(Type.String()),
    part1226Desc3: Type.Optional(
      Type.Union([
        Type.Literal('CollectiveInvestmentVehicle'),
        Type.Literal('ExemptBeneficialOwner-RetirementPlan'),
        Type.Literal('FinancialInstitutionwithlocalClientBase'),
        Type.Literal('InvestmentAdvisorsandManagers'),
        Type.Literal('LocalBank'),
        Type.Literal('SponsoredCloselyHeldInvestmentVehicle'),
        Type.Literal('SponsoredInvestmentEntity'),
        Type.Literal('TrusteeDocumentedTrust'),
      ]),
    ),
    part1226Desc4: Type.Optional(Type.String()),
    part1327: Type.Optional(Type.Boolean()),
    part1428A: Type.Optional(Type.Boolean()),
    part1428B: Type.Optional(Type.Boolean()),
    part1529A: Type.Optional(Type.Boolean()),
    part1529B: Type.Optional(Type.Boolean()),
    part1529C: Type.Optional(Type.Boolean()),
    part1529D: Type.Optional(Type.Boolean()),
    part1529E: Type.Optional(Type.Boolean()),
    part1529F: Type.Optional(Type.Boolean()),
    part1630: Type.Optional(Type.Boolean()),
    part1731: Type.Optional(Type.Boolean()),
    part1832: Type.Optional(Type.Boolean()),
    part1933: Type.Optional(Type.Boolean()),
    part2034: Type.Optional(Type.Boolean()),
    part2135: Type.Optional(Type.Boolean()),
    part2135Date: Type.Optional(Type.String()),
    part2236: Type.Optional(Type.Boolean()),
    part2337A: Type.Optional(Type.Boolean()),
    part2337ADesc: Type.Optional(Type.String()),
    part2337B: Type.Optional(Type.Boolean()),
    part2337BDesc1: Type.Optional(Type.String()),
    part2337BDesc2: Type.Optional(Type.String()),
    part2438: Type.Optional(Type.Boolean()),
    part2539: Type.Optional(Type.Boolean()),
    part2640A: Type.Optional(Type.Boolean()),
    part2640B: Type.Optional(Type.Boolean()),
    part2640C: Type.Optional(Type.Boolean()),
    part2741: Type.Optional(Type.Boolean()),
    part2842: Type.Optional(Type.String()),
    part2843: Type.Optional(Type.Boolean()),
    cert: Type.Optional(Type.Boolean()),
    signatureType: Type.Optional(
      Type.Union([Type.Literal('Electronic'), Type.Literal('Physical')]),
    ),
    blankForm: Type.Optional(Type.Boolean()),
    taxFormFile: Type.Optional(Type.String()),
    proprietaryFormNumber: Type.Optional(Type.Integer()),
    electronicFormat: Type.Optional(Type.Boolean()),
  },
  { ref: 'FormW8BENE' },
)

export type FormW8BENE = Static<typeof FormW8BENESchema>

export const FormW8IMYSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    countryOfIncorporation: Type.Optional(Type.String()),
    disregardedEntityName: Type.Optional(Type.String()),
    entityType: Type.Optional(
      Type.Union([
        Type.Literal('QUALIFIED_INTERMEDIARY'),
        Type.Literal('NONQUALIFIED_INTERMEDIARY'),
        Type.Literal('TERRITORY_FINANCIAL'),
        Type.Literal('US_BRANCH'),
        Type.Literal('WITHHOLDING_FOREIGN_PARTNERSHIP'),
        Type.Literal('WITHHOLDING_FOREIGN_TRUST'),
        Type.Literal('NONWITHHOLDING_FOREIGN_PARTNERSHIP'),
        Type.Literal('NONWITHHOLDING_FOREIGN_SIMPLE_TRUST'),
        Type.Literal('NONWITHHOLDING_FOREIGN_GRANTOR_TRUST'),
      ]),
    ),
    fatcaStatus: Type.Optional(
      Type.Union([
        Type.Literal('NONPARTICIPATING_FFI'),
        Type.Literal('PARTICIPATING_FFI'),
        Type.Literal('REPORTING_MODEL1_FFI'),
        Type.Literal('REPORTING_MODEL2_FFI'),
        Type.Literal('REGISTERED_DEEMED_COMPLAINT'),
        Type.Literal('TERRITORY_FINANCIAL_INSTITUTION'),
        Type.Literal('SPONSORED_FFI'),
        Type.Literal('CERTIFIED_DEEMED_COMPLAINT_FFI'),
        Type.Literal('CERTIFIED_DEEMED_COMPLAINT_SPONSORED'),
        Type.Literal('CERTIFIED_DEEMED_COMPLAINT_LIMITED_LIFE_DEBT'),
        Type.Literal('OWNER_DOCUMENTED_FFI'),
        Type.Literal('RESTRICTED_DISTRIBUTOR'),
        Type.Literal('FOREIGN_CENTRAL_BANK_ISSUE'),
        Type.Literal('NONREPORTING_IGA_FFO'),
        Type.Literal('EXEMPT_RETIREMENT_PLAN'),
        Type.Literal('EXCEPTED_NONFINANCIAL_GROUP_ENTITY'),
        Type.Literal('EXCEPTED_NONFINANCIAL_STARTUP_COMPANY'),
        Type.Literal('EXCEPTED_NONFINANCIAL_ENTITY_IN_LIQUIDATION'),
        Type.Literal('PUBLICLY_TRADED_NFFE'),
        Type.Literal('EXCEPTED_TERRITORY_NFFE'),
        Type.Literal('ACTIVE_NFFE'),
        Type.Literal('PASSIVE_NFFE'),
        Type.Literal('DIRECT_REPORTING_NFFE'),
        Type.Literal('SPONSORED_DIRECT_REPORTING_NFFE'),
      ]),
    ),
    usTin: Type.Optional(Type.String()),
    usTinType: Type.Optional(
      Type.Union([
        Type.Literal('QI-EIN'),
        Type.Literal('WP-EIN'),
        Type.Literal('WT-EIN'),
        Type.Literal('EIN'),
        Type.Literal('SSN'),
        Type.Literal('ITIN'),
      ]),
    ),
    giin: Type.Optional(Type.String()),
    referenceNumber: Type.Optional(Type.Integer()),
    box11Status: Type.Optional(
      Type.Union([
        Type.Literal('LIMITED_BRANCH'),
        Type.Literal('US_BRANCH'),
        Type.Literal('PARTICIPATING_FFI'),
        Type.Literal('REPORTING_MODEL_1_FFI'),
        Type.Literal('REPORTING_MODEL_2_FFI'),
      ]),
    ),
    part314A: Type.Optional(Type.Boolean()),
    part314B: Type.Optional(Type.Boolean()),
    part314C: Type.Optional(Type.Boolean()),
    part314CDesc: Type.Optional(Type.String()),
    part314D: Type.Optional(Type.Boolean()),
    part314DDesc: Type.Optional(Type.String()),
    part314E: Type.Optional(Type.Boolean()),
    part314EDesc: Type.Optional(Type.String()),
    part314EI: Type.Optional(Type.Boolean()),
    part314EIi: Type.Optional(Type.Boolean()),
    part415A: Type.Optional(Type.Boolean()),
    part415B: Type.Optional(Type.Boolean()),
    part415C: Type.Optional(Type.Boolean()),
    part415D: Type.Optional(Type.Boolean()),
    part516A: Type.Optional(Type.Boolean()),
    part516B: Type.Optional(Type.Boolean()),
    part516C: Type.Optional(Type.Boolean()),
    part617A: Type.Optional(Type.Boolean()),
    part617B: Type.Optional(Type.Boolean()),
    part617C: Type.Optional(Type.Boolean()),
    part718: Type.Optional(Type.Boolean()),
    part819: Type.Optional(Type.Boolean()),
    part920: Type.Optional(Type.Boolean()),
    part1021: Type.Optional(Type.String()),
    part1021A: Type.Optional(Type.String()),
    part1021B: Type.Optional(Type.Boolean()),
    part1021C: Type.Optional(Type.Boolean()),
    part1122A: Type.Optional(Type.Boolean()),
    part1122B: Type.Optional(Type.Boolean()),
    part1122C: Type.Optional(Type.Boolean()),
    part1223: Type.Optional(Type.Boolean()),
    part1324: Type.Optional(Type.Boolean()),
    part1425A: Type.Optional(Type.String()),
    part1425B: Type.Optional(Type.Boolean()),
    part1526: Type.Optional(Type.Boolean()),
    part1627A: Type.Optional(Type.Boolean()),
    part1627B: Type.Optional(Type.Boolean()),
    part1627C: Type.Optional(Type.Boolean()),
    part1728: Type.Optional(Type.Boolean()),
    part1829: Type.Optional(Type.Boolean()),
    part1829Desc1: Type.Optional(Type.String()),
    part1829Desc2: Type.Optional(Type.String()),
    part1829Desc3: Type.Optional(Type.String()),
    part1930A: Type.Optional(Type.Boolean()),
    part1930B: Type.Optional(Type.Boolean()),
    part1930C: Type.Optional(Type.Boolean()),
    part1930D: Type.Optional(Type.Boolean()),
    part1930E: Type.Optional(Type.Boolean()),
    part1930F: Type.Optional(Type.Boolean()),
    part2031: Type.Optional(Type.Boolean()),
    part2132: Type.Optional(Type.Boolean()),
    part2132Desc: Type.Optional(Type.String()),
    part2233: Type.Optional(Type.Boolean()),
    part2233Desc: Type.Optional(Type.String()),
    part2334A: Type.Optional(Type.Boolean()),
    part2334ADesc: Type.Optional(Type.String()),
    part2334B: Type.Optional(Type.Boolean()),
    part2334BDesc: Type.Optional(Type.String()),
    part2435: Type.Optional(Type.Boolean()),
    part2536: Type.Optional(Type.Boolean()),
    part2637: Type.Optional(Type.Boolean()),
    part2738: Type.Optional(Type.String()),
    part2739: Type.Optional(Type.Boolean()),
    cert: Type.Optional(Type.Boolean()),
  },
  { ref: 'FormW8IMY' },
)

export type FormW8IMY = Static<typeof FormW8IMYSchema>

export const WithholdingStatementTypeSchema = Type.Object(
  {
    accountId: Type.Optional(Type.String()),
    fatcaCompliantType: Type.Optional(
      Type.Union([
        Type.Literal('FATCA_COMPLIANT'),
        Type.Literal('NON_CONSENTING_US_ACCOUNT'),
        Type.Literal('NON_COOPERATIVE_ACCOUNT'),
      ]),
    ),
    usBackupWithholding: Type.Optional(Type.Boolean()),
    treatyCountry: Type.Optional(Type.String()),
    corporation: Type.Optional(Type.Boolean()),
    flowThrough: Type.Optional(Type.Boolean()),
    effectiveDate: Type.Optional(Type.String({ format: 'date' })),
    dividendRate: Type.Optional(Type.Number()),
    interestRate: Type.Optional(Type.Number()),
    usOtherRate: Type.Optional(Type.Number()),
    eciRate: Type.Optional(Type.Number()),
  },
  { ref: 'WithholdingStatementType' },
)

export type WithholdingStatementType = Static<typeof WithholdingStatementTypeSchema>

export const OrganizationApplicantSchema = Type.Object(
  {
    identifications: Type.Optional(Type.Array(OrganizationIdentificationSchema)),
    accountSupport: Type.Optional(AccountSupportTypeSchema),
    financialInformation: Type.Optional(Type.Array(FinancialInformationSchema)),
    accreditedInvestorInformation: Type.Optional(AccreditedInvestorInformationSchema),
    regulatoryInformation: Type.Optional(Type.Array(RegulatoryInformationSchema)),
    managingOwner: Type.Optional(ManagingOwnerSchema),
    associatedEntities: Type.Optional(AssociatedEntitiesSchema),
    regulatedMemberships: Type.Optional(Type.Array(RegulatedMembershipSchema)),
    taxResidencies: Type.Optional(Type.Array(TaxResidencySchema)),
    w8BenE: Type.Optional(FormW8BENESchema),
    w8IMY: Type.Optional(FormW8IMYSchema),
    withholdingStatement: Type.Optional(WithholdingStatementTypeSchema),
    typeOfTrading: Type.Optional(Type.Union([Type.Literal('FIRM'), Type.Literal('CUSTOMER')])),
    type: Type.Optional(
      Type.Union([
        Type.Literal('LLC'),
        Type.Literal('CORPORATION'),
        Type.Literal('PARTNERSHIP'),
        Type.Literal('UNINCORPORATED BUSINESS'),
      ]),
    ),
    orgUsSubsidiary: Type.Optional(Type.Boolean()),
    qualifiedIntermediary: Type.Optional(Type.Boolean()),
    assumedPrimaryReporting: Type.Optional(Type.Boolean()),
    acceptedPrimaryWithholding: Type.Optional(Type.Boolean()),
    usTaxPurposeType: Type.Optional(
      Type.Union([Type.Literal('C'), Type.Literal('P'), Type.Literal('E')]),
    ),
    propAccount: Type.Optional(
      Type.Boolean({ description: 'Indicates if an org is a PAB (Prop Account) account or not.' }),
    ),
    lei: Type.Optional(Type.String()),
    noLeiConfirmation: Type.Optional(Type.Boolean()),
  },
  { ref: 'OrganizationApplicant' },
)

export type OrganizationApplicant = Static<typeof OrganizationApplicantSchema>

export const IndividualTaxInformationSchema = Type.Object(
  {
    w9: Type.Optional(FormW9Schema),
    w8Ben: Type.Optional(FormW8BENSchema),
    crs: Type.Optional(FormCRSSchema),
    w8BenE: Type.Optional(FormW8BENESchema),
  },
  { ref: 'IndividualTaxInformation' },
)

export type IndividualTaxInformation = Static<typeof IndividualTaxInformationSchema>

export const IndividualApplicantSchema = Type.Object(
  {
    accountHolderDetails: Type.Optional(Type.Array(AssociatedIndividualSchema)),
    associatedIndividual: Type.Optional(AssociatedIndividualSchema),
    financialInformation: Type.Optional(Type.Array(FinancialInformationSchema)),
    regulatoryInformation: Type.Optional(Type.Array(RegulatoryInformationSchema)),
    regulatedMemberships: Type.Optional(Type.Array(RegulatedMembershipSchema)),
    accreditedInvestorInformation: Type.Optional(AccreditedInvestorInformationSchema),
    taxInformation: Type.Optional(IndividualTaxInformationSchema),
    withholdingStatement: Type.Optional(WithholdingStatementTypeSchema),
  },
  { ref: 'IndividualApplicant' },
)

export type IndividualApplicant = Static<typeof IndividualApplicantSchema>

export const JointApplicantSchema = Type.Object(
  {
    firstHolderDetails: Type.Optional(Type.Array(AssociatedIndividualSchema)),
    secondHolderDetails: Type.Optional(Type.Array(AssociatedIndividualSchema)),
    financialInformation: Type.Optional(Type.Array(FinancialInformationSchema)),
    regulatoryInformation: Type.Optional(Type.Array(RegulatoryInformationSchema)),
    regulatedMemberships: Type.Optional(Type.Array(RegulatedMembershipSchema)),
    accreditedInvestorInformation: Type.Optional(AccreditedInvestorInformationSchema),
    taxInformation: Type.Optional(IndividualTaxInformationSchema),
    withholdingStatement: Type.Optional(WithholdingStatementTypeSchema),
    type: Type.Optional(
      Type.Union([
        Type.Literal('community'),
        Type.Literal('joint_tenants'),
        Type.Literal('tenants_common'),
        Type.Literal('tbe'),
        Type.Literal('au_joint_account'),
      ]),
    ),
  },
  { ref: 'JointApplicant' },
)

export type JointApplicant = Static<typeof JointApplicantSchema>

export const TrusteeIndividualSchema = Type.Object(
  {
    name: Type.Optional(IndividualNameSchema),
    nativeName: Type.Optional(IndividualNameSchema),
    birthName: Type.Optional(IndividualNameSchema),
    motherMaidenName: Type.Optional(IndividualNameSchema),
    dateOfBirth: Type.Optional(
      Type.String({
        description:
          'Date of birth of the applicant. The applicant must be 18 years or older to open an account. <br><ul><li>If the YYY-MM-DD < 18 years error will be triggered and the account will not be created.</li><li>If YYYY-MM-DD < 21 the applicant is restricted to opening a CASH account only.</li><li>UGMA and UTMA accounts are available for minors 18 years of age or younger. An individual or entity who manages an account for a minor until that minor reaches a specific age. Available to US residents only.</li><li>This application must be opened using the front-end application which is available within the IBKR Portal.</li><li>Assets held in a single account managed by a single Custodian user.</li><li>Error will be thrown if dateOfBirth is any value other than YYYY-MM-DD.</li></ul>',
        examples: ['1990-08-14'],
      }),
    ),
    countryOfBirth: Type.Optional(Type.String()),
    cityOfBirth: Type.Optional(Type.String()),
    gender: Type.Optional(
      Type.Union([
        Type.Literal('M'),
        Type.Literal('F'),
        Type.Literal('Male'),
        Type.Literal('Female'),
      ]),
    ),
    maritalStatus: Type.Optional(
      Type.Union([
        Type.Literal('S'),
        Type.Literal('M'),
        Type.Literal('W'),
        Type.Literal('D'),
        Type.Literal('C'),
      ]),
    ),
    numDependents: Type.Optional(Type.Integer()),
    residenceAddress: Type.Optional(ResidenceAddressSchema),
    mailingAddress: Type.Optional(AddressSchema),
    phones: Type.Optional(Type.Array(PhoneInfoSchema)),
    email: Type.Optional(Type.String()),
    identification: Type.Optional(IdentificationSchema),
    employmentType: Type.Optional(Type.String()),
    employmentDetails: Type.Optional(EmploymentDetailsSchema),
    employeeTitle: Type.Optional(Type.String()),
    taxResidencies: Type.Optional(Type.Array(TaxResidencySchema)),
    w9: Type.Optional(FormW9Schema),
    w8Ben: Type.Optional(FormW8BENSchema),
    crs: Type.Optional(FormCRSSchema),
    prohibitedCountryQuestionnaire: Type.Optional(ProhibitedCountryQuestionnaireListSchema),
    id: Type.Optional(Type.String()),
    externalId: Type.Optional(Type.String()),
    userId: Type.Optional(Type.String()),
    sameMailAddress: Type.Optional(Type.Boolean()),
    authorizedToSignOnBehalfOfOwner: Type.Optional(Type.Boolean()),
    authorizedTrader: Type.Optional(Type.Boolean()),
    usTaxResident: Type.Optional(Type.Boolean()),
    translated: Type.Optional(Type.Boolean()),
    primaryTrustee: Type.Optional(Type.Boolean()),
    nfaRegistered: Type.Optional(Type.Boolean()),
    nfaRegistrationNumber: Type.Optional(Type.String()),
  },
  { ref: 'TrusteeIndividual' },
)

export type TrusteeIndividual = Static<typeof TrusteeIndividualSchema>

export const TrusteeEntityTypeSchema = Type.Object(
  {
    legalEntity: Type.Optional(LegalEntitySchema),
    employees: Type.Optional(Type.Array(IndividualSchema)),
  },
  { ref: 'TrusteeEntityType' },
)

export type TrusteeEntityType = Static<typeof TrusteeEntityTypeSchema>

export const TrusteesTypeSchema = Type.Object(
  {
    individuals: Type.Optional(Type.Array(TrusteeIndividualSchema)),
    entities: Type.Optional(Type.Array(TrusteeEntityTypeSchema)),
  },
  { ref: 'TrusteesType' },
)

export type TrusteesType = Static<typeof TrusteesTypeSchema>

export const AssociationTypeEntitiesSchema = Type.Object(
  {
    individual: Type.Optional(Type.Array(AssociatedIndividualSchema)),
    legalEntity: Type.Optional(Type.Array(LegalEntitySchema)),
  },
  { ref: 'AssociationTypeEntities' },
)

export type AssociationTypeEntities = Static<typeof AssociationTypeEntitiesSchema>

export const TrustApplicantSchema = Type.Object(
  {
    identification: Type.Optional(Type.Array(TrustIdentificationSchema)),
    financialInformation: Type.Optional(Type.Array(FinancialInformationSchema)),
    regulatoryInformation: Type.Optional(Type.Array(RegulatoryInformationSchema)),
    regulatedMemberships: Type.Optional(Type.Array(RegulatedMembershipSchema)),
    accreditedInvestorInformation: Type.Optional(AccreditedInvestorInformationSchema),
    trustees: Type.Optional(TrusteesTypeSchema),
    beneficiaries: Type.Optional(AssociationTypeEntitiesSchema),
    grantors: Type.Optional(AssociationTypeEntitiesSchema),
    taxResidencies: Type.Optional(Type.Array(TaxResidencySchema)),
    w8BenE: Type.Optional(FormW8BENESchema),
    w8IMY: Type.Optional(FormW8IMYSchema),
    withholdingStatement: Type.Optional(WithholdingStatementTypeSchema),
    thirdPartyManagement: Type.Optional(Type.Boolean()),
    trustType: Type.Optional(
      Type.Union([
        Type.Literal('COMPLEX_TRUST'),
        Type.Literal('SINGLE_TRUST'),
        Type.Literal('GRANTOR_TRUST'),
        Type.Literal('US_TAXABLE_TRUST'),
      ]),
    ),
  },
  { ref: 'TrustApplicant' },
)

export type TrustApplicant = Static<typeof TrustApplicantSchema>

export const CustomerSchema = Type.Object(
  {
    organization: Type.Optional(OrganizationApplicantSchema),
    accountHolder: Type.Optional(IndividualApplicantSchema),
    jointHolders: Type.Optional(JointApplicantSchema),
    trust: Type.Optional(TrustApplicantSchema),
    id: Type.Optional(Type.String()),
    externalId: Type.Optional(Type.String()),
    transferUsMicroCapStock: Type.Optional(Type.Boolean()),
    type: Type.Optional(
      Type.Union([
        Type.Literal('INDIVIDUAL'),
        Type.Literal('JOINT'),
        Type.Literal('TRUST'),
        Type.Literal('UGMA'),
        Type.Literal('UTMA'),
        Type.Literal('ORG'),
        Type.Literal('IRA'),
      ]),
    ),
    prefix: Type.Optional(Type.String()),
    userName: Type.Optional(Type.String()),
    userNameAlias: Type.Optional(Type.String()),
    userNameSource: Type.Optional(Type.String()),
    email: Type.Optional(Type.String()),
    mdStatusNonPro: Type.Optional(Type.Boolean()),
    preferredPrimaryLanguage: Type.Optional(Type.String()),
    preferredSecondaryLanguage: Type.Optional(Type.String()),
    legalResidenceCountry: Type.Optional(Type.String()),
    taxTreatyCountry: Type.Optional(Type.String()),
    meetAmlStandard: Type.Optional(Type.String()),
    meetsAmlStandard: Type.Optional(Type.String()),
    directTradingAccess: Type.Optional(Type.Boolean()),
    originCountry: Type.Optional(Type.String()),
    terminationAge: Type.Optional(Type.Integer()),
    governingState: Type.Optional(Type.String()),
    optForDebitCard: Type.Optional(Type.Boolean()),
    roboFaClient: Type.Optional(Type.Boolean()),
    independentAccount: Type.Optional(Type.Boolean()),
    paperAccount: Type.Optional(Type.Boolean()),
  },
  { ref: 'Customer' },
)

export type Customer = Static<typeof CustomerSchema>

export const UserPrivilegeSchema = Type.Object(
  {
    externalAccountId: Type.Optional(Type.String()),
    privilege: Type.Optional(
      Type.Union([
        Type.Literal('OWNER'),
        Type.Literal('TRADER'),
        Type.Literal('CUSTOM'),
        Type.Literal('NONE'),
      ]),
    ),
  },
  { ref: 'UserPrivilege' },
)

export type UserPrivilege = Static<typeof UserPrivilegeSchema>

export const UserSchema = Type.Object(
  {
    userPrivileges: Type.Optional(Type.Array(UserPrivilegeSchema)),
    mdServices: Type.Optional(Type.Array(Type.Integer())),
    id: Type.Optional(Type.String()),
    externalUserId: Type.Optional(Type.String()),
    externalIndividualId: Type.Optional(Type.String()),
    encryptedPassword: Type.Optional(Type.String()),
    encryptedKeyName: Type.Optional(Type.String()),
    prefix: Type.Optional(Type.String()),
  },
  { ref: 'User' },
)

export type User = Static<typeof UserSchema>

export const AddAdditionalAccountSchema = Type.Object(
  {
    customer: Type.Optional(CustomerSchema),
    account: Type.Optional(AccountSchema),
    documents: Type.Optional(Type.Array(DocumentSchema)),
    users: Type.Optional(Type.Array(UserSchema)),
    accountId: Type.Optional(Type.String()),
  },
  { ref: 'AddAdditionalAccount' },
)

export type AddAdditionalAccount = Static<typeof AddAdditionalAccountSchema>

export const AllocateVANSchema = Type.Object(
  {
    accountId: Type.Optional(Type.String()),
    currency: Type.Optional(
      Type.Union([
        Type.Literal('USD'),
        Type.Literal('EUR'),
        Type.Literal('GBP'),
        Type.Literal('CAD'),
        Type.Literal('JPY'),
        Type.Literal('HKD'),
        Type.Literal('AUD'),
        Type.Literal('CHF'),
        Type.Literal('MXN'),
        Type.Literal('SEK'),
        Type.Literal('NZD'),
        Type.Literal('HUF'),
        Type.Literal('CZK'),
        Type.Literal('CNH'),
        Type.Literal('DKK'),
        Type.Literal('RUB'),
        Type.Literal('ILS'),
        Type.Literal('NOK'),
        Type.Literal('SGD'),
        Type.Literal('PLN'),
        Type.Literal('ZAR'),
        Type.Literal('AED'),
        Type.Literal('KRW'),
        Type.Literal('SAR'),
        Type.Literal('TRY'),
        Type.Literal('RON'),
        Type.Literal('BGN'),
      ]),
    ),
    countryCode: Type.Optional(Type.String()),
  },
  { ref: 'AllocateVAN' },
)

export type AllocateVAN = Static<typeof AllocateVANSchema>

export const CreateUserSchema = Type.Object(
  {
    accountId: Type.Optional(Type.String()),
    prefix: Type.Optional(Type.String()),
    userName: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    externalId: Type.Optional(Type.String()),
    authorizedTrader: Type.Optional(Type.Boolean()),
  },
  { ref: 'CreateUser' },
)

export type CreateUser = Static<typeof CreateUserSchema>

export const UpdateTaxFormSchema = Type.Object(
  {
    localTaxForms: Type.Optional(Type.Array(LocalTaxFormSchema)),
    w8Ben: Type.Optional(FormW8BENSchema),
    w8BenE: Type.Optional(FormW8BENESchema),
    w9: Type.Optional(FormW9Schema),
    translation: Type.Optional(Type.Boolean()),
    inputLanguage: Type.Optional(
      Type.Union([
        Type.Literal('en'),
        Type.Literal('zh-Hans'),
        Type.Literal('ja'),
        Type.Literal('ru'),
        Type.Literal('fr'),
        Type.Literal('pt'),
        Type.Literal('es'),
        Type.Literal('it'),
        Type.Literal('ar-AE'),
        Type.Literal('de'),
        Type.Literal('he-IL'),
        Type.Literal('hu'),
      ]),
    ),
    accountId: Type.Optional(Type.String()),
    documents: Type.Optional(Type.Array(DocumentSchema)),
    entityId: Type.Optional(Type.String()),
    externalId: Type.Optional(Type.String()),
  },
  { ref: 'UpdateTaxForm' },
)

export type UpdateTaxForm = Static<typeof UpdateTaxFormSchema>

export const AnswerDetailSchema = Type.Object(
  { name: Type.Optional(Type.String()), detail: Type.Optional(Type.String()) },
  { ref: 'AnswerDetail' },
)

export type AnswerDetail = Static<typeof AnswerDetailSchema>

export const AnswerSchema = Type.Object(
  {
    answerDetail: Type.Optional(Type.Array(AnswerDetailSchema)),
    detail: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    questionId: Type.Optional(Type.Integer()),
  },
  { ref: 'Answer' },
)

export type Answer = Static<typeof AnswerSchema>

export const QuestionnaireSchema = Type.Object(
  { answers: Type.Optional(Type.Array(AnswerSchema)), formNumber: Type.Optional(Type.Integer()) },
  { ref: 'Questionnaire' },
)

export type Questionnaire = Static<typeof QuestionnaireSchema>

export const QuestionnairesWithAccountSchema = Type.Object(
  {
    questionnaire: Type.Optional(Type.Array(QuestionnaireSchema)),
    accountId: Type.Optional(Type.String()),
  },
  { ref: 'QuestionnairesWithAccount' },
)

export type QuestionnairesWithAccount = Static<typeof QuestionnairesWithAccountSchema>

export const DetailsSchema = Type.Object(
  { question: Type.Optional(Type.String()), answer: Type.Optional(Type.String()) },
  { ref: 'Details' },
)

export type Details = Static<typeof DetailsSchema>

export const SecurityQuestionsSchema = Type.Object(
  {
    details: Type.Optional(Type.Array(DetailsSchema)),
    referenceUserName: Type.Optional(Type.String()),
    inputLanguage: Type.Optional(
      Type.Union([
        Type.Literal('en'),
        Type.Literal('zh-Hans'),
        Type.Literal('ja'),
        Type.Literal('ru'),
        Type.Literal('fr'),
        Type.Literal('pt'),
        Type.Literal('es'),
        Type.Literal('it'),
        Type.Literal('ar-AE'),
        Type.Literal('de'),
        Type.Literal('he-IL'),
        Type.Literal('hu'),
      ]),
    ),
  },
  { ref: 'SecurityQuestions' },
)

export type SecurityQuestions = Static<typeof SecurityQuestionsSchema>

export const ApplyFeeTemplateSchema = Type.Object(
  { accountId: Type.Optional(Type.String()), templateName: Type.Optional(Type.String()) },
  { ref: 'ApplyFeeTemplate' },
)

export type ApplyFeeTemplate = Static<typeof ApplyFeeTemplateSchema>

export const ServiceSchema = Type.Object(
  {
    value: Type.Optional(Type.Integer()),
    action: Type.Optional(Type.Union([Type.Literal('ADD'), Type.Literal('REMOVE')])),
  },
  { ref: 'Service' },
)

export type Service = Static<typeof ServiceSchema>

export const ManageMarketDataSubscriptionsSchema = Type.Object(
  {
    service: Type.Optional(Type.Array(ServiceSchema)),
    referenceUserName: Type.Optional(Type.String()),
  },
  { ref: 'ManageMarketDataSubscriptions' },
)

export type ManageMarketDataSubscriptions = Static<typeof ManageMarketDataSubscriptionsSchema>

export const TaskSchema = Type.Object(
  { formNumber: Type.Optional(Type.Integer()), status: Type.Optional(Type.Boolean()) },
  { ref: 'Task' },
)

export type Task = Static<typeof TaskSchema>

export const QuizQuestionnairesSchema = Type.Object(
  {
    questionnaire: Type.Optional(Type.Array(QuestionnaireSchema)),
    accountId: Type.Optional(Type.String()),
    task: Type.Optional(Type.Array(TaskSchema)),
  },
  { ref: 'QuizQuestionnaires' },
)

export type QuizQuestionnaires = Static<typeof QuizQuestionnairesSchema>

export const AccountManagementRequestsSchema = Type.Object(
  {
    updateExternalId: Type.Optional(UpdateExternalIdSchema),
    updatePropertyProfile: Type.Optional(UpdatePropertyProfileSchema),
    updateAccountAlias: Type.Optional(UpdateAccountAliasSchema),
    changeBaseCurrency: Type.Optional(ChangeBaseCurrencySchema),
    abandonAccount: Type.Optional(AbandonAccountSchema),
    addNewUser: Type.Optional(AddNewUserSchema),
    addLevFxCapability: Type.Optional(AddLEVFXCapabilitySchema),
    addMiFirData: Type.Optional(AddMiFIRDataSchema),
    addTradingPermissions: Type.Optional(AddTradingPermissionsSchema),
    removeTradingPermissions: Type.Optional(RemoveTradingPermissionsSchema),
    changeMarginType: Type.Optional(ChangeMarginTypeSchema),
    addCLPCapability: Type.Optional(AddCLPCapabilitySchema),
    changeFinancialInformation: Type.Optional(ChangeFinancialInformationSchema),
    resetAbandonedAccount: Type.Optional(ResetAbandonedAccountSchema),
    updateCredentials: Type.Optional(Type.Array(UpdateCredentialsSchema)),
    updateAccountRepresentatives: Type.Optional(UpdateAccountRepresentativesSchema),
    completeLoginMessage: Type.Optional(CompleteLoginMessageSchema),
    reopenAccount: Type.Optional(ReopenAccountSchema),
    enrollInSyep: Type.Optional(EnrollInSYEPSchema),
    leaveSyep: Type.Optional(LeaveSYEPSchema),
    enrollInDrip: Type.Optional(EnrollInDRIPSchema),
    leaveDrip: Type.Optional(LeaveDRIPSchema),
    updateW8Ben: Type.Optional(UpdateW8BENSchema),
    enableAccountInBrokerage: Type.Optional(EnableAccountInBrokerageSchema),
    disableAccountInBrokerage: Type.Optional(DisableAccountInBrokerageSchema),
    linkDuplicateAccount: Type.Optional(LinkDuplicateAccountSchema),
    duplicateAccount: Type.Optional(DuplicateAccountSchema),
    documentSubmission: Type.Optional(DocumentSubmissionSchema),
    processDocuments: Type.Optional(ProcessDocumentsSchema),
    updateBcan: Type.Optional(UpdateBCANSchema),
    prohibitedCountryQuestionnaire: Type.Optional(ProhibitedCountryQuestionnaireSchema),
    updateWithholdingStatement: Type.Optional(UpdateWithholdingStatementSchema),
    accreditedInvestor: Type.Optional(AccreditedInvestorSchema),
    changeAccountHolderDetail: Type.Optional(ChangeAccountHolderDetailSchema),
    updateUserAccessRights: Type.Optional(UpdateUserAccessRightsSchema),
    informationChange: Type.Optional(InformationChangeSchema),
    addAdditionalAccount: Type.Optional(AddAdditionalAccountSchema),
    accountConfiguration: Type.Optional(AccountConfigurationSchema),
    allocateVan: Type.Optional(AllocateVANSchema),
    createUser: Type.Optional(CreateUserSchema),
    updateTaxForm: Type.Optional(UpdateTaxFormSchema),
    questionnaires: Type.Optional(QuestionnairesWithAccountSchema),
    securityQuestions: Type.Optional(SecurityQuestionsSchema),
    applyFeeTemplate: Type.Optional(ApplyFeeTemplateSchema),
    accountClose: Type.Optional(AccountCloseSchema),
    manageMarketDataSubscriptions: Type.Optional(Type.Array(ManageMarketDataSubscriptionsSchema)),
    quizQuestionnaires: Type.Optional(QuizQuestionnairesSchema),
  },
  { ref: 'AccountManagementRequests' },
)

export type AccountManagementRequests = Static<typeof AccountManagementRequestsSchema>

export const AccountManagementRequestsPayloadSchema = Type.Object(
  { accountManagementRequests: Type.Optional(AccountManagementRequestsSchema) },
  { ref: 'AccountManagementRequestsPayload' },
)

export type AccountManagementRequestsPayload = Static<typeof AccountManagementRequestsPayloadSchema>

export const AccountRestrictionsResponseSchema = Type.Object(
  {
    status: Type.String({ description: 'Always `ok` on success.', examples: ['ok'] }),
    accountId: Type.String({ description: 'Echoed from the request.', examples: ['U1000000'] }),
    restrictionIds: Type.Array(
      Type.Integer({ description: 'Restriction IDs for the account. Empty array when none.' }),
      { description: 'Restriction IDs for the account. Empty array when none.' },
    ),
  },
  {
    ref: 'AccountRestrictionsResponse',
    description: 'Response body for GET /external/restridsforacct',
  },
)

export type AccountRestrictionsResponse = Static<typeof AccountRestrictionsResponseSchema>

export const AccountStatusResponseSchema = Type.Object(
  {
    dateOpened: Type.Optional(Type.String({ format: 'date-time' })),
    dateStarted: Type.Optional(Type.String({ format: 'date-time' })),
    dateClosed: Type.Optional(Type.String({ format: 'date-time' })),
    accountId: Type.Optional(Type.String()),
    status: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    masterAccountId: Type.Optional(Type.String()),
    adminAccountId: Type.Optional(Type.String()),
    state: Type.Optional(Type.String()),
    message: Type.Optional(Type.String()),
  },
  { ref: 'AccountStatusResponse' },
)

export type AccountStatusResponse = Static<typeof AccountStatusResponseSchema>

export const AccountStatusBulkResponseSchema = Type.Object(
  {
    accounts: Type.Optional(Type.Array(AccountStatusResponseSchema)),
    offset: Type.Optional(Type.Integer()),
    limit: Type.Optional(Type.Integer()),
    total: Type.Optional(Type.Integer()),
  },
  { ref: 'AccountStatusBulkResponse' },
)

export type AccountStatusBulkResponse = Static<typeof AccountStatusBulkResponseSchema>

export const AccountStatusRequestSchema = Type.Object(
  {
    startDate: Type.String({ format: 'date' }),
    endDate: Type.String({ format: 'date' }),
    offset: Type.Optional(Type.Integer({ minimum: 0 })),
    limit: Type.Optional(Type.Integer({ minimum: 1, maximum: 1000 })),
    status: Type.Optional(
      Type.Union([
        Type.Literal('N'),
        Type.Literal('O'),
        Type.Literal('P'),
        Type.Literal('C'),
        Type.Literal('A'),
        Type.Literal('E'),
        Type.Literal('F'),
        Type.Literal('I'),
        Type.Literal('J'),
        Type.Literal('L'),
        Type.Literal('M'),
        Type.Literal('R'),
        Type.Literal('W'),
        Type.Literal('Q'),
      ]),
    ),
  },
  { ref: 'AccountStatusRequest' },
)

export type AccountStatusRequest = Static<typeof AccountStatusRequestSchema>

export const AchInstructionSchema = Type.Object(
  {
    clientInstructionId: Type.Number({
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      examples: [1012983],
    }),
    bankInstructionCode: Type.Union([Type.Literal('CAACH'), Type.Literal('USACH')], {
      description: 'Code identifying the type of bank instruction.',
      examples: ['USACH'],
    }),
    achType: Type.Union(
      [Type.Literal('DEBIT'), Type.Literal('CREDIT'), Type.Literal('DEBIT_CREDIT')],
      {
        description: 'ACH authorization type (DEBIT, CREDIT, or DEBIT_CREDIT).',
        examples: ['DEBIT_CREDIT'],
      },
    ),
    bankInstructionName: Type.String({
      minLength: 1,
      maxLength: 100,
      description: 'Name identifying the saved bank instruction / destination.',
      examples: ['TestInstr'],
    }),
    currency: Type.String({
      minLength: 1,
      maxLength: 3,
      description: 'ISO 4217 currency code (e.g. "USD").',
      examples: ['USD'],
    }),
    accountId: Type.String({
      minLength: 1,
      maxLength: 32,
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      examples: ['U223454'],
    }),
    clientAccountInfo: Type.Object(
      {
        bankRoutingNumber: Type.String({
          minLength: 1,
          maxLength: 24,
          description: 'Bank routing number.',
          examples: ['202012983'],
        }),
        bankAccountNumber: Type.String({
          minLength: 1,
          maxLength: 32,
          description: 'Bank account number.',
          examples: ['101267576983'],
        }),
        bankName: Type.String({
          minLength: 1,
          maxLength: 100,
          description: 'Name of the bank.',
          examples: ['JPM Chase'],
        }),
        bankAccountTypeCode: Type.Union([Type.Literal('0'), Type.Literal('1'), Type.Literal('2')], {
          description:
            'Type of bank account: 1 = Checking, 2 = Savings. If unspecified, defaults to Checking.',
          examples: [1],
        }),
      },
      {
        minProperties: 4,
        maxProperties: 4,
        description: 'External bank account details for the ACH instruction.',
      },
    ),
  },
  {
    ref: 'AchInstruction',
    minProperties: 7,
    maxProperties: 7,
    description:
      'Request to create an ACH bank instruction linking an external US or Canada bank account.',
  },
)

export type AchInstruction = Static<typeof AchInstructionSchema>

export const AmRequestStatusResponseSchema = Type.Object(
  {
    requestId: Type.Optional(Type.String()),
    requestType: Type.Optional(Type.String()),
    status: Type.Optional(Type.String()),
    message: Type.Optional(Type.String()),
    acctId: Type.Optional(Type.String()),
  },
  { ref: 'AmRequestStatusResponse' },
)

export type AmRequestStatusResponse = Static<typeof AmRequestStatusResponseSchema>

export const AnswerResponseSchema = Type.Object(
  {
    answerId: Type.Optional(Type.Integer()),
    answer: Type.Optional(Type.String()),
    dependentQuestionId: Type.Optional(Type.Integer()),
    dependentAnswerId: Type.Optional(Type.Integer()),
    multiAnswerDetail: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'AnswerResponse' },
)

export type AnswerResponse = Static<typeof AnswerResponseSchema>

export const QuestionnairesSchema = Type.Object(
  { questionnaire: Type.Optional(Type.Array(QuestionnaireSchema)) },
  { ref: 'Questionnaires' },
)

export type Questionnaires = Static<typeof QuestionnairesSchema>

export const ApplicationSchema = Type.Object(
  {
    customer: Type.Optional(CustomerSchema),
    accounts: Type.Optional(Type.Array(AccountSchema)),
    users: Type.Optional(Type.Array(UserSchema)),
    documents: Type.Optional(Type.Array(DocumentSchema)),
    additionalAccounts: Type.Optional(Type.Array(AddAdditionalAccountSchema)),
    masterAccountId: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    inputLanguage: Type.Optional(
      Type.Union([
        Type.Literal('en'),
        Type.Literal('zh-Hans'),
        Type.Literal('ja'),
        Type.Literal('ru'),
        Type.Literal('fr'),
        Type.Literal('pt'),
        Type.Literal('es'),
        Type.Literal('it'),
        Type.Literal('ar-AE'),
        Type.Literal('de'),
        Type.Literal('he-IL'),
        Type.Literal('hu'),
      ]),
    ),
    translation: Type.Optional(Type.Boolean()),
    paperAccount: Type.Optional(Type.Boolean()),
    questionnaires: Type.Optional(QuestionnairesSchema),
  },
  { ref: 'Application' },
)

export type Application = Static<typeof ApplicationSchema>

export const ApplicationPayloadSchema = Type.Object(
  { application: Type.Optional(ApplicationSchema) },
  { ref: 'ApplicationPayload' },
)

export type ApplicationPayload = Static<typeof ApplicationPayloadSchema>

export const ArrayNodeSchema = Type.Object({}, { ref: 'ArrayNode' })

export type ArrayNode = Static<typeof ArrayNodeSchema>

export const OpenBankingInstructionResultDetailsSchema = Type.Object(
  {
    bankInstructionName: Type.Optional(Type.String({ examples: ['Starling(1111)'] })),
    type: Type.Optional(Type.String({ examples: ['DEBIT'] })),
    currency: Type.Optional(Type.String({ examples: ['EUR'] })),
    bankRoutingNumber: Type.Optional(Type.String({ examples: ['MONGBFDFXXX'] })),
    bankAccountNumber: Type.Optional(Type.String({ examples: ['*****1111'] })),
    serviceProvider: Type.Optional(Type.Literal('PLAID', { examples: ['PLAID'] })),
    providerResponse: Type.Optional(
      Type.Object(
        {
          hostedlinkUrl: Type.Optional(
            Type.String({
              examples: ['https://secure.plaid.com/hl/ls90p1o43o92oo9263nprro41nqq1r03ss'],
            }),
          ),
          linkToken: Type.Optional(
            Type.String({ examples: ['link-sandbox-45c6b98b-47bb-4718-acee-b96add6e58ff'] }),
          ),
        },
        {
          description:
            'Provider-specific data. For PLAID, populated with hostedlinkUrl/linkToken only while account linkage is pending; absent once the account is linked.',
        },
      ),
    ),
  },
  { ref: 'OpenBankingInstructionResultDetails' },
)

export type OpenBankingInstructionResultDetails = Static<
  typeof OpenBankingInstructionResultDetailsSchema
>

export const WithdrawalInstructionResultDetailsSchema = Type.Object(
  {
    bankInstructionName: Type.Optional(Type.String({ examples: ['Starling - LVP'] })),
    type: Type.Optional(Type.String({ examples: ['CREDIT'] })),
    currency: Type.Optional(Type.String({ examples: ['GBP'] })),
    bankRoutingNumber: Type.Optional(Type.String({ examples: ['MONZGB2LXXX'] })),
    bankAccountNumber: Type.Optional(Type.String({ examples: ['*****1111'] })),
  },
  { ref: 'WithdrawalInstructionResultDetails' },
)

export type WithdrawalInstructionResultDetails = Static<
  typeof WithdrawalInstructionResultDetailsSchema
>

export const DepositDetailsSchema = Type.Object(
  {
    amount: Type.Optional(Type.Number({ examples: [100] })),
    currency: Type.Optional(Type.String({ examples: ['USD'] })),
    whenAvailable: Type.Optional(Type.String({ format: 'date' })),
    openBanking: Type.Optional(
      Type.Object(
        {
          serviceProvider: Type.Optional(Type.Literal('PLAID', { examples: ['PLAID'] })),
          providerResponse: Type.Optional(
            Type.Object(
              {
                paymentId: Type.Optional(
                  Type.String({
                    examples: ['payment-sandbox-3c4c4c1c-9c1a-4d4d-8c1a-9c1a4d4d8c1a'],
                  }),
                ),
                hostedlinkUrl: Type.Optional(
                  Type.String({
                    examples: ['https://secure.plaid.com/hl/ls90p1o43o92oo9263nprro41nqq1r03ss'],
                  }),
                ),
                linkToken: Type.Optional(
                  Type.String({ examples: ['link-sandbox-45c6b98b-47bb-4718-acee-b96add6e58ff'] }),
                ),
              },
              {
                description:
                  'Provider-specific data returned once the Plaid payment has been initiated.',
              },
            ),
          ),
        },
        { description: 'Present only when bankInstructionMethod is OPEN_BANKING.' },
      ),
    ),
  },
  { ref: 'DepositDetails' },
)

export type DepositDetails = Static<typeof DepositDetailsSchema>

export const InstructionResultSchema = Type.Object(
  {
    clientInstructionId: Type.Number({
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      examples: [1012983],
    }),
    instructionType: Type.Union(
      [
        Type.Literal('ACH_INSTRUCTION'),
        Type.Literal('CANCEL_INSTRUCTION'),
        Type.Literal('COMPLEX_ASSET_TRANSFER'),
        Type.Literal('DELETE_BANK_INSTRUCTION'),
        Type.Literal('DEPOSIT'),
        Type.Literal('DWAC'),
        Type.Literal('EXTERNAL_POSITION_TRANSFER'),
        Type.Literal('FOP'),
        Type.Literal('QUERY_RECENT_INSTRUCTIONS'),
        Type.Literal('QUERY_WITHDRAWABLE_FUNDS'),
        Type.Literal('INTERNAL_POSITION_TRANSFER'),
        Type.Literal('INTERNAL_CASH_TRANSFER'),
        Type.Literal('MICRO_AMOUNT'),
        Type.Literal('OPEN_BANKING_INSTRUCTION'),
        Type.Literal('PREDEFINED_DESTINATION_INSTRUCTION'),
        Type.Literal('TRADITIONAL_BANK_INSTRUCTION_VERIFICATION'),
        Type.Literal('WITHDRAWAL'),
        Type.Literal('WITHDRAWAL_INSTRUCTION'),
        Type.Literal('QUERY_IRA_CONTRIBUTIONS'),
        Type.Literal('EDDA_INSTRUCTION'),
        Type.Literal('QUERY_RECENT_RECURRING_EVENTS'),
        Type.Literal('QUERY_RECURRING_INSTRUCTIONS'),
        Type.Literal('QUERY_ACCOUNT_BALANCES'),
        Type.Literal('QUERY_BANK_INSTRUCTION'),
        Type.Literal('QUERY_WITHDRAWABLE_CASH_EQUITY'),
        Type.Literal('ISA_TRANSFER'),
      ],
      { description: 'Type of the instruction.', examples: ['INTERNAL_CASH_TRANSFER'] },
    ),
    instructionStatus: Type.Union(
      [
        Type.Literal('PENDING'),
        Type.Literal('PROCESSED'),
        Type.Literal('REJECTED'),
        Type.Literal('PENDING_VERIFICATION'),
      ],
      { description: 'Processing state of the instruction.', examples: ['PENDING'] },
    ),
    instructionId: Type.Number({
      description: 'Funds and Banking identifier of the instruction.',
      examples: [45123654],
    }),
    ibReferenceId: Type.Optional(
      Type.Number({
        description: 'Interactive Brokers global identifier of the request.',
        examples: [23456745],
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'Human-readable note about the result (e.g. polling guidance).',
        examples: ['Please poll for status after 10 minutes'],
      }),
    ),
    processedTimestamp: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp at which the instruction was processed.',
      }),
    ),
    details: Type.Optional(
      Type.Union(
        [OpenBankingInstructionResultDetailsSchema, WithdrawalInstructionResultDetailsSchema],
        {
          description:
            'Present only for OPEN_BANKING_INSTRUCTION and WITHDRAWAL_INSTRUCTION instruction types.',
        },
      ),
    ),
    depositDetails: Type.Optional(DepositDetailsSchema),
  },
  { ref: 'InstructionResult', description: 'Result of a submitted instruction.' },
)

export type InstructionResult = Static<typeof InstructionResultSchema>

export const InstructionResponseSchema = Type.Object(
  {
    status: Type.Number({ description: 'HTTP status code for the request.', examples: [202] }),
    instructionSetId: Type.Number({
      description: 'Identifier of the instruction set grouping the submitted instructions.',
      examples: [-1988905739],
    }),
    instructionResult: Type.Optional(InstructionResultSchema),
  },
  { ref: 'InstructionResponse', description: 'Response acknowledging a submitted instruction.' },
)

export type InstructionResponse = Static<typeof InstructionResponseSchema>

export const AsynchronousInstructionResponseSchema = InstructionResponseSchema

export type AsynchronousInstructionResponse = Static<typeof AsynchronousInstructionResponseSchema>

export const AsynchronousInstructionSetResponseSchema = Type.Object(
  {
    status: Type.Integer({ description: 'HTTP status code for the request.', examples: [202] }),
    instructionSetId: Type.Number({
      description: 'Identifier of the instruction set grouping the submitted instructions.',
      examples: [-1988905739],
    }),
    instructionResults: Type.Optional(
      Type.Array(
        Type.Object({
          status: Type.Integer({ description: 'Processing status.', examples: [202] }),
          instructionSetId: Type.Number({
            description: 'Identifier of the instruction set grouping the submitted instructions.',
            examples: [9094],
          }),
          instructionResult: InstructionResultSchema,
        }),
        { description: 'Per-instruction results for the bulk request.' },
      ),
    ),
  },
  {
    ref: 'AsynchronousInstructionSetResponse',
    description: 'Response acknowledging an asynchronously processed set of instructions.',
  },
)

export type AsynchronousInstructionSetResponse = Static<
  typeof AsynchronousInstructionSetResponseSchema
>

export const Au10TixDetailResponseSchema = Type.Object(
  {
    startDate: Type.Optional(Type.String({ format: 'date-time' })),
    expiryDate: Type.Optional(Type.String({ format: 'date-time' })),
    error: Type.Optional(ErrorResponseSchema),
    hasError: Type.Optional(Type.Boolean()),
    errorDescription: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
    externalId: Type.Optional(Type.String()),
    entityId: Type.Optional(Type.Integer()),
    state: Type.Optional(Type.String()),
  },
  { ref: 'Au10TixDetailResponse' },
)

export type Au10TixDetailResponse = Static<typeof Au10TixDetailResponseSchema>

export const AvailableStatementDatesDataSchema = Type.Object(
  {
    dataType: Type.Optional(Type.String({ examples: ['String'] })),
    value: Type.Optional(
      Type.Object({
        daily: Type.Optional(
          Type.Object({
            startDate: Type.Optional(Type.String({ description: 'daily report start date' })),
            endDate: Type.Optional(Type.String({ description: 'daily report end date' })),
          }),
        ),
        monthly: Type.Optional(
          Type.Array(Type.String(), { description: 'monthly available reports' }),
        ),
        annual: Type.Optional(
          Type.Array(Type.String(), { description: 'annual available reports' }),
        ),
      }),
    ),
  },
  { ref: 'AvailableStatementDatesData' },
)

export type AvailableStatementDatesData = Static<typeof AvailableStatementDatesDataSchema>

export const TaxFormTypeSchema = Type.Object(
  {
    isForm: Type.Optional(Type.Boolean()),
    taxFormName: Type.Optional(Type.String({ examples: ['1099'] })),
    formats: Type.Optional(
      Type.Array(Type.String({ examples: ['PDF'] }), { description: 'available tax form formats' }),
    ),
  },
  { ref: 'TaxFormType' },
)

export type TaxFormType = Static<typeof TaxFormTypeSchema>

export const AvailableTaxFormsDataSchema = Type.Object(
  {
    dataType: Type.Optional(Type.String({ examples: ['String'] })),
    value: Type.Optional(
      Type.Object({
        forms: Type.Optional(Type.Array(TaxFormTypeSchema, { description: 'available tax forms' })),
      }),
    ),
  },
  { ref: 'AvailableTaxFormsData' },
)

export type AvailableTaxFormsData = Static<typeof AvailableTaxFormsDataSchema>

export const BulkMultiStatusResponseSchema = Type.Object(
  {
    status: Type.Integer({
      description: 'HTTP status code for the bulk request.',
      examples: [207],
    }),
    instructionSetId: Type.Number({
      description: 'Identifier of the instruction set grouping the submitted instructions.',
      examples: [-1988905739],
    }),
    instructionResults: Type.Optional(
      Type.Array(Type.Any(), { description: 'Per-instruction results for the bulk request.' }),
    ),
  },
  {
    ref: 'BulkMultiStatusResponse',
    description: 'Multi-status response for a bulk instruction request.',
  },
)

export type BulkMultiStatusResponse = Static<typeof BulkMultiStatusResponseSchema>

export const InstructionErrorResultSchema = InstructionResultSchema

export type InstructionErrorResult = Static<typeof InstructionErrorResultSchema>

export const BusinessRejectResponseSchema = Type.Object(
  {
    type: Type.String({
      description: 'URI reference identifying the problem type.',
      examples: ['/simple'],
    }),
    title: Type.String({
      description: 'Short, human-readable summary of the problem.',
      examples: ['Business Error'],
    }),
    status: Type.Integer({ description: 'HTTP status code (422).', examples: [422] }),
    instructionSetId: Type.Integer({
      description: 'Identifier of the instruction set grouping the submitted instructions.',
      examples: [8389943],
    }),
    instructionResult: Type.Optional(InstructionErrorResultSchema),
  },
  {
    ref: 'BusinessRejectResponse',
    description:
      'Error response returned when an instruction is rejected for a business reason (HTTP 422).',
  },
)

export type BusinessRejectResponse = Static<typeof BusinessRejectResponseSchema>

export const CSVResponseSchema = Type.Object(
  {
    success: Type.Boolean({ description: 'Indicates whether the operation succeeded.' }),
    requestId: Type.Optional(
      Type.Integer({
        description:
          'Echoed from the request. Absent only on early apply failures (inactive body token, missing payload) where the `requestId` has not yet been parsed.',
        examples: [1],
      }),
    ),
    message: Type.Optional(
      Type.Union(
        [
          Type.String({ examples: ['OK'] }),
          Type.Object({}, { description: 'Structured bridge validation error detail.' }),
        ],
        {
          description:
            '`OK` on success. On failure, either a plain string describing the error or a JSON object for structured bridge validation errors.',
        },
      ),
    ),
  },
  {
    ref: 'CSVResponse',
    description: 'Response body for all CSV endpoints. Always returned with HTTP 200.',
  },
)

export type CSVResponse = Static<typeof CSVResponseSchema>

export const CancelInstructionSchema = Type.Object(
  {
    clientInstructionId: Type.Number({
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      examples: [1012983],
    }),
    instructionId: Type.Number({
      description: 'Funds and Banking identifier of the instruction to cancel.',
      examples: [43085477],
    }),
    reason: Type.String({
      minLength: 1,
      maxLength: 256,
      description: 'Free-text reason for the request.',
      examples: ['Testing'],
    }),
  },
  {
    ref: 'CancelInstruction',
    minProperties: 3,
    maxProperties: 3,
    description: 'Request to cancel a previously submitted instruction.',
  },
)

export type CancelInstruction = Static<typeof CancelInstructionSchema>

export const CashAmountV2Schema = Type.Object(
  {
    currency: Type.String({ minLength: 1, maxLength: 16, examples: ['USD'] }),
    amount: Type.Optional(
      Type.Number({
        description:
          'Send as a positive figure. A MARGIN_LOAN is recorded as a negative amount. Omit when transferAll is true, as the whole balance is transferred.',
        examples: [1500],
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('BALANCE'), Type.Literal('MARGIN_LOAN')], {
        description: 'Mandatory for ACATS and ATON, optional for other transfer methods.',
        examples: ['BALANCE'],
      }),
    ),
    transferAll: Type.Optional(
      Type.Boolean({
        description: 'Transfer the whole balance in this currency. Optional, defaults to false.',
      }),
    ),
  },
  { ref: 'CashAmountV2', minProperties: 1, maxProperties: 4 },
)

export type CashAmountV2 = Static<typeof CashAmountV2Schema>

export const TradingInstrumentRefSchema = Type.Union(
  [
    Type.Object({
      conid: Type.Number({
        description: 'Interactive Brokers contract identifier of the instrument.',
        examples: [459200101],
      }),
    }),
    Type.Object({
      tradingInstrumentDescription: Type.Object(
        {
          securityIdType: Type.Union(
            [Type.Literal('CUSIP'), Type.Literal('ISIN'), Type.Literal('CASH')],
            {
              description: 'Type of the security identifier (CUSIP, ISIN, or CASH).',
              examples: ['ISIN'],
            },
          ),
          securityId: Type.String({
            description: 'Security identifier value.',
            examples: ['459200101'],
          }),
          assetType: Type.Union(
            [
              Type.Literal('STK'),
              Type.Literal('CASH'),
              Type.Literal('UNKNOWN'),
              Type.Literal('BILL'),
              Type.Literal('BOND'),
              Type.Literal('FUND'),
              Type.Literal('OPT'),
              Type.Literal('WAR'),
            ],
            { description: 'Asset class of the instrument.', examples: ['STK'] },
          ),
        },
        {
          maxProperties: 3,
          description:
            'Instrument identified by security id and asset type (used when no contract id is supplied).',
        },
      ),
    }),
  ],
  {
    ref: 'TradingInstrumentRef',
    description: 'Identifies a security by contract id or by security id and asset type.',
  },
)

export type TradingInstrumentRef = Static<typeof TradingInstrumentRefSchema>

export const ContraBrokerInfoRefSchema = Type.Object(
  {
    accountType: Type.String({
      minLength: 1,
      maxLength: 32,
      description: 'Type of the contra broker account. One of: INDIVIDUAL, ORG, POOL, COMPANY.',
      examples: ['ORG'],
    }),
    brokerName: Type.String({
      minLength: 1,
      maxLength: 128,
      description:
        'Name of the external broker; must exactly match a value from the GET participating brokers API.',
      examples: ['JP MORGAN'],
    }),
    depositoryId: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 64,
        description: 'Depository / DTC identifier of the contra broker.',
        examples: ['1234'],
      }),
    ),
    brokerAccountId: Type.String({
      minLength: 1,
      maxLength: 64,
      description: 'Account identifier held at the contra broker.',
      examples: ['as3456567678578N'],
    }),
    country: Type.String({
      minLength: 1,
      maxLength: 64,
      description: 'Country of the contra broker.',
      examples: ['United States'],
    }),
    contactName: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 64,
        description: 'Name of the contra broker contact.',
        examples: ['as'],
      }),
    ),
    contactEmail: Type.String({
      minLength: 1,
      maxLength: 64,
      description: 'Email address of the contra broker contact.',
      examples: ['a@gmail.com'],
    }),
    contactPhone: Type.String({
      minLength: 1,
      maxLength: 16,
      description: 'Phone number of the contra broker contact.',
      examples: ['2039126155'],
    }),
    accountTitle: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 128,
        description: 'Title of the account.',
        examples: ['Equatex U.S. Inc. For the Benefit of the Plan Participants of UBS AG'],
      }),
    ),
  },
  {
    ref: 'ContraBrokerInfoRef',
    minProperties: 6,
    maxProperties: 9,
    description: 'Details of the contra (external) broker for the transfer.',
  },
)

export type ContraBrokerInfoRef = Static<typeof ContraBrokerInfoRefSchema>

export const NonDisclosedDetailRefSchema = Type.Object(
  {
    tradeDate: Type.String({
      description: 'Trade date of the transfer.',
      examples: ['2023-07-08'],
    }),
    settleDate: Type.String({
      description: 'Settlement date of the transfer.',
      examples: ['2023-07-18'],
    }),
    psetBic: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 64,
        description: 'Place-of-settlement BIC/SWIFT code.',
        examples: ['DTCYUS33XXX'],
      }),
    ),
    reagDeagBic: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 64,
        description: 'Receiving/delivering agent BIC/SWIFT code.',
        examples: ['CH100164'],
      }),
    ),
    buyerSellBic: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 64,
        description: 'Buyer/seller BIC/SWIFT code.',
        examples: ['320043'],
      }),
    ),
    memberAccountId: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 64,
        description: 'Member account identifier at the settlement location.',
        examples: ['123456'],
      }),
    ),
    safeKeepingAccountId: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 64,
        description: 'Safekeeping account identifier at the settlement location.',
        examples: ['123456'],
      }),
    ),
  },
  {
    ref: 'NonDisclosedDetailRef',
    minProperties: 2,
    maxProperties: 8,
    description: 'Non-disclosed settlement details for the transfer.',
  },
)

export type NonDisclosedDetailRef = Static<typeof NonDisclosedDetailRefSchema>

export const ComplexAssetTransferInstructionSchema = Type.Object(
  {
    clientInstructionId: Type.Number({
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      examples: [1012983],
    }),
    direction: Type.Union([Type.Literal('IN'), Type.Literal('OUT')], {
      description: 'Direction of the transfer (IN or OUT).',
      examples: ['IN'],
    }),
    accountId: Type.String({
      minLength: 1,
      maxLength: 32,
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      examples: ['U46377'],
    }),
    accountIdAtCurrentBroker: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 64,
        description: "Client's account identifier at the current (contra) broker.",
        examples: ['7NXXXX0'],
      }),
    ),
    quantity: Type.Number({ description: 'Quantity of the instrument.', examples: [1000] }),
    tradingInstrument: TradingInstrumentRefSchema,
    contraBrokerInfo: ContraBrokerInfoRefSchema,
    nonDisclosedDetail: Type.Optional(NonDisclosedDetailRefSchema),
  },
  {
    ref: 'ComplexAssetTransferInstruction',
    minProperties: 6,
    maxProperties: 8,
    description:
      'Request to transfer positions to or from a contra broker (Basic FOP / complex asset transfer, v2). Basic FOP (Free of Payment) transfers assets from financial institutions generally outside the US (equities, fixed income, structured products, options); IBKR coordinates settlement instructions with the institution.',
  },
)

export type ComplexAssetTransferInstruction = Static<typeof ComplexAssetTransferInstructionSchema>

export const TradingInstrumentV2Schema = Type.Union(
  [
    Type.Object({
      conid: Type.Number({
        description: 'Interactive Brokers contract identifier of the instrument.',
        examples: [459200101],
      }),
    }),
    Type.Object({
      tradingInstrumentDescription: Type.Object(
        {
          securityIdType: Type.Union(
            [Type.Literal('CUSIP'), Type.Literal('ISIN'), Type.Literal('CASH')],
            {
              description: 'Type of the security identifier (CUSIP, ISIN, or CASH).',
              examples: ['ISIN'],
            },
          ),
          securityId: Type.String({
            description: 'Security identifier value.',
            examples: ['459200101'],
          }),
          assetType: Type.Union(
            [
              Type.Literal('STK'),
              Type.Literal('CASH'),
              Type.Literal('UNKNOWN'),
              Type.Literal('BILL'),
              Type.Literal('BOND'),
              Type.Literal('FUND'),
              Type.Literal('OPT'),
              Type.Literal('WAR'),
            ],
            { description: 'Asset class of the instrument.', examples: ['STK'] },
          ),
        },
        {
          maxProperties: 3,
          description:
            'Instrument identified by security id and asset type (used when no contract id is supplied).',
        },
      ),
    }),
  ],
  {
    ref: 'TradingInstrumentV2',
    description: 'Identifies a security by contract id or by security id and asset type (v2).',
  },
)

export type TradingInstrumentV2 = Static<typeof TradingInstrumentV2Schema>

export const ComplexAssetTransferInstructionV2Schema = Type.Object(
  {
    clientInstructionId: Type.Number({
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      examples: [1012983],
    }),
    direction: Type.Union([Type.Literal('IN'), Type.Literal('OUT')], {
      description: 'Direction of the transfer (IN or OUT).',
      examples: ['IN'],
    }),
    accountId: Type.String({
      minLength: 1,
      maxLength: 32,
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      examples: ['U46377'],
    }),
    accountIdAtCurrentBroker: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 64,
        description: "Client's account identifier at the current (contra) broker.",
        examples: ['7NXXXX0'],
      }),
    ),
    currency: Type.String({
      minLength: 1,
      maxLength: 3,
      description: 'ISO 4217 currency code (e.g. "USD").',
      examples: ['USD'],
    }),
    positions: Type.Array(TradingInstrumentV2Schema, {
      description: 'Positions to be transferred.',
    }),
    contraBrokerInfo: ContraBrokerInfoRefSchema,
    nonDisclosedDetail: Type.Optional(NonDisclosedDetailRefSchema),
  },
  {
    ref: 'ComplexAssetTransferInstructionV2',
    minProperties: 5,
    maxProperties: 8,
    description:
      'Request to transfer positions to or from a contra broker (Basic FOP / complex asset transfer, v2). Basic FOP (Free of Payment) transfers assets from financial institutions generally outside the US (equities, fixed income, structured products, options); IBKR coordinates settlement instructions with the institution.',
  },
)

export type ComplexAssetTransferInstructionV2 = Static<
  typeof ComplexAssetTransferInstructionV2Schema
>

export const CountrySchema = Type.Object(
  {
    country: Type.Optional(Type.String()),
    fee: Type.Optional(Type.Number()),
    currency: Type.Optional(Type.String()),
    countryCode: Type.Optional(Type.String()),
    disabled: Type.Optional(Type.Boolean()),
  },
  { ref: 'Country' },
)

export type Country = Static<typeof CountrySchema>

export const CreateBrowserSessionRequestSchema = Type.Object(
  {
    credential: Type.String({ examples: ['ddowney2'] }),
    ip: Type.String({ examples: ['10.10.10.10'] }),
  },
  { ref: 'CreateBrowserSessionRequest' },
)

export type CreateBrowserSessionRequest = Static<typeof CreateBrowserSessionRequestSchema>

export const CreateBrowserSessionResponseSchema = Type.Object(
  {
    active: Type.Optional(Type.Boolean()),
    url: Type.Optional(Type.String({ examples: ['https://www.interactivebrokers.com/sso/...'] })),
    access_token: Type.Unknown(),
  },
  { ref: 'CreateBrowserSessionResponse' },
)

export type CreateBrowserSessionResponse = Static<typeof CreateBrowserSessionResponseSchema>

export const CreateSessionRequestSchema = Type.Object(
  {
    credential: Type.String({ examples: ['ddowney2'] }),
    ip: Type.String({ examples: ['10.10.10.10'] }),
    service: Type.Optional(Type.String()),
    alternativeIps: Type.Optional(
      Type.Array(Type.String({ examples: ['10.10.10.11'] }), {
        examples: [['10.10.10.11', '10.10.10.12']],
      }),
    ),
  },
  { ref: 'CreateSessionRequest' },
)

export type CreateSessionRequest = Static<typeof CreateSessionRequestSchema>

export const CreateSessionResponseSchema = Type.Object(
  {
    active: Type.Optional(Type.Boolean()),
    access_token: Type.String({ examples: ['eyJ0eXAiOiJKV1...'] }),
    token_type: Type.Optional(Type.String({ examples: ['Bearer'] })),
  },
  { ref: 'CreateSessionResponse' },
)

export type CreateSessionResponse = Static<typeof CreateSessionResponseSchema>

export const DeleteBankInstructionSchema = Type.Object(
  {
    clientInstructionId: Type.Number({
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      examples: [1012983],
    }),
    accountId: Type.String({
      minLength: 1,
      maxLength: 32,
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      examples: ['U399192'],
    }),
    bankInstructionName: Type.String({
      minLength: 1,
      maxLength: 150,
      description: 'Name identifying the saved bank instruction / destination.',
      examples: ['Test-instruction'],
    }),
    bankInstructionMethod: Type.Union([Type.Literal('WIRE'), Type.Literal('ACH')], {
      description: 'Funding method / payment rail for the bank instruction.',
      examples: ['WIRE'],
    }),
    currency: Type.String({
      minLength: 1,
      maxLength: 3,
      description: 'ISO 4217 currency code (e.g. "USD").',
      examples: ['USD'],
    }),
  },
  {
    ref: 'DeleteBankInstruction',
    minProperties: 5,
    maxProperties: 5,
    description: 'Request to delete a saved bank instruction.',
  },
)

export type DeleteBankInstruction = Static<typeof DeleteBankInstructionSchema>

export const RecurringInstructionDetailRefSchema = Type.Object(
  {
    instructionName: Type.String({
      minLength: 1,
      maxLength: 64,
      description: 'Name of the recurring instruction.',
      examples: ['Arkansas-Test'],
    }),
    frequency: Type.Union(
      [Type.Literal('MONTHLY'), Type.Literal('QUARTERLY'), Type.Literal('YEARLY')],
      { description: 'Frequency at which the recurring instruction runs.', examples: ['MONTHLY'] },
    ),
    startDate: Type.String({
      description: 'Start date of the recurring schedule.',
      examples: ['2023-10-16'],
    }),
    endDate: Type.Optional(
      Type.String({ description: 'End date of the recurring schedule.', examples: ['2023-10-16'] }),
    ),
  },
  {
    ref: 'RecurringInstructionDetailRef',
    minProperties: 3,
    maxProperties: 4,
    description: 'Recurring schedule configuration for the instruction.',
  },
)

export type RecurringInstructionDetailRef = Static<typeof RecurringInstructionDetailRefSchema>

export const DepositFundsInstructionSchema = Type.Object(
  {
    clientInstructionId: Type.Number({
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      examples: [1012983],
    }),
    accountId: Type.String({
      minLength: 1,
      maxLength: 32,
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      examples: ['U46377'],
    }),
    currency: Type.String({
      minLength: 1,
      maxLength: 3,
      description: 'ISO 4217 currency code (e.g. "USD").',
      examples: ['USD'],
    }),
    amount: Type.Number({
      multipleOf: 0.01,
      description: 'Monetary amount for the transaction.',
      examples: [100],
    }),
    bankInstructionMethod: Type.Union(
      [
        Type.Literal('ACH'),
        Type.Literal('WIRE'),
        Type.Literal('eDDA'),
        Type.Literal('OPEN_BANKING'),
      ],
      {
        description: 'Funding method / payment rail for the bank instruction.',
        examples: ['WIRE'],
      },
    ),
    openBanking: Type.Optional(
      Type.Object(
        {
          serviceProvider: Type.Literal('PLAID', {
            description: 'Open banking service provider.',
            examples: ['PLAID'],
          }),
          plaidOptions: Type.Optional(
            Type.Object(
              {
                completionRedirectUri: Type.Optional(
                  Type.String({
                    minLength: 0,
                    description:
                      "This should be a URI with a custom scheme and this can be any value you'd like, as long as it isn't a reserved one such as http or tel. By convention, it's often one associated with the name of your application.",
                    examples: ['wonderwallet://hosted-link-complete'],
                  }),
                ),
                linkDisplayName: Type.Optional(
                  Type.String({
                    description: 'Client Name displayed on Plaid Link UI',
                    examples: ['WonderWallet'],
                  }),
                ),
                isMobileApp: Type.Optional(
                  Type.Boolean({
                    description: 'Whether the Plaid Link session runs inside a mobile app.',
                  }),
                ),
              },
              { description: 'Plaid-specific options.' },
            ),
          ),
        },
        { description: 'Open banking configuration for the deposit.' },
      ),
    ),
    sendingInstitution: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 128,
        description: 'Name of the institution sending the funds.',
        examples: ['Sending Institution name'],
      }),
    ),
    identifier: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 64,
        description:
          "Represents the remitter's bank account number. This field is mandatory for WIRE deposits with following currencies: ILS, AED, AUD, and INR.",
        examples: ['AC523456'],
      }),
    ),
    specialInstruction: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 128,
        description: 'Free-text special handling instruction.',
        examples: ['U46377'],
      }),
    ),
    bankInstructionName: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 150,
        description: 'Name identifying the saved bank instruction / destination.',
        examples: ['Instruction'],
      }),
    ),
    senderInstitutionName: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 128,
        description: "Name of the sender's institution.",
        examples: ['Senders Institution name'],
      }),
    ),
    iraDepositDetail: Type.Optional(
      Type.Object(
        {
          iraContributionType: Type.Union(
            [
              Type.Literal('ROLLOVER'),
              Type.Literal('LATE_ROLLOVER'),
              Type.Literal('DIRECT_ROLLOVER'),
              Type.Literal('CONTRIBUTION'),
              Type.Literal('SPOUSAL_CONTRIBUTION'),
              Type.Literal('EMPLOYER_SEP_CONTRIBUTION'),
            ],
            { description: 'Type of IRA contribution.', examples: ['ROLLOVER'] },
          ),
          iraTaxYearType: Type.Union([Type.Literal('CURRENT'), Type.Literal('PRIOR')], {
            description: 'Tax year the IRA contribution applies to (CURRENT or PRIOR).',
            examples: ['CURRENT'],
          }),
          fromIraType: Type.Union(
            [
              Type.Literal('NONE'),
              Type.Literal('TRADITIONAL'),
              Type.Literal('ROLLOVER'),
              Type.Literal('ROTH'),
              Type.Literal('SEP'),
              Type.Literal('EDUCATION'),
              Type.Literal('TRADITIONAL_INHERITED'),
              Type.Literal('ROTH_INHERITED'),
              Type.Literal('SEP_INHERITED'),
              Type.Literal('RETIREMENT_SAVING_PLAN'),
              Type.Literal('SPOUSAL_RETIREMENT_SAVING_PLAN'),
              Type.Literal('TAX_FREE_SAVING_ACCOUNT'),
            ],
            { description: 'Source IRA type the funds originate from.', examples: ['TRADITIONAL'] },
          ),
        },
        { description: 'IRA (US Individual Retirement Account) deposit details.' },
      ),
    ),
    recurringInstructionDetail: Type.Optional(RecurringInstructionDetailRefSchema),
  },
  {
    ref: 'DepositFundsInstruction',
    minProperties: 5,
    maxProperties: 13,
    description:
      'Request to deposit funds into an Interactive Brokers account via ACH, Wire, eDDA, or Open Banking.',
  },
)

export type DepositFundsInstruction = Static<typeof DepositFundsInstructionSchema>

export const PollingInstructionResultSchema = Type.Object(
  {
    clientInstructionId: Type.Number({
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      examples: [1012983],
    }),
    instructionType: Type.Union(
      [
        Type.Literal('ACH_INSTRUCTION'),
        Type.Literal('CANCEL_INSTRUCTION'),
        Type.Literal('COMPLEX_ASSET_TRANSFER'),
        Type.Literal('DELETE_BANK_INSTRUCTION'),
        Type.Literal('DEPOSIT'),
        Type.Literal('DWAC'),
        Type.Literal('EXTERNAL_POSITION_TRANSFER'),
        Type.Literal('FOP'),
        Type.Literal('QUERY_RECENT_INSTRUCTIONS'),
        Type.Literal('QUERY_WITHDRAWABLE_FUNDS'),
        Type.Literal('INTERNAL_POSITION_TRANSFER'),
        Type.Literal('INTERNAL_CASH_TRANSFER'),
        Type.Literal('MICRO_AMOUNT'),
        Type.Literal('OPEN_BANKING_INSTRUCTION'),
        Type.Literal('PREDEFINED_DESTINATION_INSTRUCTION'),
        Type.Literal('TRADITIONAL_BANK_INSTRUCTION_VERIFICATION'),
        Type.Literal('WITHDRAWAL'),
        Type.Literal('WITHDRAWAL_INSTRUCTION'),
        Type.Literal('QUERY_IRA_CONTRIBUTIONS'),
        Type.Literal('EDDA_INSTRUCTION'),
        Type.Literal('QUERY_RECENT_RECURRING_EVENTS'),
        Type.Literal('QUERY_RECURRING_INSTRUCTIONS'),
        Type.Literal('QUERY_ACCOUNT_BALANCES'),
        Type.Literal('QUERY_BANK_INSTRUCTION'),
        Type.Literal('QUERY_WITHDRAWABLE_CASH_EQUITY'),
        Type.Literal('ISA_TRANSFER'),
      ],
      { description: 'Type of the instruction.', examples: ['INTERNAL_CASH_TRANSFER'] },
    ),
    instructionStatus: Type.Union(
      [Type.Literal('PENDING'), Type.Literal('REJECTED'), Type.Literal('PROCESSED')],
      { description: 'Processing state of the instruction.', examples: ['PENDING'] },
    ),
    instructionId: Type.Number({
      description: 'Funds and Banking identifier of the instruction.',
      examples: [45123654],
    }),
    ibReferenceId: Type.Optional(
      Type.Number({
        description: 'Interactive Brokers global identifier of the request.',
        examples: [23456745],
      }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'Human-readable note about the result.',
        examples: ['Please poll for status after 10 minutes'],
      }),
    ),
    details: Type.Optional(
      Type.Union(
        [OpenBankingInstructionResultDetailsSchema, WithdrawalInstructionResultDetailsSchema],
        {
          description:
            'Present only for OPEN_BANKING_INSTRUCTION and WITHDRAWAL_INSTRUCTION instruction types.',
        },
      ),
    ),
    depositDetails: Type.Optional(DepositDetailsSchema),
    error: Type.Optional(
      Type.Object(
        {
          errorCode: Type.String({ description: 'Machine-readable error code.' }),
          errorMessage: Type.String({ description: 'Human-readable error message.' }),
        },
        { description: 'Error details returned when the instruction is rejected.' },
      ),
    ),
    processedTimestamp: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Timestamp at which the instruction was processed.',
      }),
    ),
  },
  { ref: 'PollingInstructionResult', description: 'Result of polling a submitted instruction.' },
)

export type PollingInstructionResult = Static<typeof PollingInstructionResultSchema>

export const InstructionPollingResponseSchema = Type.Object(
  {
    status: Type.Number({ description: 'HTTP status code for the request.', examples: [202] }),
    instructionSetId: Type.Number({
      description: 'Identifier of the instruction set grouping the submitted instructions.',
      examples: [-1988905739],
    }),
    instructionResult: Type.Optional(PollingInstructionResultSchema),
  },
  {
    ref: 'InstructionPollingResponse',
    description: 'Polling response for a submitted instruction.',
  },
)

export type InstructionPollingResponse = Static<typeof InstructionPollingResponseSchema>

export const DepositFundsPollingResultSchema = Type.Intersect(
  [
    PollingInstructionResultSchema,
    Type.Object({ depositDetails: Type.Optional(DepositDetailsSchema) }),
  ],
  {
    ref: 'DepositFundsPollingResult',
    description: 'Result of polling a deposit funds instruction.',
  },
)

export type DepositFundsPollingResult = Static<typeof DepositFundsPollingResultSchema>

export const DepositFundsPollingResponseSchema = Type.Intersect(
  [
    InstructionPollingResponseSchema,
    Type.Object({ instructionResult: Type.Optional(DepositFundsPollingResultSchema) }),
  ],
  {
    ref: 'DepositFundsPollingResponse',
    description: 'Polling response for a deposit funds instruction.',
  },
)

export type DepositFundsPollingResponse = Static<typeof DepositFundsPollingResponseSchema>

export const TaxVoucherDTOSchema = Type.Object(
  {
    requestId: Type.Optional(Type.String()),
    custAcctId: Type.Optional(Type.String()),
    corpactionId: Type.Optional(Type.String()),
    requestState: Type.Optional(Type.String()),
    fee: Type.Optional(Type.Number()),
    divAmount: Type.Optional(Type.Number()),
    withHeldAmount: Type.Optional(Type.Number()),
    quantity: Type.Optional(Type.Number()),
    countryCode: Type.Optional(Type.String()),
    year: Type.Optional(Type.Integer()),
    migratedCustAcctId: Type.Optional(Type.String()),
  },
  { ref: 'TaxVoucherDTO' },
)

export type TaxVoucherDTO = Static<typeof TaxVoucherDTOSchema>

export const DividendDTOSchema = Type.Object(
  {
    currency: Type.Optional(Type.String()),
    exDate: Type.Optional(Type.String()),
    payDate: Type.Optional(Type.String()),
    corpactionId: Type.Optional(Type.String()),
    country: Type.Optional(Type.String()),
    isin: Type.Optional(Type.String()),
    securityDesc: Type.Optional(Type.String()),
    symbol: Type.Optional(Type.String()),
    voucher: Type.Optional(TaxVoucherDTOSchema),
  },
  { ref: 'DividendDTO' },
)

export type DividendDTO = Static<typeof DividendDTOSchema>

export const DwacInstructionSchema = Type.Object(
  {
    clientInstructionId: Type.Number({
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      examples: [1012983],
    }),
    direction: Type.Literal('IN', {
      description: 'Direction of the transfer (IN or OUT).',
      examples: ['IN'],
    }),
    accountId: Type.String({
      minLength: 1,
      maxLength: 32,
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      examples: ['U46377'],
    }),
    contraBrokerAccountId: Type.String({
      minLength: 1,
      maxLength: 20,
      description: 'Account identifier at the contra broker.',
      examples: ['12345678A'],
    }),
    contraBrokerTaxId: Type.String({
      minLength: 1,
      maxLength: 25,
      description: 'Tax ID associated with the contra broker.',
      examples: ['123456789'],
    }),
    quantity: Type.Number({ description: 'Quantity of the instrument.', examples: [1000] }),
    tradingInstrument: TradingInstrumentRefSchema,
    accountTitle: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 140,
        description: 'Account title of the receiving account at IBKR.',
        examples: ['Title'],
      }),
    ),
    referenceId: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 20,
        description: 'Client reference identifier for the instruction.',
        examples: ['refId'],
      }),
    ),
  },
  {
    ref: 'DwacInstruction',
    maxProperties: 9,
    description: 'Request to transfer a position via DWAC (Deposit/Withdrawal At Custodian).',
  },
)

export type DwacInstruction = Static<typeof DwacInstructionSchema>

export const DwacInstructionV2Schema = Type.Object(
  {
    clientInstructionId: Type.Number({
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      examples: [1012983],
    }),
    direction: Type.Literal('IN', {
      description: 'Direction of the transfer (IN or OUT).',
      examples: ['IN'],
    }),
    accountId: Type.String({
      minLength: 1,
      maxLength: 32,
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      examples: ['U46377'],
    }),
    contraBrokerAccountId: Type.String({
      minLength: 1,
      maxLength: 20,
      description: 'Account identifier at the contra broker.',
      examples: ['12345678A'],
    }),
    contraBrokerTaxId: Type.String({
      minLength: 1,
      maxLength: 25,
      description: 'Tax ID associated with the contra broker.',
      examples: ['123456789'],
    }),
    currency: Type.String({
      minLength: 1,
      maxLength: 3,
      description: 'ISO 4217 currency code (e.g. "USD").',
      examples: ['USD'],
    }),
    positions: Type.Array(TradingInstrumentV2Schema, {
      description: 'Positions to be transferred.',
    }),
    accountTitle: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 140,
        description: 'Account title of the receiving account at IBKR.',
        examples: ['Title'],
      }),
    ),
    referenceId: Type.Optional(
      Type.String({
        minLength: 0,
        maxLength: 20,
        description: 'Client reference identifier for the instruction.',
        examples: ['refId'],
      }),
    ),
  },
  {
    ref: 'DwacInstructionV2',
    maxProperties: 9,
    description: 'Request to transfer a position via DWAC (Deposit/Withdrawal At Custodian, v2).',
  },
)

export type DwacInstructionV2 = Static<typeof DwacInstructionV2Schema>

export const EchoResponseSchema = Type.Object(
  {
    requestMethod: Type.Union(
      [Type.Literal('GET'), Type.Literal('POST'), Type.Literal('PATCH'), Type.Literal('PUT')],
      { examples: ['GET'] },
    ),
    securityPolicy: Type.Union(
      [Type.Literal('HTTPS'), Type.Literal('SIGNED_JWT'), Type.Literal('ENCRYPTED_JWE')],
      { examples: ['HTTPS'] },
    ),
    queryParameters: Type.Optional(Type.Object({}, { examples: [{}] })),
  },
  { ref: 'EchoResponse' },
)

export type EchoResponse = Static<typeof EchoResponseSchema>

export const EddaInstructionSchema = Type.Object(
  {
    clientInstructionId: Type.Number({
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      examples: [1012983],
    }),
    bankInstructionName: Type.String({
      minLength: 1,
      maxLength: 100,
      description: 'Name identifying the saved bank instruction / destination.',
      examples: ['Instruction Name'],
    }),
    currency: Type.String({
      minLength: 1,
      maxLength: 3,
      description: 'ISO 4217 currency code (e.g. "USD").',
      examples: ['CNH'],
    }),
    accountId: Type.String({
      minLength: 1,
      maxLength: 32,
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      examples: ['U2323232'],
    }),
    bankBranchCode: Type.String({
      minLength: 1,
      maxLength: 3,
      description: 'Bank branch code.',
      examples: ['003'],
    }),
    bankAccountNumber: Type.String({
      minLength: 1,
      maxLength: 32,
      description: 'Bank account number.',
      examples: ['132456'],
    }),
    bankClearingCode: Type.String({
      minLength: 1,
      maxLength: 3,
      description:
        'Bank clearing code; can be found in the participating bank list returned by the GET API.',
      examples: ['003'],
    }),
    debtorIdentificationDocumentType: Type.Union(
      [
        Type.Literal('hkId'),
        Type.Literal('passport'),
        Type.Literal('chinaId'),
        Type.Literal('hkMacaoEntryPermit'),
      ],
      { description: "Type of the debtor's identification document.", examples: ['hkId'] },
    ),
  },
  {
    ref: 'EddaInstruction',
    minProperties: 8,
    maxProperties: 8,
    description:
      'Request to set up an electronic Direct Debit Authorization (eDDA) bank instruction.',
  },
)

export type EddaInstruction = Static<typeof EddaInstructionSchema>

export const EnumerationResponseSchema = Type.Object(
  {
    enumerationsType: Type.Optional(Type.String()),
    formNumber: Type.Optional(Type.String()),
    jsonData: Type.Optional(ArrayNodeSchema),
  },
  { ref: 'EnumerationResponse' },
)

export type EnumerationResponse = Static<typeof EnumerationResponseSchema>

export const EnumerationTypeSchema = Type.Union(
  [
    Type.Literal('exchange-bundles'),
    Type.Literal('business-and-occupation'),
    Type.Literal('employee-track'),
    Type.Literal('fin-info-ranges'),
    Type.Literal('acats'),
    Type.Literal('aton'),
    Type.Literal('market-data'),
    Type.Literal('edd-avt'),
    Type.Literal('prohibited-country'),
    Type.Literal('employee-plans'),
    Type.Literal('questionnaires'),
    Type.Literal('security-questions'),
    Type.Literal('quiz-questions'),
    Type.Literal('wire-instructions'),
    Type.Literal('product-country-bundles'),
    Type.Literal('countries'),
    Type.Literal('states'),
    Type.Literal('identification'),
  ],
  {
    ref: 'EnumerationType',
    description:
      '<ul><li>exchange-bundles - query most up to date list of exchange-bundles for tradingPermissions</li><li>business-and-occupation - list of occupation and employerBusiness for employmentDetails</li><li>employee-track - query most up to date companyId for account. For affiliation details, if company has an existing IBKR Employee Track account</li><li>fin-info-ranges - query most up to date range IDs by currency for annualNetIncome, netWorth, liquidNetWorth</li><li>acats - query most up to date values for brokerId and brokerName. Used if funding via US ACATS extPositionsTransfers</li><li>aton - query most up to date values for brokerId and brokerName. Used if funding via US ACATS extPositionsTransfers</li><li>market-data - query most up to date values for brokerId and brokerName. Used if funding via ATON Canada extPositionsTransfers</li><li>edd-avt - query questions associated with EDD (Enhanced Due Diligence) or AVT (Additional Verification) tasks assigned to an account</li><li>prohibited-country - view list of prohibited countries. Applicants that reside in prohibited country are restricted from opening an account with IBKR. Error will be thrown IF legalResidenceCountry, OR country (included within Residence, mailingAddress and employerAddress, taxResidency node) is a prohibited country</li><li>employee-plans - view EPA that are linked to master account (applicable IF offering SEP IRA accounts)</li><li>questionnaires - obtain list of questionnaires</li><li>security-questions - obtain list of questions supported for IBKR security questions</li><li>quiz-questions - obtain list of questions associated with IBKR knowledge assessment</li><li>wire-instructions - obtain list of wire instructions</li><li>product-country-bundles - obtain list of product country bundles</li><li>countries - obtain list of countries</li><li>states - obtain list of states</li><li>identification - obtain catalog of required ID documents by country (including MiFIR rules). Pass type=mifir and one or more citizenship params to instead obtain the MiFIR-required ID document(s) for the given citizenship(s)</li></ul>',
  },
)

export type EnumerationType = Static<typeof EnumerationTypeSchema>

export const ExternalPositionTransferSchema = Type.Object(
  {
    clientInstructionId: Type.Number({
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      examples: [1012983],
    }),
    type: Type.Literal('FULL', { description: 'Transfer type (FULL).', examples: ['FULL'] }),
    subType: Type.Union([Type.Literal('ACATS'), Type.Literal('ATON')], {
      description: 'Asset transfer protocol (ACATS or ATON).',
      examples: ['ACATS'],
    }),
    brokerId: Type.String({
      minLength: 1,
      maxLength: 20,
      description: 'Identifier of the external broker.',
      examples: ['0226'],
    }),
    brokerName: Type.String({
      minLength: 1,
      maxLength: 256,
      description:
        'Name of the external broker; must exactly match a value from the GET participating brokers API.',
      examples: ['Wall Street Financial Group'],
    }),
    accountAtBroker: Type.String({
      minLength: 1,
      maxLength: 34,
      description: "Client's account number at the external broker.",
      examples: ['SOL12345'],
    }),
    sourceIRAType: Type.Optional(
      Type.Union(
        [
          Type.Literal('RO'),
          Type.Literal('RI'),
          Type.Literal('RT'),
          Type.Literal('SP'),
          Type.Literal('ED'),
          Type.Literal('TH'),
          Type.Literal('RH'),
          Type.Literal('SH'),
        ],
        { description: 'Source IRA type code.', examples: ['RO'] },
      ),
    ),
    accountId: Type.String({
      minLength: 1,
      maxLength: 32,
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      examples: ['U2323232'],
    }),
    signature: Type.String({
      minLength: 1,
      maxLength: 140,
      description:
        'Client signature authorizing the instruction. Expected to input the account title at IBKR.',
      examples: ['John Doe'],
    }),
  },
  {
    ref: 'ExternalPositionTransfer',
    maxProperties: 9,
    description: 'Request to transfer positions from an external broker via ACATS or ATON.',
  },
)

export type ExternalPositionTransfer = Static<typeof ExternalPositionTransferSchema>

export const ExternalPositionTransferV2Schema = Type.Object(
  {
    clientInstructionId: Type.Number({ examples: [1012983] }),
    type: Type.Union([Type.Literal('FULL'), Type.Literal('PARTIAL')], { examples: ['PARTIAL'] }),
    subType: Type.Union([Type.Literal('ACATS'), Type.Literal('ATON')], { examples: ['ACATS'] }),
    brokerId: Type.String({ minLength: 1, maxLength: 20, examples: ['0226'] }),
    brokerName: Type.String({
      minLength: 1,
      maxLength: 256,
      examples: ['Wall Street Financial Group'],
    }),
    accountAtBroker: Type.String({ minLength: 1, maxLength: 34, examples: ['SOL12345'] }),
    sourceIRAType: Type.Optional(
      Type.Union(
        [
          Type.Literal('RO'),
          Type.Literal('RI'),
          Type.Literal('RT'),
          Type.Literal('SP'),
          Type.Literal('ED'),
          Type.Literal('TH'),
          Type.Literal('RH'),
          Type.Literal('SH'),
        ],
        { examples: ['RO'] },
      ),
    ),
    accountId: Type.String({ minLength: 1, maxLength: 32, examples: ['U2323232'] }),
    signature: Type.String({ minLength: 1, maxLength: 140, examples: ['sample signature'] }),
    positions: Type.Array(AcatsPositionV2Schema, { minItems: 1 }),
    cash: Type.Optional(Type.Array(CashAmountV2Schema, { minItems: 1 })),
  },
  { ref: 'ExternalPositionTransferV2', maxProperties: 11 },
)

export type ExternalPositionTransferV2 = Static<typeof ExternalPositionTransferV2Schema>

export const FileDataSchema = Type.Object(
  { data: Type.Optional(Type.Object({})), name: Type.Optional(Type.String()) },
  { ref: 'FileData' },
)

export type FileData = Static<typeof FileDataSchema>

export const FileDetailsResponseSchema = Type.Object(
  {
    accountId: Type.Optional(Type.String()),
    requestFileName: Type.Optional(Type.String()),
    responseFileName: Type.Optional(Type.String()),
  },
  { ref: 'FileDetailsResponse' },
)

export type FileDetailsResponse = Static<typeof FileDetailsResponseSchema>

export const FopInstructionSchema = Type.Object(
  {
    clientInstructionId: Type.Number({
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      examples: [1012983],
    }),
    direction: Type.Union([Type.Literal('IN'), Type.Literal('OUT')], {
      description: 'Direction of the transfer (IN or OUT).',
      examples: ['IN'],
    }),
    accountId: Type.String({
      minLength: 1,
      maxLength: 32,
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      examples: ['U46377'],
    }),
    contraBrokerAccountId: Type.String({
      minLength: 1,
      maxLength: 20,
      description: 'Account identifier at the contra broker.',
      examples: ['12345678A'],
    }),
    contraBrokerDtcCode: Type.String({
      minLength: 1,
      maxLength: 20,
      description: 'DTC participant code of the contra broker.',
      examples: ['534'],
    }),
    quantity: Type.Number({ description: 'Quantity of the instrument.', examples: [1000] }),
    tradingInstrument: TradingInstrumentRefSchema,
  },
  {
    ref: 'FopInstruction',
    maxProperties: 7,
    description: 'Request to transfer a position free of payment (FOP).',
  },
)

export type FopInstruction = Static<typeof FopInstructionSchema>

export const FopInstructionV2Schema = Type.Object(
  {
    clientInstructionId: Type.Number({
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      examples: [1012983],
    }),
    direction: Type.Union([Type.Literal('IN'), Type.Literal('OUT')], {
      description: 'Direction of the transfer (IN or OUT).',
      examples: ['IN'],
    }),
    accountId: Type.String({
      minLength: 1,
      maxLength: 32,
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      examples: ['U46377'],
    }),
    contraBrokerAccountId: Type.String({
      minLength: 1,
      maxLength: 20,
      description: 'Account identifier at the contra broker.',
      examples: ['12345678A'],
    }),
    contraBrokerDtcCode: Type.String({
      minLength: 1,
      maxLength: 20,
      description: 'DTC participant code of the contra broker.',
      examples: ['534'],
    }),
    currency: Type.String({
      minLength: 1,
      maxLength: 3,
      description: 'ISO 4217 currency code (e.g. "USD").',
      examples: ['USD'],
    }),
    positions: Type.Array(TradingInstrumentV2Schema, {
      description: 'Positions to be transferred.',
    }),
  },
  {
    ref: 'FopInstructionV2',
    maxProperties: 7,
    description: 'Request to transfer a position free of payment (FOP, v2).',
  },
)

export type FopInstructionV2 = Static<typeof FopInstructionV2Schema>

export const ForbiddenInstructionResponseSchema = Type.Object(
  {
    type: Type.String({
      description: 'URI reference identifying the problem type.',
      examples: ['/invalid-argument'],
    }),
    title: Type.String({
      description: 'Short, human-readable summary of the problem.',
      examples: ['Bad Request'],
    }),
    status: Type.Integer({ description: 'HTTP status code.', examples: [400] }),
    detail: Type.String({
      description: 'Human-readable explanation of the problem.',
      examples: ["Input is not a JSON Object or doesn't contain all expected fields"],
    }),
    instructionSetId: Type.Integer({
      description: 'Identifier of the instruction set grouping the submitted instructions.',
      examples: [8389943],
    }),
    instructionResult: InstructionErrorResultSchema,
  },
  {
    ref: 'ForbiddenInstructionResponse',
    description: 'Error response returned when the instruction is not permitted.',
  },
)

export type ForbiddenInstructionResponse = Static<typeof ForbiddenInstructionResponseSchema>

export const FormPayloadSchema = Type.Object(
  { mimeType: Type.Optional(Type.String()), data: Type.Optional(Type.String()) },
  { ref: 'FormPayload' },
)

export type FormPayload = Static<typeof FormPayloadSchema>

export const QuestionnaireResponseSchema = Type.Object(
  {
    questionId: Type.Optional(Type.Integer()),
    question: Type.Optional(Type.String()),
    isMandatoryToAnswer: Type.Optional(Type.Boolean()),
    questionType: Type.Optional(Type.String()),
    answers: Type.Optional(Type.Array(AnswerResponseSchema)),
  },
  { ref: 'QuestionnaireResponse' },
)

export type QuestionnaireResponse = Static<typeof QuestionnaireResponseSchema>

export const FormDetailsSchema = Type.Object(
  {
    formNumber: Type.Optional(Type.Integer()),
    sha1Checksum: Type.Optional(Type.String()),
    dateModified: Type.Optional(Type.String({ format: 'date-time' })),
    fileName: Type.Optional(Type.String()),
    language: Type.Optional(Type.String()),
    formName: Type.Optional(Type.String()),
    payload: Type.Optional(FormPayloadSchema),
    apiSupportedTask: Type.Optional(Type.Boolean()),
    type: Type.Optional(Type.String()),
    action: Type.Optional(Type.String()),
    acceptableDocs: Type.Optional(Type.Array(Type.String())),
    questionnaire: Type.Optional(Type.Array(QuestionnaireResponseSchema)),
    error: Type.Optional(ErrorResponseSchema),
    hasError: Type.Optional(Type.Boolean()),
    errorDescription: Type.Optional(Type.String()),
    fileLength: Type.Optional(Type.Integer()),
  },
  { ref: 'FormDetails' },
)

export type FormDetails = Static<typeof FormDetailsSchema>

export const FormFileResponseSchema = Type.Object(
  {
    error: Type.Optional(ErrorResponseSchema),
    hasError: Type.Optional(Type.Boolean()),
    errorDescription: Type.Optional(Type.String()),
    fileData: Type.Optional(FileDataSchema),
    formDetails: Type.Optional(Type.Array(FormDetailsSchema)),
    timestamp: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'FormFileResponse' },
)

export type FormFileResponse = Static<typeof FormFileResponseSchema>

export const GetAvailableStmtDatesResponseSchema = Type.Object(
  { data: Type.Optional(AvailableStatementDatesDataSchema) },
  { ref: 'GetAvailableStmtDatesResponse' },
)

export type GetAvailableStmtDatesResponse = Static<typeof GetAvailableStmtDatesResponseSchema>

export const GetAvailableTaxFormsResponseSchema = Type.Object(
  { data: Type.Optional(AvailableTaxFormsDataSchema) },
  { ref: 'GetAvailableTaxFormsResponse' },
)

export type GetAvailableTaxFormsResponse = Static<typeof GetAvailableTaxFormsResponseSchema>

export const GetAvailableTradeConfirmationDatesResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object({
        dataType: Type.Optional(Type.String({ examples: ['String'] })),
        value: Type.Optional(
          Type.Array(Type.String(), { description: 'available trade confirmation dates' }),
        ),
      }),
    ),
  },
  { ref: 'GetAvailableTradeConfirmationDatesResponse' },
)

export type GetAvailableTradeConfirmationDatesResponse = Static<
  typeof GetAvailableTradeConfirmationDatesResponseSchema
>

export const GetBrokerListResponseSchema = Type.Object(
  {
    instructionType: Type.String({
      description: 'Type of the instruction.',
      examples: ['COMPLEX_ASSET_TRANSFER'],
    }),
    brokers: Type.Array(Type.String({ minLength: 1 }), {
      minItems: 1,
      description: 'List of supported broker names.',
    }),
  },
  { ref: 'GetBrokerListResponse', description: 'List of brokers supported for asset transfers.' },
)

export type GetBrokerListResponse = Static<typeof GetBrokerListResponseSchema>

export const GetParticipatingListResponseSchema = Type.Object(
  {
    type: Type.String({
      description: 'Scheme/instruction type the participating bank list applies to.',
      examples: ['eDDA'],
    }),
    participatingBanks: Type.Array(
      Type.Object({
        institutionName: Type.String({
          description: 'Name of the institution.',
          examples: ['WELAB BANK LIMITED'],
        }),
        clearingCode: Type.String({
          description: 'Clearing code of the institution.',
          examples: ['390'],
        }),
        BIC: Type.String({
          description: 'BIC/SWIFT code of the institution.',
          examples: ['WEDIHKHHXXX'],
        }),
      }),
      { description: 'List of participating banks.' },
    ),
  },
  {
    ref: 'GetParticipatingListResponse',
    description: 'List of banks participating in a scheme (e.g. eDDA).',
  },
)

export type GetParticipatingListResponse = Static<typeof GetParticipatingListResponseSchema>

export const GetStatementsResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object({
        dataType: Type.Optional(
          Type.String({ description: 'the data type of the value after decoding' }),
        ),
        encoding: Type.Optional(Type.String({ description: 'encoding used for the value' })),
        value: Type.Optional(
          Type.String({
            description:
              'Base 64 encoded String of byte[]. Byte[] represents compressed data when gzip is true',
          }),
        ),
        mimeType: Type.Optional(
          Type.String({
            description: 'mimeType of document after decoding and serializing the value',
          }),
        ),
        gzip: Type.Optional(
          Type.Boolean({
            description: 'content encoding flag. Represents whether the response is compressed',
          }),
        ),
        accept: Type.Optional(
          Type.String({ description: 'specify response media types that are acceptable' }),
        ),
      }),
    ),
  },
  { ref: 'GetStatementsResponse' },
)

export type GetStatementsResponse = Static<typeof GetStatementsResponseSchema>

export const InsufficientScopeResponseSchema = Type.Object(
  {
    type: Type.String({ examples: ['/simple'] }),
    title: Type.String({ examples: ['Forbidden'] }),
    status: Type.Integer({ examples: [403] }),
    detail: Type.Optional(
      Type.String({ examples: ['The access token fails to have sufficient scope'] }),
    ),
  },
  { ref: 'InsufficientScopeResponse' },
)

export type InsufficientScopeResponse = Static<typeof InsufficientScopeResponseSchema>

export const InternalCashTransferInstructionSchema = Type.Object(
  {
    clientInstructionId: Type.Number({
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      examples: [1012983],
    }),
    sourceAccountId: Type.String({
      minLength: 1,
      maxLength: 32,
      description: 'Interactive Brokers account the funds are transferred from.',
      examples: ['U46377'],
    }),
    targetAccountId: Type.String({
      minLength: 1,
      maxLength: 32,
      description: 'Interactive Brokers account the funds are transferred to.',
      examples: ['U15667'],
    }),
    amount: Type.Number({
      multipleOf: 0.01,
      description: 'Monetary amount for the transaction.',
      examples: [123],
    }),
    currency: Type.String({
      minLength: 1,
      maxLength: 3,
      description: 'ISO 4217 currency code (e.g. "USD").',
      examples: ['GBP'],
    }),
    clientNote: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 64,
        description: 'Optional free-text note attached to the transfer.',
        examples: ['Note'],
      }),
    ),
    dateTimeToOccur: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Requested date-time to execute the instruction, in ISO 8601 format. Please note currently we consider just the DATE part, time is not considered',
      }),
    ),
  },
  {
    ref: 'InternalCashTransferInstruction',
    minProperties: 5,
    maxProperties: 7,
    description: 'Request to transfer cash between two Interactive Brokers accounts.',
  },
)

export type InternalCashTransferInstruction = Static<typeof InternalCashTransferInstructionSchema>

export const InternalPositionTransferInstructionSchema = Type.Object(
  {
    clientInstructionId: Type.Number({
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      examples: [1012983],
    }),
    sourceAccountId: Type.String({
      minLength: 1,
      description: 'Interactive Brokers account the asset is transferred from.',
      examples: ['U46377'],
    }),
    targetAccountId: Type.String({
      minLength: 1,
      description: 'Interactive Brokers account the asset is transferred to.',
      examples: ['U463756'],
    }),
    transferQuantity: Type.Number({
      description: 'Quantity of the instrument to transfer.',
      examples: [100],
    }),
    tradingInstrument: TradingInstrumentRefSchema,
    transferPrice: Type.Optional(
      Type.Number({
        multipleOf: 1e-9,
        description: 'If transferPrice is provided then tradeDate and settleDate are also required',
        examples: [123],
      }),
    ),
    tradeDate: Type.Optional(
      Type.String({
        description: 'If tradeDate is provided then settleDate is also required',
        examples: ['2025-02-17'],
      }),
    ),
    settleDate: Type.Optional(
      Type.String({
        description: 'If settleDate is provided then tradeDate is also required',
        examples: ['2025-02-25'],
      }),
    ),
  },
  {
    ref: 'InternalPositionTransferInstruction',
    description: 'Request to transfer a position between two Interactive Brokers accounts.',
  },
)

export type InternalPositionTransferInstruction = Static<
  typeof InternalPositionTransferInstructionSchema
>

export const InternalServerErrorResponseSchema = Type.Object(
  {
    type: Type.String({ examples: ['/simple'] }),
    title: Type.String({ examples: ['Internal Server Error'] }),
    status: Type.Integer({ examples: [500] }),
  },
  { ref: 'InternalServerErrorResponse' },
)

export type InternalServerErrorResponse = Static<typeof InternalServerErrorResponseSchema>

export const InvalidAccessTokenResponseSchema = Type.Object(
  {
    type: Type.String({ examples: ['/simple'] }),
    title: Type.String({ examples: ['Unauthorized'] }),
    status: Type.Integer({ examples: [401] }),
    detail: Type.Optional(Type.String({ examples: ['The access token request is invalid'] })),
  },
  { ref: 'InvalidAccessTokenResponse' },
)

export type InvalidAccessTokenResponse = Static<typeof InvalidAccessTokenResponseSchema>

export const InvalidArgumentSchema = Type.Object(
  {
    field: Type.String({ examples: ['accountId'] }),
    description: Type.Optional(Type.String({ examples: ['Missing required parameter'] })),
  },
  { ref: 'InvalidArgument' },
)

export type InvalidArgument = Static<typeof InvalidArgumentSchema>

export const IsaTransferInstructionSchema = Type.Object(
  {
    clientInstructionId: Type.Number({
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      examples: [1012983],
    }),
    accountId: Type.String({
      minLength: 1,
      maxLength: 32,
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      examples: ['U1234567'],
    }),
    providerName: Type.String({
      minLength: 1,
      maxLength: 128,
      description:
        'Name of the current ISA provider; must exactly match a provider name returned by the GET ISA providers API.',
      examples: ['Hargreaves Lansdown'],
    }),
    accountAtProvider: Type.String({
      minLength: 1,
      maxLength: 64,
      description: "Client's account reference at the ISA provider.",
      examples: ['HL-ACC-9999'],
    }),
    totalAmountTransferredInGBP: Type.Number({ minimum: 0, examples: [5000] }),
    authorizationType: Type.Union(
      [
        Type.Any({
          description: 'Authorize IB to sell all your investments and transfers as cash',
        }),
        Type.Any({
          description:
            'Authorize IB to transfer eligible investments, sell ineligible investments and transfers as cash',
        }),
        Type.Any({
          description:
            'Expect IB to further consult with you on ineligible investments. Note that this might add significant delays to the transfer',
        }),
        Type.Any({ description: 'Current ISA contains cash only' }),
      ],
      {
        description: 'How the ISA transfer should be authorized/handled.',
        examples: ['SELL_INV_AND_TRANSFER_AS_CASH'],
      },
    ),
    signature: Type.String({
      minLength: 1,
      maxLength: 128,
      description: 'Client signature authorizing the instruction.',
      examples: ['John Doe'],
    }),
  },
  {
    ref: 'IsaTransferInstruction',
    minProperties: 7,
    maxProperties: 7,
    description: 'Request to transfer a UK ISA to Interactive Brokers from another ISA provider.',
  },
)

export type IsaTransferInstruction = Static<typeof IsaTransferInstructionSchema>

export const ListEntryParamsSchema = Type.Object(
  {
    symbol: Type.Optional(
      Type.String({
        description: 'Instrument identifier. Format depends on entry type.',
        examples: ['ISIN:US0000000000'],
      }),
    ),
    symboldesc: Type.Optional(
      Type.String({
        description: 'Human-readable instrument description.',
        examples: ['Bond, Example Corp - Ultimate Issuer: Example Corp, ISIN: US0000000000'],
      }),
    ),
    val: Type.Optional(
      Type.String({ description: 'Internal entity identifier.', examples: ['e0000001'] }),
    ),
  },
  {
    ref: 'ListEntryParams',
    additionalProperties: Type.String(),
    description:
      'Instrument identifier parameters. Keys depend on entry type: ISSUER/CONID entries use `symbol`, `symboldesc`, `val`; INDUSTRY entries use `indgroup`; other types may use different keys.',
  },
)

export type ListEntryParams = Static<typeof ListEntryParamsSchema>

export const ListEntrySchema = Type.Object(
  {
    id: Type.Optional(Type.Integer({ description: 'Entry ID.', examples: [300001] })),
    type: Type.Optional(
      Type.String({
        description: 'Example values: ISSUER, CONID, SYMBOL, INDUSTRY.',
        examples: ['ISSUER'],
      }),
    ),
    createdAt: Type.Optional(
      Type.Integer({
        description: 'Creation timestamp in epoch milliseconds.',
        examples: [-807049216],
      }),
    ),
    params: Type.Optional(ListEntryParamsSchema),
  },
  { ref: 'ListEntry', description: 'A single instrument entry in a list.' },
)

export type ListEntry = Static<typeof ListEntrySchema>

export const ListDetailsResponseSchema = Type.Object(
  {
    status: Type.String({ description: 'Always `ok` on success.', examples: ['ok'] }),
    listId: Type.Integer({
      minimum: 1,
      maximum: 2147483647,
      description: 'Range 1–2147483647.',
      examples: [2001],
    }),
    type: Type.Optional(
      Type.String({
        description: 'Example values: SYMBOL, CONID, EXCHANGE, SECTOR, ISSUERORCONID.',
        examples: ['ISSUERORCONID'],
      }),
    ),
    name: Type.Optional(Type.String({ description: 'List name.', examples: ['My Issuer List'] })),
    description: Type.Optional(
      Type.Union([Type.String({ description: 'List description.' }), Type.Null()]),
    ),
    entries: Type.Array(ListEntrySchema, {
      description: 'Instrument entries. Empty array when none.',
    }),
  },
  { ref: 'ListDetailsResponse', description: 'Response body for GET /external/listdetails.' },
)

export type ListDetailsResponse = Static<typeof ListDetailsResponseSchema>

export const LoginMessageSchema = Type.Object(
  {
    recordDate: Type.Optional(Type.String({ format: 'date-time' })),
    id: Type.Optional(Type.Integer()),
    username: Type.Optional(Type.String()),
    messageType: Type.Optional(Type.String()),
    contentId: Type.Optional(Type.Integer()),
    state: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    tasks: Type.Optional(Type.Array(Type.Integer())),
  },
  { ref: 'LoginMessage' },
)

export type LoginMessage = Static<typeof LoginMessageSchema>

export const LoginMessageRequestSchema = Type.Object(
  {
    startDate: Type.String({ format: 'date' }),
    endDate: Type.String({ format: 'date' }),
    offset: Type.Optional(Type.Integer({ minimum: 0 })),
    limit: Type.Optional(Type.Integer({ minimum: 1, maximum: 1000 })),
    status: Type.Optional(
      Type.Union([
        Type.Literal('N'),
        Type.Literal('O'),
        Type.Literal('P'),
        Type.Literal('C'),
        Type.Literal('A'),
        Type.Literal('E'),
        Type.Literal('F'),
        Type.Literal('I'),
        Type.Literal('J'),
        Type.Literal('L'),
        Type.Literal('M'),
        Type.Literal('R'),
        Type.Literal('W'),
        Type.Literal('Q'),
      ]),
    ),
    type: Type.Optional(Type.String()),
  },
  { ref: 'LoginMessageRequest' },
)

export type LoginMessageRequest = Static<typeof LoginMessageRequestSchema>

export const LoginMessageResponseSchema = Type.Object(
  {
    accountId: Type.Optional(Type.String()),
    clearingStatus: Type.Optional(Type.String()),
    clearingStatusDescription: Type.Optional(Type.String()),
    loginMessages: Type.Optional(Type.Array(LoginMessageSchema)),
    loginMessagePresent: Type.Optional(Type.Boolean()),
  },
  { ref: 'LoginMessageResponse' },
)

export type LoginMessageResponse = Static<typeof LoginMessageResponseSchema>

export const MasterListEntrySchema = Type.Object(
  {
    listId: Type.Optional(Type.Integer({ description: 'List ID.', examples: [2001] })),
    byOperator: Type.Optional(
      Type.Boolean({
        description:
          '`true` if created by an IB operator (Compliance/Risk role); `false` if created by the Client (Customer role).',
      }),
    ),
  },
  { ref: 'MasterListEntry', description: 'A single list ID with its creator-type flag.' },
)

export type MasterListEntry = Static<typeof MasterListEntrySchema>

export const MasterListIdsResponseSchema = Type.Object(
  {
    status: Type.String({ description: 'Always `ok` on success.', examples: ['ok'] }),
    masterUserName: Type.String({ description: 'Echoed from the request.', examples: ['user1'] }),
    lists: Type.Array(MasterListEntrySchema, {
      description:
        "Lists created by the caller's master account (or employer, in emp-track mode). Empty array when none.",
    }),
  },
  { ref: 'MasterListIdsResponse', description: 'Response body for GET /external/listids' },
)

export type MasterListIdsResponse = Static<typeof MasterListIdsResponseSchema>

export const MasterRestrictionEntrySchema = Type.Object(
  {
    restrictionId: Type.Optional(
      Type.Integer({ description: 'Restriction ID.', examples: [1001] }),
    ),
    byOperator: Type.Optional(
      Type.Boolean({
        description:
          '`true` if created by an IB operator (Compliance/Risk role); `false` if created by the Client (Customer role).',
      }),
    ),
  },
  {
    ref: 'MasterRestrictionEntry',
    description: 'A single restriction ID with its creator-type flag.',
  },
)

export type MasterRestrictionEntry = Static<typeof MasterRestrictionEntrySchema>

export const MasterRestrictionsResponseSchema = Type.Object(
  {
    status: Type.String({ description: 'Always `ok` on success.', examples: ['ok'] }),
    masterUserName: Type.String({ description: 'Echoed from the request.', examples: ['user1'] }),
    restrictions: Type.Array(MasterRestrictionEntrySchema, {
      description:
        "Restrictions created by the caller's master account (or employer, in emp-track mode). Empty array when none.",
    }),
  },
  { ref: 'MasterRestrictionsResponse', description: 'Response body for GET /external/restrids' },
)

export type MasterRestrictionsResponse = Static<typeof MasterRestrictionsResponseSchema>

export const MissingRequiredParameterResponseSchema = Type.Object(
  {
    type: Type.String({ examples: ['/invalid-argument'] }),
    title: Type.String({ examples: ['Bad Request'] }),
    status: Type.Integer({ examples: [400] }),
    invalidArguments: Type.Optional(Type.Array(InvalidArgumentSchema)),
  },
  { ref: 'MissingRequiredParameterResponse' },
)

export type MissingRequiredParameterResponse = Static<typeof MissingRequiredParameterResponseSchema>

export const NoSuchInstructionResponseSchema = Type.Object(
  {
    type: Type.String({
      description: 'URI reference identifying the problem type.',
      examples: ['/simple'],
    }),
    title: Type.String({
      description: 'Short, human-readable summary of the problem.',
      examples: ['Not found'],
    }),
    status: Type.Integer({ description: 'HTTP status code (404).', examples: [404] }),
    detail: Type.Optional(
      Type.String({
        description: 'Human-readable explanation of the problem.',
        examples: ['No such instruction found'],
      }),
    ),
  },
  {
    ref: 'NoSuchInstructionResponse',
    description:
      'Error response returned when the referenced instruction does not exist (HTTP 404).',
  },
)

export type NoSuchInstructionResponse = Static<typeof NoSuchInstructionResponseSchema>

export const NoSuchInstructionSetResponseSchema = Type.Object(
  {
    type: Type.String({
      description: 'URI reference identifying the problem type.',
      examples: ['/simple'],
    }),
    title: Type.String({
      description: 'Short, human-readable summary of the problem.',
      examples: ['Not found'],
    }),
    status: Type.Integer({ description: 'HTTP status code (404).', examples: [404] }),
    detail: Type.Optional(
      Type.String({
        description: 'Human-readable explanation of the problem.',
        examples: ['No such instruction set found'],
      }),
    ),
    instructionSetId: Type.Integer({
      description: 'Identifier of the instruction set grouping the submitted instructions.',
      examples: [8389943],
    }),
  },
  {
    ref: 'NoSuchInstructionSetResponse',
    description:
      'Error response returned when the referenced instruction set does not exist (HTTP 404).',
  },
)

export type NoSuchInstructionSetResponse = Static<typeof NoSuchInstructionSetResponseSchema>

export const OpenBankingInstructionSchema = Type.Object(
  {
    clientInstructionId: Type.Number({
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      examples: [1012983],
    }),
    currency: Type.String({
      minLength: 1,
      maxLength: 3,
      description: 'ISO 4217 currency code (e.g. "USD").',
      examples: ['USD'],
    }),
    accountId: Type.String({
      minLength: 1,
      maxLength: 32,
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      examples: ['U223454'],
    }),
    serviceProvider: Type.Literal('PLAID', {
      description: 'Open banking service provider.',
      examples: ['PLAID'],
    }),
    plaidOptions: Type.Optional(
      Type.Object(
        {
          completionRedirectUri: Type.Optional(
            Type.String({
              minLength: 0,
              description:
                "This should be a URI with a custom scheme and this can be any value you'd like, as long as it isn't a reserved one such as http or tel. By convention, it's often one associated with the name of your application.",
              examples: ['wonderwallet://hosted-link-complete'],
            }),
          ),
          linkDisplayName: Type.Optional(
            Type.String({
              description: 'Client Name displayed on Plaid Link UI',
              examples: ['WonderWallet'],
            }),
          ),
          isMobileApp: Type.Optional(
            Type.Boolean({
              description: 'Whether the Plaid Link session runs inside a mobile app.',
            }),
          ),
        },
        { description: 'Plaid-specific options.' },
      ),
    ),
  },
  {
    ref: 'OpenBankingInstruction',
    minProperties: 4,
    maxProperties: 5,
    description: 'Request to link a bank account via an open banking provider.',
  },
)

export type OpenBankingInstruction = Static<typeof OpenBankingInstructionSchema>

export const PendingTaskSchema = Type.Object(
  {
    taskNumber: Type.Optional(Type.Integer()),
    formNumber: Type.Optional(Type.Integer()),
    formName: Type.Optional(Type.String()),
    action: Type.Optional(Type.String()),
    externalId: Type.Optional(Type.String()),
    state: Type.Optional(Type.String()),
    documentRejectReason: Type.Optional(Type.Array(Type.String())),
    url: Type.Optional(Type.String()),
    startDate: Type.Optional(Type.String({ format: 'date-time' })),
    au10tixCreatedDate: Type.Optional(Type.String({ format: 'date-time' })),
    au10tixExpiryDate: Type.Optional(Type.String({ format: 'date-time' })),
    entityId: Type.Optional(Type.Integer()),
    onlineTask: Type.Optional(Type.Boolean()),
    requiredForApproval: Type.Optional(Type.Boolean()),
    requiredForTrading: Type.Optional(Type.Boolean()),
    questionIds: Type.Optional(Type.Array(Type.Integer())),
  },
  { ref: 'PendingTask' },
)

export type PendingTask = Static<typeof PendingTaskSchema>

export const PendingTasksResponseSchema = Type.Object(
  {
    empty: Type.Optional(Type.Boolean()),
    error: Type.Optional(ErrorResponseSchema),
    hasError: Type.Optional(Type.Boolean()),
    errorDescription: Type.Optional(Type.String()),
    accountId: Type.Optional(Type.String()),
    status: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    state: Type.Optional(Type.String()),
    pendingTasks: Type.Optional(Type.Array(PendingTaskSchema)),
    pendingTaskPresent: Type.Optional(Type.Boolean()),
  },
  { ref: 'PendingTasksResponse' },
)

export type PendingTasksResponse = Static<typeof PendingTasksResponseSchema>

export const PredefinedDestinationInstructionSchema = Type.Object(
  {
    clientInstructionId: Type.Number({
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      examples: [1012983],
    }),
    bankInstructionName: Type.String({
      minLength: 1,
      maxLength: 100,
      description: 'Name identifying the saved bank instruction / destination.',
      examples: ['Instruction'],
    }),
    bankInstructionMethod: Type.Union(
      [
        Type.Literal('LVP'),
        Type.Literal('SEPA'),
        Type.Literal('WIRE'),
        Type.Literal('ACH'),
        Type.Literal('CPA'),
      ],
      { description: 'Funding method / payment rail for the bank instruction.', examples: ['ACH'] },
    ),
    accountId: Type.String({
      minLength: 1,
      maxLength: 10,
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      examples: ['U2323232'],
    }),
    currency: Type.String({
      minLength: 3,
      maxLength: 3,
      description: 'ISO 4217 currency code (e.g. "USD").',
      examples: ['USD'],
    }),
    financialInstitution: Type.Object(
      {
        name: Type.String({
          minLength: 1,
          maxLength: 100,
          description: 'Name of the financial institution.',
          examples: ['SBI BANK'],
        }),
        branchCode: Type.Optional(
          Type.String({
            minLength: 0,
            maxLength: 32,
            description: 'Branch code of the financial institution.',
          }),
        ),
        branchCodeType: Type.Optional(
          Type.Union(
            [Type.Literal('BSB_AUD'), Type.Literal('BANK_CODE_CAD'), Type.Literal('NONE')],
            { description: 'Type of the branch code.', examples: ['BSB_AUD'] },
          ),
        ),
        identifier: Type.String({
          minLength: 1,
          maxLength: 24,
          description: 'Identifier of the financial institution (e.g. SWIFT/BIC or IFSC value).',
          examples: ['SBIN001000'],
        }),
        identifierType: Type.Union([Type.Literal('BIC'), Type.Literal('IFSC')], {
          description: 'Type of the institution identifier (BIC or IFSC).',
          examples: ['BIC'],
        }),
        clientAccountId: Type.String({
          minLength: 1,
          maxLength: 32,
          description: "Client's account identifier at the financial institution.",
          examples: ['132456789'],
        }),
      },
      {
        minProperties: 4,
        maxProperties: 6,
        description: 'Destination financial institution details.',
      },
    ),
  },
  {
    ref: 'PredefinedDestinationInstruction',
    maxProperties: 6,
    description: 'Request to create a predefined withdrawal destination bank instruction.',
  },
)

export type PredefinedDestinationInstruction = Static<typeof PredefinedDestinationInstructionSchema>

export const ProblemDetailResponseSchema = Type.Object(
  {
    type: Type.Optional(Type.String({ format: 'uri' })),
    title: Type.Optional(Type.String()),
    status: Type.Optional(Type.Integer()),
    detail: Type.Optional(Type.String()),
    instance: Type.Optional(Type.String({ format: 'uri' })),
  },
  { ref: 'ProblemDetailResponse' },
)

export type ProblemDetailResponse = Static<typeof ProblemDetailResponseSchema>

export const ProcessDocumentsPayloadSchema = Type.Object(
  { processDocuments: Type.Optional(ProcessDocumentsSchema) },
  { ref: 'ProcessDocumentsPayload' },
)

export type ProcessDocumentsPayload = Static<typeof ProcessDocumentsPayloadSchema>

export const QueryBankInstructionSchema = Type.Object(
  {
    clientInstructionId: Type.Number({
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      examples: [1012983],
    }),
    accountId: Type.String({
      minLength: 1,
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      examples: ['U399192'],
    }),
    bankInstructionMethod: Type.Union(
      [
        Type.Literal('ACH'),
        Type.Literal('WIRE'),
        Type.Literal('USACH'),
        Type.Literal('CAACH'),
        Type.Literal('SEPA'),
        Type.Literal('eDDA'),
        Type.Literal('eGIRO'),
        Type.Literal('OPEN_BANKING'),
      ],
      {
        description: 'Funding method / payment rail for the bank instruction.',
        examples: ['WIRE'],
      },
    ),
  },
  {
    ref: 'QueryBankInstruction',
    maxProperties: 3,
    description: 'Request to query saved bank instructions for an account.',
  },
)

export type QueryBankInstruction = Static<typeof QueryBankInstructionSchema>

export const QueryBankInstructionResultSchema = InstructionResultSchema

export type QueryBankInstructionResult = Static<typeof QueryBankInstructionResultSchema>

export const QueryBankInstructionResponseSchema = Type.Intersect(
  [
    InstructionPollingResponseSchema,
    Type.Object({ instructionResult: Type.Optional(QueryBankInstructionResultSchema) }),
  ],
  {
    ref: 'QueryBankInstructionResponse',
    description: 'Response containing saved bank instructions for an account.',
  },
)

export type QueryBankInstructionResponse = Static<typeof QueryBankInstructionResponseSchema>

export const QueryIRAContributionsSchema = Type.Object(
  {
    clientInstructionId: Type.Number({
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      examples: [1012983],
    }),
    accountId: Type.String({
      minLength: 1,
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      examples: ['U399192'],
    }),
    year: Type.String({
      minLength: 4,
      maxLength: 4,
      description: 'Contribution tax year.',
      examples: ['2003'],
    }),
  },
  {
    ref: 'QueryIRAContributions',
    description: 'Request to query IRA contribution limits and usage for an account.',
  },
)

export type QueryIRAContributions = Static<typeof QueryIRAContributionsSchema>

export const QueryIRAContributionsResultSchema = Type.Intersect(
  [
    PollingInstructionResultSchema,
    Type.Object({
      accountId: Type.String({
        description:
          'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      }),
      year: Type.String({ description: 'Contribution tax year.' }),
      iraType: Type.String({ description: 'Type of IRA.' }),
      contributions: Type.Array(
        Type.Object({
          maximumContributionLimit: Type.Number({
            description: 'Maximum contribution allowed for the year.',
          }),
          yearToDateContribution: Type.Number({ description: 'Amount contributed year-to-date.' }),
          allowedContributionLimit: Type.Number({ description: 'Remaining allowed contribution.' }),
        }),
        { description: 'List of contribution limit records.' },
      ),
    }),
  ],
  {
    ref: 'QueryIRAContributionsResult',
    description: 'IRA contribution limits and usage for an account.',
  },
)

export type QueryIRAContributionsResult = Static<typeof QueryIRAContributionsResultSchema>

export const QueryIRAContributionsResponseSchema = Type.Intersect(
  [
    InstructionPollingResponseSchema,
    Type.Object({ instructionResult: Type.Optional(QueryIRAContributionsResultSchema) }),
  ],
  {
    ref: 'QueryIRAContributionsResponse',
    description: 'Response containing IRA contribution information for an account.',
  },
)

export type QueryIRAContributionsResponse = Static<typeof QueryIRAContributionsResponseSchema>

export const QueryRecentInstructionResultSchema = Type.Intersect(
  [
    PollingInstructionResultSchema,
    Type.Object({
      instructionHistory: Type.Object(
        {
          historyMaxDepthNumberOfDays: Type.Integer({
            description: 'Maximum look-back window, in days.',
          }),
          historyMaxDepthNumberOfInstruction: Type.Integer({
            description: 'Maximum number of instructions returned.',
          }),
          result: Type.Object(
            {
              clientInstructionId: Type.Number({
                description:
                  'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
              }),
              ibInstructionId: Type.Number({
                description: 'Funds and Banking identifier of the instruction.',
              }),
              instructionType: Type.String({ description: 'Type of the instruction.' }),
              requestDate: Type.String({
                format: 'date-time',
                description: 'Date-time when the instruction was requested.',
              }),
              status: Type.String({ description: 'Processing status.' }),
              instructionSetId: Type.Number({
                description:
                  'Identifier of the instruction set grouping the submitted instructions.',
              }),
            },
            { description: 'List of matching records.' },
          ),
        },
        { description: 'Recent instruction history.' },
      ),
    }),
  ],
  { ref: 'QueryRecentInstructionResult', description: 'Recent instructions for an account.' },
)

export type QueryRecentInstructionResult = Static<typeof QueryRecentInstructionResultSchema>

export const QueryRecentInstructionResponseSchema = Type.Intersect(
  [
    InstructionPollingResponseSchema,
    Type.Object({ instructionResult: Type.Optional(QueryRecentInstructionResultSchema) }),
  ],
  {
    ref: 'QueryRecentInstructionResponse',
    description: 'Response containing recent instructions for an account.',
  },
)

export type QueryRecentInstructionResponse = Static<typeof QueryRecentInstructionResponseSchema>

export const QueryRecentInstructionsSchema = Type.Object(
  {
    clientInstructionId: Type.Number({
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      examples: [1012983],
    }),
    accountId: Type.String({
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      examples: ['U399192'],
    }),
    transactionHistory: Type.Object(
      {
        daysToGoBack: Type.Number({
          minimum: 1,
          description: 'Number of days to look back for matching instructions.',
          examples: [5],
        }),
        transactionType: Type.Optional(
          Type.Union(
            [
              Type.Literal('ALL'),
              Type.Literal('ACH_INSTRUCTION'),
              Type.Literal('PREDEFINED_DESTINATION_INSTRUCTION'),
              Type.Literal('WITHDRAWAL'),
              Type.Literal('DEPOSIT'),
              Type.Literal('DWAC'),
              Type.Literal('FOP'),
              Type.Literal('EDDA_INSTRUCTION'),
              Type.Literal('TRADITIONAL_BANK_INSTRUCTION_VERIFICATION'),
              Type.Literal('CANCEL_INSTRUCTION'),
              Type.Literal('DELETE_BANK_INSTRUCTION'),
              Type.Literal('EXTERNAL_POSITION_TRANSFER'),
              Type.Literal('INTERNAL_CASH_TRANSFER'),
              Type.Literal('INTERNAL_POSITION_TRANSFER'),
              Type.Literal('COMPLEX_ASSET_TRANSFER'),
            ],
            { description: 'Type of the transaction.', examples: ['INTERNAL_CASH_TRANSFER'] },
          ),
        ),
      },
      { description: 'Filter/summary of the transaction history.' },
    ),
  },
  {
    ref: 'QueryRecentInstructions',
    description: 'Request to query recent instructions for an account.',
  },
)

export type QueryRecentInstructions = Static<typeof QueryRecentInstructionsSchema>

export const QueryRecentRecurringEventResultSchema = InstructionResultSchema

export type QueryRecentRecurringEventResult = Static<typeof QueryRecentRecurringEventResultSchema>

export const QueryRecentRecurringEventResponseSchema = Type.Intersect(
  [
    InstructionPollingResponseSchema,
    Type.Object({ instructionResult: Type.Optional(QueryRecentRecurringEventResultSchema) }),
  ],
  {
    ref: 'QueryRecentRecurringEventResponse',
    description: 'Response containing recent occurrences of a recurring instruction.',
  },
)

export type QueryRecentRecurringEventResponse = Static<
  typeof QueryRecentRecurringEventResponseSchema
>

export const QueryRecentRecurringEventsSchema = Type.Object(
  {
    clientInstructionId: Type.Number({
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      examples: [1012983],
    }),
    ibReferenceId: Type.Number({
      minimum: 0,
      description: 'Interactive Brokers global identifier of the recurring instruction request.',
      examples: [-343872793],
    }),
    numberOfTransactions: Type.Optional(
      Type.Number({
        minimum: 1,
        description: 'Number of recent transactions to return.',
        examples: [15],
      }),
    ),
  },
  {
    ref: 'QueryRecentRecurringEvents',
    maxProperties: 3,
    description: 'Request to query recent occurrences of a recurring instruction.',
  },
)

export type QueryRecentRecurringEvents = Static<typeof QueryRecentRecurringEventsSchema>

export const QueryRecurringInstructionsSchema = Type.Object(
  {
    clientInstructionId: Type.Number({
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      examples: [1012983],
    }),
    accountId: Type.String({
      minLength: 1,
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      examples: ['U399192'],
    }),
  },
  {
    ref: 'QueryRecurringInstructions',
    description: 'Request to query recurring instructions for an account.',
  },
)

export type QueryRecurringInstructions = Static<typeof QueryRecurringInstructionsSchema>

export const QueryRecurringInstructionsResultSchema = InstructionResultSchema

export type QueryRecurringInstructionsResult = Static<typeof QueryRecurringInstructionsResultSchema>

export const QueryRecurringInstructionsResponseSchema = Type.Object({
  instructionResult: Type.Optional(QueryRecurringInstructionsResultSchema),
})

export type QueryRecurringInstructionsResponse = Static<
  typeof QueryRecurringInstructionsResponseSchema
>

export const QueryWithdrawableAmountsInstructionResultSchema = Type.Intersect(
  [
    PollingInstructionResultSchema,
    Type.Object({
      accountId: Type.String({
        description:
          'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      }),
      currency: Type.String({ description: 'ISO 4217 currency code (e.g. "USD").' }),
      withdrawableAmount: Type.Number({ description: 'Amount available to withdraw.' }),
      withdrawableAmountNoBorrow: Type.Number({
        description: 'Amount available to withdraw, excluding borrowing.',
      }),
      allowedTransferAmountToMaster: Type.Number({
        description: 'Amount allowed to transfer to the master account.',
      }),
      allowedTransferAmountToMasterNoBorrow: Type.Number({
        description: 'Amount allowed to transfer to the master account, excluding borrowing.',
      }),
    }),
  ],
  {
    ref: 'QueryWithdrawableAmountsInstructionResult',
    description: 'Withdrawable amounts for an account.',
  },
)

export type QueryWithdrawableAmountsInstructionResult = Static<
  typeof QueryWithdrawableAmountsInstructionResultSchema
>

export const QueryWithdrawableAmountsResponseSchema = Type.Intersect(
  [
    InstructionPollingResponseSchema,
    Type.Object({
      instructionResult: Type.Optional(QueryWithdrawableAmountsInstructionResultSchema),
    }),
  ],
  {
    ref: 'QueryWithdrawableAmountsResponse',
    description: 'Response containing withdrawable amounts for an account.',
  },
)

export type QueryWithdrawableAmountsResponse = Static<typeof QueryWithdrawableAmountsResponseSchema>

export const QueryWithdrawableAmountsWithoutOriginHoldResultSchema = Type.Intersect(
  [
    PollingInstructionResultSchema,
    Type.Object({
      accountId: Type.String({
        description:
          'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      }),
      currency: Type.String({ description: 'ISO 4217 currency code (e.g. "USD").' }),
      withdrawableAmountWithoutOriginationHold: Type.Number({
        description: 'Amount available to withdraw excluding funds under origination hold.',
      }),
      withdrawableAmountWithoutOriginationHoldNoBorrow: Type.Number({
        description: 'Amount available to withdraw excluding origination hold and borrowing.',
      }),
    }),
  ],
  {
    ref: 'QueryWithdrawableAmountsWithoutOriginHoldResult',
    description: 'Withdrawable amounts excluding origination hold.',
  },
)

export type QueryWithdrawableAmountsWithoutOriginHoldResult = Static<
  typeof QueryWithdrawableAmountsWithoutOriginHoldResultSchema
>

export const QueryWithdrawableAmountsWithoutOriginHoldResponseSchema = Type.Intersect(
  [
    InstructionPollingResponseSchema,
    Type.Object({
      instructionResult: Type.Optional(QueryWithdrawableAmountsWithoutOriginHoldResultSchema),
    }),
  ],
  {
    ref: 'QueryWithdrawableAmountsWithoutOriginHoldResponse',
    description: 'Response containing withdrawable amounts excluding origination hold.',
  },
)

export type QueryWithdrawableAmountsWithoutOriginHoldResponse = Static<
  typeof QueryWithdrawableAmountsWithoutOriginHoldResponseSchema
>

export const QueryWithdrawableCashEquitySchema = Type.Object(
  {
    clientInstructionId: Type.Number({
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      examples: [1012983],
    }),
    accountId: Type.String({
      minLength: 1,
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      examples: ['U399192'],
    }),
    currency: Type.String({
      minLength: 3,
      maxLength: 3,
      description: 'ISO 4217 currency code (e.g. "USD").',
      examples: ['USD'],
    }),
  },
  {
    ref: 'QueryWithdrawableCashEquity',
    description: 'Request to query withdrawable cash and equity for an account.',
  },
)

export type QueryWithdrawableCashEquity = Static<typeof QueryWithdrawableCashEquitySchema>

export const QueryWithdrawableCashEquityResultSchema = Type.Intersect(
  [
    PollingInstructionResultSchema,
    Type.Object({
      accountId: Type.String({
        description:
          'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      }),
      currency: Type.String({ description: 'ISO 4217 currency code (e.g. "USD").' }),
      withdrawableCashAmount: Type.Number({ description: 'Cash amount available to withdraw.' }),
      availableEquityValue: Type.Number({ description: 'Available equity value of the account.' }),
    }),
  ],
  {
    ref: 'QueryWithdrawableCashEquityResult',
    description: 'Withdrawable cash and equity for an account.',
  },
)

export type QueryWithdrawableCashEquityResult = Static<
  typeof QueryWithdrawableCashEquityResultSchema
>

export const QueryWithdrawableCashEquityResponseSchema = Type.Intersect(
  [
    InstructionPollingResponseSchema,
    Type.Object({ instructionResult: Type.Optional(QueryWithdrawableCashEquityResultSchema) }),
  ],
  {
    ref: 'QueryWithdrawableCashEquityResponse',
    description: 'Response containing withdrawable cash and equity for an account.',
  },
)

export type QueryWithdrawableCashEquityResponse = Static<
  typeof QueryWithdrawableCashEquityResponseSchema
>

export const QueryWithdrawableFundsSchema = Type.Any()

export type QueryWithdrawableFunds = Static<typeof QueryWithdrawableFundsSchema>

export const RegistrationTaskSchema = Type.Object(
  {
    externalId: Type.Optional(Type.String()),
    formNumber: Type.Optional(Type.Integer()),
    formName: Type.Optional(Type.String()),
    action: Type.Optional(Type.String()),
    dateCompleted: Type.Optional(Type.String({ format: 'date-time' })),
    state: Type.Optional(Type.String()),
    questionIds: Type.Optional(Type.Array(Type.Integer())),
    warning: Type.Optional(Type.String()),
    isRequiredForApproval: Type.Optional(Type.Boolean()),
    isCompleted: Type.Optional(Type.Boolean()),
    isDeclined: Type.Optional(Type.Boolean()),
  },
  { ref: 'RegistrationTask' },
)

export type RegistrationTask = Static<typeof RegistrationTaskSchema>

export const RegistrationTasksResponseSchema = Type.Object(
  {
    registrationTaskPresent: Type.Optional(Type.Boolean()),
    empty: Type.Optional(Type.Boolean()),
    error: Type.Optional(ErrorResponseSchema),
    hasError: Type.Optional(Type.Boolean()),
    errorDescription: Type.Optional(Type.String()),
    accountId: Type.Optional(Type.String()),
    status: Type.Optional(Type.String()),
    description: Type.Optional(Type.String()),
    state: Type.Optional(Type.String()),
    registrationTasks: Type.Optional(Type.Array(RegistrationTaskSchema)),
  },
  { ref: 'RegistrationTasksResponse' },
)

export type RegistrationTasksResponse = Static<typeof RegistrationTasksResponseSchema>

export const RequestDetailSchema = Type.Object(
  {
    requestId: Type.Optional(Type.Integer()),
    dateSubmitted: Type.Optional(Type.String()),
    status: Type.Optional(Type.String()),
    accountID: Type.Optional(Type.String()),
    requestType: Type.Optional(Type.String()),
  },
  { ref: 'RequestDetail' },
)

export type RequestDetail = Static<typeof RequestDetailSchema>

export const RequestDetailsRequestSchema = Type.Object(
  {
    startDate: Type.String({ format: 'date' }),
    endDate: Type.String({ format: 'date' }),
    offset: Type.Optional(Type.Integer({ minimum: 0 })),
    limit: Type.Optional(Type.Integer({ minimum: 1, maximum: 1000 })),
    status: Type.Optional(
      Type.Union([
        Type.Literal('N'),
        Type.Literal('O'),
        Type.Literal('P'),
        Type.Literal('C'),
        Type.Literal('A'),
        Type.Literal('E'),
        Type.Literal('F'),
        Type.Literal('I'),
        Type.Literal('J'),
        Type.Literal('L'),
        Type.Literal('M'),
        Type.Literal('R'),
        Type.Literal('W'),
        Type.Literal('Q'),
      ]),
    ),
  },
  { ref: 'RequestDetailsRequest' },
)

export type RequestDetailsRequest = Static<typeof RequestDetailsRequestSchema>

export const RequestDetailsResponseSchema = Type.Object(
  {
    requestDetails: Type.Optional(Type.Array(RequestDetailSchema)),
    offset: Type.Optional(Type.Integer()),
    limit: Type.Optional(Type.Integer()),
    total: Type.Optional(Type.Integer()),
  },
  { ref: 'RequestDetailsResponse' },
)

export type RequestDetailsResponse = Static<typeof RequestDetailsResponseSchema>

export const RequestInfoResponseSchema = Type.Object(
  {
    requestId: Type.Optional(Type.Integer()),
    executedAt: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'RequestInfoResponse' },
)

export type RequestInfoResponse = Static<typeof RequestInfoResponseSchema>

export const RequiredFormsRequestSchema = Type.Object(
  {
    residenceCountry: Type.Optional(Type.String()),
    accountType: Type.Optional(Type.String()),
    applicantType: Type.Optional(Type.String()),
    processType: Type.Optional(Type.String()),
    ira: Type.Optional(Type.Boolean()),
    iraType: Type.Optional(Type.String()),
    requestedSYEP: Type.Optional(Type.Boolean()),
    requestedFCBP: Type.Optional(Type.Boolean()),
    additionalAccount: Type.Optional(Type.Boolean()),
    additionalApplicant: Type.Optional(Type.Boolean()),
    mifidCategory: Type.Optional(Type.String()),
    tradingPermissions: Type.Optional(Type.Array(Type.String())),
    capability: Type.Optional(Type.Array(Type.String())),
    faTradingAccount: Type.Optional(Type.Boolean()),
  },
  { ref: 'RequiredFormsRequest' },
)

export type RequiredFormsRequest = Static<typeof RequiredFormsRequestSchema>

export const RequiredFormsResponseSchema = Type.Object(
  {
    forms: Type.Optional(Type.Array(Type.String())),
    error: Type.Optional(ErrorResponseSchema),
    hasError: Type.Optional(Type.Boolean()),
    errorDescription: Type.Optional(Type.String()),
  },
  { ref: 'RequiredFormsResponse' },
)

export type RequiredFormsResponse = Static<typeof RequiredFormsResponseSchema>

export const ResponseFileResponseSchema = Type.Object(
  {
    isProcessed: Type.Optional(Type.Boolean()),
    name: Type.Optional(Type.String()),
    data: Type.Optional(Type.Object({})),
    error: Type.Optional(ErrorResponseSchema),
    hasError: Type.Optional(Type.Boolean()),
    errorDescription: Type.Optional(Type.String()),
  },
  { ref: 'ResponseFileResponse' },
)

export type ResponseFileResponse = Static<typeof ResponseFileResponseSchema>

export const RuleParamSchema = Type.Record(Type.String(), Type.String(), {
  ref: 'RuleParam',
  description:
    'Rule parameter as a single key-value object. The key is the parameter name (e.g. `orderside`) and the value is the parameter value (e.g. `ALL`).',
  examples: [{ orderside: 'ALL' }],
})

export type RuleParam = Static<typeof RuleParamSchema>

export const RestrictionRuleSchema = Type.Object(
  {
    ruleId: Type.Optional(
      Type.Integer({ description: 'Rule ID within the restriction.', examples: [5001] }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'Example values: CLOSINGONLY, RESTRICTALLORDERS, CONCENTRATIONLIMIT, RESTRICTEDASSETCLASS, ISSUER, CONID, UNDERLYING, WHITELIST.',
        examples: ['RESTRICTALLORDERS'],
      }),
    ),
    validityType: Type.Optional(
      Type.String({
        description: 'GTC = Good Till Cancelled, GTD = Good Till Date.',
        examples: ['GTC'],
      }),
    ),
    startDate: Type.Optional(
      Type.String({ description: 'GTD rules only. Format: MM/dd/yyyy.', examples: ['01/01/2025'] }),
    ),
    endDate: Type.Optional(
      Type.String({ description: 'GTD rules only. Format: MM/dd/yyyy.', examples: ['12/31/2025'] }),
    ),
    params: Type.Optional(
      Type.Array(RuleParamSchema, {
        description: 'Rule parameters. Absent when the rule has no parameters.',
      }),
    ),
  },
  {
    ref: 'RestrictionRule',
    description:
      'A single rule within a restriction. Field order: `ruleId`, `type`, `validityType`, `startDate`/`endDate` (GTD only), `params` (absent when empty).',
  },
)

export type RestrictionRule = Static<typeof RestrictionRuleSchema>

export const RestrictionDetailsResponseSchema = Type.Object(
  {
    status: Type.String({ description: 'Always `ok` on success.', examples: ['ok'] }),
    restrictionId: Type.Integer({ description: 'Echoed from the request.', examples: [1001] }),
    name: Type.Optional(
      Type.String({ description: 'Restriction name.', examples: ['My Restriction'] }),
    ),
    description: Type.Optional(
      Type.Union([Type.String({ description: 'Restriction description.' }), Type.Null()]),
    ),
    message: Type.Optional(
      Type.Union([
        Type.String({ description: 'Shown to users when the restriction triggers.' }),
        Type.Null(),
      ]),
    ),
    applicationType: Type.Optional(
      Type.String({ description: 'Example values: Restrict.', examples: ['Restrict'] }),
    ),
    usageType: Type.Optional(
      Type.String({
        description: 'Example values: Trading, Compliance, Monitor.',
        examples: ['Trading'],
      }),
    ),
    allowOnly: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Null when not applicable. The value `F` returned by the database is normalized to null.',
        }),
        Type.Null(),
      ]),
    ),
    matchAll: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Null when not applicable. The value `F` returned by the database is normalized to null.',
        }),
        Type.Null(),
      ]),
    ),
    isWhiteList: Type.Optional(Type.String({ description: 'Whitelist flag.', examples: ['F'] })),
    rules: Type.Array(RestrictionRuleSchema, {
      description: 'Rules attached to this restriction. Empty array when none.',
    }),
    tmFrequency: Type.Optional(
      Type.String({
        description: 'Trade-monitoring recurrence. Present only when configured.',
        examples: ['Daily'],
      }),
    ),
    tmFirstDate: Type.Optional(
      Type.Integer({
        description:
          'Trade-monitoring start timestamp in epoch milliseconds. Present only when configured.',
        examples: [-807049216],
      }),
    ),
  },
  {
    ref: 'RestrictionDetailsResponse',
    description: 'Response body for GET /external/restrdetails.',
  },
)

export type RestrictionDetailsResponse = Static<typeof RestrictionDetailsResponseSchema>

export const RestrictionScopeResponseSchema = Type.Object(
  {
    status: Type.String({ description: 'Always `ok` on success.', examples: ['ok'] }),
    restrictionId: Type.Integer({ description: 'Echoed from the request.', examples: [1001] }),
    scope: Type.String({
      description:
        "The restriction's scope. One of: `Active For Family`, `Active Except`, `Active For Some`, `Inactive`.",
      examples: ['Active For Family'],
    }),
    accountIds: Type.Optional(
      Type.Union([
        Type.Array(
          Type.Union([
            Type.String({
              description:
                'Account IDs relevant to the scope. Omitted entirely for `Active For Family` (all accounts are implicitly in scope) and `Inactive` (no accounts). For `Active For Some`, the directly associated accounts, capped at a configurable limit (see `truncated`). For `Active Except`, the excluded accounts, always returned in full and never capped.',
            }),
            Type.Null(),
          ]),
          {
            description:
              'Account IDs relevant to the scope. Omitted entirely for `Active For Family` (all accounts are implicitly in scope) and `Inactive` (no accounts). For `Active For Some`, the directly associated accounts, capped at a configurable limit (see `truncated`). For `Active Except`, the excluded accounts, always returned in full and never capped.',
          },
        ),
        Type.Null(),
      ]),
    ),
    truncated: Type.Optional(
      Type.Union([
        Type.Boolean({
          description:
            'Present only for `Active For Some`. `true` if the account list was capped at the configured limit and more accounts exist beyond it; `false` if the full list was returned. Never present for other scopes (`Active Except` is always returned in full, uncapped).',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'RestrictionScopeResponse',
    description: 'Response body for GET /external/restrictionscope',
  },
)

export type RestrictionScopeResponse = Static<typeof RestrictionScopeResponseSchema>

export const SignedJwtEchoRequestSchema = Type.Object(
  { iss: Type.Optional(Type.String({ examples: ['prodtester'] })) },
  { ref: 'SignedJwtEchoRequest' },
)

export type SignedJwtEchoRequest = Static<typeof SignedJwtEchoRequestSchema>

export const StatusResponseSchema = Type.Object(
  {
    requestId: Type.Optional(Type.Integer()),
    problemDetail: Type.Optional(Type.Record(Type.String(), Type.Object({}), { writeOnly: true })),
    dateSubmitted: Type.Optional(Type.String({ format: 'date-time' })),
    fileData: Type.Optional(FileDataSchema),
  },
  { ref: 'StatusResponse' },
)

export type StatusResponse = Static<typeof StatusResponseSchema>

export const StmtRequestSchema = Type.Object(
  {
    accountId: Type.String({ description: 'account id' }),
    accountIds: Type.Optional(
      Type.Array(Type.String(), {
        description: "array of account id's",
        examples: [['U123', 'U456']],
      }),
    ),
    startDate: Type.String({ description: 'from date' }),
    endDate: Type.String({ description: 'to date' }),
    multiAccountFormat: Type.Optional(
      Type.String({
        description: 'possible values are consolidate, concatenate, or customConsolidate',
      }),
    ),
    cryptoConsolIfAvailable: Type.Optional(
      Type.Boolean({
        description:
          'crypto consolidate flag, If request contains any accounts with crypto segment, will turn request into Crypto Consolidated',
        default: false,
      }),
    ),
    mimeType: Type.Optional(
      Type.String({
        description: 'output format',
        examples: ['application/pdf, text/html, or text/csv'],
      }),
    ),
    language: Type.Optional(
      Type.String({
        description: 'two character ISO language code',
        examples: ['en, fr defaults to en (english)'],
        default: 'en',
      }),
    ),
    gzip: Type.Optional(
      Type.Boolean({ description: 'to gzip the whole response pass true', default: false }),
    ),
  },
  { ref: 'StmtRequest' },
)

export type StmtRequest = Static<typeof StmtRequestSchema>

export const SynchronousInstructionResponseSchema = InstructionResponseSchema

export type SynchronousInstructionResponse = Static<typeof SynchronousInstructionResponseSchema>

export const TaskActionSchema = Type.Object(
  {
    formNumber: Type.Optional(Type.Integer()),
    status: Type.Optional(Type.String()),
    message: Type.Optional(Type.String()),
  },
  { ref: 'TaskAction' },
)

export type TaskAction = Static<typeof TaskActionSchema>

export const TaskActionResponseSchema = Type.Object(
  {
    accountId: Type.Optional(Type.String()),
    taskAction: Type.Optional(Type.Array(TaskActionSchema)),
  },
  { ref: 'TaskActionResponse' },
)

export type TaskActionResponse = Static<typeof TaskActionResponseSchema>

export const TaxFormRequestSchema = Type.Object(
  {
    accountId: Type.String({ description: 'Account id', examples: ['UXXXX'] }),
    year: Type.String({ description: 'Tax Year', examples: ['2023'] }),
    type: Type.String({
      description:
        'Tax Form Type (can retrieve available tax documents via /api/v1/tax-documents/available)',
      examples: ['ALL,1099,1099R,1042S,8949'],
    }),
    format: Type.String({ description: 'format', examples: ['HTML,CSV,PDF'] }),
    gzip: Type.Optional(
      Type.Boolean({ description: 'to gzip the whole response pass true', default: false }),
    ),
  },
  { ref: 'TaxFormRequest' },
)

export type TaxFormRequest = Static<typeof TaxFormRequestSchema>

export const TaxFormResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object({
        dataType: Type.Optional(
          Type.String({ description: 'the data type of the value after decoding' }),
        ),
        encoding: Type.Optional(Type.String({ description: 'encoding used for the value' })),
        value: Type.Optional(
          Type.String({
            description:
              'Base 64 encoded String of byte[]. Byte[] represents compressed data when gzip is true',
          }),
        ),
        mimeType: Type.Optional(
          Type.String({
            description: 'mimeType of document after decoding and serializing the value',
          }),
        ),
        gzip: Type.Optional(
          Type.Boolean({
            description: 'content encoding flag. Represents whether the response is compressed',
          }),
        ),
        accept: Type.Optional(
          Type.String({ description: 'specify response media types that are acceptable' }),
        ),
      }),
    ),
  },
  { ref: 'TaxFormResponse' },
)

export type TaxFormResponse = Static<typeof TaxFormResponseSchema>

export const TaxVoucherJWTListWrapperSchema = Type.Object(
  { taxVoucherRequests: Type.Optional(Type.Array(TaxVoucherDTOSchema)) },
  { ref: 'TaxVoucherJWTListWrapper' },
)

export type TaxVoucherJWTListWrapper = Static<typeof TaxVoucherJWTListWrapperSchema>

export const TokenRequestSchema = Type.Object(
  {
    scope: Type.Optional(Type.String()),
    clientAuthenticationMethod: Type.Optional(
      Type.Union([
        Type.Literal('none'),
        Type.Literal('private_key_jwt'),
        Type.Literal('client_secret_basic'),
        Type.Literal('client_secret_post'),
      ]),
    ),
    clientId: Type.Optional(Type.String()),
    clientSecret: Type.Optional(Type.String()),
    clientAssertion: Type.Optional(Type.String()),
    clientAssertionType: Type.Optional(Type.String()),
  },
  { ref: 'TokenRequest' },
)

export type TokenRequest = Static<typeof TokenRequestSchema>

export const TokenResponseSchema = Type.Object(
  {
    access_token: Type.Optional(Type.String({ description: 'The serialized access token' })),
    refresh_token: Type.Optional(
      Type.String({ description: 'The serialized refresh token if applicable' }),
    ),
    id_token: Type.Optional(Type.String({ description: 'The serialized ID token if applicable' })),
    token_type: Type.Optional(Type.String({ description: 'The token type (e.g., Bearer)' })),
    scope: Type.Optional(
      Type.String({ description: 'The space-delimited list of granted scopes' }),
    ),
    expires_in: Type.Optional(
      Type.Integer({
        description: 'The number of seconds from now until the access token expires',
      }),
    ),
  },
  { ref: 'TokenResponse' },
)

export type TokenResponse = Static<typeof TokenResponseSchema>

export const TradeConfirmationRequestSchema = Type.Object(
  {
    accountId: Type.String({ description: 'accound id', examples: ['UXXXX'] }),
    startDate: Type.String({ description: 'from date', examples: ['20230102'] }),
    endDate: Type.String({ description: 'to date', examples: ['20230115'] }),
    mimeType: Type.Optional(
      Type.String({ description: 'output format', examples: ['application/pdf'] }),
    ),
  },
  { ref: 'TradeConfirmationRequest' },
)

export type TradeConfirmationRequest = Static<typeof TradeConfirmationRequestSchema>

export const TradeConfirmationResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object({
        dataType: Type.Optional(
          Type.String({ description: 'the data type of the value after decoding' }),
        ),
        encoding: Type.Optional(Type.String({ description: 'encoding used for the value' })),
        value: Type.Optional(
          Type.String({
            description:
              'Base 64 encoded String of byte[]. Byte[] represents compressed data when gzip is true',
          }),
        ),
        mimeType: Type.Optional(
          Type.String({
            description: 'mimeType of document after decoding and serializing the value',
          }),
        ),
        gzip: Type.Optional(
          Type.Boolean({
            description: 'content encoding flag. Represents whether the response is compressed',
          }),
        ),
        accept: Type.Optional(
          Type.String({ description: 'specify response media types that are acceptable' }),
        ),
      }),
    ),
  },
  { ref: 'TradeConfirmationResponse' },
)

export type TradeConfirmationResponse = Static<typeof TradeConfirmationResponseSchema>

export const TraditionalBankInstructionVerificationSchema = Type.Object(
  {
    clientInstructionId: Type.Number({
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      examples: [1012983],
    }),
    bankInstructionCode: Type.Union(
      [Type.Literal('USACH'), Type.Literal('CAACH'), Type.Literal('ACHUS'), Type.Literal('WIRE')],
      { description: 'Code identifying the type of bank instruction.', examples: ['ACHUS'] },
    ),
    bankInstructionName: Type.String({
      minLength: 1,
      maxLength: 100,
      description: 'Name identifying the saved bank instruction / destination.',
      examples: ['TestInstr'],
    }),
    accountId: Type.String({
      minLength: 1,
      maxLength: 32,
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      examples: ['U453454'],
    }),
    pendingInstructionId: Type.Number({
      description: 'Funds and Banking identifier of the pending instruction being verified.',
      examples: [35354345],
    }),
    creditAmount1: Type.Number({
      description:
        'First micro-deposit amount used to verify the bank instruction; Order is not important.',
      examples: [1],
    }),
    creditAmount2: Type.Number({
      description:
        'Second micro-deposit amount used to verify the bank instruction; Order is not important.',
      examples: [2],
    }),
  },
  {
    ref: 'TraditionalBankInstructionVerification',
    minProperties: 7,
    maxProperties: 7,
    description: 'Request to verify a pending bank instruction using micro-deposit amounts.',
  },
)

export type TraditionalBankInstructionVerification = Static<
  typeof TraditionalBankInstructionVerificationSchema
>

export const UnauthorizedAccessResponseSchema = Type.Object(
  {
    type: Type.String({ examples: ['/simple'] }),
    title: Type.String({ examples: ['Unauthorized'] }),
    status: Type.Integer({ examples: [402] }),
    detail: Type.Optional(
      Type.String({ examples: ['The request cannot be fulfilled for the account'] }),
    ),
  },
  { ref: 'UnauthorizedAccessResponse' },
)

export type UnauthorizedAccessResponse = Static<typeof UnauthorizedAccessResponseSchema>

export const UserNameAvailableResponseSchema = Type.Object(
  {
    error: Type.Optional(ErrorResponseSchema),
    hasError: Type.Optional(Type.Boolean()),
    errorDescription: Type.Optional(Type.String()),
    isValid: Type.Optional(Type.Boolean()),
    isAvailable: Type.Optional(Type.Boolean()),
    suggestedUserName: Type.Optional(Type.Array(Type.String(), { uniqueItems: true })),
  },
  { ref: 'UserNameAvailableResponse' },
)

export type UserNameAvailableResponse = Static<typeof UserNameAvailableResponseSchema>

export const UserRestrictionsResponseSchema = Type.Object(
  {
    status: Type.String({ description: 'Always `ok` on success.', examples: ['ok'] }),
    userName: Type.String({
      description:
        'Echoed from the request. If the supplied `userName` was an alias, the alias is returned as-is.',
      examples: ['user1'],
    }),
    restrictionIds: Type.Array(
      Type.Integer({ description: 'Restriction IDs for the user. Empty array when none.' }),
      { description: 'Restriction IDs for the user. Empty array when none.' },
    ),
  },
  {
    ref: 'UserRestrictionsResponse',
    description: 'Response body for GET /external/restridsforuser',
  },
)

export type UserRestrictionsResponse = Static<typeof UserRestrictionsResponseSchema>

export const WithdrawFundsInstructionSchema = Type.Object(
  {
    clientInstructionId: Type.Number({
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      examples: [1012983],
    }),
    accountId: Type.String({
      minLength: 1,
      maxLength: 32,
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      examples: ['U46377'],
    }),
    currency: Type.String({
      minLength: 1,
      maxLength: 3,
      description: 'ISO 4217 currency code (e.g. "USD").',
      examples: ['USD'],
    }),
    amount: Type.Number({
      multipleOf: 0.01,
      description: 'Monetary amount for the transaction.',
      examples: [100],
    }),
    bankInstructionName: Type.String({
      minLength: 1,
      maxLength: 150,
      description: 'Name identifying the saved bank instruction / destination.',
      examples: ['Instruction'],
    }),
    bankInstructionMethod: Type.Union(
      [Type.Literal('ACH'), Type.Literal('WIRE'), Type.Literal('SEPA')],
      {
        description: 'Funding method / payment rail for the bank instruction.',
        examples: ['WIRE'],
      },
    ),
    dateTimeToOccur: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Requested date-time to execute the instruction, in ISO 8601 format. Please note currently we consider just the DATE part, time is not considered',
      }),
    ),
    iraWithdrawalDetail: Type.Optional(
      Type.Object(
        {
          fedIncomeTaxPercentage: Type.Number({
            description: 'Federal income tax withholding percentage.',
            examples: [12],
          }),
          stateIncomeTaxPercentage: Type.Number({
            description: 'State income tax withholding percentage.',
            examples: [10],
          }),
          stateCd: Type.String({
            minLength: 1,
            maxLength: 2,
            description: 'Two-letter US state code for tax withholding.',
            examples: ['TE'],
          }),
          iraWithholdType: Type.Union(
            [
              Type.Literal('DIRECT_ROLLOVER'),
              Type.Literal('ROTH_DISTRIBUTION'),
              Type.Literal('NORMAL'),
              Type.Literal('EARLY'),
              Type.Literal('DEATH'),
              Type.Literal('EXCESS_CY'),
              Type.Literal('EXCESS_PY'),
              Type.Literal('EXCESS_SC'),
            ],
            { description: 'IRA withholding/distribution type.', examples: ['NORMAL'] },
          ),
        },
        {
          minProperties: 4,
          maxProperties: 4,
          description: 'IRA (US Individual Retirement Account) withdrawal tax/withholding details.',
        },
      ),
    ),
    recurringInstructionDetail: Type.Optional(RecurringInstructionDetailRefSchema),
  },
  {
    ref: 'WithdrawFundsInstruction',
    minProperties: 6,
    maxProperties: 9,
    description: 'Request to withdraw funds from an Interactive Brokers account.',
  },
)

export type WithdrawFundsInstruction = Static<typeof WithdrawFundsInstructionSchema>

export const WithdrawalBankInstructionSchema = Type.Object(
  {
    clientInstructionId: Type.Number({
      description:
        'Client-assigned identifier for this instruction; must be a positive number and unique within the request.',
      examples: [1012983],
    }),
    currency: Type.String({
      minLength: 1,
      maxLength: 3,
      description: 'ISO 4217 currency code (e.g. "USD").',
      examples: ['USD'],
    }),
    accountId: Type.String({
      minLength: 1,
      maxLength: 32,
      description:
        'Interactive Brokers account identifier the instruction applies to (e.g. "U46377").',
      examples: ['U223454'],
    }),
    sourceDepositInstruction: Type.Object(
      {
        name: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 100,
            description: 'Name of the source deposit instruction.',
            examples: ['Test Instruction Name'],
          }),
        ),
        type: Type.Literal('OPEN_BANKING', {
          description:
            'Type of the source deposit instruction the withdrawal is based on (currently only OPEN_BANKING).',
          examples: ['OPEN_BANKING'],
        }),
        ibReferenceId: Type.Optional(
          Type.Number({
            description: 'Interactive Brokers global identifier of the request.',
            examples: [459200101],
          }),
        ),
      },
      { description: 'Existing deposit instruction the withdrawal link is based on.' },
    ),
  },
  {
    ref: 'WithdrawalBankInstruction',
    minProperties: 4,
    maxProperties: 4,
    description:
      'Request to create a withdrawal bank instruction based on an existing deposit link.',
  },
)

export type WithdrawalBankInstruction = Static<typeof WithdrawalBankInstructionSchema>

export const AccountAttributesSchema = Type.Object(
  {
    'PrepaidCrypto-P': Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether account has a prepaid crypto segment (Crypto Plus) with PAXOS.',
      }),
    ),
    'PrepaidCrypto-Z': Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether account has a prepaid crypto segment (Crypto Plus) with ZEROHASH.',
      }),
    ),
    accountAlias: Type.Optional(
      Type.Union([
        Type.String({
          description: 'User-defined alias assigned to the account for easy identification.',
        }),
        Type.Null(),
      ]),
    ),
    accountId: Type.Optional(
      Type.String({ description: 'Indicates the identifying number for the account.' }),
    ),
    accountStatus: Type.Optional(
      Type.Integer({ description: 'Unix epoch timestamp of account opening.' }),
    ),
    accountTitle: Type.Optional(
      Type.String({
        description:
          'A name assigned to the account, typically the account holder name or business entity.',
      }),
    ),
    accountVan: Type.Optional(
      Type.String({
        description:
          "The account's virtual account number, or otherwise its IB accountId if no VAN is set.",
      }),
    ),
    acctCustType: Type.Optional(
      Type.String({
        description:
          'Identifies the type of client with which the account is associated, such as an individual or LLC.',
      }),
    ),
    brokerageAccess: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether account can receive live orders (do not mix with paper trading).',
      }),
    ),
    businessType: Type.Optional(
      Type.Union(
        [
          Type.Literal('IB_SALES'),
          Type.Literal('IB_PROSERVE'),
          Type.Literal('FA'),
          Type.Literal('FA_CLIENT'),
          Type.Literal('INTR_BROK'),
          Type.Literal('INTR_BROK_CLIENT'),
          Type.Literal('FD_CLIENT'),
          Type.Literal('INSTITUTIONAL'),
          Type.Literal('IB_DEVELOPERS'),
        ],
        {
          description:
            'A descriptor of the nature of the account, reflecting the responsible group within IB.',
        },
      ),
    ),
    category: Type.Optional(
      Type.String({
        description: 'Designated account category. Only used in non-standard account structures.',
      }),
    ),
    clearingStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('A'),
          Type.Literal('N'),
          Type.Literal('O'),
          Type.Literal('C'),
          Type.Literal('P'),
          Type.Literal('R'),
          Type.Literal('E'),
          Type.Literal('Q'),
        ],
        {
          description:
            'Status of the account with respect to clearing at IB. O is open, P pending, N new, A abandoned, C closed, R rejected.',
        },
      ),
    ),
    covestor: Type.Optional(Type.Boolean({ description: 'Indicates a Covestor account.' })),
    currency: Type.Optional(
      Type.Union(
        [
          Type.Literal('AED'),
          Type.Literal('AUD'),
          Type.Literal('CAD'),
          Type.Literal('CHF'),
          Type.Literal('CNH'),
          Type.Literal('CZK'),
          Type.Literal('DKK'),
          Type.Literal('EUR'),
          Type.Literal('GBP'),
          Type.Literal('HKD'),
          Type.Literal('HUF'),
          Type.Literal('ILS'),
          Type.Literal('JPY'),
          Type.Literal('MXN'),
          Type.Literal('NOK'),
          Type.Literal('NZD'),
          Type.Literal('PLN'),
          Type.Literal('SEK'),
          Type.Literal('SGD'),
          Type.Literal('USD'),
        ],
        { description: 'Base currency of the account.' },
      ),
    ),
    desc: Type.Optional(
      Type.String({ description: 'Internal human-readable description of the account.' }),
    ),
    displayName: Type.Optional(
      Type.String({
        description:
          'Displayed name of the account in UI. Will reflect either the accountId or accountAlias, if set.',
      }),
    ),
    faClient: Type.Optional(
      Type.Boolean({
        description: 'Indicates that the account is managed by a financial advisor.',
      }),
    ),
    ibEntity: Type.Optional(
      Type.Union(
        [
          Type.Literal('IBLLC-US'),
          Type.Literal('IB-CAN'),
          Type.Literal('IB-UK'),
          Type.Literal('IB-IE'),
          Type.Literal('IB-AU'),
          Type.Literal('IB-HK'),
          Type.Literal('IB-IN'),
          Type.Literal('IB-JP'),
          Type.Literal('IB-SG'),
        ],
        { description: 'IB business entity under which the account resides.' },
      ),
    ),
    id: Type.Optional(Type.String({ description: "The account's IB accountId." })),
    noClientTrading: Type.Optional(
      Type.Boolean({
        description: 'Indicates that trading by the client is disabled in the account.',
      }),
    ),
    parent: Type.Optional(
      Type.Object(
        {
          accountId: Type.Optional(
            Type.String({
              description: 'Account ID of the parent account in a multiplex account structure.',
            }),
          ),
          isMChild: Type.Optional(
            Type.Boolean({
              description: 'Indicates that the given account is a multiplex child account.',
            }),
          ),
          isMParent: Type.Optional(
            Type.Boolean({
              description: 'Indicates that the given account is itself a multiplex parent account.',
            }),
          ),
          isMultiplex: Type.Optional(
            Type.Boolean({ description: 'Indicates that the account is a multiplex account.' }),
          ),
          mmc: Type.Optional(Type.Array(Type.Any(), { description: 'Money manager client.' })),
        },
        {
          description:
            'Describes account relations in partitioned or multiplexed (segemented) account structures.',
        },
      ),
    ),
    trackVirtualFXPortfolio: Type.Optional(
      Type.Boolean({
        description: 'Indicates that virtual forex positions are tracked in the account.',
      }),
    ),
    tradingType: Type.Optional(
      Type.Union(
        [
          Type.Literal('IRAMRGN'),
          Type.Literal('FUTNOPT'),
          Type.Literal('GPMRGN'),
          Type.Literal('PMRGN'),
          Type.Literal('STKCASH'),
          Type.Literal('STKMRGN'),
          Type.Literal('STKNOPT'),
        ],
        {
          description:
            'Internal identifier used by IB to reflect the trading permissions of the account.',
        },
      ),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEMO'),
          Type.Literal('DEMO-BROKER'),
          Type.Literal('DEMO-ADVISOR'),
          Type.Literal('FNF'),
          Type.Literal('INDIVIDUAL'),
          Type.Literal('COMPANY'),
          Type.Literal('STL'),
          Type.Literal('UTMA'),
          Type.Literal('PRO-ADV'),
          Type.Literal('IRA'),
          Type.Literal('TRUST'),
        ],
        {
          description:
            'Indicates whether the account exists in production, paper, or demo environments.',
        },
      ),
    ),
  },
  { ref: 'accountAttributes' },
)

export type AccountAttributes = Static<typeof AccountAttributesSchema>

export const AccountSummaryResponseSchema = Type.Object(
  {
    accountType: Type.Optional(
      Type.String({
        description:
          'Describes the unique account type. For standard individual accounts, an empty string is returned.',
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'If the account is currently non-tradeable, a status message will be dispalyed.',
      }),
    ),
    balance: Type.Optional(Type.Number({ description: 'Returns the total account balance.' })),
    SMA: Type.Optional(Type.Number({ description: 'Simple Moving Average of the account.' })),
    buyingPower: Type.Optional(
      Type.Number({ description: 'Total buying power available for the account.' }),
    ),
    availableFunds: Type.Optional(
      Type.Number({
        description:
          'The amount of equity you have available for trading. For both the Securities and Commodities segments, this is calculated as: Equity with Loan Value – Initial Margin.',
      }),
    ),
    excessLiquidity: Type.Optional(
      Type.Number({
        description: 'The amount of cash in excess of the usual requirement in your account.',
      }),
    ),
    netLiquidationValue: Type.Optional(
      Type.Number({
        description: 'The basis for determining the price of the assets in your account.',
      }),
    ),
    equityWithLoanValue: Type.Optional(
      Type.Number({
        description:
          'The basis for determining whether you have the necessary assets to either initiate or maintain security assets.',
      }),
    ),
    regTLoan: Type.Optional(
      Type.Number({
        description:
          'The Federal Reserve Board regulation governing the amount of credit that broker dealers may extend to clients who borrow money to buy securities on margin.',
      }),
    ),
    securitiesGVP: Type.Optional(
      Type.Number({
        description:
          'Absolute value of the Long Stock Value + Short Stock Value + Long Option Value + Short Option Value + Fund Value.',
      }),
    ),
    totalCashValue: Type.Optional(
      Type.Number({
        description:
          'Cash recognized at the time of trade + futures P&L. This value reflects real-time currency positions, including:\n *  Trades executed directly through the FX market.\n *  Trades executed as a result of automatic IB conversions, which occur when you trade a product in a non-base currency.\n *  Trades deliberately executed to close non-base currency positions using the FXCONV destination.\n',
      }),
    ),
    accruedInterest: Type.Optional(
      Type.Number({
        description:
          'Accrued interest is the interest accruing on a security since the previous coupon date. If a security is sold between two payment dates, the buyer usually compensates the seller for the interest accrued, either within the price or as a separate payment.',
      }),
    ),
    regTMargin: Type.Optional(
      Type.Number({
        description:
          'The initial margin requirements calculated under US Regulation T rules for both the securities and commodities segment of your account.',
      }),
    ),
    initialMargin: Type.Optional(
      Type.Number({ description: 'The available initial margin for the account.' }),
    ),
    maintenanceMargin: Type.Optional(
      Type.Number({ description: 'The available maintenance margin for the account.' }),
    ),
    cashBalances: Type.Optional(
      Type.Array(
        Type.Object({
          currency: Type.Optional(
            Type.String({
              description:
                'The currency the values represent. Base currency represented as "Total (in {BaseCurrency})"\n',
            }),
          ),
          balance: Type.Optional(
            Type.Number({ description: 'The total available currency held in the account.' }),
          ),
          settledCash: Type.Optional(
            Type.Number({
              description: 'The available settled cash that can be withdrawn from the account.',
            }),
          ),
        }),
        {
          description:
            'An array containing balance information for all currencies held by the account.',
        },
      ),
    ),
  },
  {
    ref: 'accountSummaryResponse',
    description: 'Successful return contianing an array of at-a-glance account details.',
  },
)

export type AccountSummaryResponse = Static<typeof AccountSummaryResponseSchema>

export const AdvancedOrderRejectSchema = Type.Object(
  {
    orderId: Type.Optional(
      Type.Integer({ description: 'The order ID assigned by IB to the rejected order ticket.' }),
    ),
    reqId: Type.Optional(
      Type.String({ description: "IB's internal identifier assigned to the returned message." }),
    ),
    dismissable: Type.Optional(
      Type.Array(Type.Any(), { description: 'Indicates whether this prompt is dismissable.' }),
    ),
    text: Type.Optional(
      Type.String({
        description:
          'Human-readable text of the messages emitted by IB in response to order submission.',
      }),
    ),
    options: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Choices available to the client in response to the rejection message.',
      }),
    ),
    type: Type.Optional(Type.String({ description: 'The specific type of message returned.' })),
    messageId: Type.Optional(
      Type.String({
        description: 'IB internal identifier for the nature or category of the returned message.',
      }),
    ),
    prompt: Type.Optional(
      Type.Boolean({
        description:
          'Indicates that the message is a prompt offering a set of decisions, one or more of which may permit the rejected order to be resubmitted.',
      }),
    ),
  },
  {
    ref: 'advancedOrderReject',
    description:
      'Relates a message generated in response to the rejection of the submitted order ticket. In some cases, it may also present a mechanism to resubmit the same order following a prompted decision.',
  },
)

export type AdvancedOrderReject = Static<typeof AdvancedOrderRejectSchema>

export const AlertSchema = Type.Object(
  {
    order_id: Type.Optional(Type.Integer({ description: 'The order id (alert id)' })),
    account: Type.Optional(
      Type.String({ description: 'The account the alert was attributed to.' }),
    ),
    alert_name: Type.Optional(Type.String({ description: 'The requested name for the alert.' })),
    alert_active: Type.Optional(
      Type.Union([Type.Literal(1), Type.Literal(0)], {
        description: 'Determines if the alert is active [1] or not [0]',
      }),
    ),
    order_time: Type.Optional(
      Type.String({ description: "UTC-formatted time of the alert's creation." }),
    ),
    alert_triggered: Type.Optional(
      Type.Boolean({ description: 'Confirms if the order is triggered or not.' }),
    ),
    alert_repeatable: Type.Optional(
      Type.Union([Type.Literal(1), Type.Literal(0)], {
        description: 'Confirms if the alert is enabled to occur more than once.',
      }),
    ),
  },
  { ref: 'alert', description: 'An array containing all alerts as separate objects.' },
)

export type Alert = Static<typeof AlertSchema>

export const AlertActivationRequestSchema = Type.Object(
  {
    alertId: Type.Integer({ description: 'The alert Identifier' }),
    alertActive: Type.Union([Type.Literal(1), Type.Literal(0)], {
      description: 'Set whether or not the alert should be active (1) or inactive (0).',
    }),
  },
  { ref: 'alertActivationRequest' },
)

export type AlertActivationRequest = Static<typeof AlertActivationRequestSchema>

export const AlertActivationResponseSchema = Type.Object(
  {
    request_id: Type.Optional(Type.Integer()),
    order_id: Type.Optional(
      Type.Integer({
        description:
          'The tracking number of the alert. Occasssionally referenced as the alertId or alert_id.\n',
      }),
    ),
    success: Type.Optional(
      Type.Boolean({ description: 'Displays result status of alert request' }),
    ),
    text: Type.Optional(
      Type.String({ description: 'Response message to clarify success status reason.' }),
    ),
    failure_list: Type.Optional(
      Type.String({ description: 'If "success" returns false, will list failed order Ids' }),
    ),
  },
  { ref: 'alertActivationResponse' },
)

export type AlertActivationResponse = Static<typeof AlertActivationResponseSchema>

export const AlertConditionSchema = Type.Object(
  {
    condition_type: Type.Optional(Type.Integer({ description: 'The type of condition set.' })),
    conidex: Type.Optional(
      Type.String({ description: 'Returns conid and exchange in the format "conid@exchange"' }),
    ),
    contract_description_1: Type.Optional(
      Type.String({ description: 'Includes relevant descriptions (if applicable).' }),
    ),
    condition_operator: Type.Optional(
      Type.String({ description: 'Condition operator set for alert.' }),
    ),
    condition_trigger_method: Type.Optional(
      Type.Integer({ description: 'TriggerMethod value set.' }),
    ),
    condition_value: Type.Optional(Type.String({ description: 'Condition value set.' })),
    condition_logic_bind: Type.Optional(
      Type.Boolean({ description: 'Condition logic_bind value set.' }),
    ),
    condition_time_zone: Type.Optional(
      Type.String({ description: 'Condition timeZone value set.' }),
    ),
  },
  { ref: 'alertCondition' },
)

export type AlertCondition = Static<typeof AlertConditionSchema>

export const AlertCreationRequestSchema = Type.Object(
  {
    orderId: Type.Optional(
      Type.Integer({
        description: 'optional; used in case of modification and represent Alert Id',
      }),
    ),
    alertName: Type.String({ description: 'Alert name.' }),
    alertMessage: Type.String({ description: 'Alert message which will be sent' }),
    alertRepeatable: Type.Union([Type.Literal(0), Type.Literal(1)], {
      description:
        "Boolean number (0, 1) signifies if an alert can be triggered more than once. A value of '1' is required for MTA alerts",
    }),
    email: Type.Optional(
      Type.String({ description: 'Email address you want to send email alerts to' }),
    ),
    expireTime: Type.Optional(
      Type.String({
        description:
          'Used with a tif of "GTD" only. Signifies time when the alert should terminate if no alert is triggered.',
      }),
    ),
    iTWSOrdersOnly: Type.Optional(
      Type.Integer({
        description: 'allow (0) or disallow (1) alerts to trigger alerts through the mobile app',
      }),
    ),
    outsideRth: Type.Union([Type.Literal(0), Type.Literal(1)], {
      description:
        'Allow (1) or disallow (0) the alert to be triggered outside of regular trading hours',
    }),
    sendMessage: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description: 'allow (1) or disallow (0) alerts to trigger email messages',
      }),
    ),
    showPopup: Type.Optional(
      Type.Integer({
        description: 'allow (1) or disallow (0) alerts to trigger TWS Pop-up messages',
      }),
    ),
    tif: Type.Union([Type.Literal('GTC'), Type.Literal('GTD')], {
      description: 'Time in Force duration of alert.',
    }),
    conditions: Type.Array(
      Type.Object({
        conidex: Type.String({
          description: 'Concatenation of conid and exchange. Formatted as "conid@exchange"',
          examples: ['265598@SMART'],
        }),
        logicBind: Type.Optional(
          Type.Union([Type.Literal('a'), Type.Literal('o'), Type.Literal('n')], {
            description:
              'Describes how multiple conditions should behave together. Available logic types:\n  * `a` - AND\n  * `o` - OR\n  * `n` - END\n',
            default: 'a',
          }),
        ),
        operator: Type.Union(
          [
            Type.Literal('>='),
            Type.Literal('<='),
            Type.Literal('>'),
            Type.Literal('<'),
            Type.Literal('=='),
          ],
          {
            description: 'Indicates whether the trigger should be above or below the given value.',
          },
        ),
        timeZone: Type.Optional(
          Type.String({ description: 'Only needed for some MTA alert condition.' }),
        ),
        triggerMethod: Type.String({ description: 'Pass the string representation of zero, "0"' }),
        type: Type.Union(
          [
            Type.Literal(1),
            Type.Literal(3),
            Type.Literal(4),
            Type.Literal(5),
            Type.Literal(6),
            Type.Literal(7),
            Type.Literal(8),
            Type.Literal(9),
          ],
          {
            description:
              'Designate what condition type to use. Note the "MTA" types listed are only supported if iTWSOrdersOnly=1 Available condition types:\n  * `1` - Price\n  * `3` - Time\n  * `4` - Margin\n  * `5` - Trade\n  * `6` - Volume\n  * `7` - MTA Market\n  * `8` - MTA Postion\n  * `9` - MTA Account Daily PnL\n',
          },
        ),
        value: Type.Optional(
          Type.String({ description: 'Trigger value based on Type.', default: '*' }),
        ),
      }),
      { description: 'Container for all conditions applied for an alert to trigger.' },
    ),
  },
  { ref: 'alertCreationRequest' },
)

export type AlertCreationRequest = Static<typeof AlertCreationRequestSchema>

export const AlertCreationResponseSchema = Type.Object(
  {
    request_id: Type.Optional(Type.Integer({ description: 'Not applicable' })),
    order_id: Type.Optional(
      Type.Integer({
        description:
          'The tracking number of the alert. Alert identifier internally referenced as order id.',
      }),
    ),
    success: Type.Optional(
      Type.Boolean({ description: 'Displays result status of alert request' }),
    ),
    text: Type.Optional(
      Type.String({ description: 'Response message to clarify submission status.' }),
    ),
    order_status: Type.Optional(Type.String({ description: 'Not applicable' })),
    warning_message: Type.Optional(Type.String({ description: "Returns 'null'" })),
  },
  { ref: 'alertCreationResponse' },
)

export type AlertCreationResponse = Static<typeof AlertCreationResponseSchema>

export const AlertDeletionResponseSchema = Type.Object(
  {
    request_id: Type.Optional(Type.Integer({ description: 'Not applicable' })),
    order_id: Type.Optional(
      Type.Integer({
        description:
          'The tracking number of the alert. Occasssionally referenced as the alertId or alert_id.\n',
      }),
    ),
    success: Type.Optional(
      Type.Boolean({ description: 'Displays result status of alert request' }),
    ),
    text: Type.Optional(
      Type.String({ description: 'Response message to clarify success status reason.' }),
    ),
    failure_list: Type.Optional(
      Type.String({ description: 'If "success" returns false, will list failed order Ids' }),
    ),
  },
  { ref: 'alertDeletionResponse' },
)

export type AlertDeletionResponse = Static<typeof AlertDeletionResponseSchema>

export const AlertDetailsSchema = Type.Object(
  {
    account: Type.Optional(Type.String({ description: "Requestor's account ID" })),
    order_id: Type.Optional(
      Type.Integer({
        description: "Alert's tracking ID. Can be used for modifying or deleting alerts.",
      }),
    ),
    alertName: Type.Optional(Type.String({ description: 'Human readable name of the alert.' })),
    tif: Type.Optional(Type.String({ description: 'Time in Force effective for the Alert' })),
    expire_time: Type.Optional(
      Type.String({ description: 'Returns the UTC formatted date used in GTD orders.' }),
    ),
    alert_active: Type.Optional(
      Type.Union([Type.Literal(1), Type.Literal(0)], {
        description: 'Returns if the alert is active [1] or disabled [0].',
      }),
    ),
    alert_repeatable: Type.Optional(
      Type.Integer({ description: 'Returns if the alert can be sent more than once.' }),
    ),
    alert_email: Type.Optional(
      Type.String({
        description: 'Returns the designated email address for sendMessage functionality.',
      }),
    ),
    alert_send_message: Type.Optional(
      Type.Integer({ description: 'Returns whether or not the alert will send an email.' }),
    ),
    alert_message: Type.Optional(
      Type.String({
        description: 'Returns the body content of what your alert will report once triggered',
      }),
    ),
    alert_show_popup: Type.Optional(
      Type.Integer({
        description: 'Returns whether or not the alert will trigger TWS Pop-up messages',
      }),
    ),
    alert_play_audio: Type.Optional(
      Type.Integer({ description: 'Returns whether or not the alert will play audio' }),
    ),
    order_status: Type.Optional(
      Type.Union([Type.Literal('Presubmitted'), Type.Literal('Submitted')], {
        description: 'represent order statusAlways returns "Presubmitted".',
      }),
    ),
    alert_triggered: Type.Optional(
      Type.Integer({ description: 'Returns whether or not the alert was triggered yet.' }),
    ),
    fg_color: Type.Optional(
      Type.String({ description: 'Foreground color. Not applicable to API.' }),
    ),
    bg_color: Type.Optional(
      Type.String({ description: 'Background color. Not applicable to API.' }),
    ),
    order_not_editable: Type.Optional(
      Type.Boolean({ description: 'Returns if the order can be edited.' }),
    ),
    itws_orders_only: Type.Optional(
      Type.Integer({
        description: 'Returns whether or not the alert will trigger mobile notifications.',
      }),
    ),
    alert_mta_currency: Type.Optional(
      Type.String({
        description: 'Returns currency set for MTA alerts. Only valid for alert type 8 & 9.',
      }),
    ),
    alert_mta_defaults: Type.Optional(
      Type.String({ description: 'Returns current MTA default values.' }),
    ),
    tool_id: Type.Optional(
      Type.Integer({
        description: "Tracking ID for MTA alerts only. Returns 'null' for standard alerts.",
      }),
    ),
    time_zone: Type.Optional(
      Type.String({ description: 'Returned for time-specific conditions.' }),
    ),
    alert_default_type: Type.Optional(
      Type.Integer({
        description: 'Returns default type set for alerts. Configured in Client Portal.',
      }),
    ),
    condition_size: Type.Optional(
      Type.Integer({ description: 'Returns the total number of conditions in the alert.' }),
    ),
    condition_outside_rth: Type.Optional(
      Type.Integer({
        description:
          'Returns whether or not the alert will trigger outside of regular trading hours.',
      }),
    ),
    conditions: Type.Optional(
      Type.Array(AlertConditionSchema, { description: 'Returns all conditions' }),
    ),
  },
  { ref: 'alertDetails', description: 'details of the specified alert' },
)

export type AlertDetails = Static<typeof AlertDetailsSchema>

export const AlertsSchema = Type.Array(AlertSchema, { ref: 'alerts', uniqueItems: true })

export type Alerts = Static<typeof AlertsSchema>

export const AlgoParamSchema = Type.Object(
  {
    guiRank: Type.Optional(
      Type.Integer({ description: 'Positional ranking for the algo. Used for Client Portal.' }),
    ),
    defaultValue: Type.Optional(
      Type.Union([Type.String(), Type.Integer(), Type.Boolean(), Type.Number()], {
        description: 'Default parameter value. Type defined in valueClassName field',
      }),
    ),
    minValue: Type.Optional(Type.Integer()),
    maxValue: Type.Optional(Type.Integer()),
    name: Type.Optional(Type.String({ description: 'Parameter name.' })),
    id: Type.Optional(Type.String({ description: 'Parameter identifier for the algo.' })),
    description: Type.Optional(Type.String()),
    legalStrings: Type.Optional(
      Type.Array(Type.String(), { description: 'Allowed values for the parameter.' }),
    ),
    required: Type.Optional(
      Type.Boolean({
        description: 'States whether the parameter is required for the given algo order to place.',
      }),
    ),
    valueClassName: Type.Optional(
      Type.Union(
        [
          Type.Literal('String'),
          Type.Literal('Boolean'),
          Type.Literal('Time'),
          Type.Literal('Double'),
          Type.Literal('Integer'),
        ],
        { description: 'Returns the variable type of the parameter.' },
      ),
    ),
  },
  { ref: 'algoParam' },
)

export type AlgoParam = Static<typeof AlgoParamSchema>

export const AlgosResponseSchema = Type.Object(
  {
    algos: Type.Optional(
      Type.Array(
        Type.Object({
          name: Type.String({ description: 'Common name of the algo' }),
          id: Type.String({ description: 'Algo identifier used for requests.' }),
          parameters: Type.Optional(Type.Array(AlgoParamSchema)),
        }),
        { description: 'Contains all relevant algos for the contract.' },
      ),
    ),
  },
  { ref: 'algosResponse', description: 'available algos' },
)

export type AlgosResponse = Static<typeof AlgosResponseSchema>

export const AllocationMethodSchema = Type.Optional(
  Type.Union(
    [
      Type.Literal('A'),
      Type.Literal('E'),
      Type.Literal('N'),
      Type.Literal('C'),
      Type.Literal('P'),
      Type.Literal('R'),
      Type.Literal('S'),
    ],
    {
      ref: 'allocationMethod',
      description:
        'Interactive Brokers supports two forms of allocation methods. Allocation methods that have calculations completed by Interactive Brokers, and a set of allocation methods calculated by the user and then specified. IB-computed allocation methods:\n  * `A` - Available Equity\n  * `E` - Equal\n  * `N` - Net Liquidation Value\n\nUser-specified allocation methods:\n  * `C` - Cash Quantity\n  * `P` - Percentage\n  * `R` - Ratios\n  * `S` - Shares\n',
      default: 'N',
    },
  ),
)

export type AllocationMethod = Static<typeof AllocationMethodSchema>

export const AllocationGroupSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Name used to refer to your allocation group. This will be used while placing orders.',
      }),
    ),
    accounts: Type.Optional(
      Type.Array(
        Type.Object({
          amount: Type.Optional(
            Type.Integer({
              description:
                'The total distribution value for each sub-account for user-defined allocation methods.',
            }),
          ),
          name: Type.Optional(
            Type.String({ description: 'The accountId of a given sub-account.' }),
          ),
        }),
        {
          description:
            'Contains a series of objects depicting which accounts are involved and, for user-defined allocation methods, the distribution value for each sub-account.',
        },
      ),
    ),
    default_method: Type.Optional(AllocationMethodSchema),
  },
  { ref: 'allocationGroup' },
)

export type AllocationGroup = Static<typeof AllocationGroupSchema>

export const AllocationGroupsSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(
        Type.Object({
          allocation_method: Type.Optional(AllocationMethodSchema),
          size: Type.Optional(
            Type.Integer({
              description: 'Represents the total number of sub-accounts within the group.',
            }),
          ),
          name: Type.Optional(
            Type.String({ description: 'The name set for the given allocation group.' }),
          ),
        }),
        { description: 'array, which contains all allocation groups under the advisor account' },
      ),
    ),
  },
  { ref: 'allocationGroups' },
)

export type AllocationGroups = Static<typeof AllocationGroupsSchema>

export const AllocationResponseSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ description: 'Response identifier.', examples: ['getAllocation'] }),
    ),
    currency: Type.Optional(
      Type.String({
        description:
          'Three character currency code. Currency of NAV values, as specified in the request.',
        examples: ['USD'],
      }),
    ),
    realtime: Type.Optional(
      Type.Boolean({ description: 'true indicates the response is for current day data.' }),
    ),
    date: Type.Optional(
      Type.String({
        description: 'The as-of date for the NAV and allocations. Formatted as yyyymmdd.',
        examples: ['20240611'],
      }),
    ),
    allocations: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Object({
          long: Type.Optional(
            Type.Object(
              {
                total: Type.Optional(
                  Type.Object({
                    nav: Type.Optional(
                      Type.Number({ description: 'Total NAV for long positions.' }),
                    ),
                    weight: Type.Optional(
                      Type.Number({
                        description:
                          'Total weight for long positions. Multiply by 100 to get as percentage.',
                      }),
                    ),
                  }),
                ),
                items: Type.Optional(
                  Type.Array(
                    Type.Object({
                      id: Type.Optional(
                        Type.String({ description: 'Identifier for the category.' }),
                      ),
                      name: Type.Optional(
                        Type.String({ description: 'English display name of the category.' }),
                      ),
                      nav: Type.Optional(
                        Type.Number({ description: 'Amount held in this category. Precision 8.' }),
                      ),
                      weight: Type.Optional(
                        Type.Number({
                          description:
                            'Proportion of the long portfolio held in this category. Multiply by 100 to get as percentage.',
                        }),
                      ),
                      color: Type.Optional(
                        Type.String({
                          description: 'RGB color code in hex format.',
                          examples: ['#007aa0'],
                        }),
                      ),
                    }),
                    { description: 'Long allocation entries.' },
                  ),
                ),
              },
              { description: 'Long positions allocation breakdown.' },
            ),
          ),
          short: Type.Optional(
            Type.Object(
              {
                total: Type.Optional(
                  Type.Object({
                    nav: Type.Optional(
                      Type.Number({ description: 'Total NAV for short positions.' }),
                    ),
                    weight: Type.Optional(
                      Type.Number({
                        description:
                          'Total weight for short positions. Multiply by 100 to get as percentage.',
                      }),
                    ),
                  }),
                ),
                items: Type.Optional(
                  Type.Array(
                    Type.Object({
                      id: Type.Optional(
                        Type.String({ description: 'Identifier for the category.' }),
                      ),
                      name: Type.Optional(
                        Type.String({ description: 'English display name of the category.' }),
                      ),
                      nav: Type.Optional(
                        Type.Number({ description: 'Amount held in this category. Precision 8.' }),
                      ),
                      weight: Type.Optional(
                        Type.Number({
                          description:
                            'Proportion of the short portfolio held in this category. Multiply by 100 to get as percentage.',
                        }),
                      ),
                      color: Type.Optional(
                        Type.String({
                          description: 'RGB color code in hex format.',
                          examples: ['#007aa0'],
                        }),
                      ),
                    }),
                    { description: 'Short allocation entries.' },
                  ),
                ),
              },
              { description: 'Short positions allocation breakdown.' },
            ),
          ),
        }),
        {
          description:
            'Object keyed by allocation type (FINANCIAL_INSTRUMENT, ASSET_CLASS, SECTOR, REGION, or COUNTRY). When type=ALL is requested, multiple keys may be present.\n',
        },
      ),
    ),
    excluded: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Requested accounts that were not included in the result due to an error.',
      }),
    ),
    warning: Type.Optional(Type.String({ description: 'Warning message, if any.' })),
  },
  { ref: 'allocationResponse' },
)

export type AllocationResponse = Static<typeof AllocationResponseSchema>

export const FundsSchema = Type.Object(
  {
    current_available: Type.Optional(
      Type.String({
        description: 'Describes currently avialable funds in your account for trading.',
      }),
    ),
    current_excess: Type.Optional(
      Type.String({ description: 'Describes total value of the account.' }),
    ),
    'Prdctd Pst-xpry Excss': Type.Optional(
      Type.String({ description: 'Displays predicted post-expiration account value.' }),
    ),
    'Lk Ahd Avlbl Fnds': Type.Optional(
      Type.String({
        description: 'This value reflects your available funds at the next margin change.',
      }),
    ),
    overnight_available: Type.Optional(
      Type.String({ description: 'Describes available funds for overnight trading.' }),
    ),
    overnight_excess: Type.Optional(
      Type.String({
        description:
          'Overnight refers to the window of time after the local market trading day is closed. \n  * `Securities` - Equivalent to regular trading hours. \n   * `Commodities` - Commodities Net Liquidation value. Overnight Maintenance margin.\n',
      }),
    ),
  },
  { ref: 'funds', description: 'Contains commodities specific fund values.' },
)

export type Funds = Static<typeof FundsSchema>

export const AvailableFundsResponseSchema = Type.Object(
  {
    total: Type.Optional(
      Type.Object(
        {
          current_available: Type.Optional(
            Type.String({
              description: 'Describes currently avialable funds in your account for trading.',
            }),
          ),
          current_excess: Type.Optional(
            Type.String({ description: 'Describes total value of the account.' }),
          ),
          'Prdctd Pst-xpry Excss': Type.Optional(
            Type.String({ description: 'Displays predicted post-expiration account value.' }),
          ),
          'Lk Ahd Avlbl Fnds': Type.Optional(
            Type.String({
              description: 'This value reflects your available funds at the next margin change.',
            }),
          ),
          'Lk Ahd Excss Lqdty': Type.Optional(
            Type.String({
              description:
                '* `Securities` - Equity with loan value. Look ahead maintenance margin.\n * `Commodities` - Net Liquidation value. Look ahead maintenance margin.\n',
            }),
          ),
          overnight_available: Type.Optional(
            Type.String({ description: 'Describes available funds for overnight trading.' }),
          ),
          overnight_excess: Type.Optional(
            Type.String({
              description:
                'Overnight refers to the window of time after the local market trading day is closed. \n  * `Securities` - Equivalent to regular trading hours. \n   * `Commodities` - Commodities Net Liquidation value. Overnight Maintenance margin.\n',
            }),
          ),
          buying_power: Type.Optional(
            Type.String({
              description:
                'Describes the total buying power of the account including existing balance with margin.',
            }),
          ),
          leverage: Type.Optional(
            Type.String({ description: 'Describes the total combined leverage.' }),
          ),
          'Lk Ahd Nxt Chng': Type.Optional(
            Type.String({
              description: "Describes when the next 'Look Ahead' calculation will take place.",
            }),
          ),
          day_trades_left: Type.Optional(
            Type.String({
              description:
                'Describes the number of trades remaining before flagging the Pattern Day Trader status. "Unlimited" is used for existing Pattern Day Traders.',
            }),
          ),
        },
        { description: 'total values' },
      ),
    ),
    'Crypto at Paxos': Type.Optional(FundsSchema),
    commodities: Type.Optional(FundsSchema),
    securities: Type.Optional(
      Type.Object(
        {
          current_available: Type.Optional(
            Type.String({
              description: 'Describes currently avialable funds in your account for trading.',
            }),
          ),
          current_excess: Type.Optional(
            Type.String({ description: 'Describes total value of the account.' }),
          ),
          'Prdctd Pst-xpry Excss': Type.Optional(
            Type.String({ description: 'Displays predicted post-expiration account value.' }),
          ),
          SMA: Type.Optional(Type.String()),
          'Lk Ahd Avlbl Fnds': Type.Optional(
            Type.String({
              description: 'This value reflects your available funds at the next margin change.',
            }),
          ),
          'Lk Ahd Excss Lqdty': Type.Optional(
            Type.String({
              description:
                '* `Securities` - Equity with loan value. Look ahead maintenance margin.\n * `Commodities` - Net Liquidation value. Look ahead maintenance margin.\n',
            }),
          ),
          overnight_available: Type.Optional(
            Type.String({ description: 'Describes available funds for overnight trading.' }),
          ),
          overnight_excess: Type.Optional(
            Type.String({
              description:
                'Overnight refers to the window of time after the local market trading day is closed. \n  * `Securities` - Equivalent to regular trading hours. \n   * `Commodities` - Commodities Net Liquidation value. Overnight Maintenance margin.\n',
            }),
          ),
          leverage: Type.Optional(
            Type.String({ description: 'Describes the total combined leverage.' }),
          ),
        },
        { description: 'Contains an overview of Security specific fund values.' },
      ),
    ),
  },
  {
    ref: 'availableFundsResponse',
    description: 'Contains a combined overview of Commidity, Security and Crypto fund values.',
  },
)

export type AvailableFundsResponse = Static<typeof AvailableFundsResponseSchema>

export const BondFiltersResponseSchema = Type.Object(
  {
    bondFilters: Type.Optional(
      Type.Array(
        Type.Object({
          displayText: Type.Optional(
            Type.Union(
              [
                Type.Literal('Maturity Date'),
                Type.Literal('Issue Date'),
                Type.Literal('Coupon'),
                Type.Literal('Currency'),
              ],
              {
                description:
                  'An identifier used to document returned options/values. This can be thought of as a key value.',
              },
            ),
          ),
          columnId: Type.Optional(
            Type.Integer({ description: 'Used for user interfaces. Internal use only.' }),
          ),
          options: Type.Optional(
            Type.Array(
              Type.Object({
                text: Type.Optional(
                  Type.String({
                    description:
                      'In some instances, a text value will be returned, which indicates the standardized value format such as plaintext dates, rather than solely numerical values.',
                  }),
                ),
                value: Type.String({
                  description:
                    'Returns value directly correlating to the displayText key. This may include exchange, maturity date, issue date, coupon, or currency.',
                }),
              }),
              {
                description:
                  'Contains all objects with values corresponding to the parent displayText key.',
              },
            ),
          ),
        }),
        { description: 'Contains all filters pertaining to the given issuerId' },
      ),
    ),
  },
  { ref: 'bondFiltersResponse' },
)

export type BondFiltersResponse = Static<typeof BondFiltersResponseSchema>

export const BrokerageSessionInitRequestSchema = Type.Object(
  {
    publish: Type.Optional(
      Type.Boolean({
        description:
          'publish brokerage session token at the same time when brokerage session initialized. If set false, then session token should be published before calling init. Setting true is preferred way.',
      }),
    ),
    compete: Type.Optional(
      Type.Boolean({
        description:
          'Determines if other brokerage sessions should be disconnected to prioritize this connection.',
      }),
    ),
  },
  { ref: 'brokerageSessionInitRequest' },
)

export type BrokerageSessionInitRequest = Static<typeof BrokerageSessionInitRequestSchema>

export const BrokerageSessionStatusSchema = Type.Object(
  {
    authenticated: Type.Optional(
      Type.Boolean({
        description: 'Returns whether your brokerage session is authenticated or not.',
      }),
    ),
    established: Type.Optional(
      Type.Boolean({
        description:
          'Returns whether your brokerage session is fully established and ready to handle requests. Set to true when the login message is received from underlying brokerage infrastructure, indicating authentication is complete and account information is loaded.',
      }),
    ),
    competing: Type.Optional(
      Type.Boolean({
        description:
          'Returns whether you have a competing brokerage session in another connection.',
      }),
    ),
    connected: Type.Optional(
      Type.Boolean({ description: 'Returns whether you are connected to the gateway or not.' }),
    ),
    message: Type.Optional(
      Type.String({ description: 'A message about your authenticate status if any.' }),
    ),
    MAC: Type.Optional(Type.String({ description: 'Device MAC information.' })),
    serverInfo: Type.Optional(
      Type.Object({
        serverName: Type.Optional(
          Type.String({ description: 'IBKR server information. Internal use only.' }),
        ),
        serverVersion: Type.Optional(
          Type.String({ description: 'IBKR version information. Internal use only.' }),
        ),
      }),
    ),
    hardware_info: Type.Optional(Type.String({ description: 'Client Portal use only.' })),
    fail: Type.Optional(
      Type.String({
        description: 'Returns the reason for failing to retrieve authentication status.',
      }),
    ),
  },
  { ref: 'brokerageSessionStatus' },
)

export type BrokerageSessionStatus = Static<typeof BrokerageSessionStatusSchema>

export const TwsInvestDivestCashTransferSchema = Type.Object(
  {
    account: Type.Optional(Type.String({ description: 'Account the cash transfer applies to.' })),
    amt: Type.Optional(
      Type.String({ description: 'Amount of cash to transfer, expressed in `ccy`.' }),
    ),
    batchNumber: Type.Optional(
      Type.Integer({ description: 'Batch grouping used to order the submitted transfers.' }),
    ),
    ccy: Type.Optional(Type.String({ description: 'Currency of the cash transfer (ISO 4217).' })),
    destinationModel: Type.Optional(Type.String({ description: 'Model receiving the cash.' })),
    sourceModel: Type.Optional(
      Type.String({
        description: 'Model supplying the cash (e.g. `Core` for the independent cash pool).',
      }),
    ),
  },
  {
    ref: 'twsInvestDivestCashTransfer',
    description:
      'Cash transfer between a source and destination model produced by the TWS invest/divest planner.',
  },
)

export type TwsInvestDivestCashTransfer = Static<typeof TwsInvestDivestCashTransferSchema>

export const CashAnalyzerResponseSchema = Type.Object(
  {
    cashTransfers: Type.Optional(
      Type.Array(TwsInvestDivestCashTransferSchema, {
        description: 'Cash transfers required by the current allocation plan.',
      }),
    ),
    error: Type.Optional(
      Type.Union([
        Type.String({ description: 'Error message produced by the analyzer, or `null` if none.' }),
        Type.Null(),
      ]),
    ),
    fxconvorders: Type.Optional(
      Type.Array(Type.Object({}), {
        description: 'FX conversion orders required to fund the plan.',
      }),
    ),
    marginWarning: Type.Optional(
      Type.Boolean({ description: 'True if the plan would trigger a margin warning.' }),
    ),
    reqID: Type.Optional(
      Type.Integer({ description: 'Request identifier echoed from the originating request.' }),
    ),
    subscriptionStatus: Type.Optional(
      Type.Integer({ description: 'Describes if the model is in polling mode.' }),
    ),
    success: Type.Optional(
      Type.Boolean({ description: 'Signifies that the analyzer completed successfully.' }),
    ),
    transfersInstructionId: Type.Optional(
      Type.Integer({
        description:
          'Identifier that groups the resulting transfers; supply to downstream submit endpoints.',
      }),
    ),
  },
  {
    ref: 'cashAnalyzerResponse',
    description:
      'Response envelope returned by `/fa/model/cash-analyzer`, summarizing the cash transfers, FX conversion orders, and margin warnings for the currently pending model allocation plan.\n',
  },
)

export type CashAnalyzerResponse = Static<typeof CashAnalyzerResponseSchema>

export const CategoryTreeResponseSchema = Type.Object(
  {
    categories: Type.Optional(
      Type.Object(
        {
          categoryId: Type.Optional(
            Type.Object(
              {
                name: Type.Optional(Type.String({ description: 'Category name.' })),
                parent_id: Type.Optional(
                  Type.String({ description: 'Identifier of parent category (if applicable).' }),
                ),
                markets: Type.Optional(
                  Type.Object(
                    {
                      name: Type.Optional(
                        Type.String({ description: "Market contract's full name." }),
                      ),
                      symbol: Type.Optional(
                        Type.String({ description: "Market contract's trading symbol." }),
                      ),
                      exchange: Type.Optional(
                        Type.String({ description: "Market contract's listing exchange." }),
                      ),
                      conid: Type.Optional(
                        Type.Integer({ description: 'Market contract identifier.' }),
                      ),
                    },
                    { description: 'List of affiliated markets (if applicable).' },
                  ),
                ),
              },
              { description: 'Category identifier.' },
            ),
          ),
        },
        {
          description: 'A JSON object containing all category IDs and their relevant information.',
        },
      ),
    ),
  },
  { ref: 'categoryTreeResponse' },
)

export type CategoryTreeResponse = Static<typeof CategoryTreeResponseSchema>

export const IndividualComboPositionSchema = Type.Object(
  {
    acctId: Type.Optional(
      Type.String({
        description: 'IB accountId of an account with a position in the requested conid.',
      }),
    ),
    assetClass: Type.Optional(
      Type.String({ description: 'Asset class of the requested instrument.' }),
    ),
    avgCost: Type.Optional(
      Type.Number({ description: "The account's average cost for its position." }),
    ),
    avgPrice: Type.Optional(
      Type.Number({ description: "The account's average price for its position." }),
    ),
    conExchMap: Type.Optional(Type.Array(Type.Any())),
    conid: Type.Optional(Type.Integer({ description: 'IB contract ID for the instrument.' })),
    contractDesc: Type.Optional(
      Type.String({ description: 'Human-readable description of the instrument.' }),
    ),
    currency: Type.Optional(
      Type.String({ description: 'Currency in which the instrument trades.' }),
    ),
    exchs: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    exerciseStyle: Type.Optional(
      Type.Union([Type.String({ description: 'Style of exercise for options.' }), Type.Null()]),
    ),
    expiry: Type.Optional(Type.String({ description: 'Expiration of instrument, if applicable.' })),
    mktPrice: Type.Optional(
      Type.Number({
        description: "Current market price of the instrument, in the instrument's currency.",
      }),
    ),
    mktValue: Type.Optional(
      Type.Number({
        description:
          "Current market value of the account's position in the instrument, in the instrument's currency.",
      }),
    ),
    multiplier: Type.Optional(
      Type.Number({ description: "Instrument's multiplier, if applicable." }),
    ),
    position: Type.Optional(
      Type.Number({ description: 'Size of position in units of instrument.' }),
    ),
    putOrCall: Type.Optional(
      Type.Union([Type.Literal('P'), Type.Literal('C'), Type.Literal('None')], {
        description: 'The right of an options contract, if applicable.',
      }),
    ),
    realizedPnl: Type.Optional(
      Type.Number({ description: "Realized PnL for the instrument in the instrument's currency." }),
    ),
    strike: Type.Optional(
      Type.String({ description: 'Strike price, if applicable. Returned as string.' }),
    ),
    undConid: Type.Optional(
      Type.Integer({ description: 'Contract ID of underlying instrument, if applicable.' }),
    ),
    unrealizedPnl: Type.Optional(
      Type.Number({ description: 'Unrealized PnL for the instrument in the account.' }),
    ),
  },
  { ref: 'individualComboPosition' },
)

export type IndividualComboPosition = Static<typeof IndividualComboPositionSchema>

export const ComboPositionResponseSchema = Type.Array(
  Type.Object({
    description: Type.Optional(
      Type.String({ description: 'The ratio and conids included in the position.' }),
    ),
    legs: Type.Optional(
      Type.Array(
        Type.Object({
          conid: Type.Optional(
            Type.String({ description: 'Contract identifier of the given leg.' }),
          ),
          ratio: Type.Optional(
            Type.Integer({ description: 'Ratio of the leg compared to the quantity.' }),
          ),
        }),
        { description: 'List of the legs that make up a position.' },
      ),
    ),
    name: Type.Optional(
      Type.String({ description: 'Internal identifier of a combination position.' }),
    ),
    positions: Type.Optional(
      Type.Array(IndividualComboPositionSchema, {
        description: 'List of the positions that make up a combination.',
      }),
    ),
  }),
  {
    ref: 'comboPositionResponse',
    description: 'Array of objects each containing a single combo position.',
  },
)

export type ComboPositionResponse = Static<typeof ComboPositionResponseSchema>

export const ContractInfoSchema = Type.Object(
  {
    cfi_code: Type.Optional(
      Type.String({ description: 'Classification of Financial Instrument codes' }),
    ),
    symbol: Type.Optional(Type.String({ description: 'Underlying symbol' })),
    cusip: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Returns the CUSIP for the given instrument. Only used in BOND trading.',
        }),
        Type.Null(),
      ]),
    ),
    expiry_full: Type.Optional(
      Type.String({ description: 'Returns the expiration month of the contract.' }),
    ),
    con_id: Type.Optional(
      Type.Integer({ description: 'Indicates the contract identifier of the given contract.' }),
    ),
    maturity_date: Type.Optional(
      Type.String({ description: 'Indicates the final maturity date of the given contract.' }),
    ),
    industry: Type.Optional(
      Type.String({ description: 'Specific group of companies or businesses.' }),
    ),
    instrument_type: Type.Optional(Type.String({ description: 'Asset class of the instrument.' })),
    trading_class: Type.Optional(
      Type.String({ description: 'Designated trading class of the contract.' }),
    ),
    valid_exchanges: Type.Optional(
      Type.String({ description: 'Comma separated list of support exchanges or trading venues.' }),
    ),
    allow_sell_long: Type.Optional(
      Type.Boolean({ description: 'Allowed to sell shares you own.' }),
    ),
    is_zero_commission_security: Type.Optional(
      Type.Boolean({ description: 'Indicates if the contract supports zero commission trading.' }),
    ),
    local_symbol: Type.Optional(
      Type.String({
        description: "Contract's symbol from primary exchange. For options it is the OCC symbol.",
      }),
    ),
    contract_clarification_type: Type.Optional(Type.String()),
    classifier: Type.Optional(Type.String()),
    currency: Type.Optional(Type.String({ description: 'Base currency contract is traded in.' })),
    text: Type.Optional(
      Type.String({
        description: 'Indicates the display name of the contract, as shown with Client Portal.',
      }),
    ),
    underlying_con_id: Type.Optional(
      Type.Integer({ description: 'Underlying contract identifier for the requested contract.' }),
    ),
    r_t_h: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the contract can be traded outside regular trading hours or not.',
      }),
    ),
    multiplier: Type.Optional(
      Type.String({ description: 'Indicates the multiplier of the contract.' }),
    ),
    underlying_issuer: Type.Optional(
      Type.String({ description: 'Indicates the issuer of the underlying.' }),
    ),
    contract_month: Type.Optional(
      Type.String({ description: 'Indicates the year and month the contract expires.' }),
    ),
    company_name: Type.Optional(
      Type.String({ description: 'Indicates the name of the company or index.' }),
    ),
    smart_available: Type.Optional(
      Type.Boolean({ description: 'Indicates if the contract can be smart routed or not.' }),
    ),
    exchange: Type.Optional(
      Type.String({
        description: 'Indicates the primary exchange for which the contract can be traded.',
      }),
    ),
    category: Type.Optional(
      Type.String({ description: 'Indicates the industry category of the instrument.' }),
    ),
  },
  { ref: 'contractInfo' },
)

export type ContractInfo = Static<typeof ContractInfoSchema>

export const ContractRulesSchema = Type.Object(
  {
    algoEligible: Type.Optional(
      Type.Boolean({ description: 'Indicates if the contract can trade algos or not.' }),
    ),
    allOrNoneEligible: Type.Optional(
      Type.Boolean({ description: 'indicates all or non option is eligible for given contract.' }),
    ),
    costReport: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether or not a cost report has been requested (Client Portal only).',
      }),
    ),
    canTradeAcctIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Indicates permitted accountIDs that may trade the contract.',
      }),
    ),
    error: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'If rules information can not be received for any reason, it will be expressed here.',
        }),
        Type.Null(),
      ]),
    ),
    orderTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('limit'),
          Type.Literal('midprice'),
          Type.Literal('market'),
          Type.Literal('stop'),
          Type.Literal('stop_limit'),
          Type.Literal('mit'),
          Type.Literal('lit'),
          Type.Literal('trailing_stop'),
          Type.Literal('trailing_stop_limit'),
          Type.Literal('relative'),
          Type.Literal('marketonclose'),
          Type.Literal('limitonclose'),
        ]),
        { description: 'Indicates permitted order types for use with standard quantity trading.' },
      ),
    ),
    ibAlgoTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('limit'),
          Type.Literal('stop_limit'),
          Type.Literal('lit'),
          Type.Literal('trailing_stop_limit'),
          Type.Literal('relative'),
          Type.Literal('marketonclose'),
          Type.Literal('limitonclose'),
        ]),
        { description: 'Indicates permitted algo types for use with the given contract.' },
      ),
    ),
    fraqTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('limit'),
          Type.Literal('market'),
          Type.Literal('stop'),
          Type.Literal('stop_limit'),
          Type.Literal('mit'),
          Type.Literal('lit'),
          Type.Literal('trailing_stop'),
          Type.Literal('trailing_stop_limit'),
        ]),
        { description: 'Indicates permitted order types for use with fractional trading.' },
      ),
    ),
    forceOrderPreview: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the order preview is forced upon the user before submission.',
      }),
    ),
    cqtTypes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('limit'),
          Type.Literal('market'),
          Type.Literal('stop'),
          Type.Literal('stop_limit'),
          Type.Literal('mit'),
          Type.Literal('lit'),
          Type.Literal('trailing_stop'),
          Type.Literal('trailing_stop_limit'),
        ]),
        { description: 'Indicates accepted order types for use with cash quantity.' },
      ),
    ),
    orderDefaults: Type.Optional(
      Type.Object(
        {
          LMT: Type.Optional(
            Type.Object({
              LP: Type.Optional(
                Type.String({ description: 'Indicates a Limit Price default value.' }),
              ),
            }),
          ),
        },
        { description: 'Indicates default order type for the given security type.' },
      ),
    ),
    orderTypesOutside: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('limit'),
          Type.Literal('stop_limit'),
          Type.Literal('lit'),
          Type.Literal('trailing_stop_limit'),
          Type.Literal('relative'),
        ]),
        {
          description: 'Indicates permitted order types for use outside of regular trading hours.',
        },
      ),
    ),
    defaultSize: Type.Optional(
      Type.Integer({ description: 'Default total quantity value for orders.' }),
    ),
    cashSize: Type.Optional(Type.Integer({ description: 'Default cash value quantity.' })),
    sizeIncrement: Type.Optional(
      Type.Integer({ description: 'Indicates quantity increase for the contract.' }),
    ),
    tifTypes: Type.Optional(
      Type.Array(
        Type.String({
          description:
            'Defines supported time in force values by order types.  Returned in the format of `{TIF}/{OrderType},{OrderType}`. If an `a` is displayed, the tif is supported with algos. If an `o` is displayed, the tif is supported outside of regular trading hours.\n',
        }),
        { description: 'Indicates allowed tif types supported for the contract.' },
      ),
    ),
    fractionsInTif: Type.Optional(
      Type.Boolean({
        description:
          'When true, fractional and cash-quantity support depends on the TIF.  Fractional size is allowed only if the selected tifTypes entry has fqt and the order type is in fraqTypes.  Cash quantity is allowed only if the entry has cqt and the order type is cqtTypes. When the field is absent, the existing behavior applies.\n',
      }),
    ),
    tifDefaults: Type.Optional(
      Type.Object(
        {
          TIF: Type.Optional(
            Type.Union(
              [
                Type.Literal('DAY'),
                Type.Literal('IOC'),
                Type.Literal('GTC'),
                Type.Literal('OPG'),
                Type.Literal('PAX'),
                Type.Literal('ERL'),
                Type.Literal('EPD'),
              ],
              { description: 'The default TIF type for orders.' },
            ),
          ),
          SIZE: Type.Optional(Type.String({ description: 'The default size value for orders.' })),
          DEFAULT_ACCT: Type.Optional(
            Type.String({ description: 'default account (multi account only)' }),
          ),
          PMALGO: Type.Optional(Type.Boolean()),
        },
        {
          description:
            "Object containing details about your TIF value defaults. These defaults can be viewed and modified in TWS's within the Global Configuration.\n",
        },
      ),
    ),
    limitPrice: Type.Optional(
      Type.Number({ description: 'Default limit price for the given contract.' }),
    ),
    stopPrice: Type.Optional(
      Type.Number({ description: 'Default stop price for the given contract.' }),
    ),
    orderOrigination: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Order origin designation for US securities options and Options Clearing Corporation',
        }),
        Type.Null(),
      ]),
    ),
    preview: Type.Optional(
      Type.Boolean({
        description: 'Indicates if the order preview is required (for client portal only)',
      }),
    ),
    displaySize: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Standard display increment rule for the instrument.' }),
        Type.Null(),
      ]),
    ),
    fraqInt: Type.Optional(
      Type.Integer({ description: 'Indicates decimal places for fractional order size.' }),
    ),
    cashCcy: Type.Optional(
      Type.String({ description: 'Indicates base currency for the instrument.' }),
    ),
    cashQtyIncr: Type.Optional(
      Type.Integer({ description: 'Indicates cash quantity increment rules.' }),
    ),
    priceMagnifier: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            "Signifies the magnifier of a given contract. This is separate from the price multiplier, and will typically return 'null'\n",
        }),
        Type.Null(),
      ]),
    ),
    negativeCapable: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if the value of the contract can be negative (true) or if it is always positive (false).',
      }),
    ),
    incrementType: Type.Optional(
      Type.Integer({ description: 'Indicates the type of increment style.' }),
    ),
    incrementRules: Type.Optional(
      Type.Array(
        Type.Object({
          lowerEdge: Type.Optional(
            Type.Integer({
              description:
                'If the current mark price of the instrument is at or above the lower edge, the given increment value is used for order prices.',
            }),
          ),
          increment: Type.Optional(
            Type.Integer({
              description:
                'The price of the instrument must be submitted as a mulitple of the increment value.',
            }),
          ),
        }),
        { description: 'Indicates increment rule values including lowerEdge and increment value.' },
      ),
    ),
    hasSecondary: Type.Optional(Type.Boolean()),
    modTypes: Type.Optional(
      Type.Array(Type.Any(), {
        description: 'Lists the available order types supported when modifying the order.',
      }),
    ),
    increment: Type.Optional(Type.Number({ description: 'Minimum increment values for prices' })),
    incrementDigits: Type.Optional(
      Type.Integer({ description: 'Number of decimal places to indicate the increment value.' }),
    ),
  },
  { ref: 'contractRules', description: 'detailed contract information' },
)

export type ContractRules = Static<typeof ContractRulesSchema>

export const CurrencyPairsSchema = Type.Record(
  Type.String(),
  Type.Array(
    Type.Object({
      symbol: Type.Optional(
        Type.String({ description: 'The official symbol of the given currency pair.' }),
      ),
      conid: Type.Optional(
        Type.Integer({
          description: 'The official contract identifier of the given currency pair.',
        }),
      ),
      ccyPair: Type.Optional(Type.String({ description: 'Returns the symbol counterpart.' })),
    }),
  ),
  { ref: 'currencyPairs' },
)

export type CurrencyPairs = Static<typeof CurrencyPairsSchema>

export const DeliveryOptionsSchema = Type.Object(
  {
    E: Type.Optional(
      Type.Array(
        Type.Object({
          NM: Type.Optional(
            Type.String({ description: 'Returns the human readable device name.' }),
          ),
          I: Type.Optional(Type.String({ description: 'Returns the deice identifier.' })),
          UI: Type.Optional(Type.String({ description: 'Returns the unique device ID.' })),
          A: Type.Optional(Type.String({ description: 'Device is enabled or not.' })),
        }),
        { description: 'Returns an array of device information.' },
      ),
    ),
    M: Type.Optional(Type.Integer({ description: 'Email option is enabled or not.' })),
  },
  { ref: 'deliveryOptions' },
)

export type DeliveryOptions = Static<typeof DeliveryOptionsSchema>

export const DetailedContractInformationSchema = Type.Object(
  {
    currencyType: Type.Optional(
      Type.String({
        description:
          'Confirms if the currency type. If trading exclusively in your base currency, "base" will be returned.',
      }),
    ),
    rc: Type.Optional(
      Type.Integer({ description: 'Returns the data identifier (Internal Use Only).' }),
    ),
    view: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Returns the accountIds being viewed and returned.',
      }),
    ),
    nd: Type.Optional(Type.Integer({ description: 'Returns the total data points.' })),
    id: Type.Optional(
      Type.String({ description: 'Returns the request identifier, getPerformanceAllPeriods.' }),
    ),
    included: Type.Optional(
      Type.Array(Type.String(), { description: 'Returns an array containing accounts reviewed.' }),
    ),
    pm: Type.Optional(
      Type.String({
        description: 'Portfolio Measure. Used to indicate TWR or MWR values returned.',
      }),
    ),
  },
  {
    ref: 'detailedContractInformation',
    additionalProperties: Type.Object(
      {
        lastSuccessfulUpdate: Type.Optional(
          Type.String({
            description:
              'Returns the datetime in EST of the last successful call to the /pa endpoint.',
          }),
        ),
        start: Type.Optional(
          Type.String({ description: 'Returns the start date of the request range.' }),
        ),
        periods: Type.Optional(
          Type.Array(Type.String(), {
            description: 'Returns the valid period values returned by the /pa/allperiods endpoint.',
          }),
        ),
        end: Type.Optional(
          Type.String({ description: 'Returns the end date of the request range.' }),
        ),
        baseCurrency: Type.Optional(
          Type.String({ description: 'Clarifies the base currency of the primary accountId.' }),
        ),
      },
      {
        additionalProperties: Type.Object(
          {
            cps: Type.Optional(
              Type.Array(Type.Number(), {
                description:
                  'Returns the object containing the Cumulative performance data. Correlates to the same index position of data reutnred by the "nav" field.',
              }),
            ),
            dates: Type.Optional(
              Type.Array(Type.String(), {
                description: 'Returns the dates corresponding to the frequency of data.',
              }),
            ),
            freq: Type.Optional(
              Type.String({ description: 'Returns the determining frequency of the data range.' }),
            ),
            nav: Type.Optional(
              Type.Array(Type.Number(), {
                description:
                  'Net asset value data for the account or consolidated accounts. NAV data is not applicable to benchmarks.',
              }),
            ),
            startNav: Type.Optional(
              Type.Object(
                {
                  date: Type.Optional(
                    Type.String({
                      description: "Returns the starting date for the current period's NAV range.",
                    }),
                  ),
                  val: Type.Optional(
                    Type.Integer({
                      description:
                        'Returns the inital NAV value of {Period Range} from the current date.',
                    }),
                  ),
                },
                { description: 'Returns the starting data for the current NAV details.' },
              ),
            ),
          },
          { description: 'Returns the performance data for the given period value.' },
        ),
        description: 'Contains the relevant performance data for the specified accountId.',
      },
    ),
  },
)

export type DetailedContractInformation = Static<typeof DetailedContractInformationSchema>

export const DisclaimerInfoSchema = Type.Object(
  {
    FC: Type.Optional(
      Type.String({ description: 'Returns the Typecode for the given disclaimer.' }),
    ),
    DT: Type.Optional(Type.String({ description: 'Returns the Disclaimer message.' })),
  },
  { ref: 'disclaimerInfo' },
)

export type DisclaimerInfo = Static<typeof DisclaimerInfoSchema>

export const DynAccountSearchResponseSchema = Type.Object(
  {
    matchedAccounts: Type.Optional(
      Type.Array(
        Type.Object({
          accountId: Type.Optional(
            Type.String({
              description: 'Returns a matching account ID that corresponds to the matching value.',
            }),
          ),
          alias: Type.Optional(
            Type.String({
              description:
                'Returns the corresponding alias or alternative name for the specific account ID. May be a duplicate of the accountId value in most cases.',
            }),
          ),
          allocationId: Type.Optional(
            Type.String({
              description: 'Returns the allocation identifier used internally for the account.',
            }),
          ),
        }),
        {
          description:
            'Contains a series of objects that pertain to the account information requested.',
        },
      ),
    ),
    pattern: Type.Optional(
      Type.String({ description: 'Displays the searchPattern used for the request.' }),
    ),
  },
  { ref: 'dynAccountSearchResponse' },
)

export type DynAccountSearchResponse = Static<typeof DynAccountSearchResponseSchema>

export const ErrorOnlyResponseSchema = Type.Object(
  { error: Type.Optional(Type.String({ description: 'error reason' })) },
  { ref: 'errorOnlyResponse' },
)

export type ErrorOnlyResponse = Static<typeof ErrorOnlyResponseSchema>

export const ErrorResponse2Schema = Type.Object(
  {
    error: Type.Optional(Type.String({ description: 'error reason' })),
    statusCode: Type.Optional(Type.Integer({ description: 'mimic response status code' })),
  },
  { ref: 'errorResponse' },
)

export type ErrorResponse2 = Static<typeof ErrorResponse2Schema>

export const FailedTickleResponseSchema = Type.Object(
  {
    error: Type.Optional(
      Type.String({ description: 'reason why tickle was accepted by not processed' }),
    ),
  },
  { ref: 'failedTickleResponse' },
)

export type FailedTickleResponse = Static<typeof FailedTickleResponseSchema>

export const FeaturesSchema = Type.Object(
  {
    symbol: Type.Optional(
      Type.Array(
        Type.Object({
          symbol: Type.Optional(Type.String({ description: 'The requested symbol value.' })),
          conid: Type.Optional(
            Type.Integer({ description: 'Contract identifier for the specific symbol' }),
          ),
          underlyingConid: Type.Optional(
            Type.Integer({
              description: "Contract identifier for the future's underlying contract.",
            }),
          ),
          expirationDate: Type.Optional(
            Type.Integer({ description: 'Expiration date of the specific future contract.' }),
          ),
          ltd: Type.Optional(
            Type.Integer({ description: 'Last trade date of the future contract.' }),
          ),
          shortFuturesCutOff: Type.Optional(
            Type.Integer({
              description: 'Represents the final day for contract rollover for shorted futures.',
            }),
          ),
          longFuturesCutOff: Type.Optional(
            Type.Integer({
              description: 'Represents the final day for contract rollover for long futures.',
            }),
          ),
        }),
        {
          description:
            'Displayed as the string of your symbol Contains a series of objects for each symbol that matches the requested.\n',
        },
      ),
    ),
  },
  { ref: 'features' },
)

export type Features = Static<typeof FeaturesSchema>

export const ForecastDetailsResponseSchema = Type.Object(
  {
    conid_yes: Type.Optional(
      Type.Integer({ description: 'Contract identifier of "yes" contract' }),
    ),
    conid_no: Type.Optional(Type.Integer({ description: 'Contract identifier of "no" contract' })),
    question: Type.Optional(
      Type.String({ description: 'Contract question (i.e. "Will this happen on this date?")' }),
    ),
    side: Type.Optional(Type.String({ description: '"Y" or "N", yes or no contract.' })),
    strike_label: Type.Optional(Type.String({ description: 'Strike label to display.' })),
    strike: Type.Optional(Type.Integer({ description: 'Contract strike.' })),
    exchange: Type.Optional(Type.String({ description: 'Contract exchange.' })),
    expiration: Type.Optional(
      Type.String({ description: 'Contract expiration date in YYYYMMDD format.' }),
    ),
    symbol: Type.Optional(Type.String({ description: 'Contract symbol.' })),
    category: Type.Optional(
      Type.String({
        description: 'The affiliated market category declared in /forecast/category/tree.',
      }),
    ),
    logo_category: Type.Optional(
      Type.String({ description: 'Logo category to use in logo service to get image.' }),
    ),
    measured_period: Type.Optional(Type.String({ description: 'measured period' })),
    market_name: Type.Optional(Type.String({ description: "name of contract's market." })),
    underlying_conid: Type.Optional(
      Type.Integer({ description: 'Immediate underlier to contract (i.e. future conid for FOPs)' }),
    ),
    payout: Type.Optional(Type.Number({ description: 'Ratio of payout scaling.' })),
  },
  { ref: 'forecastDetailsResponse' },
)

export type ForecastDetailsResponse = Static<typeof ForecastDetailsResponseSchema>

export const ForecastMarketResponseSchema = Type.Object(
  {
    market_name: Type.Optional(Type.String({ description: 'Market contract identifier.' })),
    exchange: Type.Optional(
      Type.String({ description: 'Exchange that was passed in request or determined internally.' }),
    ),
    symbol: Type.Optional(Type.String({ description: 'Market symbol.' })),
    logo_category: Type.Optional(
      Type.String({ description: 'Logo category to use in logo service to retrieve image.' }),
    ),
    exclude_historical_data: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether UI should or should not display underlying chart.',
      }),
    ),
    payout: Type.Optional(Type.Number({ description: 'Ratio of payout scaling.' })),
    contracts: Type.Optional(
      Type.Array(
        Type.Object({
          conid: Type.Optional(Type.Integer({ description: 'Market contract identifier.' })),
          side: Type.Optional(
            Type.String({ description: '"Y" or "N" denoting a Yes or No contract.' }),
          ),
          expiration: Type.Optional(
            Type.String({ description: 'Contract expiration date in YYYYMMDD format.' }),
          ),
          strike: Type.Optional(Type.Integer({ description: 'Contract strike price.' })),
          strike_label: Type.Optional(Type.String({ description: 'Strike label to display.' })),
          expiry_label: Type.Optional(
            Type.String({ description: 'Label UI to show for the expiration tabs.' }),
          ),
          underlying_conid: Type.Optional(
            Type.Integer({
              description: 'Immediate underlier to contract (i.e. future conid for FOPs).',
            }),
          ),
          time_specifier: Type.Optional(
            Type.String({ description: 'Specified date of expiration.' }),
          ),
        }),
        { description: 'List of contracts matching the requested market.' },
      ),
    ),
  },
  { ref: 'forecastMarketResponse' },
)

export type ForecastMarketResponse = Static<typeof ForecastMarketResponseSchema>

export const ForecastRulesResponseSchema = Type.Object(
  {
    asset_class: Type.Optional(Type.String({ description: 'Product asset class.' })),
    description: Type.Optional(Type.String({ description: 'Long product description.' })),
    market_name: Type.Optional(Type.String({ description: "Name of the contract's market." })),
    measured_period: Type.Optional(
      Type.String({ description: 'Measured period of the contract.' }),
    ),
    threshold: Type.Optional(
      Type.String({ description: 'Either strike or strike label depending on contract type.' }),
    ),
    source_agency: Type.Optional(
      Type.String({ description: "Name of the contract's source agency." }),
    ),
    data_and_resolution_link: Type.Optional(
      Type.String({ description: 'Link to data from source agency.' }),
    ),
    last_trade_time: Type.Optional(
      Type.Integer({ description: 'last trade time in epoch seconds.' }),
    ),
    product_code: Type.Optional(Type.String({ description: 'Product code (symbol).' })),
    market_rules_link: Type.Optional(
      Type.String({ description: 'Link to market rules document.' }),
    ),
    release_time: Type.Optional(Type.Integer({ description: 'Release time in epoch seconds.' })),
    payout_time: Type.Optional(Type.Integer({ description: 'Payout time in epoch seconds.' })),
    payout: Type.Optional(Type.String({ description: 'Formatted payout amount.' })),
    price_increment: Type.Optional(
      Type.String({ description: 'Formatted price increment amount.' }),
    ),
    exchange_timezone: Type.Optional(Type.String({ description: 'Exchange timezone.' })),
  },
  { ref: 'forecastRulesResponse' },
)

export type ForecastRulesResponse = Static<typeof ForecastRulesResponseSchema>

export const ForecastSchedulesResponseSchema = Type.Object(
  {
    timezone: Type.Optional(Type.String({ description: 'Exchange timezone of event contract.' })),
    trading_schedules: Type.Optional(
      Type.Array(
        Type.Object({
          day_of_week: Type.Optional(
            Type.String({
              description: 'Provides the day of the week corresponding to the trading schedule.',
            }),
          ),
          trading_times: Type.Optional(
            Type.Array(
              Type.Object({
                open: Type.Optional(
                  Type.String({ description: 'The opening time for the given trading session.' }),
                ),
                close: Type.Optional(
                  Type.String({ description: 'The closing time for the given trading session.' }),
                ),
              }),
              {
                description:
                  'List containing the opening times for the event contract. Multiple trading blocks may be returned if the contract has an intraday trading closure.',
              },
            ),
          ),
        }),
        { description: 'List containing trading objects for each date.' },
      ),
    ),
  },
  { ref: 'forecastSchedulesResponse' },
)

export type ForecastSchedulesResponse = Static<typeof ForecastSchedulesResponseSchema>

export const FyiEnableDeviceOptionSchema = Type.Object(
  {
    deviceName: Type.Optional(Type.String()),
    deviceId: Type.Optional(Type.String()),
    uiName: Type.Optional(Type.String()),
    enabled: Type.Optional(Type.Boolean({ description: 'enable or disable device' })),
  },
  { ref: 'fyiEnableDeviceOption' },
)

export type FyiEnableDeviceOption = Static<typeof FyiEnableDeviceOptionSchema>

export const FyiSettingsSchema = Type.Array(
  Type.Object({
    A: Type.Optional(
      Type.Integer({
        description:
          'Returns ony if the subscription can be disabled/enabled manually. See /fyi/settings/{typecode} for how to enable/disable.\n',
      }),
    ),
    FC: Type.Optional(
      Type.String({ description: 'Fyi code for enabling or disabling the notification.' }),
    ),
    H: Type.Optional(Type.Integer({ description: 'Disclaimer if the notification was read.' })),
    FD: Type.Optional(Type.String({ description: 'Returns a detailed description of the topic.' })),
    FN: Type.Optional(
      Type.String({ description: 'Returns a human readable title for the notification.' }),
    ),
  }),
  { ref: 'fyiSettings' },
)

export type FyiSettings = Static<typeof FyiSettingsSchema>

export const FyiVTSchema = Type.Object(
  {
    V: Type.Optional(Type.Integer({ description: 'Returns 1 to state message was acknowledged.' })),
    T: Type.Optional(Type.Integer({ description: 'Returns the time in ms to complete the edit.' })),
  },
  { ref: 'fyiVT' },
)

export type FyiVT = Static<typeof FyiVTSchema>

export const GetInvestedAccountsSummarySchema = Type.Object(
  {
    accountList: Type.Optional(
      Type.Array(
        Type.Object({
          account: Type.Optional(
            Type.String({ description: 'Account identifier (account number)' }),
          ),
          accountModelNlv: Type.Optional(
            Type.String({
              description: 'Net liquidation value for positions in the current model portfolio',
            }),
          ),
          accountOtherModelsNlv: Type.Optional(
            Type.String({
              description: 'Net liquidation value for positions in other model portfolios',
            }),
          ),
          alias: Type.Optional(
            Type.String({
              description: 'User-defined alias for the account (empty string if not set)',
            }),
          ),
          baseCcyAccount: Type.Optional(
            Type.String({ description: 'Base currency for this account (ISO 4217 currency code)' }),
          ),
          baseCcyAccountPrecision: Type.Optional(
            Type.String({
              description: 'Precision for the account base currency (decimal places)',
            }),
          ),
          exchangeRate: Type.Optional(
            Type.Number({
              description: 'Exchange rate from account base currency to master base currency',
            }),
          ),
          cashInIndependentNlv: Type.Optional(
            Type.String({ description: 'Individual cash net liquidation value in base currency' }),
          ),
          positionsInIndependentNlv: Type.Optional(
            Type.String({
              description: 'Individual position net liquidation value in base currency',
            }),
          ),
          nlv: Type.Optional(
            Type.String({
              description: 'Total net liquidation value (cash + positions) in base currency',
            }),
          ),
        }),
        {
          description:
            'Array of account details with net liquidation values and currency information',
        },
      ),
    ),
    baseCcyMaster: Type.Optional(
      Type.String({ description: 'Base currency for the master account (ISO 4217 currency code)' }),
    ),
    baseCcyMasterPrecision: Type.Optional(
      Type.String({
        description: 'Precision for the master account base currency (decimal places)',
      }),
    ),
    model: Type.Optional(
      Type.String({ description: 'Model portfolio identifier associated with this account list' }),
    ),
    reqID: Type.Optional(
      Type.Integer({ description: 'Unique request identifier for tracking API calls' }),
    ),
    subscriptionStatus: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description: 'Market data subscription status (1 = active, 0 = inactive)',
      }),
    ),
  },
  { ref: 'getInvestedAccountsSummary' },
)

export type GetInvestedAccountsSummary = Static<typeof GetInvestedAccountsSummarySchema>

export const IndividualPositionSchema = Type.Object(
  {
    acctId: Type.Optional(
      Type.String({
        description: 'IB accountId of an account with a position in the requested conid.',
      }),
    ),
    allExchanges: Type.Optional(
      Type.String({ description: 'Comma separated all exchanges on which the instrument trades.' }),
    ),
    assetClass: Type.Optional(
      Type.String({ description: 'Asset class of the requested instrument.' }),
    ),
    avgCost: Type.Optional(
      Type.Number({ description: "The account's average cost for its position." }),
    ),
    avgPrice: Type.Optional(
      Type.Number({ description: "The account's average price for its position." }),
    ),
    baseAvgCost: Type.Optional(
      Type.Number({ description: "Average cost in the account's base currency." }),
    ),
    baseAvgPrice: Type.Optional(
      Type.Number({ description: "Average price in the account's base currency." }),
    ),
    baseMktPrice: Type.Optional(
      Type.Number({ description: "Market price of instrument in the account's base currency." }),
    ),
    baseMktValue: Type.Optional(
      Type.Number({ description: "Market value of the position in the account's base currency." }),
    ),
    baseRealizedPnl: Type.Optional(
      Type.Number({
        description: "Realized PnL for the instrument in the account's base currency.",
      }),
    ),
    baseUnrealizedPnl: Type.Optional(
      Type.Number({
        description: "Unrealized PnL for the instrument in the account's base currency.",
      }),
    ),
    chineseName: Type.Optional(Type.String({ description: 'Chinese name of the instrument.' })),
    conExchMap: Type.Optional(Type.Array(Type.Any())),
    conid: Type.Optional(Type.Integer({ description: 'IB contract ID for the instrument.' })),
    contractDesc: Type.Optional(
      Type.String({ description: 'Human-readable description of the instrument.' }),
    ),
    countryCode: Type.Optional(
      Type.String({ description: 'Country in which the instrument is issued.' }),
    ),
    currency: Type.Optional(
      Type.String({ description: 'Currency in which the instrument trades.' }),
    ),
    displayRule: Type.Optional(
      Type.Object(
        {
          displayRuleStep: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  decimalDigits: Type.Optional(
                    Type.Integer({ description: 'Number of decimal digits to display.' }),
                  ),
                  lowerEdge: Type.Optional(
                    Type.Number({
                      description: 'Lower edge from which the display rule is effective.',
                    }),
                  ),
                  wholeDigits: Type.Optional(
                    Type.Integer({ description: 'Number of integer digits to display.' }),
                  ),
                },
                { description: 'A single display rule increment.' },
              ),
              { description: 'Array containing objects corresponding to display rule increments.' },
            ),
          ),
          magnification: Type.Optional(
            Type.Integer({ description: 'Magnifier applied to pricing, if applicable.' }),
          ),
        },
        {
          description:
            'Object defining minimum increments used in displaying market data for the instrument.',
        },
      ),
    ),
    exchs: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    exerciseStyle: Type.Optional(
      Type.Union([Type.String({ description: 'Style of exercise for options.' }), Type.Null()]),
    ),
    expiry: Type.Optional(
      Type.Union([
        Type.String({ description: 'Expiration of instrument, if applicable.' }),
        Type.Null(),
      ]),
    ),
    fullName: Type.Optional(Type.String({ description: 'Full display name of the instrument.' })),
    group: Type.Optional(
      Type.String({ description: 'Industry sub-categorization of the instrument.' }),
    ),
    hasOptions: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether instrument has options contracts available for trading at IB.',
      }),
    ),
    incrementRules: Type.Optional(
      Type.Array(
        Type.Object(
          {
            increment: Type.Optional(Type.Number({ description: 'The pricing increment.' })),
            lowerEdge: Type.Optional(
              Type.Number({
                description: 'Lower edge from which the price increment rule is effective.',
              }),
            ),
          },
          { description: 'Objects describing a single increment rule.' },
        ),
        {
          description:
            'Array containing increment rules used when pricing orders for the instrument.',
        },
      ),
    ),
    isEventContract: Type.Optional(
      Type.Boolean({ description: 'Indicates whether the instrument is an Event Contract.' }),
    ),
    isUS: Type.Optional(
      Type.Boolean({ description: 'Indicates whether the instrument is issued in the US.' }),
    ),
    lastTradingDay: Type.Optional(
      Type.String({
        description: 'Last day of trading in the instrument, if applicable. Formatted `YYYYMMDD`.',
      }),
    ),
    listingExchange: Type.Optional(
      Type.String({
        description:
          'The exchange on which the instrument is listed, or the primary exchange recognized by IB for the instrument.',
      }),
    ),
    mktPrice: Type.Optional(
      Type.Number({
        description: "Current market price of the instrument, in the instrument's currency.",
      }),
    ),
    mktValue: Type.Optional(
      Type.Number({
        description:
          "Current market value of the account's position in the instrument, in the instrument's currency.",
      }),
    ),
    model: Type.Optional(
      Type.String({
        description:
          'Name of the model portfolio in which the account is invested that contributes this position.',
      }),
    ),
    multiplier: Type.Optional(
      Type.Number({ description: "Instrument's multiplier, if applicable." }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'Formal name of the entity or asset to which the instrument relates.',
      }),
    ),
    pageSize: Type.Optional(
      Type.Integer({
        description: 'Maximum number of accounts that can be returned in a single request.',
      }),
    ),
    position: Type.Optional(
      Type.Number({ description: 'Size of position in units of instrument.' }),
    ),
    putOrCall: Type.Optional(
      Type.Union([Type.Literal('P'), Type.Literal('C')], {
        description: 'The right of an options contract, if applicable.',
      }),
    ),
    realizedPnl: Type.Optional(
      Type.Number({ description: "Realized PnL for the instrument in the instrument's currency." }),
    ),
    sector: Type.Optional(
      Type.String({ description: 'Industry sector categorization of the instrument.' }),
    ),
    sectorGroup: Type.Optional(
      Type.String({ description: 'Industry sub-categorization of the instrument.' }),
    ),
    strike: Type.Optional(
      Type.String({ description: 'Strike price, if applicable. Returned as string.' }),
    ),
    ticker: Type.Optional(Type.String({ description: 'Symbol associated with the instrument.' })),
    time: Type.Optional(
      Type.Integer({ description: 'Time taken to retrieve position data in milliseconds.' }),
    ),
    type: Type.Optional(
      Type.String({
        description: 'Description of instrument, used to differentiate classes, if applicable.',
      }),
    ),
    undConid: Type.Optional(
      Type.Integer({ description: 'Contract ID of underlying instrument, if applicable.' }),
    ),
    unrealizedPnl: Type.Optional(
      Type.Number({ description: 'Unrealized PnL for the instrument in the account.' }),
    ),
  },
  {
    ref: 'individualPosition',
    description: "A specific account's position in the requested conid.",
  },
)

export type IndividualPosition = Static<typeof IndividualPositionSchema>

export const IndividualPositionArraySchema = Type.Array(IndividualPositionSchema, {
  ref: 'individualPositionArray',
})

export type IndividualPositionArray = Static<typeof IndividualPositionArraySchema>

export const SingleHistoricalBarBidAskSchema = Type.Object(
  {
    o: Type.Optional(
      Type.Number({
        description: 'Opening value of the bar. Indicates the time average bid during the bar.',
      }),
    ),
    c: Type.Optional(
      Type.Number({
        description: 'Closing value of the bar. Indicates the time average ask during the bar.',
      }),
    ),
    h: Type.Optional(
      Type.Number({
        description: 'High value of the bar. Indicates the highest ask price during the bar.',
      }),
    ),
    l: Type.Optional(
      Type.Number({
        description: 'Low value of the bar. Indicates the lowest bid price during the bar.',
      }),
    ),
    v: Type.Optional(Type.Number({ description: 'Volume value of the bar. Always returns 0.' })),
    t: Type.Optional(
      Type.Integer({
        description: 'Unix timestamp of the start (chronologically earlier) of the bar.',
      }),
    ),
  },
  {
    ref: 'singleHistoricalBarBidAsk',
    description: 'Object containing Bid and Ask data for a single OHLC bar.',
  },
)

export type SingleHistoricalBarBidAsk = Static<typeof SingleHistoricalBarBidAskSchema>

export const IserverHistoryBidAskResponseSchema = Type.Object(
  {
    serverId: Type.Optional(
      Type.String({ description: 'Internal use. Identifier of the request.' }),
    ),
    symbol: Type.Optional(Type.String({ description: 'Symbol of the request instrument.' })),
    text: Type.Optional(
      Type.String({ description: 'Description or company name of the instrument.' }),
    ),
    priceFactor: Type.Optional(
      Type.Integer({ description: 'Internal use. Used to scale Client Portal chart Y-axis.' }),
    ),
    startTime: Type.Optional(
      Type.String({
        description:
          'UTC date and time of the start (chronologically earlier) of the complete period in format YYYYMMDD-hh:mm:ss.',
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          "Internal use. Delivers highest price value in total interval. Used for chart scaling. A string constructed as 'highestPrice*priceFactor/totalVolume*volumeFactor/minutesFromStartTime'.",
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          "Internal use. Delivers lowest price value in total interval. Used for chart scaling. A string constructed as 'lowestPrice*priceFactor/totalVolume*volumeFactor/minutesFromStartTime'.",
      }),
    ),
    timePeriod: Type.Optional(Type.String({ description: 'The client-specified period value.' })),
    barLength: Type.Optional(
      Type.Integer({ description: 'The client-specified bar width, represented in seconds.' }),
    ),
    mdAvailability: Type.Optional(
      Type.String({
        description:
          'A three-character string reflecting the nature of available data. R = Realtime, D = Delayed, Z = Frozen, Y = Frozen Delayed, N = Not Subscribed. P = Snapshot, p = Consolidated. B = Top of book.',
      }),
    ),
    outsideRth: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether data from outside regular trading hours is included in the response.',
      }),
    ),
    tradingDayDuration: Type.Optional(
      Type.Integer({ description: "Length of instrument's trading day in seconds." }),
    ),
    volumeFactor: Type.Optional(
      Type.Integer({ description: 'Internal use. Used to scale volume histograms.' }),
    ),
    priceDisplayRule: Type.Optional(
      Type.Integer({ description: 'Internal use. Governs application of pricing display rule.' }),
    ),
    priceDisplayValue: Type.Optional(
      Type.String({ description: 'Internal use. Governs rendering of displayed pricing.' }),
    ),
    chartPanStartTime: Type.Optional(
      Type.String({
        description:
          'Internal use. UTC datetime string used to center Client Portal charts. Format YYYYMMDD-hh:mm:ss.',
      }),
    ),
    direction: Type.Optional(
      Type.Literal(-1, {
        description:
          'Indicates how the period is applied in relation to the startTime. Value will always be -1, indicating that the period extends from the startTime forward into the future.',
      }),
    ),
    negativeCapable: Type.Optional(
      Type.Boolean({ description: 'Indicates whether instrument is capable of negative pricing.' }),
    ),
    messageVersion: Type.Optional(
      Type.Integer({
        description: 'Internal use. Reflects the version of the response schema used.',
      }),
    ),
    travelTime: Type.Optional(
      Type.Integer({ description: 'Internal time in flight to serve the request.' }),
    ),
    data: Type.Optional(
      Type.Array(SingleHistoricalBarBidAskSchema, {
        description: 'Array containing OHLC bars for the requested period.',
      }),
    ),
    points: Type.Optional(
      Type.Integer({ description: 'Count of the number of bars returned in the data array.' }),
    ),
    mktDataDelay: Type.Optional(
      Type.Integer({
        description: 'Number of milliseconds taken to satisfy this historical data request.',
      }),
    ),
  },
  {
    ref: 'iserverHistoryBidAskResponse',
    description: 'Object containing the requested historical data and related metadata.',
  },
)

export type IserverHistoryBidAskResponse = Static<typeof IserverHistoryBidAskResponseSchema>

export const SingleHistoricalBarLastSchema = Type.Object(
  {
    o: Type.Optional(
      Type.Number({
        description: 'Opening value of the bar. Indicates first traded price of the bar.',
      }),
    ),
    c: Type.Optional(
      Type.Number({
        description: 'Closing value of the bar. Indicates the final traded price of the bar.',
      }),
    ),
    h: Type.Optional(
      Type.Number({
        description: 'High value of the bar. Indicates the highest traded price of the bar.',
      }),
    ),
    l: Type.Optional(
      Type.Number({
        description: 'Low value of the bar. Indicates the lowest traded price of the bar.',
      }),
    ),
    v: Type.Optional(
      Type.Number({ description: 'Volume value of the bar, returned only for "Last" barType.' }),
    ),
    t: Type.Optional(
      Type.Integer({
        description: 'Unix timestamp of the start (chronologically earlier) of the bar.',
      }),
    ),
  },
  {
    ref: 'singleHistoricalBarLast',
    description: 'Object containing Last or Trades data for a single OHLC bar.',
  },
)

export type SingleHistoricalBarLast = Static<typeof SingleHistoricalBarLastSchema>

export const IserverHistoryLastResponseSchema = Type.Object(
  {
    serverId: Type.Optional(
      Type.String({ description: 'Internal use. Identifier of the request.' }),
    ),
    symbol: Type.Optional(Type.String({ description: 'Symbol of the request instrument.' })),
    text: Type.Optional(
      Type.String({ description: 'Description or company name of the instrument.' }),
    ),
    priceFactor: Type.Optional(
      Type.Integer({ description: 'Internal use. Used to scale Client Portal chart Y-axis.' }),
    ),
    startTime: Type.Optional(
      Type.String({
        description:
          'UTC date and time of the start (chronologically earlier) of the complete period in format YYYYMMDD-hh:mm:ss.',
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          "Internal use. Delivers highest price value in total interval. Used for chart scaling. A string constructed as 'highestPrice*priceFactor/totalVolume*volumeFactor/minutesFromStartTime'.",
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          "Internal use. Delivers lowest price value in total interval. Used for chart scaling. A string constructed as 'lowestPrice*priceFactor/totalVolume*volumeFactor/minutesFromStartTime'.",
      }),
    ),
    timePeriod: Type.Optional(Type.String({ description: 'The client-specified period value.' })),
    barLength: Type.Optional(
      Type.Integer({ description: 'The client-specified bar width, represented in seconds.' }),
    ),
    mdAvailability: Type.Optional(
      Type.String({
        description:
          'A three-character string reflecting the nature of available data. R = Realtime, D = Delayed, Z = Frozen, Y = Frozen Delayed, N = Not Subscribed. P = Snapshot, p = Consolidated. B = Top of book.',
      }),
    ),
    outsideRth: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether data from outside regular trading hours is included in the response.',
      }),
    ),
    tradingDayDuration: Type.Optional(
      Type.Integer({ description: "Length of instrument's trading day in seconds." }),
    ),
    volumeFactor: Type.Optional(
      Type.Integer({ description: 'Internal use. Used to scale volume histograms.' }),
    ),
    priceDisplayRule: Type.Optional(
      Type.Integer({ description: 'Internal use. Governs application of pricing display rule.' }),
    ),
    priceDisplayValue: Type.Optional(
      Type.String({ description: 'Internal use. Governs rendering of displayed pricing.' }),
    ),
    chartPanStartTime: Type.Optional(
      Type.String({
        description:
          'Internal use. UTC datetime string used to center Client Portal charts. Format YYYYMMDD-hh:mm:ss.',
      }),
    ),
    direction: Type.Optional(
      Type.Literal(-1, {
        description:
          'Indicates how the period is applied in relation to the startTime. Value will always be -1, indicating that the period extends from the startTime forward into the future.',
      }),
    ),
    negativeCapable: Type.Optional(
      Type.Boolean({ description: 'Indicates whether instrument is capable of negative pricing.' }),
    ),
    messageVersion: Type.Optional(
      Type.Integer({
        description: 'Internal use. Reflects the version of the response schema used.',
      }),
    ),
    travelTime: Type.Optional(
      Type.Integer({ description: 'Internal time in flight to serve the request.' }),
    ),
    data: Type.Optional(
      Type.Array(SingleHistoricalBarLastSchema, {
        description: 'Array containing OHLC bars for the requested period.',
      }),
    ),
    points: Type.Optional(
      Type.Integer({ description: 'Count of the number of bars returned in the data array.' }),
    ),
    mktDataDelay: Type.Optional(
      Type.Integer({
        description: 'Number of milliseconds taken to satisfy this historical data request.',
      }),
    ),
  },
  {
    ref: 'iserverHistoryLastResponse',
    description: 'Object containing the requested historical data and related metadata.',
  },
)

export type IserverHistoryLastResponse = Static<typeof IserverHistoryLastResponseSchema>

export const SingleHistoricalBarMidpointSchema = Type.Object(
  {
    o: Type.Optional(
      Type.Number({
        description:
          'Opening value of the bar. Indicates the starting midpoint price traded price during the bar.',
      }),
    ),
    c: Type.Optional(
      Type.Number({
        description:
          'Closing value of the bar. Indicates the last midpoint price traded price during the bar.',
      }),
    ),
    h: Type.Optional(
      Type.Number({
        description:
          'High value of the bar. Indicates the highest midpoint price traded price during the bar.',
      }),
    ),
    l: Type.Optional(
      Type.Number({
        description:
          'Low value of the bar. Indicates the lowest midpoint price traded price during the bar.',
      }),
    ),
    v: Type.Optional(Type.Number({ description: 'Volume value of the bar. Always returns 0.' })),
    t: Type.Optional(
      Type.Integer({
        description: 'Unix timestamp of the start (chronologically earlier) of the bar.',
      }),
    ),
  },
  {
    ref: 'singleHistoricalBarMidpoint',
    description: 'Object containing Midpoint data for a single OHLC bar.',
  },
)

export type SingleHistoricalBarMidpoint = Static<typeof SingleHistoricalBarMidpointSchema>

export const IserverHistoryMidpointResponseSchema = Type.Object(
  {
    serverId: Type.Optional(
      Type.String({ description: 'Internal use. Identifier of the request.' }),
    ),
    symbol: Type.Optional(Type.String({ description: 'Symbol of the request instrument.' })),
    text: Type.Optional(
      Type.String({ description: 'Description or company name of the instrument.' }),
    ),
    priceFactor: Type.Optional(
      Type.Integer({ description: 'Internal use. Used to scale Client Portal chart Y-axis.' }),
    ),
    startTime: Type.Optional(
      Type.String({
        description:
          'UTC date and time of the start (chronologically earlier) of the complete period in format YYYYMMDD-hh:mm:ss.',
      }),
    ),
    high: Type.Optional(
      Type.String({
        description:
          "Internal use. Delivers highest price value in total interval. Used for chart scaling. A string constructed as 'highestPrice*priceFactor/totalVolume*volumeFactor/minutesFromStartTime'.",
      }),
    ),
    low: Type.Optional(
      Type.String({
        description:
          "Internal use. Delivers lowest price value in total interval. Used for chart scaling. A string constructed as 'lowestPrice*priceFactor/totalVolume*volumeFactor/minutesFromStartTime'.",
      }),
    ),
    timePeriod: Type.Optional(Type.String({ description: 'The client-specified period value.' })),
    barLength: Type.Optional(
      Type.Integer({ description: 'The client-specified bar width, represented in seconds.' }),
    ),
    mdAvailability: Type.Optional(
      Type.String({
        description:
          'A three-character string reflecting the nature of available data. R = Realtime, D = Delayed, Z = Frozen, Y = Frozen Delayed, N = Not Subscribed. P = Snapshot, p = Consolidated. B = Top of book.',
      }),
    ),
    outsideRth: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether data from outside regular trading hours is included in the response.',
      }),
    ),
    tradingDayDuration: Type.Optional(
      Type.Integer({ description: "Length of instrument's trading day in seconds." }),
    ),
    volumeFactor: Type.Optional(
      Type.Integer({ description: 'Internal use. Used to scale volume histograms.' }),
    ),
    priceDisplayRule: Type.Optional(
      Type.Integer({ description: 'Internal use. Governs application of pricing display rule.' }),
    ),
    priceDisplayValue: Type.Optional(
      Type.String({ description: 'Internal use. Governs rendering of displayed pricing.' }),
    ),
    chartPanStartTime: Type.Optional(
      Type.String({
        description:
          'Internal use. UTC datetime string used to center Client Portal charts. Format YYYYMMDD-hh:mm:ss.',
      }),
    ),
    direction: Type.Optional(
      Type.Literal(-1, {
        description:
          'Indicates how the period is applied in relation to the startTime. Value will always be -1, indicating that the period extends from the startTime forward into the future.',
      }),
    ),
    negativeCapable: Type.Optional(
      Type.Boolean({ description: 'Indicates whether instrument is capable of negative pricing.' }),
    ),
    messageVersion: Type.Optional(
      Type.Integer({
        description: 'Internal use. Reflects the version of the response schema used.',
      }),
    ),
    travelTime: Type.Optional(
      Type.Integer({ description: 'Internal time in flight to serve the request.' }),
    ),
    data: Type.Optional(
      Type.Array(SingleHistoricalBarMidpointSchema, {
        description: 'Array containing OHLC bars for the requested period.',
      }),
    ),
    points: Type.Optional(
      Type.Integer({ description: 'Count of the number of bars returned in the data array.' }),
    ),
    mktDataDelay: Type.Optional(
      Type.Integer({
        description: 'Number of milliseconds taken to satisfy this historical data request.',
      }),
    ),
  },
  {
    ref: 'iserverHistoryMidpointResponse',
    description: 'Object containing the requested historical data and related metadata.',
  },
)

export type IserverHistoryMidpointResponse = Static<typeof IserverHistoryMidpointResponseSchema>

export const IserverScannerParamsSchema = Type.Object(
  {
    scan_type_list: Type.Optional(
      Type.Array(
        Type.Object({
          display_name: Type.Optional(
            Type.String({ description: 'Human readable name for the scanner "type"' }),
          ),
          code: Type.Optional(
            Type.String({ description: 'Value used for the market scanner request.' }),
          ),
          instruments: Type.Optional(
            Type.Array(Type.Any(), {
              description: 'Returns all instruments the scanner type can be used with.',
            }),
          ),
        }),
        { description: 'Contains all values used as the scanner "type" in the request.' },
      ),
    ),
    instrument_list: Type.Optional(
      Type.Array(
        Type.Object({
          display_name: Type.Optional(
            Type.String({ description: 'Human readable representation of the instrument type.' }),
          ),
          type: Type.Optional(
            Type.String({ description: 'Value used for the market scanner request.' }),
          ),
          filters: Type.Optional(
            Type.Array(Type.Any(), {
              description:
                'Returns an array of all filters uniquely avaliable to that instrument type.',
            }),
          ),
        }),
        { description: 'Contains all values relevant to the scanner "instrument" request field.' },
      ),
    ),
    filter_list: Type.Optional(
      Type.Array(
        Type.Object({
          group: Type.Optional(
            Type.String({
              description: 'Returns the group of filters the request is affiliated with.',
            }),
          ),
          display_name: Type.Optional(
            Type.String({ description: 'Returns the human-readable identifier for the filter.' }),
          ),
          code: Type.Optional(
            Type.String({ description: 'Value used for the market scanner request.' }),
          ),
          type: Type.Optional(
            Type.String({
              description:
                'Returns the type of value to be used in the request. This can indicate a range based value, or if it should be a single value.',
            }),
          ),
          combo_values: Type.Optional(
            Type.Array(
              Type.Object({
                default: Type.Optional(Type.Boolean()),
                vendor: Type.Optional(Type.Object({})),
              }),
              { description: 'combo values when type equals to combo' },
            ),
          ),
        }),
      ),
    ),
    location_tree: Type.Optional(
      Type.Array(
        Type.Object({
          display_name: Type.Optional(
            Type.String({
              description: 'Returns the overarching instrument type to designate the location.',
            }),
          ),
          type: Type.Optional(
            Type.String({
              description: 'Returns the code value of the market scanner instrument type value.',
            }),
          ),
          locations: Type.Optional(
            Type.Array(
              Type.Object({
                display_name: Type.Optional(
                  Type.String({
                    description:
                      "Returns the human-readable value of the market scanner's location value.",
                  }),
                ),
                type: Type.Optional(
                  Type.String({
                    description: 'Returns the code value of the market scanner location value.',
                  }),
                ),
                locations: Type.Optional(
                  Type.Array(
                    Type.Object({
                      display_name: Type.Optional(Type.String()),
                      type: Type.Optional(Type.String()),
                    }),
                  ),
                ),
              }),
            ),
          ),
        }),
        {
          description:
            'Contains all values relevant to the location field of the market scanner request.',
        },
      ),
    ),
  },
  { ref: 'iserverScannerParams' },
)

export type IserverScannerParams = Static<typeof IserverScannerParamsSchema>

export const IserverScannerRunRequestSchema = Type.Object(
  {
    instrument: Type.Optional(
      Type.String({
        description:
          'Instrument type as the target of the market scanner request. Found in the "instrument_list" section of the /iserver/scanner/params response.',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'Scanner value the market scanner is sorted by. Based on the "scan_type_list" section of the /iserver/scanner/params response.',
      }),
    ),
    location: Type.Optional(
      Type.String({
        description:
          'Location value the market scanner is searching through. Based on the "location_tree" section of the /iserver/scanner/params response.',
      }),
    ),
    filter: Type.Optional(
      Type.Array(
        Type.Object({
          code: Type.Optional(
            Type.String({
              description:
                'Code value of the filter. Based on the "code" value within the "filter_list" section of the /iserver/scanner/params response.',
            }),
          ),
          value: Type.Optional(
            Type.Union([Type.String(), Type.Integer(), Type.Boolean(), Type.Number()], {
              description: 'Value corresponding to the input for "code".',
            }),
          ),
        }),
        { description: 'Contains any additional filters that should apply to response.' },
      ),
    ),
  },
  { ref: 'iserverScannerRunRequest' },
)

export type IserverScannerRunRequest = Static<typeof IserverScannerRunRequestSchema>

export const IserverScannerRunResponseSchema = Type.Object(
  {
    contracts: Type.Optional(
      Type.Array(
        Type.Object({
          server_id: Type.Optional(
            Type.String({
              description:
                "Contract's index in relation to the market scanner type's sorting priority.",
            }),
          ),
          column_name: Type.Optional(
            Type.String({ description: 'Always returned for the first contract.' }),
          ),
          symbol: Type.Optional(
            Type.String({ description: "Returns the contract's ticker symbol." }),
          ),
          conidex: Type.Optional(
            Type.String({ description: 'Returns the contract ID of the contract.' }),
          ),
          con_id: Type.Optional(
            Type.Integer({ description: 'Returns the contract ID of the contract.' }),
          ),
          available_chart_periods: Type.Optional(Type.String({ description: 'Internal Use Only' })),
          company_name: Type.Optional(
            Type.String({ description: 'Returns the company long name.' }),
          ),
          contract_description_1: Type.Optional(
            Type.String({
              description:
                'For derivatives like Futures, the local symbol of the contract will be returned.',
            }),
          ),
          listing_exchange: Type.Optional(
            Type.String({ description: 'Returns the primary listing exchange of the contract.' }),
          ),
          sec_type: Type.Optional(
            Type.String({ description: 'Returns the security type of the contract.' }),
          ),
        }),
        { description: 'Contains contracts related to the market scanner request.' },
      ),
    ),
    scan_data_column_name: Type.Optional(Type.String({ description: 'Internal Use Only' })),
  },
  { ref: 'iserverScannerRunResponse' },
)

export type IserverScannerRunResponse = Static<typeof IserverScannerRunResponseSchema>

export const IserverSnapshotSchema = Type.Array(Type.Union([Type.Any()]), {
  ref: 'iserverSnapshot',
  description: 'Returns an object for each conId requested.',
})

export type IserverSnapshot = Static<typeof IserverSnapshotSchema>

export const LedgerSchema = Type.Record(
  Type.String(),
  Type.Object(
    {
      acctcode: Type.Optional(
        Type.String({ description: 'The Account ID of the requested account.' }),
      ),
      cashbalance: Type.Optional(
        Type.Number({ description: "The given account's cash balance in this currency." }),
      ),
      cashbalancefxsegment: Type.Optional(
        Type.Number({
          description:
            "The given account's cash balance in its dedicated forex segment in this currency, if applicable.",
        }),
      ),
      commoditymarketvalue: Type.Optional(
        Type.Number({
          description: "Market value of the given account's commodity positions in this currency.",
        }),
      ),
      corporatebondsmarketvalue: Type.Optional(
        Type.Number({
          description:
            "Market value of the given account's corporate bond positions in this currency.",
        }),
      ),
      currency: Type.Optional(
        Type.String({
          description:
            "Three-letter name of the currency reflected by this object, or 'BASE' for the account's base currency.",
        }),
      ),
      dividends: Type.Optional(
        Type.Number({
          description:
            "The given account's receivable (not yet disbursed) dividend balance in this currency.",
        }),
      ),
      exchangerate: Type.Optional(
        Type.Integer({
          description: "Exchange rate of this currency relative to the account's base currency.",
        }),
      ),
      funds: Type.Optional(
        Type.Number({
          description: "The value of the given account's mutual fund holdings in this currency.",
        }),
      ),
      futuremarketvalue: Type.Optional(
        Type.Number({
          description: "Market value of the given account's futures positions in this currency.",
        }),
      ),
      futureoptionmarketvalue: Type.Optional(
        Type.Number({
          description:
            "Market value of the given account's futures options positions in this currency.",
        }),
      ),
      futuresonlypnl: Type.Optional(
        Type.Number({
          description: "PnL of the given account's futures positions in this currency.",
        }),
      ),
      interest: Type.Optional(
        Type.Number({
          description: "The given account's receivable interest balance in this currency.",
        }),
      ),
      issueroptionsmarketvalue: Type.Optional(
        Type.Number({
          description:
            "Market value of the given account's issuer options positions in this currency.",
        }),
      ),
      key: Type.Optional(
        Type.Literal('LedgerList', {
          description: "Identifies the nature of data. Always takes values 'LedgerList'.",
        }),
      ),
      moneyfunds: Type.Optional(
        Type.Number({
          description:
            "The value of the given account's money market fund holdings in this currency.",
        }),
      ),
      netliquidationvalue: Type.Optional(
        Type.Number({
          description: "The given account's net liquidation value of positions in this currency.",
        }),
      ),
      realizedpnl: Type.Optional(
        Type.Number({
          description: "The given account's realized PnL for positions in this currency.",
        }),
      ),
      secondkey: Type.Optional(
        Type.String({
          description:
            "Additional identifier of the currency reflected in this object. Always matches 'currency' field.",
        }),
      ),
      sessionid: Type.Optional(Type.Integer()),
      settledcash: Type.Optional(
        Type.Number({ description: "The given account's settled cash balance in this currency." }),
      ),
      severity: Type.Optional(Type.Integer()),
      stockmarketvalue: Type.Optional(
        Type.Number({
          description: "Market value of the given account's stock positions in this currency.",
        }),
      ),
      stockoptionmarketvalue: Type.Optional(
        Type.Number({
          description:
            "Market value of the given account's stock options positions in this currency.",
        }),
      ),
      tbillsmarketvalue: Type.Optional(
        Type.Number({
          description:
            "Market value of the given account's treasury bill positions in this currency.",
        }),
      ),
      tbondsmarketvalue: Type.Optional(
        Type.Number({
          description:
            "Market value of the given account's treasury bond positions in this currency.",
        }),
      ),
      timestamp: Type.Optional(
        Type.Integer({ description: 'Timestamp of retrievable of this account ledger data.' }),
      ),
      unrealizedpnl: Type.Optional(
        Type.Number({
          description: "The given account's unrealied PnL for positions in this currency.",
        }),
      ),
      warrantsmarketvalue: Type.Optional(
        Type.Number({
          description: "Market value of the given account's warrant positions in this currency.",
        }),
      ),
    },
    {
      description:
        "Object describing the account's balances in its base currency, by asset class and account segments. Will be duplicated by another object in response bearing the currency's name.",
    },
  ),
  {
    ref: 'ledger',
    description:
      "Contains objects reflecting all currencies in which the account's positions trade.",
  },
)

export type Ledger = Static<typeof LedgerSchema>

export const LiveOrdersResponseSchema = Type.Object(
  {
    orders: Type.Optional(
      Type.Array(
        Type.Object(
          {
            account: Type.Optional(
              Type.String({ description: 'IB account ID to which the order was placed.' }),
            ),
            acct: Type.Optional(
              Type.String({ description: 'IB account ID to which the order was placed.' }),
            ),
            avgPrice: Type.Optional(
              Type.String({ description: 'Average price of fills against the order, if any.' }),
            ),
            bgColor: Type.Optional(
              Type.String({ description: "Internal use. IB's UI background color in hex." }),
            ),
            cashCcy: Type.Optional(
              Type.String({
                description: "Currency of the order ticket's Cash Quantity, if applicable.",
              }),
            ),
            companyName: Type.Optional(
              Type.String({
                description:
                  'Name of business associated with instrument, or otherwise description of instrument.',
              }),
            ),
            conid: Type.Optional(
              Type.String({ description: "Contract ID of the order's instrument." }),
            ),
            conidex: Type.Optional(
              Type.String({
                description: 'Contract ID and routing destination in format 123456@EXCHANGE.',
              }),
            ),
            description1: Type.Optional(
              Type.String({
                description:
                  'Descriptive text, or additional details that specific the instrument.',
              }),
            ),
            description2: Type.Optional(
              Type.String({
                description:
                  'Only present for derivatives. Shows Expiry, Strike, Right, And Exchange information.',
              }),
            ),
            exchange: Type.Optional(
              Type.String({ description: 'Routing destination of the order ticket.' }),
            ),
            fgColor: Type.Optional(
              Type.String({ description: "Internal use. IB's UI foreground color in hex." }),
            ),
            filledQuantity: Type.Optional(
              Type.String({ description: 'Quantity filled in units of the instrument.' }),
            ),
            isEventTrading: Type.Optional(
              Type.Union([Type.Literal('0'), Type.Literal('1')], {
                description: 'Indicates whether the order ticket is an Event Trading order.',
              }),
            ),
            lastExecutionTime: Type.Optional(
              Type.String({
                description: 'Time of last execution against the order in format YYMMDDhhmmss.',
              }),
            ),
            lastExecutionTime_r: Type.Optional(
              Type.String({
                description: 'Unix timestamp of the last execution against the order.',
              }),
            ),
            listingExchange: Type.Optional(
              Type.String({ description: 'Exchange on which the instrument is listed.' }),
            ),
            orderDesc: Type.Optional(
              Type.String({
                description: 'Human-readable shorthand rendering of the order ticket.',
              }),
            ),
            orderId: Type.Optional(Type.Integer({ description: 'IB-assigned order identifier.' })),
            orderType: Type.Optional(
              Type.String({ description: 'Order type of a working order ticket.' }),
            ),
            order_cancellation_by_system_reason: Type.Optional(
              Type.String({
                description:
                  'Only present for Cancelled orders. Provides the reason for order to have been cancelled or rejected by the system.\n',
              }),
            ),
            order_ccp_status: Type.Optional(
              Type.String({ description: 'IB internal order status.' }),
            ),
            origOrderType: Type.Optional(
              Type.String({ description: 'Order type of a filled order.' }),
            ),
            price: Type.Optional(
              Type.String({ description: 'Price of the order, if applicable to the order type.' }),
            ),
            remainingQuantity: Type.Optional(
              Type.String({
                description: 'Quantity remaining to be filled in units of the instrument.',
              }),
            ),
            secType: Type.Optional(Type.String({ description: 'Asset class of the instrument.' })),
            side: Type.Optional(Type.String({ description: 'Side of the order.' })),
            sizeAndFills: Type.Optional(
              Type.String({
                description:
                  'Human-readable shorthand rendering of the filled and total quantities of the order.',
              }),
            ),
            status: Type.Optional(
              Type.Union(
                [
                  Type.Literal('Inactive'),
                  Type.Literal('PendingSubmit'),
                  Type.Literal('PreSubmitted'),
                  Type.Literal('Submitted'),
                  Type.Literal('Filled'),
                  Type.Literal('PendingCancel'),
                  Type.Literal('Cancelled'),
                  Type.Literal('WarnState'),
                ],
                { description: 'Status of the order ticket.' },
              ),
            ),
            supportsTaxOpt: Type.Optional(
              Type.Union([Type.Literal('0'), Type.Literal('1')], {
                description:
                  "Indicates whether the order is supported by IB's Tax Optimization tool.",
              }),
            ),
            taxOptimizerId: Type.Optional(
              Type.String({
                description:
                  'Tax Optimizer id, identifies set of tax lots selected, for gains and losses management.',
              }),
            ),
            ticker: Type.Optional(
              Type.String({ description: 'Symbol or base product code of the instrument.' }),
            ),
            timeInForce: Type.Optional(Type.String({ description: 'Time of force of the order.' })),
            totalCashSize: Type.Optional(
              Type.String({ description: 'Total size of a cash quantity order.' }),
            ),
            totalSize: Type.Optional(
              Type.String({ description: "Total size of an order in the instrument's units." }),
            ),
          },
          { description: 'Object representing one order.' },
        ),
        {
          description:
            'Array of orders that are currently working, or were filled/cancelled in the current brokerage session.',
        },
      ),
    ),
    snapshot: Type.Optional(Type.Boolean({ description: 'Whether the response is a snapshot.' })),
  },
  { ref: 'liveOrdersResponse' },
)

export type LiveOrdersResponse = Static<typeof LiveOrdersResponseSchema>

export const MdFieldsSchema = Type.String({
  ref: 'mdFields',
  description:
    "Market Data fields enumerating tick ids to their respective value. May provide a comma-separated series of fields. A maximum of 50 fields may be specified at one time.\n  * `31` - Last Price. The last price at which the contract traded. May contain one of the following prefixes: C - Previous day's closing price. H - Trading has halted.\n  * `55` - Symbol. \n  * `58` - Text. \n  * `70` - High. Current day high price\n  * `71` - Low. Current day low price\n  * `73` - Market Value. The current market value of your position in the security. Market Value is calculated with real time market data (even when not subscribed to market data).\n  * `74` - Avg Price. The average price of the position.\n  * `75` - Unrealized PnL. Unrealized profit or loss. Unrealized PnL is calculated with real time market data (even when not subscribed to market data).\n  * `76` - Formatted position. \n  * `77` - Formatted Unrealized PnL. \n  * `78` - Daily PnL. Your profit or loss of the day since prior close. Daily PnL is calculated with real time market data (even when not subscribed to market data).\n  * `79` - Realized PnL. Realized profit or loss. Realized PnL is calculated with real time market data (even when not subscribed to market data).\n  * `80` - Unrealized PnL %. Unrealized profit or loss expressed in percentage.\n  * `82` - Change. The difference between the last price and the close on the previous trading day\n  * `83` - Change %. The difference between the last price and the close on the previous trading day in percentage.\n  * `84` - Bid Price. The highest-priced bid on the contract.\n  * `85` - Ask Size. The number of contracts or shares offered at the ask price. For US stocks\n  * `86` - Ask Price. The lowest-priced offer on the contract.\n  * `87` - Volume. Volume for the day\n  * `88` - Bid Size. The number of contracts or shares bid for at the bid price. For US stocks\n  * `201` - Right. Declares the Right of the Option, Call or Put.\n  * `6004` - Exchange. \n  * `6008` - Conid. Contract identifier from IBKR's database.\n  * `6070` - SecType. The asset class of the instrument.\n  * `6072` - Months. \n  * `6073` - Regular Expiry. \n  * `6119` - Marker for market data delivery method (similar to request id). \n  * `6457` - Underlying Conid. Use /trsrv/secdef to get more information about the security. \n  * `6508` - Service Params.. \n  * `6509` - Market Data Availability. The field may contain three chars. First char defines: R = RealTime, D = Delayed, Z = Frozen, Y = Frozen Delayed, N = Not Subscribed, i - incomplete, v - VDR Exempt (Vendor Display Rule 603c). Second char defines: P = Snapshot, p = Consolidated. Third char defines: B = Book. RealTime Data is relayed back in real time without delay, market data subscription(s) are required. Delayed - Data is relayed back 15-20 min delayed. Frozen - Last recorded data at market close.  relayed back in real time. Frozen Delayed - Last recorded data at market close, relayed back delayed. Not Subscribed - User does not have the required market data subscription(s) to relay back either real time or delayed data. Snapshot - Snapshot request is available for contract. Consolidated - Market data is aggregated across multiple exchanges or venues. Book - Top of the book data is available for contract.\n  * `7051` - Company name. \n  * `7057` - Ask Exch. Displays the exchange(s) offering the SMART price. A=AMEX, C=CBOE, I=ISE, X=PHLX, N=PSE, B=BOX, Q=NASDAQOM, Z=BATS, W=CBOE2, T=NASDAQBX, M=MIAX, H=GEMINI, E=EDGX, J=MERCURY\n  * `7058` - Last Exch. Displays the exchange(s) offering the SMART price. A=AMEX, C=CBOE, I=ISE, X=PHLX, N=PSE, B=BOX, Q=NASDAQOM, Z=BATS, W=CBOE2, T=NASDAQBX, M=MIAX, H=GEMINI, E=EDGX, J=MERCURY\n  * `7059` - Last Size. The number of unites traded at the last price\n  * `7068` - Bid Exch. Displays the exchange(s) offering the SMART price. A=AMEX, C=CBOE, I=ISE, X=PHLX, N=PSE, B=BOX, Q=NASDAQOM, Z=BATS, W=CBOE2, T=NASDAQBX, M=MIAX, H=GEMINI, E=EDGX, J=MERCURY\n  * `7084` - Implied Vol./Hist. Vol %. The ratio of the implied volatility over the historical volatility, expressed as a percentage.\n  * `7085` - Total Put option open interest divided by the Call option open interest for the trading day. May only be used on underlyings.\n  * `7086` - Put/Call Volume. Put option volume/call option volume for the trading day.\n  * `7087` - Hist. Vol. %. 30-day real-time historical volatility.\n  * `7088` - Hist. Vol. Close %. Shows the historical volatility based on previous close price.\n  * `7089` - Opt. Volume. Option Volume\n  * `7094` - Conid + Exchange.\n  * `7184` - canBeTraded. If contract is a trade-able instrument. Returns 1(true) or 0(false).\n  * `7219` - Contract Description.\n  * `7220` - Contract Description.\n  * `7221` - Listing Exchange.\n  * `7280` - Industry. Displays the type of industry under which the underlying company can be categorized.\n  * `7281` - Category. Displays a more detailed level of description within the industry under which the underlying company can be categorized.\n  * `7282` - Average Volume. The average daily trading volume over 90 days.\n  * `7283` - Option Implied Vol. %. A prediction of how volatile an underlying will be in the future.At the market volatility estimated for a maturity thirty calendar days forward of the current trading day, and based on option prices from two consecutive expiration months. To query the Implied Vol. % of a specific strike refer to field 7633.\n  * `7284` - Historical volatility %. Deprecated\n  * `7285` - Put/Call Ratio.\n  * `7292` - Cost Basis. Your current position in this security multiplied by the average price and multiplier.        \n  * `7293` - 52 Week High. The highest price for the past 52 weeks.\n  * `7294` - 52 Week Low. The lowest price for the past 52 weeks.\n  * `7295` - Open. Today's opening price.\n  * `7296` - Close. Today's closing price.\n  * `7308` - Delta. The ratio of the change in the price of the option to the corresponding change in the price of the underlying.\n  * `7309` - Gamma. The rate of change for the delta with respect to the underlying asset's price.\n  * `7310` - Theta. A measure of the rate of decline the value of an option due to the passage of time.\n  * `7311` - Vega. The amount that the price of an option changes compared to a 1% change in the volatility.\n  * `7607` - Opt. Volume Change %. Today's option volume as a percentage of the average option volume.\n  * `7633` - Implied Vol. %. The implied volatility for the specific strike of the option in percentage. To query the Option Implied Vol. % from the underlying refer to field 7283.\n  * `7635` - Mark. The mark price is\n  * `7636` - Shortable Shares. Number of shares available for shorting.\n  * `7637` - Fee Rate. Interest rate charged on borrowed shares.\n  * `7638` - Option Open Interest. Available for Underlyings and Derivatives.\n  * `7639` - % of Mark Value. Displays the market value of the contract as a percentage of the total market value of the account. Mark Value is calculated with real time market data (even when not subscribed to market data).\n  * `7644` - Shortable. Describes the level of difficulty with which the security can be sold short.       \n  * `7671` - Dividends. This value is the total of the expected dividend payments over the next twelve months per share.\n  * `7672` - Dividends TTM. This value is the total of the expected dividend payments over the last twelve months per share.\n  * `7674` - EMA(200). Exponential moving average (N=200).\n  * `7675` - EMA(100). Exponential moving average (N=100).\n  * `7676` - EMA(50). Exponential moving average (N=50).\n  * `7677` - EMA(20). Exponential moving average (N=20).\n  * `7678` - Price/EMA(200). Price to Exponential moving average (N=200) ratio -1\n  * `7679` - Price/EMA(100). Price to Exponential moving average (N=100) ratio -1\n  * `7724` - Price/EMA(50). Price to Exponential moving average (N=50) ratio -1\n  * `7681` - Price/EMA(20). Price to Exponential moving average (N=20) ratio -1\n  * `7682` - Change Since Open. The difference between the last price and the open price.\n  * `7683` - Upcoming Event. Shows the next major company event. Requires Wall Street Horizon subscription.\n  * `7684` - Upcoming Event Date. The date of the next major company event. Requires Wall Street Horizon subscription. \n  * `7685` - Upcoming Analyst Meeting. The date and time of the next scheduled analyst meeting. Requires Wall Street Horizon subscription.\n  * `7686` - Upcoming Earnings. The date and time of the next scheduled earnings/earnings call event. Requires Wall Street Horizon subscription.\n  * `7687` - Upcoming Misc Event. The date and time of the next shareholder meeting\n  * `7688` - Recent Analyst Meeting. The date and time of the most recent analyst meeting. Requires Wall Street Horizon subscription.\n  * `7689` - Recent Earnings. The date and time of the most recent earnings/earning call event. Requires Wall Street Horizon subscription.\n  * `7690` - Recent Misc Event. The date and time of the most recent shareholder meeting\n  * `7694` - Probability of Max Return. Customer implied probability of maximum potential gain.\n  * `7695` - Break Even. Break even points\n  * `7696` - SPX Delta. Beta Weighted Delta is calculated using the formula; Delta x dollar adjusted beta\n  * `7697` - Futures Open Interest. Total number of outstanding futures contracts\n  * `7698` - Last Yield. Implied yield of the bond if it is purchased at the current last price. Last yield is calculated using the Last price on all possible call dates. It is assumed that prepayment occurs if the bond has call or put provisions and the issuer can offer a lower coupon rate based on current market rates. The yield to worst will be the lowest of the yield to maturity or yield to call (if the bond has prepayment provisions). Yield to worse may be the same as yield to maturity but never higher.\n  * `7699` - Bid Yield. Implied yield of the bond if it is purchased at the current bid price. Bid yield is calculated using the Ask on all possible call dates. It is assumed that prepayment occurs if the bond has call or put provisions and the issuer can offer a lower coupon rate based on current market rates. The yield to worst will be the lowest of the yield to maturity or yield to call (if the bond has prepayment provisions). Yield to worse may be the same as yield to maturity but never higher.\n  * `7700` - Probability of Max Return. Customer implied probability of maximum potential gain.\n  * `7702` - Probability of Max Loss. Customer implied probability of maximum potential loss.\n  * `7703` - Profit Probability. Customer implied probability of any gain.\n  * `7704` - Organization Type.\n  * `7705` - Debt Class.\n  * `7706` - Ratings. Ratings issued for bond contract.\n  * `7707` - Bond State Code.\n  * `7708` - Bond Type.\n  * `7714` - Last Trading Date.\n  * `7715` - Issue Date.\n  * `7720` - Ask Yield. Implied yield of the bond if it is purchased at the current offer. Ask yield is calculated using the Bid on all possible call dates. It is assumed that prepayment occurs if the bond has call or put provisions and the issuer can offer a lower coupon rate based on current market rates. The yield to worst will be the lowest of the yield to maturity or yield to call (if the bond has prepayment provisions). Yield to worse may be the same as yield to maturity but never higher.\n  * `7741` - Prior Close. Yesterday's closing price\n  * `7762` - Volume Long. High precision volume for the day. For formatted volume refer to field 87.\n  * `7768` - hasTradingPermissions. if user has trading permissions for specified contract. Returns 1(true) or 0(false).\n  * `7899` - Stock Type. Determines the stock type. Includes: Common, CORP, ADR, ETF, ETN, EFN, REIT, CEF, ETMF.\n  * `7920` - Daily PnL Raw. Your profit or loss of the day since prior close. Daily PnL is calculated with real-time market data (even when not subscribed to market data).\n  * `7921` - Cost Basis Raw. Your current position in this security multiplied by the average price and and multiplier.\n  * `7943` - Rebate Rate. Fed funds or other currency-relevant Benchmark rate minus the interest rate charged on borrowed shares.\n",
  examples: ['55,31,84,86'],
})

export type MdFields = Static<typeof MdFieldsSchema>

export const ModelListResponseSchema = Type.Object(
  {
    baseCcy: Type.Optional(Type.String({ description: 'Base currency of the established model.' })),
    masterAccount: Type.Optional(
      Type.String({ description: 'Advisor account responsible for the model.' }),
    ),
    models: Type.Optional(
      Type.Array(
        Type.Object({
          bootstrapped: Type.Optional(
            Type.Boolean({
              description: 'Used internally for client portal designation. Should be ignored.',
            }),
          ),
          customIndex: Type.Optional(
            Type.Boolean({ description: 'Used internally for client portal. Should be ignored.' }),
          ),
          desc: Type.Optional(
            Type.String({
              description: 'Personal description of model to read in IBKR GUI elements.',
            }),
          ),
          isStatic: Type.Optional(
            Type.Boolean({
              description:
                'Determine if investing and rebalancing should be handled statically or dynamically. * `true` - Static models will always use the original targets. * `false` - Dynamic models will adjust allocation in response to market movements.\n',
            }),
          ),
          mismatch: Type.Optional(
            Type.Boolean({
              description: 'Notes if the Actual allocation has become misalligned with the Target.',
            }),
          ),
          model: Type.Optional(Type.String({ description: 'Name of the model.' })),
          nlv: Type.Optional(Type.Number({ description: 'Market value of the model.' })),
          numAccounts: Type.Optional(
            Type.Integer({ description: 'Lists the number of accounts held within the model.' }),
          ),
        }),
        { description: 'List of all models held under the masterAccount.' },
      ),
    ),
    reqID: Type.Optional(
      Type.Integer({
        description: 'Request identifier to uniquely track a request.',
        examples: [540607],
      }),
    ),
    subscriptionStatus: Type.Optional(
      Type.Integer({ description: 'Describes if the model is in polling mode.' }),
    ),
  },
  { ref: 'modelListResponse' },
)

export type ModelListResponse = Static<typeof ModelListResponseSchema>

export const ModelPositionResponseSchema = Type.Object(
  {
    cash: Type.Optional(
      Type.Array(
        Type.Object({
          actual: Type.Optional(
            Type.Number({ description: 'Actual percent of the model held in the postion.' }),
          ),
          ccy: Type.Optional(Type.String({ description: 'Currency symbol.' })),
          exchangeRate: Type.Optional(
            Type.Number({
              description: 'Exchange rate of the account base currency to the model base currency.',
            }),
          ),
          instrumentImbalance: Type.Optional(
            Type.Number({
              description:
                'Describes the percentage of imbalance of the actual allocation from the model.',
            }),
          ),
          mv: Type.Optional(Type.Number({ description: 'Market value of the position.' })),
          target: Type.Optional(
            Type.Number({ description: 'Target percentage of the model to hold in the position.' }),
          ),
        }),
        { description: 'An object representing each currency held in the model.' },
      ),
    ),
    mismatched: Type.Optional(
      Type.Boolean({
        description: 'Notes if the Actual allocation has become misalligned with the Target.',
      }),
    ),
    model: Type.Optional(Type.String({ description: 'Name of the model.' })),
    nlv: Type.Optional(Type.Number({ description: 'Market value of the model.' })),
    positionList: Type.Optional(
      Type.Array(
        Type.Object({
          actual: Type.Optional(
            Type.Number({ description: 'Actual percent of the model held in the postion.' }),
          ),
          actualRangeMax: Type.Optional(
            Type.Number({ description: 'Maximum accepted tolerance above the target.' }),
          ),
          actualRangeMin: Type.Optional(
            Type.Number({ description: 'Minimum accepted tolerance below the target.' }),
          ),
          ccy: Type.Optional(Type.String({ description: 'Currency symbol.' })),
          conid: Type.Optional(
            Type.Integer({ description: 'Contract identifier for the instrument.' }),
          ),
          dlv: Type.Optional(Type.Number({ description: 'Displayed liquidation value.' })),
          exchangeRate: Type.Optional(
            Type.Integer({ description: 'Used internally for client portal. Should be ignored.' }),
          ),
          flags: Type.Optional(
            Type.Integer({ description: 'Used internally for client portal. Should be ignored.' }),
          ),
          instrumentImbalance: Type.Optional(
            Type.Number({
              description:
                'Describes the percentage of imbalance of the actual allocation from the model.',
            }),
          ),
          instrument: Type.Optional(Type.String({ description: 'Symbol of the position.' })),
          mismatchType: Type.Optional(
            Type.Number({ description: 'Used internally for client portal. Should be ignored.' }),
          ),
          mv: Type.Optional(Type.Number({ description: 'Market Value.' })),
          position: Type.Optional(
            Type.Number({ description: 'The total size of the position held in the model.' }),
          ),
          target: Type.Optional(
            Type.Number({
              description: 'The desired allocation percentage of the position in the model.',
            }),
          ),
        }),
        { description: 'List of object containing each equity in the model.' },
      ),
    ),
    positionTs: Type.Optional(
      Type.Integer({ description: 'Epoch timestamp when the position was retrieved.' }),
    ),
    reqID: Type.Optional(
      Type.Integer({ description: 'Request identifier to uniquely track a request.' }),
    ),
    stkOnly: Type.Optional(
      Type.Boolean({ description: 'Describes if the model contains only stocks.' }),
    ),
    subscriptionStatus: Type.Optional(
      Type.Integer({ description: 'Describes if the model is in polling mode.' }),
    ),
    totalDlv: Type.Optional(
      Type.Number({ description: 'Diplayed total liquidation value of the model.' }),
    ),
    totalMv: Type.Optional(Type.Number({ description: 'Market value of the entire position.' })),
  },
  { ref: 'modelPositionResponse' },
)

export type ModelPositionResponse = Static<typeof ModelPositionResponseSchema>

export const ModelPresetsResponseSchema = Type.Object(
  {
    avoidNegativeCashInIndependent: Type.Optional(
      Type.Boolean({ description: 'Avoid negative offsetting cash in Independent' }),
    ),
    closeDivestIndependentPosition: Type.Optional(
      Type.Boolean({ description: 'Close out the full position while divesting.' }),
    ),
    fullyInvestExistingLongPositions: Type.Optional(
      Type.Boolean({ description: 'Use the maximum avialble funds to increase long positions.' }),
    ),
    keepModelOpen: Type.Optional(
      Type.Boolean({ description: 'Keep model open for fully divested accounts.' }),
    ),
    preferCrossWithIndependent: Type.Optional(
      Type.Boolean({ description: 'Transfer positions to Independent instead of liquidating.' }),
    ),
    preferTransferFromIndependent: Type.Optional(
      Type.Boolean({ description: 'Transfer positions from Independent structure when possible.' }),
    ),
    reqID: Type.Optional(
      Type.Integer({ description: 'Request identifier to uniquely track a request.' }),
    ),
    roundAllocationQuantityToExchangeBoardLot: Type.Optional(
      Type.Boolean({
        description: 'Determine if allocation quantities should be handled by lot size.',
      }),
    ),
    subscriptionStatus: Type.Optional(
      Type.Integer({ description: 'Describes if the model is in polling mode.' }),
    ),
    useNonBaseCcy: Type.Optional(
      Type.Boolean({ description: 'Use non-base balances when available.' }),
    ),
    useToleranceRange: Type.Optional(
      Type.Boolean({
        description: 'Designate of tolerance ranges should be used for rebalancing.',
      }),
    ),
  },
  { ref: 'modelPresetsResponse' },
)

export type ModelPresetsResponse = Static<typeof ModelPresetsResponseSchema>

export const ModelSummaryResponseSchema = Type.Object(
  {
    bootstrapped: Type.Optional(
      Type.Boolean({
        description: 'Used internally for client portal designation. Should be ignored.',
      }),
    ),
    customIndex: Type.Optional(
      Type.Boolean({ description: 'Used internally for client portal. Should be ignored.' }),
    ),
    desc: Type.Optional(
      Type.String({ description: 'Personal description of model to read in IBKR GUI elements.' }),
    ),
    isStatic: Type.Optional(
      Type.Boolean({
        description:
          'Determine if investing and rebalancing should be handled statically or dynamically. * `true` - Static models will always use the original targets. * `false` - Dynamic models will adjust allocation in response to market movements.\n',
      }),
    ),
    mismatch: Type.Optional(
      Type.Boolean({
        description: 'Notes if the Actual allocation has become misalligned with the Target.',
      }),
    ),
    model: Type.Optional(Type.String({ description: 'Name of the model.' })),
    nlv: Type.Optional(Type.Number({ description: 'Net Liquidation of the model.' })),
    numAccounts: Type.Optional(
      Type.Integer({ description: 'Lists the number of accounts held within the model.' }),
    ),
    reqID: Type.Optional(
      Type.Integer({
        description: 'Request identifier to uniquely track a request.',
        examples: [540609],
      }),
    ),
    subscriptionStatus: Type.Optional(
      Type.Integer({ description: 'Describes if the model is in polling mode.' }),
    ),
  },
  { ref: 'modelSummaryResponse' },
)

export type ModelSummaryResponse = Static<typeof ModelSummaryResponseSchema>

export const NotificationReadAcknowledgeSchema = Type.Object(
  {
    V: Type.Optional(Type.Integer({ description: 'Returns 1 to state message was acknowledged.' })),
    T: Type.Optional(Type.Integer({ description: 'Returns the time in ms to complete the edit.' })),
    P: Type.Optional(
      Type.Object(
        {
          R: Type.Optional(
            Type.Integer({ description: 'Returns if the message was read (1) or unread (0).' }),
          ),
          ID: Type.Optional(Type.String({ description: 'Returns the ID for the notification.' })),
        },
        { description: 'Returns details about the notification read status.' },
      ),
    ),
  },
  { ref: 'notificationReadAcknowledge' },
)

export type NotificationReadAcknowledge = Static<typeof NotificationReadAcknowledgeSchema>

export const NotificationsSchema = Type.Array(
  Type.Object({
    R: Type.Optional(
      Type.String({
        description:
          'Return if the notification was read or not. Value Format: 0: Disabled; 1: Enabled.\n',
      }),
    ),
    D: Type.Optional(Type.String({ description: 'Notification date as an epoch string.' })),
    MS: Type.Optional(Type.String({ description: 'Title of notification.' })),
    MD: Type.Optional(Type.String({ description: 'Content of notification.' })),
    ID: Type.Optional(Type.String({ description: 'Unique way to reference the notification.' })),
    HT: Type.Optional(Type.Integer({ description: 'HT', examples: [0] })),
    FC: Type.Optional(
      Type.String({
        description:
          'FYI code, we can use it to find whether the disclaimer is accepted or not in settings',
      }),
    ),
  }),
  { ref: 'notifications' },
)

export type Notifications = Static<typeof NotificationsSchema>

export const OrderCancelSuccessSchema = Type.Object(
  {
    msg: Type.Optional(
      Type.Literal('Request was submitted', {
        description: "Indicates success with value 'Request was submitted'",
      }),
    ),
    order_id: Type.Optional(
      Type.Integer({ description: 'IB order ID of the order ticket requested for cancellation.' }),
    ),
    conid: Type.Optional(
      Type.String({ description: "IB contract ID of the order ticket's instrument." }),
    ),
    account: Type.Optional(
      Type.Union([
        Type.String({ description: 'IB account to which the order was originally set to clear.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'orderCancelSuccess',
    description:
      "Acknowledges IB's acceptance of the request to cancel the order. Does not report whether the cancellation can or will ultimately be enacted.",
  },
)

export type OrderCancelSuccess = Static<typeof OrderCancelSuccessSchema>

export const OrderPreviewSchema = Type.Object(
  {
    amount: Type.Optional(
      Type.Object(
        {
          amount: Type.Optional(
            Type.String({
              description:
                'Projected cost of the order, current reference price times total quantity.',
            }),
          ),
          commission: Type.Optional(
            Type.String({
              description: 'Projected commissions and fees associated with the order.',
            }),
          ),
          total: Type.Optional(
            Type.String({
              description: 'Sum of projected cost and commission values for the order.',
            }),
          ),
        },
        { description: 'Describes the projected costs associated with the order ticket.' },
      ),
    ),
    equity: Type.Optional(
      Type.Object(
        {
          current: Type.Optional(Type.String({ description: 'Current equity.' })),
          change: Type.Optional(
            Type.String({ description: 'Difference between current and projected equity values.' }),
          ),
          after: Type.Optional(
            Type.String({ description: 'Projected equity after execution of the order.' }),
          ),
        },
        { description: "Describes the projected change to the account's equity." },
      ),
    ),
    initial: Type.Optional(
      Type.Object(
        {
          current: Type.Optional(Type.String({ description: 'Current initial margin.' })),
          change: Type.Optional(
            Type.String({
              description: 'Difference between current and projected initial margin values.',
            }),
          ),
          after: Type.Optional(
            Type.String({ description: 'Projected initial margin after execution of the order.' }),
          ),
        },
        { description: 'Describes the projected change to initial margin.' },
      ),
    ),
    maintenance: Type.Optional(
      Type.Object(
        {
          current: Type.Optional(Type.String({ description: 'Current maintenance margin.' })),
          change: Type.Optional(
            Type.String({
              description: 'Difference between current and projected maintenance margin values.',
            }),
          ),
          after: Type.Optional(
            Type.String({
              description: 'Projected maintenance margin after execution of the order.',
            }),
          ),
        },
        { description: 'Describes the projected change to maintenance margin.' },
      ),
    ),
    position: Type.Optional(
      Type.Object(
        {
          current: Type.Optional(
            Type.String({ description: 'Current position in the instrument.' }),
          ),
          change: Type.Optional(
            Type.String({
              description: 'Difference between current and projected position sizes.',
            }),
          ),
          after: Type.Optional(
            Type.String({ description: 'Projected position size after execution of the order.' }),
          ),
        },
        {
          description:
            "Describes the projected change to the account's position in the instrument.",
        },
      ),
    ),
    warn: Type.Optional(
      Type.String({
        description: 'Human-readable text of warning message, if applicable. Otherwise null.',
      }),
    ),
    error: Type.Optional(
      Type.Union([
        Type.String({
          description: 'Human-readable text of an error message, if applicable. Otherwise null.',
        }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'orderPreview',
    description:
      'Projected costs and changes to margin and equity values in the account, if the order ticket were executed in full.',
  },
)

export type OrderPreview = Static<typeof OrderPreviewSchema>

export const OrderReplyMessageSchema = Type.Array(
  Type.Object(
    {
      id: Type.Optional(
        Type.String({
          description:
            "The replyId UUID of the order ticket's emitted order reply messages, used to confirm them and proceed. Use the POST /iserver/reply/{replyId} endpoint to confirm an order reply message.\n",
        }),
      ),
      isSuppressed: Type.Optional(
        Type.Boolean({ description: "Internal use. Always delivers value 'false'." }),
      ),
      message: Type.Optional(
        Type.Array(Type.String({ description: 'A single human-readable order reply message.' }), {
          description:
            'An array containing the human-readable text of all order reply messages emitted for the order ticket.',
        }),
      ),
      messageIds: Type.Optional(
        Type.Array(Type.String({ description: 'A single messageId identifier.' }), {
          description:
            "An array containing identifiers that categorize the types of order reply messages that have been emitted.  Elements of this array are ordered so that indicies match the corresponding human-readable text strings in the 'message' array. A messageId can typically be passed in the POST /iserver/questions/suppress endpoint to auto-accept a given warning message.\n",
        }),
      ),
    },
    {
      description:
        'An object containing order reply messages emitted against a single order ticket.',
    },
  ),
  {
    ref: 'orderReplyMessage',
    description:
      "An array containing objects that each deliver the order reply messages emitted against one order ticket in the submission request's array.  Indicies of the order reply message objects in this array correspond to the indicies of the order tickets in the submission request's array.\n",
  },
)

export type OrderReplyMessage = Static<typeof OrderReplyMessageSchema>

export const OrderReplyNotFoundSchema = Type.Object(
  {
    error: Type.Optional(
      Type.String({ description: 'Message indicating that order reply id was not found.' }),
    ),
  },
  { ref: 'orderReplyNotFound', description: 'Indicates that the order reply ID does not exist.' },
)

export type OrderReplyNotFound = Static<typeof OrderReplyNotFoundSchema>

export const OrderStatusSchema = Type.Object(
  {
    sub_type: Type.Optional(
      Type.Union([Type.String({ description: 'Internal use only.' }), Type.Null()]),
    ),
    request_id: Type.Optional(
      Type.String({
        description: 'Internal use only. IB-assigned identifier for the status request.',
      }),
    ),
    server_id: Type.Optional(
      Type.String({
        description:
          'IB-assigned meta-identifier used to associate rejected and resubmitted orders following Server Prompts.',
      }),
    ),
    order_id: Type.Optional(
      Type.Integer({
        description:
          'The IB-assigned order identifier of the order, as provided in the request path.',
      }),
    ),
    conidex: Type.Optional(
      Type.String({
        description: 'Contract ID and routing destination in format 123456@EXCHANGE.',
      }),
    ),
    conid: Type.Optional(Type.Integer({ description: "Contract ID of the order's instrument." })),
    symbol: Type.Optional(Type.String({ description: "Symbol of the order ticket's instrument." })),
    side: Type.Optional(
      Type.Union([Type.Literal('BUY'), Type.Literal('SELL')], {
        description: 'Side of the order ticket.',
      }),
    ),
    contract_description_1: Type.Optional(
      Type.String({ description: "Human-readable description of the order's instrument." }),
    ),
    listing_exchange: Type.Optional(
      Type.String({ description: "Primary listing exchange of the order ticket's instrument." }),
    ),
    option_acct: Type.Optional(Type.String({ description: 'Internal use only.' })),
    company_name: Type.Optional(
      Type.String({ description: 'Name of the company or asset associated with the instrument.' }),
    ),
    size: Type.Optional(
      Type.String({
        description:
          'Remaining unfilled size of the order ticket. Will reflect 0.0 if order is filled in full, cancelled, or otherwise resolved and no longer working.',
      }),
    ),
    total_size: Type.Optional(Type.String({ description: 'The total size of the order ticket.' })),
    currency: Type.Optional(
      Type.String({
        description: 'The currency in which the instrument trades and executions are conducted.',
      }),
    ),
    account: Type.Optional(
      Type.String({ description: 'The account receiving executions against this order ticket.' }),
    ),
    order_type: Type.Optional(Type.String({ description: "The order's  IB order type." })),
    cum_fill: Type.Optional(
      Type.String({
        description: 'Cumulative filled quantity of the instrument against the order ticket.',
      }),
    ),
    order_status: Type.Optional(
      Type.Union(
        [
          Type.Literal('Inactive'),
          Type.Literal('PendingSubmit'),
          Type.Literal('PreSubmitted'),
          Type.Literal('Submitted'),
          Type.Literal('Filled'),
          Type.Literal('PendingCancel'),
          Type.Literal('Cancelled'),
          Type.Literal('WarnState'),
        ],
        { description: 'Status of the order ticket.' },
      ),
    ),
    order_ccp_status: Type.Optional(Type.String({ description: 'IB internal order status.' })),
    order_status_description: Type.Optional(
      Type.String({
        description: "Human-readable rendering of the order's status meant for presentation in UI.",
      }),
    ),
    tif: Type.Optional(
      Type.Union(
        [
          Type.Literal('DAY'),
          Type.Literal('IOC'),
          Type.Literal('GTC'),
          Type.Literal('OPG'),
          Type.Literal('PAX'),
          Type.Literal('ERL'),
          Type.Literal('EPD'),
        ],
        { description: 'Time in force of the order ticket.' },
      ),
    ),
    fgColor: Type.Optional(
      Type.String({ description: "Internal use. IB's UI foreground color in hex." }),
    ),
    bgColor: Type.Optional(
      Type.String({ description: "Internal use. IB's UI background color in hex." }),
    ),
    order_not_editable: Type.Optional(
      Type.Boolean({ description: 'Indicates whether the order ticket can be modified.' }),
    ),
    editable_fields: Type.Optional(
      Type.String({
        description: 'Indicates which fields of the order ticket can be modified currently.',
      }),
    ),
    cannot_cancel_order: Type.Optional(
      Type.Boolean({ description: 'Indicates whether the order ticket can be cancelled.' }),
    ),
    deactivate_order: Type.Optional(
      Type.Boolean({ description: 'Indicates whether the order ticket can be deactivated.' }),
    ),
    sec_type: Type.Optional(
      Type.Union(
        [
          Type.Literal('STK'),
          Type.Literal('OPT'),
          Type.Literal('FUT'),
          Type.Literal('FOP'),
          Type.Literal('CASH'),
          Type.Literal('CRYPTO'),
          Type.Literal('BOND'),
          Type.Literal('WAR'),
          Type.Literal('FUND'),
        ],
        { description: 'IB asset class identifier.' },
      ),
    ),
    available_chart_periods: Type.Optional(
      Type.String({
        description: 'Internal use. Indicates chart periods available for the instrument.',
      }),
    ),
    order_description: Type.Optional(
      Type.String({
        description:
          'Human-readable description of the status or current result of the order ticket, meant for UI presentation.',
      }),
    ),
    order_description_with_contract: Type.Optional(
      Type.String({
        description:
          'Human-readable description of the status or current result of the order ticket, meant for UI presentation. Includes instrument name.',
      }),
    ),
    alert_active: Type.Optional(
      Type.Union([Type.Literal(0), Type.Literal(1)], {
        description: 'Indicates that an alert is active for the order ticket.',
      }),
    ),
    child_order_type: Type.Optional(
      Type.Union([Type.Literal('0'), Type.Literal('A'), Type.Literal('B')], {
        description:
          'Indicates if the order ticket is hedged, and if so, in what way. 0 = No hedge, A = Attached child hedge order, B = Beta/portfolio hedge',
      }),
    ),
    order_clearing_account: Type.Optional(
      Type.String({ description: 'The IB account to which the order ticket clears.' }),
    ),
    size_and_fills: Type.Optional(
      Type.String({
        description: 'A string reflecting the cumulative fills and total size of the order.',
      }),
    ),
    exit_strategy_display_price: Type.Optional(
      Type.String({
        description:
          'Internal use. The UI-displayed price associated with a Client Portal exist strategy.',
      }),
    ),
    exit_strategy_chart_description: Type.Optional(
      Type.String({
        description:
          'Internal use. A string describing an active Client Portal exit strategy, or the result of its execution.',
      }),
    ),
    average_price: Type.Optional(
      Type.String({ description: 'Average price of fills against the order, if any.' }),
    ),
    exit_strategy_tool_availability: Type.Optional(
      Type.String({
        description:
          'Internal use. Indicates the availability of Client Portal exit strategy tool for the order.',
      }),
    ),
    allowed_duplicate_opposite: Type.Optional(
      Type.Boolean({
        description: 'Indicates whether an identical order on the opposite side can be placed.',
      }),
    ),
    order_time: Type.Optional(
      Type.String({ description: "Time of the order's submission in format YYMMDDhhmmss." }),
    ),
  },
  {
    ref: 'orderStatus',
    description: 'Object containing information about the status of an order ticket.',
  },
)

export type OrderStatus = Static<typeof OrderStatusSchema>

export const OrderSubmitErrorSchema = Type.Object(
  {
    error: Type.Optional(
      Type.String({ description: 'Message indicating that order submission was not successful.' }),
    ),
  },
  {
    ref: 'orderSubmitError',
    description: 'Indicates that the order reply message or submission was not accepted.',
  },
)

export type OrderSubmitError = Static<typeof OrderSubmitErrorSchema>

export const OrderSubmitSuccessSchema = Type.Array(
  Type.Object(
    {
      order_id: Type.Optional(
        Type.String({
          description: 'The order ID assigned to your order ticket by IB. Contains only numerals.',
        }),
      ),
      order_status: Type.Optional(
        Type.String({ description: 'Status describing where the order stands in its lifecycle.' }),
      ),
      encrypt_message: Type.Optional(Type.String({ description: 'Internal use only.' })),
    },
    { description: 'Result of successful submission of one order ticket.' },
  ),
  {
    ref: 'orderSubmitSuccess',
    description: 'A successful submission of one or more order tickets.',
  },
)

export type OrderSubmitSuccess = Static<typeof OrderSubmitSuccessSchema>

export const SingleOrderSubmissionRequestSchema = Type.Object(
  {
    acctId: Type.Optional(Type.String({ description: 'Receiving account of the order ticket.' })),
    conid: Type.Integer({ description: 'IB contract ID of the instrument.' }),
    conidex: Type.Optional(
      Type.String({
        description: 'Contract ID and routing destination together in format 123456@EXCHANGE.',
      }),
    ),
    secType: Type.Optional(Type.String({ description: 'IB asset class identifier.' })),
    cOID: Type.Optional(
      Type.String({
        description:
          'Client-configurable order identifier. The value must be unique for a 24 hour span. The value can be no longer than 64 characters. Should not be set for the child of a bracket order.\n',
      }),
    ),
    parentId: Type.Optional(
      Type.String({
        description:
          'If the order ticket is a child order in a bracket, the parentId field must be set equal to the cOID provided for the parent order.',
      }),
    ),
    listingExchange: Type.Optional(
      Type.String({ description: 'The listing exchange of the instrument.' }),
    ),
    isSingleGroup: Type.Optional(
      Type.Boolean({
        description:
          'Indicates that all orders in the containing array are to be treated as an OCA group.',
      }),
    ),
    outsideRTH: Type.Optional(
      Type.Boolean({
        description:
          'Instructs IB to permit the order to execute outside of regular trading hours.',
      }),
    ),
    allOrNone: Type.Optional(
      Type.Boolean({
        description: 'Instructs IB to execute the order  entirely or not execute at all.',
      }),
    ),
    auxPrice: Type.Optional(
      Type.Number({
        description: 'Additional price value used in certain order types, such as stop orders.',
      }),
    ),
    ticker: Type.Optional(Type.String({ description: 'Ticker symbol of the instrument.' })),
    trailingAmt: Type.Optional(Type.Number({ description: 'Offset used with Trailing orders.' })),
    trailingType: Type.Optional(
      Type.Union([Type.Literal('amt'), Type.Literal('%')], {
        description: 'Specifies the type of trailing used with a Trailing order.',
      }),
    ),
    referrer: Type.Optional(
      Type.String({ description: 'IB internal identifier for order entry UI element.' }),
    ),
    cashQty: Type.Optional(
      Type.Number({ description: 'Quantity of currency used with cash quantity orders.' }),
    ),
    useAdaptive: Type.Optional(
      Type.Boolean({ description: 'Instructs IB to apply the Price Management Algo.' }),
    ),
    isCcyConv: Type.Optional(
      Type.Boolean({
        description:
          'Indicates that a forex order is for currency conversion and should not entail a virtual forex position in the account, where applicable.',
      }),
    ),
    orderType: Type.String({ description: 'IB order type identifier.' }),
    price: Type.Optional(
      Type.Number({ description: 'Price of the order ticket, where applicable.' }),
    ),
    side: Type.Union([Type.Literal('BUY'), Type.Literal('SELL')], {
      description: 'Side of the order ticket.',
    }),
    tif: Type.Union(
      [
        Type.Literal('DAY'),
        Type.Literal('IOC'),
        Type.Literal('GTC'),
        Type.Literal('OPG'),
        Type.Literal('PAX'),
        Type.Literal('ERL'),
        Type.Literal('EPD'),
      ],
      { description: 'Time in force of the order ticket.' },
    ),
    quantity: Type.Number({
      description: 'Quantity of the order ticket in units of the instrument.',
    }),
    strategy: Type.Optional(Type.String({ description: 'The name of an execution algorithm.' })),
    strategyParameters: Type.Optional(
      Type.Object(
        {
          PLACEHOLDER: Type.Optional(
            Type.String({
              description:
                'Placeholder -- these vary by algo (and not always type string, sometimes bool)',
            }),
          ),
        },
        { description: 'Parameters governing the selected algorithm, if applicable.' },
      ),
    ),
    extOperator: Type.Optional(
      Type.String({ description: 'ExtOperator is used to identify external operator' }),
    ),
    manualIndicator: Type.Optional(
      Type.Boolean({
        description:
          'For all orders for US Futures products, clients must submit this flag to indicate whether the order was originated manually (by a natural person) or automatically (by an automated trading system transmitting orders without human intervention). Submit a True value to indicate a manually originated order, and submit a False value to indicate an automated order. Orders for USFUT products that do not include this field will be rejected.',
      }),
    ),
    taxOptimizerId: Type.Optional(
      Type.String({
        description: 'Identifies set of tax lots selected, for gains and losses management.',
      }),
    ),
    jsonPayload: Type.Optional(
      Type.Object({
        allocation_profile: Type.Optional(
          Type.Object(
            {
              alloc_type: Type.Optional(
                Type.Union([Type.Literal('SHARE'), Type.Literal('CASH')], {
                  description:
                    'The allocation type to define how shares should be distributed.  A warning message to be pre-approved.\n   * `SHARE` - Designate the allocation amounts as a quantity of shares.\n   * `CASH` - Designate the allocation amounts as a quantity of a cash quantity to allocate.\n',
                }),
              ),
              allocations: Type.Optional(
                Type.Array(
                  Type.Object({
                    account: Type.Optional(
                      Type.String({ description: 'Account to allocate trades to.' }),
                    ),
                    amount: Type.Optional(
                      Type.Number({
                        description: 'Allocation to the given account based on the alloc_type.',
                      }),
                    ),
                  }),
                  {
                    description:
                      'List of accounts to allocate a trade and the affiliated quantity.',
                  },
                ),
              ),
            },
            {
              description:
                'The assigned contents for how the order should be allocated amongst subaccount(s).',
            },
          ),
        ),
      }),
    ),
  },
  { ref: 'singleOrderSubmissionRequest', description: 'A single order ticket.' },
)

export type SingleOrderSubmissionRequest = Static<typeof SingleOrderSubmissionRequestSchema>

export const OrdersSubmissionRequestSchema = Type.Object(
  {
    orders: Type.Optional(
      Type.Array(SingleOrderSubmissionRequestSchema, {
        description:
          'Array of order tickets objects. Only one order ticket object may be submitted per request, unless constructing a bracket.',
      }),
    ),
  },
  { ref: 'ordersSubmissionRequest' },
)

export type OrdersSubmissionRequest = Static<typeof OrdersSubmissionRequestSchema>

export const PerformanceResponseSchema = Type.Object(
  {
    currencyType: Type.Optional(
      Type.String({
        description:
          'Confirms if the currency type. If trading exclusively in your base currency, "base" will be returned.',
      }),
    ),
    rc: Type.Optional(
      Type.Integer({ description: 'Returns the data identifier (Internal Use Only).' }),
    ),
    nav: Type.Optional(
      Type.Object(
        {
          data: Type.Optional(
            Type.Array(
              Type.Object({
                idType: Type.Optional(
                  Type.String({ description: 'Returns how identifiers are determined.' }),
                ),
                navs: Type.Optional(
                  Type.Array(Type.Any(), {
                    description:
                      'Returns sequential data points corresponding to the net asset value between the "start" and "end" days.',
                  }),
                ),
                start: Type.Optional(
                  Type.String({ description: 'Returns the first available date for data.' }),
                ),
                end: Type.Optional(
                  Type.String({ description: 'Returns the end of the available frequency.' }),
                ),
                id: Type.Optional(Type.String({ description: 'Returns the account identifier.' })),
                startNAV: Type.Optional(
                  Type.Object(
                    {
                      date: Type.Optional(
                        Type.String({ description: 'Returns the starting date for the request.' }),
                      ),
                      val: Type.Optional(
                        Type.Integer({
                          description: 'Returns the Net Asset Value of the account.',
                        }),
                      ),
                    },
                    { description: 'Returns the intiial NAV available.' },
                  ),
                ),
                baseCurrency: Type.Optional(
                  Type.String({ description: 'Returns the base currency used in the account.' }),
                ),
              }),
              { description: "Contains the affiliated 'nav' data." },
            ),
          ),
          freq: Type.Optional(
            Type.String({ description: 'Displays the values corresponding to a given frequency.' }),
          ),
          dates: Type.Optional(
            Type.Array(Type.Any(), {
              description:
                'Returns the array of dates formatted as strings corresponding to your frequency, the length should be same as the length of returns inside data.',
            }),
          ),
        },
        {
          description:
            'Net asset value data for the account or consolidated accounts. NAV data is not applicable to benchmarks.',
        },
      ),
    ),
    nd: Type.Optional(Type.Integer({ description: 'Returns the total data points.' })),
    cps: Type.Optional(
      Type.Object(
        {
          data: Type.Optional(
            Type.Array(
              Type.Object({
                idType: Type.Optional(
                  Type.String({ description: 'Returns the key value of the request.' }),
                ),
                start: Type.Optional(
                  Type.String({ description: 'Returns the starting value of the value range.' }),
                ),
                end: Type.Optional(
                  Type.String({ description: 'Returns the ending value of the value range.' }),
                ),
                returns: Type.Optional(
                  Type.Array(Type.Any(), {
                    description: 'Returns all cps values in order between the start and end times.',
                  }),
                ),
                id: Type.Optional(Type.String({ description: 'Returns the account identifier.' })),
                baseCurrency: Type.Optional(
                  Type.String({ description: 'Returns the base curency for the account.' }),
                ),
              }),
              { description: 'Returns the array of cps data available.' },
            ),
          ),
          freq: Type.Optional(
            Type.String({ description: 'Returns the determining frequency of the data range.' }),
          ),
          dates: Type.Optional(
            Type.Array(Type.Any(), {
              description: 'Returns the dates corresponding to the frequency of data.',
            }),
          ),
        },
        { description: 'Returns the object containing the Cumulative performance data.' },
      ),
    ),
    tpps: Type.Optional(
      Type.Object(
        {
          data: Type.Optional(
            Type.Array(
              Type.Object({
                idType: Type.Optional(
                  Type.String({ description: 'Returns the key value of the request.' }),
                ),
                start: Type.Optional(
                  Type.String({ description: 'Returns the starting value of the value range.' }),
                ),
                end: Type.Optional(
                  Type.String({ description: 'Returns the ending value of the value range.' }),
                ),
                returns: Type.Optional(
                  Type.Array(Type.Any(), {
                    description: 'Returns all cps values in order between the start and end times.',
                  }),
                ),
                id: Type.Optional(Type.String({ description: 'Returns the account identifier.' })),
                baseCurrency: Type.Optional(
                  Type.String({ description: 'Returns the base curency for the account.' }),
                ),
              }),
              { description: 'Object containing all data about tpps.' },
            ),
          ),
          freq: Type.Optional(
            Type.String({ description: 'Returns the determining frequency of the data range.' }),
          ),
          dates: Type.Optional(
            Type.Array(Type.Any(), {
              description: 'Returns the dates corresponding to the frequency of data.',
            }),
          ),
        },
        { description: 'Returns the time period performance data.' },
      ),
    ),
    id: Type.Optional(
      Type.String({ description: 'Returns the request identifier, getPerformanceData.' }),
    ),
    included: Type.Optional(
      Type.Array(Type.Any(), { description: 'Returns an array containing accounts reviewed.' }),
    ),
    pm: Type.Optional(
      Type.String({
        description: 'Portfolio Measure. Used to indicate TWR or MWR values returned.',
      }),
    ),
  },
  { ref: 'performanceResponse' },
)

export type PerformanceResponse = Static<typeof PerformanceResponseSchema>

export const PnlPartitionedResponseSchema = Type.Object(
  {
    upnl: Type.Optional(
      Type.Object(
        {
          'U1234567.Core': Type.Optional(
            Type.Object(
              {
                rowType: Type.Optional(
                  Type.Integer({
                    description:
                      'Returns the positional value of the returned account. Always returns 1 for individual accounts.',
                  }),
                ),
                dpl: Type.Optional(
                  Type.Integer({ description: 'Daily PnL for the specified account profile.' }),
                ),
                nl: Type.Optional(
                  Type.Integer({ description: 'Net Liquidity for the specified account profile.' }),
                ),
                upl: Type.Optional(
                  Type.Integer({
                    description: 'Unrealized PnL for the specified account profile.',
                  }),
                ),
                el: Type.Optional(
                  Type.Integer({
                    description: 'Excess Liquidity for the specified account profile.',
                  }),
                ),
                mv: Type.Optional(
                  Type.Integer({ description: 'Margin value for the specified account profile.' }),
                ),
              },
              { description: "The account or model's Profit and Loss." },
            ),
          ),
        },
        {
          description:
            'Refers to the U accounts PnL. This does reference Realized Profit and Loss.',
        },
      ),
    ),
  },
  { ref: 'pnlPartitionedResponse' },
)

export type PnlPartitionedResponse = Static<typeof PnlPartitionedResponseSchema>

export const Portfolio2PositionsSchema = Type.Array(
  Type.Object({
    assetClass: Type.Optional(
      Type.String({ description: 'Asset class of the requested instrument.' }),
    ),
    avgCost: Type.Optional(
      Type.Any({ description: "The account's average cost for its position." }),
    ),
    avgPrice: Type.Optional(
      Type.Number({ description: "The account's average price for its position." }),
    ),
    conid: Type.Optional(Type.Integer({ description: 'IB contract ID for the instrument.' })),
    currency: Type.Optional(
      Type.String({ description: 'Currency in which the instrument trades.' }),
    ),
    description: Type.Optional(Type.String({ description: "Contract's local symbol" })),
    group: Type.Optional(
      Type.String({ description: 'Industry sub-categorization of the instrument.' }),
    ),
    isLastToLoq: Type.Optional(Type.Boolean()),
    marketPrice: Type.Optional(
      Type.Number({
        description: "Current market price of the instrument, in the instrument's currency.",
      }),
    ),
    marketValue: Type.Optional(
      Type.Number({
        description:
          "Current market value of the account's position in the instrument, in the instrument's currency.",
      }),
    ),
    model: Type.Optional(
      Type.String({
        description:
          'Name of the model portfolio in which the account is invested that contributes this position.',
      }),
    ),
    position: Type.Optional(
      Type.Number({ description: 'Size of position in units of instrument.' }),
    ),
    realizedPnl: Type.Optional(
      Type.Number({ description: "Realized PnL for the instrument in the instrument's currency." }),
    ),
    secType: Type.Optional(Type.String({ description: 'The security type of the instrument.' })),
    sector: Type.Optional(
      Type.String({ description: 'Industry sector categorization of the instrument.' }),
    ),
    timestamp: Type.Optional(
      Type.Integer({ description: 'Time taken to retrieve position data in milliseconds.' }),
    ),
    unrealizedPnl: Type.Optional(
      Type.Number({ description: 'Unrealized PnL for the instrument in the account.' }),
    ),
  }),
  {
    ref: 'portfolio2Positions',
    description: 'Array of position objects, each defining a position held in the account.',
  },
)

export type Portfolio2Positions = Static<typeof Portfolio2PositionsSchema>

export const PortfolioAllocationsSchema = Type.Object(
  {
    assetClass: Type.Optional(
      Type.Object(
        {
          long: Type.Optional(
            Type.Record(
              Type.String(),
              Type.Number({
                description: 'Value of long position in account for specific asset class.',
              }),
              {
                description:
                  'Object containing value of long positions in the account aggregated by asset class.',
              },
            ),
          ),
          short: Type.Optional(
            Type.Record(
              Type.String(),
              Type.Number({
                description: 'Value of short positions in account for specfic asset class.',
              }),
              {
                description:
                  'Object containing value of short positions in the account aggregated by asset class.',
              },
            ),
          ),
        },
        {
          description:
            'Object containing values of positions sorted by long/short and asset class.',
        },
      ),
    ),
    group: Type.Optional(
      Type.Object(
        {
          long: Type.Optional(
            Type.Record(
              Type.String(),
              Type.Number({
                description: 'Value of long positions in account for specfic Sector Group.',
              }),
              {
                description:
                  'Object containing value of long positions in the account aggregated by Sector Group.',
              },
            ),
          ),
          short: Type.Optional(
            Type.Record(
              Type.String(),
              Type.Number({
                description: 'Value of short positions in account for specfic Sector Group.',
              }),
              {
                description:
                  'Object containing value of short positions in the account aggregated by Sector Group.',
              },
            ),
          ),
        },
        {
          description:
            'Object containing values of positions sorted by long/short and Sector Group.',
        },
      ),
    ),
    sector: Type.Optional(
      Type.Object(
        {
          long: Type.Optional(
            Type.Record(
              Type.String(),
              Type.Number({
                description: 'Value of long positions in account for specfic Sector.',
              }),
              {
                description:
                  'Object containing value of long positions in the account aggregated by Sector.',
              },
            ),
          ),
          short: Type.Optional(
            Type.Record(
              Type.String(),
              Type.Number({
                description: 'Value of short positions in account for specfic Sector.',
              }),
              {
                description:
                  'Object containing value of short positions in the account aggregated by Sector.',
              },
            ),
          ),
        },
        { description: 'Object containing values of positions sorted by long/short and Sector.' },
      ),
    ),
  },
  { ref: 'portfolioAllocations' },
)

export type PortfolioAllocations = Static<typeof PortfolioAllocationsSchema>

export const PortfolioSummaryValueSchema = Type.Object(
  {
    amount: Type.Optional(Type.Number({ description: 'Numerical data for the associated key.' })),
    currency: Type.Optional(
      Type.Number({
        description: "The currency in which the value of the 'amount' field is denominated.",
      }),
    ),
    isNull: Type.Optional(
      Type.Boolean({
        description:
          "Indicates whether the associated key's value does not exist, as opposed to a value of zero.",
      }),
    ),
    severity: Type.Optional(Type.Integer({ description: 'severity' })),
    timestamp: Type.Optional(
      Type.Integer({ description: 'Unix epoch timestamp of returned data in milliseconds.' }),
    ),
    value: Type.Optional(
      Type.String({
        description: 'String and boolean (non-numerical) data for the associated key.',
      }),
    ),
  },
  { ref: 'portfolioSummaryValue' },
)

export type PortfolioSummaryValue = Static<typeof PortfolioSummaryValueSchema>

export const PortfolioSummarySchema = Type.Object(
  {
    accountcode: Type.Optional(
      Type.Intersect([
        Type.Object({}, { description: 'The Account ID of the requested account. (value)' }),
        PortfolioSummaryValueSchema,
      ]),
    ),
    accountready: Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          { description: 'Indicates whether the account is fully open and tradable. (value)' },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    accounttype: Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Identifies the type of client with which the account is associated, such as an individual or LLC. (value)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    accruedcash: Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Amount of cash accrued (not yet disbursed) for all segments in the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'accruedcash-c': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Amount of cash accrued (not yet disbursed) for the commodities segment in the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'accruedcash-s': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Amount of cash accrued (not yet disbursed) for the securities segment in the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    accrueddividend: Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Amount of dividends accrued (not yet disbursed) for all segments in the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'accrueddividend-c': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Amount of dividends accrued (not yet disbursed) for the commodities segment in the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'accrueddividend-s': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Amount of dividends accrued (not yet disbursed) for the securities segment in the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    availablefunds: Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Available funds (ELV minus Initial Margin) for all segments in the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'availablefunds-c': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Available funds (ELV minus Initial Margin) for the commodities segment in the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'availablefunds-s': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Available funds (ELV minus Initial Margin) for the securities segment in the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    availabletotrade: Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Funds available for trading (ELV minus Initial Margin) for all segments in the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'availabletotrade-c': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Funds available for trading (ELV minus Initial Margin) for the commodities segment in the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'availabletotrade-s': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Funds available for trading (ELV minus Initial Margin) for the securities segment in the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    availabletowithdraw: Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description: 'Funds available for withdrawal for all segments in the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'availabletowithdraw-c': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Funds available for withdrawal for the commodities segment in the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'availabletowithdraw-s': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Funds available for withdrawal for the securities segment in the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    billable: Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          { description: 'Billable commissions for all segments in the account. (amount)' },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'billable-c': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Billable commissions for the commodities segment in the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'billable-s': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description: 'Billable commissions for the securities segment in the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    buyingpower: Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Buying power (maximum value of securities that can be bought without adding funds) for the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'columnprio-c': Type.Optional(
      Type.Intersect([
        Type.Object({}, { description: 'columnprio-c' }),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'columnprio-s': Type.Optional(
      Type.Intersect([
        Type.Object({}, { description: 'columnprio-s' }),
        PortfolioSummaryValueSchema,
      ]),
    ),
    cushion: Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          { description: 'Margin cushion as a decimal ratio, (ELV-Maintenance)/ELV. (value)' },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    daytradesremaining: Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Number of day trades currently still available for 4-day pattern day trader period. (value)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'daytradesremainingt+1': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Number of day trades available tomorrow for 4-day pattern day trader period. (value)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'daytradesremainingt+2': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Number of day trades available in two days for 4-day pattern day trader period. (value)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'daytradesremainingt+3': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Number of day trades available in three days for 4-day pattern day trader period. (value)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'daytradesremainingt+4': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Number of day trades available in four days for 4-day pattern day trader period. (value)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'daytradingstatus-s': Type.Optional(
      Type.Intersect([
        Type.Object({}, { description: 'daytradingstatus-s' }),
        PortfolioSummaryValueSchema,
      ]),
    ),
    depositoncredithold: Type.Optional(
      Type.Intersect([
        Type.Object({}, { description: 'Indicates whether a deposit is on credit hold. (value)' }),
        PortfolioSummaryValueSchema,
      ]),
    ),
    equitywithloanvalue: Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          { description: 'Equity with Loan Value for all segments of the account. (amount)' },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'equitywithloanvalue-c': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Equity with Loan Value for the commodities segment of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'equitywithloanvalue-s': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Equity with Loan Value for the securities segment of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    excessliquidity: Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Excess liquidity (ELV minus Maintenance Margin) for all segments of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'excessliquidity-c': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Excess liquidity (ELV minus Maintenance Margin) for the commodities segment of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'excessliquidity-s': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Excess liquidity (ELV minus Maintenance Margin) for the securities segment of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    fullavailablefunds: Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          { description: 'Full available funds for all segments of the account. (amount)' },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'fullavailablefunds-c': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Full available funds (NLV minus Initial Margin) for the commodities segment of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'fullavailablefunds-s': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Full available funds (ELV minus Initial Margin) for the securities segment of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    fullexcessliquidity: Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Full excess liquidity (ELV minus Maintenance Margin) for all segments of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'fullexcessliquidity-c': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Full excess liquidity (ELV minus Maintenance Margin) for the commodities segment of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'fullexcessliquidity-s': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Full excess liquidity (ELV minus Maintenance Margin) for the securities segment of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    fullinitmarginreq: Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Full Initial Margin requirement for all segments of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'fullinitmarginreq-c': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Full Initial Margin requirement for the commodities segment of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'fullinitmarginreq-s': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Full Initial Margin requirement for the securities segment of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    fullmaintmarginreq: Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Full Maintenance Margin requirement for all segments of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'fullmaintmarginreq-c': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Full Maintenance Margin requirement for the commodities segment of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'fullmaintmarginreq-s': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Full Maintenance Margin requirement for the securities segment of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    grosspositionvalue: Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Gross Position Value (sum of Long and Short position values for stocks and options) for all segments of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'grosspositionvalue-s': Type.Optional(
      Type.Intersect([
        Type.Object({}, { description: 'grosspositionvalue-s' }),
        PortfolioSummaryValueSchema,
      ]),
    ),
    guarantee: Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'For accounts that clear away, value of Guarantee for all segments of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'guarantee-c': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'For accounts that clear away, value of Guarantee for the commodities segment of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'guarantee-s': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'For accounts that clear away, value of Guarantee for the securities segment of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    highestseverity: Type.Optional(
      Type.Intersect([
        Type.Object({}, { description: 'highestseverity' }),
        PortfolioSummaryValueSchema,
      ]),
    ),
    indianstockhaircut: Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          { description: 'Indian Stock Haircut value for all segments of the account. (amount)' },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'indianstockhaircut-c': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Indian Stock Haircut value for the commodities segment of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'indianstockhaircut-s': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Indian Stock Haircut value for the securities segment of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    initmarginreq: Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          { description: 'Initial Margin requirement for all segments of the account. (amount)' },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'initmarginreq-c': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Initial Margin requirement for the commodities segment of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'initmarginreq-s': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Initial Margin requirement for the securities segment of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'leverage-s': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Leverage ratio (GPV/NLV) of the securities segment of the account. (value)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    lookaheadavailablefunds: Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          { description: 'Look-ahead Available Funds for all segments of the account. (amount)' },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'lookaheadavailablefunds-c': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Look-ahead Available Funds for the commodities segment of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'lookaheadavailablefunds-s': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Look-ahead Available Funds for the securities segment of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    lookaheadexcessliquidity: Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          { description: 'Look-ahead Excess Liquidity for all segments of the account. (amount)' },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'lookaheadexcessliquidity-c': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Look-ahead Excess Liquidity for the commodities segment of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'lookaheadexcessliquidity-s': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Look-ahead Excess Liquidity for the securities segment of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    lookaheadinitmarginreq: Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Look-ahead Intial Margin requirement (as of next margin period) for all segments of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'lookaheadinitmarginreq-c': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Look-ahead Intial Margin requirement (as of next margin period) for the commodities segment of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'lookaheadinitmarginreq-s': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Look-ahead Intial Margin requirement (as of next margin period) for the securities segment of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    lookaheadmaintmarginreq: Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Look-ahead Maintenance Margin requirement (as of next margin period) for all segments of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'lookaheadmaintmarginreq-c': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Look-ahead Maintenance Margin requirement (as of next margin period) for the commodities segment of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'lookaheadmaintmarginreq-s': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Look-ahead Maintenance Margin requirement (as of next margin period) for the securities segment of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    lookaheadnextchange: Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description: 'Unix epoch timestamp in seconds of start of next margin period. (value)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    maintmarginreq: Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description: 'Maintenance Margin requirement for all segments of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'maintmarginreq-c': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Maintenance Margin requirement for the commodities segment of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'maintmarginreq-s': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Maintenance Margin requirement for the securities segment of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    netliquidation: Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          { description: 'Net Liquidation Value (NLV) for all segments of the account. (amount)' },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'netliquidation-c': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Net Liquidation Value (sum of values of cash and commodities options) for the commodities segment of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'netliquidation-s': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Net Liquidation Value (sum of values of cash, stocks, securities options, bonds) for the securities segment of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    netliquidationuncertainty: Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Uncertainty of Net Liquidation Value associated with after-hours price changes. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    nlvandmargininreview: Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Indicates whether the NLV and/or margin values for the account are in review. (value)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    pasharesvalue: Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description: 'Personal Account shares value for all segments of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'pasharesvalue-c': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Personal Account shares value for the commodities segment of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'pasharesvalue-s': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Personal Account shares value for the securities segment of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    physicalcertificatevalue: Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          { description: 'Physical Certificate value for all segments of the account. (amount)' },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'physicalcertificatevalue-c': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Physical Certificate value for the commodities segment of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'physicalcertificatevalue-s': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Physical Certificate value for the securities segment of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    postexpirationexcess: Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Projected at-expiration Excess Liquidity for all segments of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'postexpirationexcess-c': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Projected at-expiration Excess Liquidity for the commodities segment of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'postexpirationexcess-s': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Projected at-expiration Excess Liquidity for the securities segment of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    postexpirationmargin: Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Projected at-expiration margin requirement for all segments of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'postexpirationmargin-c': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Projected at-expiration margin requirement for the commodities segment of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'postexpirationmargin-s': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Projected at-expiration margin requirement for the securities segment of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    previousdayequitywithloanvalue: Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              "Previous day's Equity with Loan Value (as of 16:00 US Eastern) for all segments of the account. (amount)",
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'previousdayequitywithloanvalue-s': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              "Previous day's Equity with Loan Value (as of 16:00 US Eastern) for the securities segment of the account. (amount)",
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    regtequity: Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Value of equity computed under Reg-T rules for all segments of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'regtequity-s': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Value of equity computed under Reg-T rules for the securities segment of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    regtmargin: Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Margin computed under Reg-T rules for all segments of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'regtmargin-s': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Margin computed under Reg-T rules for the securities segment of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'segmenttitle-c': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              "Human-readable title of the commodities account segment to which the '-c' postfix character refers. (value)",
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'segmenttitle-s': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              "Human-readable title of the securities account segment to which the '-s' postfix character refers. (value)",
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    sma: Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              "Value of the Reg-T Special Memoradum Account for all account segments, reflecting credit extended when the market value of the account's positions increases. (amount)",
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'sma-s': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              "Value of the Reg-T Special Memoradum Account for the securities account segment, reflecting credit extended when the market value of the account's positions increases. (amount)",
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    totalcashvalue: Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Total cash value for all segments of the account (cash balance plus Futures PnL). (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'totalcashvalue-c': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description: 'Cash value of Futures PnL for the commodities account segment. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'totalcashvalue-s': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          { description: 'Cash balance in the securities account segment. (amount)' },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    totaldebitcardpendingcharges: Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Total pending debit card charges for all segments of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'totaldebitcardpendingcharges-c': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Total pending debit card charges for the commodities segment of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'totaldebitcardpendingcharges-s': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Total pending debit card charges for the securities segment of the account. (amount)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    'tradingtype-s': Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              'Identifier used internally to reflect the trading capabilities of the account, with respect to asset classes. (value)',
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
    whatifpmenabled: Type.Optional(
      Type.Intersect([
        Type.Object(
          {},
          {
            description:
              "Indicates whether 'whatif' order preview functionality is enabled for a Portfolio-Margined account. (value)",
          },
        ),
        PortfolioSummaryValueSchema,
      ]),
    ),
  },
  { ref: 'portfolioSummary' },
)

export type PortfolioSummary = Static<typeof PortfolioSummarySchema>

export const PresetsSchema = Type.Object(
  {
    group_auto_close_positions: Type.Optional(
      Type.Boolean({
        description:
          'Determines if allocation groups should prioritize closing positions over equal distribution.',
      }),
    ),
    default_method_for_all: Type.Optional(
      Type.Union(
        [
          Type.Literal('AvailableEquity'),
          Type.Literal('E'),
          Type.Literal('N'),
          Type.Literal('C'),
          Type.Literal('P'),
          Type.Literal('R'),
          Type.Literal('S'),
        ],
        {
          description:
            'Interactive Brokers supports two forms of allocation methods. Allocation methods that have calculations completed by Interactive Brokers, and a set of allocation methods calculated by the user and then specified. IB-computed allocation methods:\n  * `A` - Available Equity\n  * `E` - Equal\n  * `N` - Net Liquidation Value\n\nUser-specified allocation methods:\n  * `C` - Cash Quantity\n  * `P` - Percentage\n  * `R` - Ratios\n  * `S` - Shares\n',
        },
      ),
    ),
    profiles_auto_close_positions: Type.Optional(
      Type.Boolean({
        description:
          'Determines if allocation profiles should prioritize closing positions over equal distribution.',
      }),
    ),
    strict_credit_check: Type.Optional(
      Type.Boolean({
        description:
          'Determines if the system should always check user credit before beginning the order process every time, or only at the time of order placement and execution.',
      }),
    ),
    group_proportional_allocation: Type.Optional(
      Type.Boolean({
        description:
          'Determines if the system should keep allocation groups proportional for scaling.',
      }),
    ),
  },
  { ref: 'presets' },
)

export type Presets = Static<typeof PresetsSchema>

export const RebalanceAllocationSchema = Type.Object(
  {
    account: Type.Optional(
      Type.String({
        description:
          'Account identifier the allocation applies to (may be qualified with the model name).',
      }),
    ),
    batchNumber: Type.Optional(
      Type.Integer({ description: 'Batch grouping used to order the submitted transfers.' }),
    ),
    cashQty: Type.Optional(
      Type.String({ description: 'Cash-denominated quantity for the allocation.' }),
    ),
    closePosition: Type.Optional(
      Type.Boolean({ description: 'True if this allocation fully closes the position.' }),
    ),
    conid: Type.Optional(
      Type.Integer({ description: 'Contract identifier for the instrument being allocated.' }),
    ),
    fxHedgeConid: Type.Optional(
      Type.Union([
        Type.Integer({ description: 'Contract identifier for the FX hedge, when applicable.' }),
        Type.Null(),
      ]),
    ),
    fxHedgeQuantity: Type.Optional(
      Type.Union([
        Type.String({ description: 'Quantity of the FX hedge, when applicable.' }),
        Type.Null(),
      ]),
    ),
    isCashQty: Type.Optional(
      Type.Boolean({
        description:
          'True if the allocation is expressed as a cash amount rather than a share quantity.',
      }),
    ),
    quantity: Type.Optional(Type.String({ description: 'Share quantity for the allocation.' })),
    secType: Type.Optional(Type.String({ description: 'Security type (e.g. `STK`).' })),
  },
  {
    ref: 'rebalanceAllocation',
    description: 'Individual allocation instruction produced by the rebalancer.',
  },
)

export type RebalanceAllocation = Static<typeof RebalanceAllocationSchema>

export const RebalanceAllocationTotalSchema = Type.Object(
  {
    conid: Type.Optional(Type.Integer({ description: 'Contract identifier for the instrument.' })),
    secType: Type.Optional(Type.String({ description: 'Security type (e.g. `STK`).' })),
    totalBuy: Type.Optional(
      Type.Union([
        Type.String({ description: 'Total shares to buy across all accounts.' }),
        Type.Null(),
      ]),
    ),
    totalCashQtyBuy: Type.Optional(
      Type.Union([
        Type.String({ description: 'Total cash-denominated buy quantity across all accounts.' }),
        Type.Null(),
      ]),
    ),
    totalCashQtySell: Type.Optional(
      Type.Union([
        Type.String({ description: 'Total cash-denominated sell quantity across all accounts.' }),
        Type.Null(),
      ]),
    ),
    totalSell: Type.Optional(
      Type.Union([
        Type.String({ description: 'Total shares to sell across all accounts.' }),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'rebalanceAllocationTotal',
    description: 'Aggregate buy/sell totals for a single instrument in the rebalance preview.',
  },
)

export type RebalanceAllocationTotal = Static<typeof RebalanceAllocationTotalSchema>

export const RebalanceAllocationPreviewSchema = Type.Object(
  {
    accountsCanTradeFractions: Type.Optional(
      Type.Array(Type.String(), { description: 'Accounts eligible to trade fractional shares.' }),
    ),
    allocationTotals: Type.Optional(
      Type.Array(RebalanceAllocationTotalSchema, {
        description: 'Aggregate buy/sell totals per instrument.',
      }),
    ),
    allocations: Type.Optional(
      Type.Array(RebalanceAllocationSchema, {
        description: 'Individual allocation instructions produced by the rebalancer.',
      }),
    ),
    baseCcy: Type.Optional(Type.String({ description: 'Base currency of the model.' })),
    contractsAllocEnabled: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'Contract identifiers for which allocation is enabled.',
      }),
    ),
    contractsCashQtyEnabled: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'Contract identifiers for which cash-quantity allocation is enabled.',
      }),
    ),
    contractsFracEligible: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'Contract identifiers eligible for fractional-share allocation.',
      }),
    ),
    errors: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of errors produced by the rebalancer. Empty when the preview is successful.',
      }),
    ),
    miPositionTransfers: Type.Optional(
      Type.Array(Type.Object({}), {
        description: 'Position transfers scheduled between managed-independent accounts.',
      }),
    ),
    model: Type.Optional(Type.String({ description: 'Name of the model that was rebalanced.' })),
    positionTransfers: Type.Optional(
      Type.Array(Type.Object({}), {
        description: 'Position transfers scheduled between the model and its accounts.',
      }),
    ),
    reqID: Type.Optional(
      Type.Integer({ description: 'Request identifier echoed from the originating request.' }),
    ),
    subscriptionStatus: Type.Optional(
      Type.Integer({ description: 'Describes if the model is in polling mode.' }),
    ),
    transfersInstructionId: Type.Optional(
      Type.String({
        description:
          'Identifier that groups the resulting transfers; supply to downstream submit endpoints.',
      }),
    ),
    warnings: Type.Optional(
      Type.Array(Type.String(), { description: 'Non-fatal warnings produced by the rebalancer.' }),
    ),
  },
  {
    ref: 'rebalanceAllocationPreview',
    description:
      'Fully computed rebalance allocation preview returned by `/fa/model/rebalance/to-specific-targets`. Includes per-account allocations, per-instrument totals, transfer plans, and any warnings/errors produced by the rebalancer.\n',
  },
)

export type RebalanceAllocationPreview = Static<typeof RebalanceAllocationPreviewSchema>

export const RebalanceSubscriptionResponseSchema = Type.Object(
  {
    reqID: Type.Optional(
      Type.String({
        description: 'Request identifier echoed from the originating request.',
        examples: ['398899'],
      }),
    ),
    subscriptionKey: Type.Optional(
      Type.String({
        description: 'Subscription key to include on follow-up poll requests.',
        examples: ['1'],
      }),
    ),
    subscriptionStatus: Type.Optional(
      Type.Integer({
        description:
          'Polling state indicator.\n * `0` - Result is still being computed; continue polling.\n * `1` - Result is ready.\n',
        examples: [0],
      }),
    ),
  },
  {
    ref: 'rebalanceSubscriptionResponse',
    description:
      'Envelope returned by the polling-style rebalance endpoints (`/fa/model/rebalance/to-existing-targets` and `/fa/model/rebalance/to-new-targets`). Callers should re-issue the request supplying the returned `subscriptionKey` until `subscriptionStatus` transitions out of the pending state.\n',
  },
)

export type RebalanceSubscriptionResponse = Static<typeof RebalanceSubscriptionResponseSchema>

export const ScheduleResponseSchema = Type.Object(
  {
    exchange_time_zone: Type.Optional(
      Type.String({ description: 'Returns the time zone the exchange trades in.' }),
    ),
    schedules: Type.Optional(
      Type.Object(
        {
          date: Type.Optional(
            Type.Object(
              {
                extended_hours: Type.Optional(
                  Type.Array(
                    Type.Object({
                      cancel_daily_orders: Type.Optional(
                        Type.Boolean({
                          description:
                            "Determines if DAY orders are canceled after 'closing' time.",
                        }),
                      ),
                      closing: Type.Optional(
                        Type.Integer({ description: "Epoch timestamp of the exchange's close." }),
                      ),
                      opening: Type.Optional(
                        Type.Integer({ description: "Epoch timestamp of the exchange's open." }),
                      ),
                    }),
                  ),
                ),
                liquid_hours: Type.Optional(
                  Type.Array(
                    Type.Object({
                      closing: Type.Optional(
                        Type.Integer({ description: "Epoch timestamp of the exchange's close." }),
                      ),
                      opening: Type.Optional(
                        Type.Integer({ description: "Epoch timestamp of the exchange's open." }),
                      ),
                    }),
                  ),
                ),
              },
              {
                description:
                  'object containing the  of hours objects detailing extended and liquid trading.',
              },
            ),
          ),
        },
        { description: 'Returns a series of date objects of the given contract.' },
      ),
    ),
  },
  { ref: 'scheduleResponse' },
)

export type ScheduleResponse = Static<typeof ScheduleResponseSchema>

export const SecDefInfoResponseSchema = Type.Object(
  {
    conid: Type.Optional(
      Type.Integer({ description: 'Contract Identifier of the given contract.' }),
    ),
    ticker: Type.Optional(Type.String({ description: 'Ticker symbol for the given contract' })),
    secType: Type.Optional(Type.String({ description: 'Security type for the given contract.' })),
    listingExchange: Type.Optional(
      Type.String({ description: 'Primary listing exchange for the given contract.' }),
    ),
    exchange: Type.Optional(Type.String({ description: 'Exchange requesting data for.' })),
    companyName: Type.Optional(
      Type.String({ description: 'Name of the company for the given contract.' }),
    ),
    currency: Type.Optional(
      Type.String({ description: 'Traded currency allowed for the given contract.' }),
    ),
    validExchanges: Type.Optional(
      Type.String({
        description:
          'Series of all valid exchanges the contract can be traded on in a single comma-separated string.',
      }),
    ),
    priceRendering: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    maturityDate: Type.Optional(
      Type.Union([
        Type.String({ description: 'Date of expiration for the given contract.' }),
        Type.Null(),
      ]),
    ),
    right: Type.Optional(
      Type.Union([Type.Literal('P'), Type.Literal('C')], {
        description:
          'Set the right for the given contract. * `C` - for Call options. * `P` - for Put options.\n',
      }),
    ),
    strike: Type.Optional(
      Type.Number({ description: 'Returns the given strike value for the given contract.' }),
    ),
  },
  { ref: 'secDefInfoResponse' },
)

export type SecDefInfoResponse = Static<typeof SecDefInfoResponseSchema>

export const SecdefSearchResponseSchema = Type.Array(
  Type.Object({
    bondid: Type.Optional(Type.Integer({ description: 'applicable for bonds' })),
    conid: Type.Optional(
      Type.String({ description: 'Contract identifier for the unique contract.' }),
    ),
    companyHeader: Type.Optional(Type.String({ description: 'Company Name - Exchange' })),
    companyName: Type.Optional(
      Type.Union([Type.String({ description: 'Formal name of the company.' }), Type.Null()]),
    ),
    symbol: Type.Optional(Type.String({ description: 'Underlying ticker symbol.' })),
    description: Type.Optional(Type.String({ description: 'Primary exchange of the contract' })),
    restricted: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'Returns if the contract is available for trading.' }),
        Type.Null(),
      ]),
    ),
    fop: Type.Optional(
      Type.Union([
        Type.String({ description: 'Returns a string of dates, separated by semicolons.' }),
        Type.Null(),
      ]),
    ),
    opt: Type.Optional(
      Type.Union([
        Type.String({ description: 'Returns a string of dates, separated by semicolons.' }),
        Type.Null(),
      ]),
    ),
    war: Type.Optional(
      Type.Union([
        Type.String({ description: 'Returns a string of dates, separated by semicolons.' }),
        Type.Null(),
      ]),
    ),
    sections: Type.Optional(
      Type.Array(
        Type.Object({
          secType: Type.Optional(Type.String()),
          months: Type.Optional(Type.String({ description: 'semicolon separated list of months' })),
          exchange: Type.Optional(
            Type.String({ description: 'semicolon separated list of exchanges' }),
          ),
        }),
      ),
    ),
    issuers: Type.Optional(
      Type.Array(
        Type.Object({ id: Type.Optional(Type.String()), name: Type.Optional(Type.String()) }),
      ),
    ),
  }),
  { ref: 'secdefSearchResponse' },
)

export type SecdefSearchResponse = Static<typeof SecdefSearchResponseSchema>

export const SetAccountResponseSchema = Type.Object(
  {
    set: Type.Optional(Type.Boolean({ description: 'Confirms that the account change was set' })),
    acctId: Type.Optional(Type.String({ description: 'Confirms the account switched to.' })),
  },
  { ref: 'setAccountResponse' },
)

export type SetAccountResponse = Static<typeof SetAccountResponseSchema>

export const User2Schema = Type.Object(
  {
    roleId: Type.Optional(
      Type.String({ description: 'The role of the username as it relates to the account' }),
    ),
    hasRightCodeInd: Type.Optional(Type.Boolean({ description: 'Internally used' })),
    userName: Type.Optional(
      Type.String({ description: 'Identifies the username for the designated entity.' }),
    ),
    entity: Type.Optional(
      Type.Object(
        {
          entityName: Type.Optional(
            Type.String({
              description: "The full entity's name, concatenating the first and last name fields",
            }),
          ),
          entityType: Type.Optional(
            Type.Union([Type.Literal('INDIVIDUAL'), Type.Literal('Joint'), Type.Literal('ORG')], {
              description: 'The type of entity assigned to the user',
            }),
          ),
          firstName: Type.Optional(Type.String({ description: 'The first name of the user' })),
          lastName: Type.Optional(Type.String({ description: 'The last name of the user' })),
        },
        { description: 'Provide information about the particular entity' },
      ),
    ),
  },
  { ref: 'user' },
)

export type User2 = Static<typeof User2Schema>

export const SignatureAndOwnersSchema = Type.Object(
  {
    accountId: Type.Optional(Type.String({ description: 'Account identifier' })),
    users: Type.Optional(Type.Array(User2Schema)),
    applicant: Type.Optional(
      Type.Object({
        signatures: Type.Optional(
          Type.Array(Type.String(), { description: 'All names attached to the account' }),
        ),
      }),
    ),
  },
  { ref: 'signatureAndOwners' },
)

export type SignatureAndOwners = Static<typeof SignatureAndOwnersSchema>

export const SingleWatchlistEntrySchema = Type.Object(
  {
    ST: Type.Optional(
      Type.Union(
        [
          Type.Literal('STK'),
          Type.Literal('OPT'),
          Type.Literal('FUT'),
          Type.Literal('BOND'),
          Type.Literal('FUND'),
          Type.Literal('WAR'),
          Type.Literal('CASH'),
          Type.Literal('CRYPTO'),
        ],
        { description: 'All-capital, shorthand security type identifier of the instrument.' },
      ),
    ),
    C: Type.Optional(Type.String({ description: 'Instrument conid as a string.' })),
    conid: Type.Optional(Type.Integer({ description: 'IB contract ID of the instrument.' })),
    name: Type.Optional(Type.String({ description: 'Complete display name of the instrument.' })),
    fullName: Type.Optional(
      Type.String({ description: 'Full display presentation of the instrument symbol.' }),
    ),
    assetClass: Type.Optional(
      Type.Union(
        [
          Type.Literal('STK'),
          Type.Literal('OPT'),
          Type.Literal('FUT'),
          Type.Literal('BOND'),
          Type.Literal('FUND'),
          Type.Literal('WAR'),
          Type.Literal('CASH'),
          Type.Literal('CRYPTO'),
        ],
        { description: 'All-capital, shorthand security type identifier of the instrument.' },
      ),
    ),
    ticker: Type.Optional(Type.String({ description: 'Symbol of the instrument.' })),
    chineseName: Type.Optional(
      Type.String({ description: 'Rendering of the instrument name in Chinese.' }),
    ),
  },
  {
    ref: 'singleWatchlistEntry',
    description: 'Object containing watchlist entry for a single instrument.',
  },
)

export type SingleWatchlistEntry = Static<typeof SingleWatchlistEntrySchema>

export const SingleWatchlistSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Identifier of the watchlist.' })),
    hash: Type.Optional(
      Type.String({ description: 'Internal use. Unique hash of the watchlist.' }),
    ),
    name: Type.Optional(
      Type.String({ description: 'Human-readable display name of the watchlist.' }),
    ),
    readOnly: Type.Optional(
      Type.Boolean({ description: 'Indicates whether the watchlist can be edited.' }),
    ),
    instruments: Type.Optional(
      Type.Array(SingleWatchlistEntrySchema, {
        description: 'Array of instruments contained in the watchlist.',
      }),
    ),
  },
  { ref: 'singleWatchlist', description: 'Object detailing a single watchlist.' },
)

export type SingleWatchlist = Static<typeof SingleWatchlistSchema>

export const SsoValidateResponseSchema = Type.Object(
  {
    USER_ID: Type.Optional(Type.Integer({ description: 'Internal user identifier.' })),
    USER_NAME: Type.Optional(
      Type.String({ description: 'current username logged in for the session.' }),
    ),
    RESULT: Type.Optional(
      Type.Boolean({
        description:
          'Confirms if validation was successful. True if session was validated; false if not.',
      }),
    ),
    AUTH_TIME: Type.Optional(
      Type.Integer({ description: 'Returns the time of authentication in epoch time.' }),
    ),
    SF_ENABLED: Type.Optional(Type.Boolean({ description: '(Internal use only)' })),
    IS_FREE_TRIAL: Type.Optional(
      Type.Boolean({
        description: 'Returns if the account is a trial account or a funded account.',
      }),
    ),
    CREDENTIAL: Type.Optional(
      Type.String({ description: 'Returns the underlying username of the account.' }),
    ),
    IP: Type.Optional(
      Type.String({
        description: 'Internal use only. Does not reflect the IP address of the user.',
      }),
    ),
    EXPIRES: Type.Optional(
      Type.Integer({
        description: 'Returns the time until SSO session expiration in milliseconds.',
      }),
    ),
    QUALIFIED_FOR_MOBILE_AUTH: Type.Optional(
      Type.Boolean({ description: 'Returns if the customer requires two factor authentication.' }),
    ),
    LANDING_APP: Type.Optional(
      Type.String({ description: 'Used for Client Portal (Internal use only)' }),
    ),
    IS_MASTER: Type.Optional(
      Type.Boolean({
        description:
          'Returns whether the account is a master account (true) or subaccount (false).',
      }),
    ),
    lastAccessed: Type.Optional(
      Type.Integer({ description: 'Returns the last time the user was accessed in epoch time.' }),
    ),
    loginType: Type.Optional(
      Type.Integer({ description: 'Returns the login type. 1 for Live, 2 for Paper' }),
    ),
    PAPER_USER_NAME: Type.Optional(
      Type.String({ description: 'Returns the paper username for the account.' }),
    ),
    features: Type.Optional(
      Type.Object(
        {
          envs: Type.Optional(
            Type.String({
              description: 'Returns the connecting environment to distinguish production or paper.',
            }),
          ),
          wlms: Type.Optional(Type.Boolean({ description: 'Internal Use Only' })),
          realtime: Type.Optional(
            Type.Boolean({ description: 'Returns if realtime market data is available' }),
          ),
          bond: Type.Optional(Type.Boolean({ description: 'Returns if bonds can be traded.' })),
          optionChains: Type.Optional(
            Type.Boolean({
              description: 'Returns if option chains can be retrieved in the account.',
            }),
          ),
          calendar: Type.Optional(
            Type.Boolean({ description: 'Returns if trading calendars are enabled' }),
          ),
          newMf: Type.Optional(Type.Boolean({ description: 'Internal Use Only' })),
        },
        { description: 'Returns supported features such as bonds and option trading.' },
      ),
    ),
    region: Type.Optional(
      Type.String({ description: 'Returns the region connected to internally.' }),
    ),
  },
  { ref: 'ssoValidateResponse' },
)

export type SsoValidateResponse = Static<typeof SsoValidateResponseSchema>

export const StocksSchema = Type.Record(
  Type.String(),
  Type.Array(
    Type.Object(
      {
        name: Type.Optional(
          Type.String({ description: 'Full company name for the given contract.' }),
        ),
        chineseName: Type.Optional(
          Type.String({ description: 'Chinese name for the given company as unicode.' }),
        ),
        assetClass: Type.Optional(
          Type.String({ description: 'Asset class for the given company.' }),
        ),
        contracts: Type.Optional(
          Type.Array(
            Type.Object({
              conid: Type.Optional(
                Type.Integer({ description: 'Contract ID for the specific contract.' }),
              ),
              exchange: Type.Optional(
                Type.String({ description: 'Primary exchange for the given contract.' }),
              ),
              isUS: Type.Optional(
                Type.Boolean({
                  description: 'States whether the contract is hosted in the United States or not.',
                }),
              ),
            }),
            {
              description:
                'A series of arrays pertaining to the same company listed by "name". Typically differentiated based on currency of the primary exchange.\n',
            },
          ),
        ),
      },
      { description: 'Contains a series of objects for each symbol that matches the requested' },
    ),
  ),
  { ref: 'stocks' },
)

export type Stocks = Static<typeof StocksSchema>

export const SubAccountsSchema = Type.Object(
  {
    accounts: Type.Optional(
      Type.Array(
        Type.Object({
          data: Type.Optional(
            Type.Array(
              Type.Object({
                value: Type.Optional(
                  Type.String({ description: 'Contains the price value affiliated with the key.' }),
                ),
                key: Type.Optional(
                  Type.Union([Type.Literal('AvailableEquity'), Type.Literal('NetLiquidation')], {
                    description:
                      'Defines the value of the object\n * `AvailableEquity` - Indicates the value relates to the Available Equity held within the account\n * `NetLiquidation` - Indicates the value relates to the Net Liquidation held within the account\n',
                  }),
                ),
              }),
              {
                description:
                  'Contains Net liquidation and available equity of the given account Id.',
              },
            ),
          ),
          name: Type.Optional(
            Type.String({
              description: 'Returns the account ID affiliated with the balance data.',
            }),
          ),
        }),
        { description: 'An array containing all sub-accounts held by the advisor.' },
      ),
    ),
  },
  { ref: 'subAccounts' },
)

export type SubAccounts = Static<typeof SubAccountsSchema>

export const Subaccounts2ResponseSchema = Type.Object(
  {
    metadata: Type.Optional(
      Type.Object(
        {
          pageNum: Type.Optional(Type.Integer({ description: 'The active page number.' })),
          pageSize: Type.Optional(
            Type.Integer({ description: 'Items contained in the returning page.' }),
          ),
          total: Type.Optional(
            Type.Integer({ description: 'The total number of accounts returned for the page.' }),
          ),
        },
        { description: 'Metadata container describing the subaccounts.' },
      ),
    ),
    subaccounts: Type.Optional(
      Type.Array(AccountAttributesSchema, {
        description: 'List containing all subaccounts of the account structure.',
      }),
    ),
  },
  { ref: 'subaccounts2Response' },
)

export type Subaccounts2Response = Static<typeof Subaccounts2ResponseSchema>

export const SuccessfulTickleResponseSchema = Type.Object(
  {
    session: Type.Optional(
      Type.String({ description: 'Returns the session token of the contract.' }),
    ),
    ssoExpires: Type.Optional(
      Type.Integer({
        description: 'Returns the number of milliseconds until the current sso session expires.',
      }),
    ),
    collission: Type.Optional(Type.Boolean({ description: '(Internal Use Only)' })),
    userId: Type.Optional(Type.Integer({ description: '(Internal Use Only)' })),
    hmds: Type.Optional(
      Type.Object(
        {
          error: Type.Optional(
            Type.String({ description: 'Relays any internal connection errors.' }),
          ),
          authStatus: Type.Optional(
            Type.Object(
              {
                authenticated: Type.Optional(
                  Type.Boolean({
                    description: 'Returns if the brokerage session is authenticated.',
                  }),
                ),
                connected: Type.Optional(
                  Type.Boolean({ description: 'Returns if the system is connected with HMDS' }),
                ),
              },
              { description: 'Returns authentication details.' },
            ),
          ),
        },
        { description: 'Returns connection details for the historical market data server.' },
      ),
    ),
    iserver: Type.Optional(
      Type.Object({ authStatus: Type.Optional(BrokerageSessionStatusSchema) }),
    ),
  },
  { ref: 'successfulTickleResponse' },
)

export type SuccessfulTickleResponse = Static<typeof SuccessfulTickleResponseSchema>

export const SummaryMarketValueResponseSchema = Type.Object(
  {
    currency: Type.Optional(
      Type.Object(
        {
          total_cash: Type.Optional(
            Type.String({ description: 'Lists the total cash held for the given currency.' }),
          ),
          settled_cash: Type.Optional(
            Type.String({
              description:
                'Cash recognized at the time of settlement minus the purchases at time of trade, commissions, taxes, and fees.',
            }),
          ),
          'MTD Interest': Type.Optional(
            Type.String({ description: 'Total Month-to-date interest.' }),
          ),
          stock: Type.Optional(Type.String({ description: 'Total cash value of stocks held.' })),
          options: Type.Optional(Type.String({ description: 'Total cash value of options held.' })),
          futures: Type.Optional(Type.String({ description: 'Total cash value of futures held.' })),
          future_options: Type.Optional(
            Type.String({ description: 'Total cash value of future options held.' }),
          ),
          funds: Type.Optional(Type.String({ description: 'Total cash value of funds held.' })),
          dividends_receivable: Type.Optional(
            Type.String({ description: 'Total cash value of receivable dividends.' }),
          ),
          mutual_funds: Type.Optional(
            Type.String({ description: 'Total cash value of mutual funds held.' }),
          ),
          money_market: Type.Optional(
            Type.String({ description: 'Total cash value of money market securities held.' }),
          ),
          bonds: Type.Optional(Type.String({ description: 'Total cash value of bonds held.' })),
          'Govt Bonds': Type.Optional(
            Type.String({ description: 'Total cash value of goverment bonds held.' }),
          ),
          t_bills: Type.Optional(
            Type.String({ description: 'Total cash value of t-bill bonds held.' }),
          ),
          warrants: Type.Optional(
            Type.String({ description: 'Total cash value of warrants held.' }),
          ),
          issuer_option: Type.Optional(
            Type.String({ description: 'Total cash value of issuer options held.' }),
          ),
          commodity: Type.Optional(
            Type.String({ description: 'Total cash value of commodities held.' }),
          ),
          'Notional CFD': Type.Optional(
            Type.String({ description: 'Total cash value of notional CFDs held.' }),
          ),
          cfd: Type.Optional(Type.String({ description: 'Total cash value of CFDs held.' })),
          Cryptocurrency: Type.Optional(
            Type.String({ description: 'Total cash value of Cryptocurrencies held.' }),
          ),
          net_liquidation: Type.Optional(
            Type.String({ description: 'Total cash value of your net liquidty.' }),
          ),
          unrealized_pnl: Type.Optional(
            Type.String({ description: 'Total daily unrealized profit and loss.' }),
          ),
          realized_pnl: Type.Optional(
            Type.String({ description: 'Total daily realized profit and loss.' }),
          ),
          'Exchange Rate': Type.Optional(
            Type.String({
              description: 'Exchange rate of the labeled currency to the base currency.',
            }),
          ),
        },
        {
          description:
            'Returns an object containing market value details of the currency and positions held using that currency.',
        },
      ),
    ),
  },
  { ref: 'summaryMarketValueResponse' },
)

export type SummaryMarketValueResponse = Static<typeof SummaryMarketValueResponseSchema>

export const SummaryOfAccountBalancesResponseSchema = Type.Object(
  {
    total: Type.Optional(
      Type.Object(
        {
          net_liquidation: Type.Optional(
            Type.String({
              description: 'The basis for determining the price of the assets in your account.',
            }),
          ),
          'Nt Lqdtn Uncrtnty': Type.Optional(
            Type.String({
              description:
                'Displays the uncertainty of the Net Liquidating Value associated with after-hours price changes.',
            }),
          ),
          equity_with_loan: Type.Optional(
            Type.String({
              description:
                '* `Cash Accounts` Settled cash\n * `Margin Accounts` Total cash value + stock value + bond value + fund value + European & Asian options value.\n',
            }),
          ),
          'Prvs Dy Eqty Wth Ln Vl': Type.Optional(
            Type.String({ description: 'The accounts equity balance including loan value.' }),
          ),
          sec_gross_pos_val: Type.Optional(
            Type.String({
              description:
                'Equals the sum of the absolute value of all positions except cash, index futures and US treasuries.',
            }),
          ),
          cash: Type.Optional(Type.String({ description: 'Total cash balance in the account' })),
          'MTD Interest': Type.Optional(
            Type.String({ description: 'Total Month-to-date interest.' }),
          ),
          'Pndng Dbt Crd Chrgs': Type.Optional(
            Type.String({ description: 'Any pending charges for the IBKR debit account.' }),
          ),
        },
        { description: 'Contains total balance details for the account.' },
      ),
    ),
    commodities: Type.Optional(
      Type.Object(
        {
          net_liquidation: Type.Optional(
            Type.String({
              description: 'The basis for determining the price of the assets in your account.',
            }),
          ),
          equity_with_loan: Type.Optional(
            Type.String({
              description:
                '* `Cash Accounts` Settled cash\n * `Margin Accounts` Total cash value + stock value + bond value + fund value + European & Asian options value.\n',
            }),
          ),
          cash: Type.Optional(Type.String({ description: 'Total cash balance in the account' })),
          'MTD Interest': Type.Optional(
            Type.String({ description: 'Total Month-to-date interest.' }),
          ),
          'Pndng Dbt Crd Chrgs': Type.Optional(
            Type.String({ description: 'Any pending charges for the IBKR debit account.' }),
          ),
        },
        { description: 'Contains Commodity-specific balance details.' },
      ),
    ),
    securities: Type.Optional(
      Type.Object(
        {
          net_liquidation: Type.Optional(
            Type.String({
              description: 'The basis for determining the price of the assets in your account.',
            }),
          ),
          equity_with_loan: Type.Optional(
            Type.String({
              description:
                '* `Cash Accounts` Settled cash\n * `Margin Accounts` Total cash value + stock value + bond value + fund value + European & Asian options value.\n',
            }),
          ),
          'Prvs Dy Eqty Wth Ln Vl': Type.Optional(
            Type.String({ description: 'The accounts equity balance including loan value.' }),
          ),
          sec_gross_pos_val: Type.Optional(
            Type.String({
              description:
                'Equals the sum of the absolute value of all positions except cash, index futures and US treasuries.',
            }),
          ),
          cash: Type.Optional(Type.String({ description: 'Total cash balance in the account' })),
          'MTD Interest': Type.Optional(
            Type.String({ description: 'Total Month-to-date interest.' }),
          ),
          'Pndng Dbt Crd Chrgs': Type.Optional(
            Type.String({ description: 'Any pending charges for the IBKR debit account.' }),
          ),
        },
        { description: 'Contains Security-specific balance details.' },
      ),
    ),
  },
  { ref: 'summaryOfAccountBalancesResponse' },
)

export type SummaryOfAccountBalancesResponse = Static<typeof SummaryOfAccountBalancesResponseSchema>

export const SummaryOfAccountMarginResponseSchema = Type.Object(
  {
    total: Type.Optional(
      Type.Object({
        current_initial: Type.Optional(
          Type.String({ description: 'The minimum amount required to open a new position.' }),
        ),
        'Prdctd Pst-xpry Mrgn @ Opn': Type.Optional(
          Type.String({
            description:
              'Provides a projected "at expiration" margin value based on the soon-to-expire contracts in your portfolio.',
          }),
        ),
        current_maint: Type.Optional(
          Type.String({ description: 'The amount of equity required to maintain your positions.' }),
        ),
        projected_liquidity_inital_margin: Type.Optional(
          Type.String({
            description:
              'Provides a projected "liquid" initial margin value based on account liquidation value.',
          }),
        ),
        'Prjctd Lk Ahd Mntnnc Mrgn': Type.Optional(
          Type.String({
            description:
              "If it is 3:00 pm ET, the next calculation you're looking ahead to is after the close, or the Overnight Initial Margin. If it's 3:00 am ET, the next calculation will be at the market's open.\n * `Securities` – Projected maintenance margin requirement as of next period's margin change, in the base currency of the account. \n * `Commodities` – Maintenance margin requirement as of next period's margin change in the base currency of the account based on current margin requirements, which are subject to change. This value depends on when you are viewing your margin requirements.\n",
          }),
        ),
        projected_overnight_initial_margin: Type.Optional(
          Type.String({
            description:
              'Overnight refers to the window of time after the local market trading day is closed. \n  * Securities – Projected overnight initial margin requirement in the base currency of the account. \n  * Commodities – Overnight initial margin requirement in the base currency of the account based on current margin requirements, which are subject to change.\n',
          }),
        ),
        'Prjctd Ovrnght Mntnnc Mrgn': Type.Optional(
          Type.String({
            description:
              'Overnight refers to the window of time after the local market trading day is closed. \n  * `Securities` – Projected overnight maintenance margin requirement in the base currency of the account. \n  * `Commodities` – Overnight maintenance margin requirement in the base currency of the account based on current margin requirements, which are subject to change.\n',
          }),
        ),
      }),
    ),
    'Crypto at Paxos': Type.Optional(
      Type.Object({
        current_initial: Type.Optional(
          Type.String({ description: 'The minimum amount required to open a new position.' }),
        ),
        'Prdctd Pst-xpry Mrgn @ Opn': Type.Optional(
          Type.String({
            description:
              'Provides a projected "at expiration" margin value based on the soon-to-expire contracts in your portfolio.',
          }),
        ),
        current_maint: Type.Optional(
          Type.String({ description: 'The amount of equity required to maintain your positions.' }),
        ),
        projected_liquidity_inital_margin: Type.Optional(
          Type.String({
            description:
              'Provides a projected "liquid" initial margin value based on account liquidation value.',
          }),
        ),
        'Prjctd Lk Ahd Mntnnc Mrgn': Type.Optional(
          Type.String({
            description:
              "If it is 3:00 pm ET, the next calculation you're looking ahead to is after the close, or the Overnight Initial Margin. If it's 3:00 am ET, the next calculation will be at the market's open.\n * `Securities` – Projected maintenance margin requirement as of next period's margin change, in the base currency of the account. \n * `Commodities` – Maintenance margin requirement as of next period's margin change in the base currency of the account based on current margin requirements, which are subject to change. This value depends on when you are viewing your margin requirements.\n",
          }),
        ),
        projected_overnight_initial_margin: Type.Optional(
          Type.String({
            description:
              'Overnight refers to the window of time after the local market trading day is closed. \n  * Securities – Projected overnight initial margin requirement in the base currency of the account. \n  * Commodities – Overnight initial margin requirement in the base currency of the account based on current margin requirements, which are subject to change.\n',
          }),
        ),
        'Prjctd Ovrnght Mntnnc Mrgn': Type.Optional(
          Type.String({
            description:
              'Overnight refers to the window of time after the local market trading day is closed. \n  * `Securities` – Projected overnight maintenance margin requirement in the base currency of the account. \n  * `Commodities` – Overnight maintenance margin requirement in the base currency of the account based on current margin requirements, which are subject to change.\n',
          }),
        ),
      }),
    ),
    commodities: Type.Optional(
      Type.Object({
        'RegT Margin': Type.Optional(
          Type.String({ description: 'The current RegT margin in use.' }),
        ),
        current_initial: Type.Optional(
          Type.String({ description: 'The minimum amount required to open a new position.' }),
        ),
        'Prdctd Pst-xpry Mrgn @ Opn': Type.Optional(
          Type.String({
            description:
              'Provides a projected "at expiration" margin value based on the soon-to-expire contracts in your portfolio.',
          }),
        ),
        current_maint: Type.Optional(
          Type.String({ description: 'The amount of equity required to maintain your positions.' }),
        ),
        projected_liquidity_inital_margin: Type.Optional(
          Type.String({
            description:
              'Provides a projected "liquid" initial margin value based on account liquidation value.',
          }),
        ),
        'Prjctd Lk Ahd Mntnnc Mrgn': Type.Optional(
          Type.String({
            description:
              "If it is 3:00 pm ET, the next calculation you're looking ahead to is after the close, or the Overnight Initial Margin. If it's 3:00 am ET, the next calculation will be at the market's open.\n * `Securities` – Projected maintenance margin requirement as of next period's margin change, in the base currency of the account. \n * `Commodities` – Maintenance margin requirement as of next period's margin change in the base currency of the account based on current margin requirements, which are subject to change. This value depends on when you are viewing your margin requirements.\n",
          }),
        ),
        projected_overnight_initial_margin: Type.Optional(
          Type.String({
            description:
              'Overnight refers to the window of time after the local market trading day is closed. \n  * Securities – Projected overnight initial margin requirement in the base currency of the account. \n  * Commodities – Overnight initial margin requirement in the base currency of the account based on current margin requirements, which are subject to change.\n',
          }),
        ),
        'Prjctd Ovrnght Mntnnc Mrgn': Type.Optional(
          Type.String({
            description:
              'Overnight refers to the window of time after the local market trading day is closed. \n  * `Securities` – Projected overnight maintenance margin requirement in the base currency of the account. \n  * `Commodities` – Overnight maintenance margin requirement in the base currency of the account based on current margin requirements, which are subject to change.\n',
          }),
        ),
      }),
    ),
    securities: Type.Optional(
      Type.Object({
        current_initial: Type.Optional(
          Type.String({ description: 'The minimum amount required to open a new position.' }),
        ),
        'Prdctd Pst-xpry Mrgn @ Opn': Type.Optional(
          Type.String({
            description:
              'Provides a projected "at expiration" margin value based on the soon-to-expire contracts in your portfolio.',
          }),
        ),
        current_maint: Type.Optional(
          Type.String({ description: 'The amount of equity required to maintain your positions.' }),
        ),
        projected_liquidity_inital_margin: Type.Optional(
          Type.String({
            description:
              'Provides a projected "liquid" initial margin value based on account liquidation value.',
          }),
        ),
        'Prjctd Lk Ahd Mntnnc Mrgn': Type.Optional(
          Type.String({
            description:
              "If it is 3:00 pm ET, the next calculation you're looking ahead to is after the close, or the Overnight Initial Margin. If it's 3:00 am ET, the next calculation will be at the market's open.\n * `Securities` – Projected maintenance margin requirement as of next period's margin change, in the base currency of the account. \n * `Commodities` – Maintenance margin requirement as of next period's margin change in the base currency of the account based on current margin requirements, which are subject to change. This value depends on when you are viewing your margin requirements.\n",
          }),
        ),
        projected_overnight_initial_margin: Type.Optional(
          Type.String({
            description:
              'Overnight refers to the window of time after the local market trading day is closed. \n  * Securities – Projected overnight initial margin requirement in the base currency of the account. \n  * Commodities – Overnight initial margin requirement in the base currency of the account based on current margin requirements, which are subject to change.\n',
          }),
        ),
        'Prjctd Ovrnght Mntnnc Mrgn': Type.Optional(
          Type.String({
            description:
              'Overnight refers to the window of time after the local market trading day is closed. \n  * `Securities` – Projected overnight maintenance margin requirement in the base currency of the account. \n  * `Commodities` – Overnight maintenance margin requirement in the base currency of the account based on current margin requirements, which are subject to change.  \n',
          }),
        ),
      }),
    ),
  },
  { ref: 'summaryOfAccountMarginResponse' },
)

export type SummaryOfAccountMarginResponse = Static<typeof SummaryOfAccountMarginResponseSchema>

export const TickleResponseSchema = Type.Union(
  [SuccessfulTickleResponseSchema, FailedTickleResponseSchema],
  { ref: 'tickleResponse' },
)

export type TickleResponse = Static<typeof TickleResponseSchema>

export const TradesResponseSchema = Type.Array(
  Type.Object(
    {
      execution_id: Type.Optional(
        Type.String({ description: 'IB-assigned execution identifier.' }),
      ),
      symbol: Type.Optional(
        Type.String({ description: 'Symbol of the instrument involved in the execution.' }),
      ),
      supports_tax_opt: Type.Optional(
        Type.Union([Type.Literal('0'), Type.Literal('1')], {
          description: "Indicates whether the order is supported by IB's Tax Optimization tool.",
        }),
      ),
      side: Type.Optional(
        Type.Union(
          [
            Type.Literal('B'),
            Type.Literal('S'),
            Type.Literal('N'),
            Type.Literal('X'),
            Type.Literal('L'),
            Type.Literal('A'),
            Type.Literal('F'),
            Type.Literal('E'),
            Type.Literal('U'),
          ],
          {
            description:
              'Side of the execution. \n * `"B"`: Buy\n * `"S"`: Sell\n * `"N"`: Net - Shares netted from trading Event Contracts.\n * `"X"`: Expiration - Event Contract expired.\n * `"L"` : Lapse\n * `"A"` : Assigned\n * `"F"` : Fund exchange\n * `"E"` : Exercise\n * `"U"` : Automated Exercise\n',
          },
        ),
      ),
      order_description: Type.Optional(
        Type.String({ description: 'Human-readable description of the outcome of the execution.' }),
      ),
      trade_time: Type.Optional(
        Type.String({
          description: 'UTC date and time of the execution in format YYYYMMDD-hh:mm:ss.',
        }),
      ),
      trade_time_r: Type.Optional(
        Type.Integer({ description: 'Unix timestamp of the execution time in milliseconds.' }),
      ),
      size: Type.Optional(
        Type.Number({ description: 'The size of the execution in units of the instrument.' }),
      ),
      price: Type.Optional(
        Type.String({ description: 'The price at which the execution occurred.' }),
      ),
      order_ref: Type.Optional(
        Type.String({
          description:
            'The client-provided customer order identifier. Specified via cOID during order submission in the Web API.',
        }),
      ),
      submitter: Type.Optional(
        Type.String({
          description:
            'The IB username that originated the order ticket against which the execution occurred.',
        }),
      ),
      exchange: Type.Optional(
        Type.String({
          description: 'The exchange or other venue on which the execution occurred.',
        }),
      ),
      commission: Type.Optional(
        Type.String({ description: 'Commissions incurred by the execution. May also include' }),
      ),
      net_amount: Type.Optional(Type.Number({ description: 'net_amount' })),
      account: Type.Optional(
        Type.String({
          description: 'The IB account ID of the account that received the execution.',
        }),
      ),
      accountCode: Type.Optional(
        Type.String({
          description: 'The IB account ID of the account that received the execution.',
        }),
      ),
      account_allocation_name: Type.Optional(
        Type.String({
          description: 'The IB account ID of the account that received the execution.',
        }),
      ),
      company_name: Type.Optional(
        Type.String({
          description:
            'Name of business associated with instrument, or otherwise description of instrument.',
        }),
      ),
      contract_description_1: Type.Optional(
        Type.String({ description: "Human-readable description of the order's instrument." }),
      ),
      sec_type: Type.Optional(
        Type.Union(
          [
            Type.Literal('STK'),
            Type.Literal('OPT'),
            Type.Literal('FUT'),
            Type.Literal('FOP'),
            Type.Literal('CASH'),
            Type.Literal('CRYPTO'),
            Type.Literal('BOND'),
            Type.Literal('WAR'),
            Type.Literal('FUND'),
          ],
          { description: 'IB asset class identifier.' },
        ),
      ),
      listing_exchange: Type.Optional(
        Type.String({ description: 'The primary exchange on which the instrument is listed.' }),
      ),
      conid: Type.Optional(Type.String({ description: "Contract ID of the order's instrument." })),
      conidEx: Type.Optional(
        Type.String({
          description: 'Contract ID and routing destination in format 123456@EXCHANGE.',
        }),
      ),
      clearing_id: Type.Optional(
        Type.String({
          description:
            'Identifier of the firm clearing the trade. Value is "IB" if account is cleared by Interactive Brokers.',
        }),
      ),
      clearing_name: Type.Optional(
        Type.String({
          description:
            'Name of the firm clearing the trade. Value is "IB" if account is cleared by Interactive Brokers.',
        }),
      ),
      liquidation_trade: Type.Optional(
        Type.Union([Type.Literal('0'), Type.Literal('1')], {
          description: 'Indicates whether the trade is the result of a liquidiation by IB.',
        }),
      ),
      is_event_trading: Type.Optional(
        Type.Union([Type.Literal('0'), Type.Literal('1')], {
          description: 'Indicates whether the order ticket is an Event Trading order.',
        }),
      ),
      order_id: Type.Optional(Type.Integer({ description: 'Order ID' })),
    },
    { description: 'Object containing details of a single execution.' },
  ),
  { ref: 'tradesResponse', description: 'Array of objects representing executions.' },
)

export type TradesResponse = Static<typeof TradesResponseSchema>

export const TradingScheduleSchema = Type.Array(
  Type.Object({
    id: Type.Optional(Type.String({ description: 'Exchange parameter id' })),
    tradeVenueId: Type.Optional(
      Type.String({ description: 'Reference on a trade venue of given exchange parameter' }),
    ),
    exchange: Type.Optional(Type.String({ description: 'short exchange name' })),
    description: Type.Optional(Type.String({ description: 'exchange description' })),
    timezone: Type.Optional(
      Type.String({
        description: 'References the time zone corresponding to the listed dates and times.',
      }),
    ),
    schedules: Type.Optional(
      Type.Array(
        Type.Object({
          clearingCycleEndTime: Type.Optional(
            Type.String({ description: 'End time of clearing cycle.' }),
          ),
          tradingScheduleDate: Type.Optional(
            Type.String({
              description:
                'Date of the clearing schedule. 20000101 stands for any Sat, 20000102 stands for any Sun, … 20000107 stands for any Fri.  Any other date stands for itself.\n',
            }),
          ),
          sessions: Type.Optional(
            Type.Array(
              Type.Object({
                openingTime: Type.Optional(
                  Type.String({ description: 'Opening date time of the session.' }),
                ),
                closingTime: Type.Optional(
                  Type.String({ description: 'Closing date time of the sesion.' }),
                ),
                prop: Type.Optional(
                  Type.String({
                    description:
                      "If the whole trading day is considered LIQUID then the value 'LIQUID' is returned.",
                    examples: ['LIQUID'],
                  }),
                ),
              }),
              {
                description:
                  "Lists the avialble trading sessions. This displays the regular trading hours. If the LIQUID hours differs from the total trading day then a separate 'session' tag is returned.",
              },
            ),
          ),
          tradingTimes: Type.Optional(
            Type.Array(
              Type.Object({
                openingTime: Type.Optional(
                  Type.String({ description: 'Opening time of the trading day.' }),
                ),
                closingTime: Type.Optional(
                  Type.String({ description: 'Closing time of the trading day.' }),
                ),
                prop: Type.Optional(Type.String({ examples: ['LIQUID'] })),
                cancelDayOrders: Type.Optional(
                  Type.String({ description: 'Cancel time for day orders.', examples: ['Y'] }),
                ),
              }),
              { description: 'Object containing trading times.' },
            ),
          ),
        }),
        {
          description:
            "Always contains at least one 'tradingTime' and zero or more 'sessionTime' tags",
        },
      ),
    ),
  }),
  { ref: 'tradingSchedule', description: "trading's schedules" },
)

export type TradingSchedule = Static<typeof TradingScheduleSchema>

export const TransactionsResponseSchema = Type.Object(
  {
    rc: Type.Optional(Type.Integer({ description: 'Client portal use only' })),
    nd: Type.Optional(Type.Integer({ description: 'Client portal use only' })),
    rpnl: Type.Optional(
      Type.Object(
        {
          data: Type.Optional(
            Type.Array(Type.Any(), { description: 'Returns an array of realized pnl objects.' }),
          ),
          items: Type.Optional(
            Type.Object({
              date: Type.Optional(
                Type.String({ description: 'Specifies the date for the transaction.' }),
              ),
              cur: Type.Optional(
                Type.String({ description: 'Specifies the currency of the realized value.' }),
              ),
              fxRate: Type.Optional(
                Type.Integer({ description: 'Returns the foreign exchnage rate.' }),
              ),
              side: Type.Optional(
                Type.Union([Type.Literal('L'), Type.Literal('G')], {
                  description:
                    'Determines if the day was a loss or gain * `L` - LOSS * `G` - GAIN\n',
                }),
              ),
              acctid: Type.Optional(
                Type.String({ description: 'Returns the account ID the trade transacted on.' }),
              ),
              amt: Type.Optional(
                Type.String({ description: 'Returns the amount gained or lost on the day.' }),
              ),
              conid: Type.Optional(
                Type.String({ description: 'Returns the contract ID of the transaction.' }),
              ),
            }),
          ),
          amt: Type.Optional(
            Type.String({
              description: 'Provides the total amount gained or lost from all days returned',
            }),
          ),
        },
        {
          description:
            'Returns the object containing the realized pnl for the contract on the date.',
        },
      ),
    ),
    currency: Type.Optional(
      Type.String({ description: 'Returns the currency the account is traded in.' }),
    ),
    from: Type.Optional(
      Type.Integer({ description: 'Returns the epoch time for the start of requests.' }),
    ),
    id: Type.Optional(
      Type.String({ description: 'Returns the request identifier, getTransactions.' }),
    ),
    to: Type.Optional(
      Type.Integer({ description: 'Returns the epoch time for the end of requests.' }),
    ),
    includesRealTime: Type.Optional(
      Type.Boolean({ description: 'Returns if the trades are up to date or not.' }),
    ),
    transactions: Type.Optional(
      Type.Array(
        Type.Object({
          date: Type.Optional(
            Type.String({ description: 'Reutrns the human-readable datetime of the transaction.' }),
          ),
          cur: Type.Optional(
            Type.String({ description: 'Returns the currency of the traded insturment.' }),
          ),
          fxRate: Type.Optional(
            Type.Integer({ description: 'Returns the forex conversion rate.' }),
          ),
          pr: Type.Optional(
            Type.Integer({ description: 'Returns the price per share of the transaction.' }),
          ),
          qty: Type.Optional(
            Type.Integer({
              description:
                'Returns the total quantity traded. Will display a negative value for sell orders, and a positive value for buy orders.\n',
            }),
          ),
          acctid: Type.Optional(
            Type.String({ description: 'Returns the account which made the transaction.' }),
          ),
          amt: Type.Optional(
            Type.Integer({ description: 'Returns the total value of the trade.' }),
          ),
          conid: Type.Optional(Type.Integer({ description: 'Returns the contract identifier.' })),
          type: Type.Optional(Type.String({ description: 'Returns the order side.' })),
          desc: Type.Optional(
            Type.String({ description: 'Returns the long name for the company.' }),
          ),
        }),
        { description: 'Lists all supported transaction values.' },
      ),
    ),
  },
  { ref: 'transactionsResponse' },
)

export type TransactionsResponse = Static<typeof TransactionsResponseSchema>

export const TrsrvSecDefResponseSchema = Type.Object(
  {
    secdef: Type.Optional(
      Type.Array(
        Type.Object({
          conid: Type.Optional(Type.Integer({ description: 'The conID' })),
          currency: Type.Optional(
            Type.String({ description: 'The traded currency for the contract.' }),
          ),
          time: Type.Optional(
            Type.Integer({ description: 'Amount of time in ms to generate the data.' }),
          ),
          chineseName: Type.Optional(
            Type.String({ description: 'The Chinese characters for the symbol.' }),
          ),
          allExchanges: Type.Optional(
            Type.String({ description: 'A series of exchanges the given symbol can trade on.' }),
          ),
          listingExchange: Type.Optional(
            Type.String({
              description: 'The primary or listing exchange the contract is hosted on.',
            }),
          ),
          countryCode: Type.Optional(
            Type.String({ description: 'The country code the contract is traded on.' }),
          ),
          name: Type.Optional(Type.String({ description: 'The company name.' })),
          assetClass: Type.Optional(
            Type.String({ description: 'The asset class or security type of the contract.' }),
          ),
          expiry: Type.Optional(
            Type.Union([
              Type.String({
                description: 'The expiry of the contract. Returns null for non-expiry instruments.',
              }),
              Type.Null(),
            ]),
          ),
          lastTradingDay: Type.Optional(
            Type.Union([
              Type.String({ description: 'The last trading day of the contract.' }),
              Type.Null(),
            ]),
          ),
          group: Type.Optional(
            Type.String({ description: 'The group or industry the contract is affilated with.' }),
          ),
          putOrCall: Type.Optional(
            Type.Union([Type.String({ description: 'a Put or Call option.' }), Type.Null()]),
          ),
          sector: Type.Optional(Type.String({ description: "The contract's sector." })),
          sectorGroup: Type.Optional(Type.String({ description: "The sector's group." })),
          strike: Type.Optional(Type.String({ description: 'The strike of the contract.' })),
          ticker: Type.Optional(
            Type.String({ description: 'The ticker symbol of the traded contract.' }),
          ),
          undConid: Type.Optional(Type.Integer({ description: "The contract's underlyer." })),
          multiplier: Type.Optional(Type.Integer({ description: 'The contract multiplier.' })),
          type: Type.Optional(Type.String({ description: 'Stock type.' })),
          hasOptions: Type.Optional(
            Type.Boolean({ description: 'contract has tradable options contracts.' }),
          ),
          fullName: Type.Optional(
            Type.String({ description: 'Returns symbol name for requested contract.' }),
          ),
          isUS: Type.Optional(Type.Boolean({ description: 'The contract is US based or not.' })),
          incrementRules: Type.Optional(
            Type.Array(
              Type.Object({
                lowerEdge: Type.Optional(
                  Type.Number({
                    description:
                      'If the current mark price of the instrument is at or above the lower edge, the given increment value is used for order prices.',
                    examples: [0],
                  }),
                ),
                increment: Type.Optional(
                  Type.Number({
                    description:
                      'The price of the instrument must be submitted as a mulitple of the increment value.',
                    examples: [0],
                  }),
                ),
              }),
              {
                description:
                  'Indicates increment rule values including lowerEdge and increment value.',
              },
            ),
          ),
          displayRule: Type.Optional(
            Type.Array(
              Type.Object({
                magnification: Type.Optional(
                  Type.Integer({
                    description:
                      'If the displayed contract information is multiplied based on a given magnitude, the value will be reflected here.',
                  }),
                ),
                displayRuleStep: Type.Optional(
                  Type.Array(
                    Type.Object({
                      decimalDigits: Type.Optional(
                        Type.Integer({
                          description:
                            'Displays the total number of digits used after the decimal value.',
                        }),
                      ),
                      lowerEdge: Type.Optional(
                        Type.Number({
                          description:
                            'The lowerEdge display value to correspond to increment rules.',
                        }),
                      ),
                      wholeDigits: Type.Optional(
                        Type.Integer({
                          description:
                            'Displays valid display prices for before and after the decimal value.',
                        }),
                      ),
                    }),
                  ),
                ),
              }),
              {
                description:
                  'Returns rules regarding incrementation for order placement. Not functional for all exchanges. Please see /iserver/contract/rules for more accurate rule details.',
              },
            ),
          ),
          isEventContract: Type.Optional(
            Type.Boolean({ description: 'The contract is an event contract or not.' }),
          ),
          pageSize: Type.Optional(
            Type.Integer({ description: 'Returns the content size of the request.' }),
          ),
        }),
      ),
    ),
  },
  { ref: 'trsrvSecDefResponse', description: "a contract's security definition" },
)

export type TrsrvSecDefResponse = Static<typeof TrsrvSecDefResponseSchema>

export const TwsInvestDivestAllocationSchema = Type.Object(
  {
    account: Type.Optional(Type.String({ description: 'Account the allocation applies to.' })),
    batchNumber: Type.Optional(
      Type.Integer({ description: 'Batch grouping used to order the submitted transfers.' }),
    ),
    cashQty: Type.Optional(
      Type.String({ description: 'Cash-denominated quantity for the allocation.' }),
    ),
    closePosition: Type.Optional(
      Type.Boolean({ description: 'True if this allocation fully closes the position.' }),
    ),
    conid: Type.Optional(
      Type.Integer({ description: 'Contract identifier for the instrument being allocated.' }),
    ),
    isCashQty: Type.Optional(
      Type.Boolean({
        description:
          'True if the allocation is expressed as a cash amount rather than a share quantity.',
      }),
    ),
    model: Type.Optional(Type.String({ description: 'Destination model for the allocation.' })),
    price: Type.Optional(Type.String({ description: 'Price used to compute the allocation.' })),
    quantity: Type.Optional(Type.String({ description: 'Share quantity for the allocation.' })),
    relatedRequestAccount: Type.Optional(
      Type.String({ description: 'Account associated with the related upstream request.' }),
    ),
    relatedRequestID: Type.Optional(
      Type.String({
        description: 'Identifier of the related upstream request that produced this allocation.',
      }),
    ),
    secType: Type.Optional(Type.String({ description: 'Security type (e.g. `STK`).' })),
  },
  {
    ref: 'twsInvestDivestAllocation',
    description: 'Allocation instruction produced by the TWS invest/divest planner.',
  },
)

export type TwsInvestDivestAllocation = Static<typeof TwsInvestDivestAllocationSchema>

export const TwsInvestDivestResponseSchema = Type.Object(
  {
    allocations: Type.Optional(
      Type.Array(TwsInvestDivestAllocationSchema, {
        description:
          'Per-instrument allocation instructions produced by the invest/divest planner.',
      }),
    ),
    cashTransfers: Type.Optional(
      Type.Array(TwsInvestDivestCashTransferSchema, {
        description:
          'Cash movements between source and destination models required to fund the plan.',
      }),
    ),
    errors: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description: 'Errors produced by the planner. `null` when the plan is successful.',
        }),
        Type.Null(),
      ]),
    ),
    positionTransfers: Type.Optional(
      Type.Array(Type.Object({}), {
        description: 'Position transfers scheduled between the source and destination models.',
      }),
    ),
    reqID: Type.Optional(
      Type.Integer({ description: 'Request identifier echoed from the originating request.' }),
    ),
    subscriptionStatus: Type.Optional(
      Type.Integer({ description: 'Describes if the model is in polling mode.' }),
    ),
    transfersInstructionId: Type.Optional(
      Type.Integer({
        description:
          'Identifier that groups the resulting transfers; supply to downstream submit endpoints.',
      }),
    ),
  },
  {
    ref: 'twsInvestDivestResponse',
    description:
      'Response envelope returned by `/fa/model/tws-invest-divest`, containing the computed allocation plan, cash transfers between models, and any errors or pending position transfers.\n',
  },
)

export type TwsInvestDivestResponse = Static<typeof TwsInvestDivestResponseSchema>

export const TypecodesSchema = Type.Union(
  [
    Type.Literal('BA'),
    Type.Literal('CA'),
    Type.Literal('DA'),
    Type.Literal('EA'),
    Type.Literal('MF'),
    Type.Literal('OE'),
    Type.Literal('PR'),
    Type.Literal('SE'),
    Type.Literal('SG'),
    Type.Literal('SM'),
    Type.Literal('T2'),
    Type.Literal('TO'),
    Type.Literal('UA'),
    Type.Literal('M8'),
    Type.Literal('PS'),
    Type.Literal('DL'),
    Type.Literal('PT'),
    Type.Literal('CB'),
    Type.Literal('MS'),
    Type.Literal('TD'),
    Type.Literal('ST'),
    Type.Literal('TI'),
    Type.Literal('CT'),
  ],
  {
    ref: 'typecodes',
    description:
      'Many FYI endpoints reference a "typecode" value. The table below lists the available codes and what they correspond to.\n  * `BA` - Borrow Availability\n  * `CA` - Comparable Algo\n  * `DA` - Dividends Advisory\n  * `EA` - Upcoming Earnings\n  * `MF` - Mutual Fund Advisory\n  * `OE` - Option Expiration\n  * `PR` - Portfolio Builder Rebalance\n  * `SE` - Suspend Order on Economic Event\n  * `SG` - Short Term Gain turning Long Term\n  * `SM` - System Messages\n  * `T2` - Assignment Realizing Long-Term Gains\n  * `TO` - Takeover\n  * `UA` - User Alert\n  * `M8` - M871 Trades\n  * `PS` - Platform Use Suggestions\n  * `DL` - Unexercised Option Loss Prevention Reminder\n  * `PT` - Position Transfer\n  * `CB` - Missing Cost Basis\n  * `MS` - Milestones\n  * `TD` - MiFID || 10% Deprecation Notice\n  * `ST` - Save Taxes\n  * `TI` - Trade Idea\n  * `CT` - Cash Transfer\n',
  },
)

export type Typecodes = Static<typeof TypecodesSchema>

export const UserAccountsResponseSchema = Type.Object(
  {
    accounts: Type.Optional(
      Type.Array(Type.String({ description: 'An accessible accountId' }), {
        description: 'Returns an array of all accessible accountIds.',
      }),
    ),
    acctProps: Type.Optional(
      Type.Object(
        {
          U1234567: Type.Optional(
            Type.Object({
              hasChildAccounts: Type.Optional(Type.Boolean()),
              supportsCashQty: Type.Optional(Type.Boolean()),
              liteUnderPro: Type.Optional(Type.Boolean()),
              noFXConv: Type.Optional(Type.Boolean()),
              isProp: Type.Optional(Type.Boolean()),
              supportsFractions: Type.Optional(Type.Boolean()),
              allowCustomerTime: Type.Optional(Type.Boolean()),
              autoFx: Type.Optional(Type.Boolean()),
            }),
          ),
        },
        { description: "Returns an json object for each accessible account's properties." },
      ),
    ),
    aliases: Type.Optional(Type.Object({ U1234567: Type.Optional(Type.String()) })),
    allowFeatures: Type.Optional(
      Type.Object({
        showGFIS: Type.Optional(Type.Boolean()),
        showEUCostReport: Type.Optional(Type.Boolean()),
        allowEventContract: Type.Optional(Type.Boolean()),
        allowFXConv: Type.Optional(Type.Boolean()),
        allowFinancialLens: Type.Optional(Type.Boolean()),
        allowMTA: Type.Optional(Type.Boolean()),
        allowTypeAhead: Type.Optional(Type.Boolean()),
        allowEventTrading: Type.Optional(Type.Boolean()),
        snapshotRefreshTimeout: Type.Optional(Type.Integer({ examples: [30] })),
        liteUser: Type.Optional(Type.Boolean()),
        showWebNews: Type.Optional(Type.Boolean()),
        research: Type.Optional(Type.Boolean()),
        debugPnl: Type.Optional(Type.Boolean()),
        showTaxOpt: Type.Optional(Type.Boolean()),
        showImpactDashboard: Type.Optional(Type.Boolean()),
        allowDynAccount: Type.Optional(Type.Boolean()),
        allowCrypto: Type.Optional(Type.Boolean()),
        allowedAssetTypes: Type.Optional(Type.String()),
        restrictTradeSubscription: Type.Optional(Type.Boolean()),
        showUkUserLabels: Type.Optional(Type.Boolean()),
        sideBySide: Type.Optional(Type.Boolean()),
      }),
    ),
    chartPeriods: Type.Optional(
      Type.Object({
        STK: Type.Optional(Type.Array(Type.String())),
        CFD: Type.Optional(Type.Array(Type.String())),
        OPT: Type.Optional(Type.Array(Type.String())),
        FOP: Type.Optional(Type.Array(Type.String())),
        WAR: Type.Optional(Type.Array(Type.String())),
        IOPT: Type.Optional(Type.Array(Type.String())),
        FUT: Type.Optional(Type.Array(Type.String())),
        CASH: Type.Optional(Type.Array(Type.String())),
        IND: Type.Optional(Type.Array(Type.String())),
        BOND: Type.Optional(Type.Array(Type.String())),
        FUND: Type.Optional(Type.Array(Type.String())),
        CMDTY: Type.Optional(Type.Array(Type.String())),
        PHYSS: Type.Optional(Type.Array(Type.String())),
        CRYPTO: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    groups: Type.Optional(Type.Array(Type.String())),
    profiles: Type.Optional(Type.Array(Type.String())),
    selectedAccount: Type.Optional(Type.String()),
    serverInfo: Type.Optional(
      Type.Object({
        serverName: Type.Optional(Type.String()),
        serverVersion: Type.Optional(Type.String()),
      }),
    ),
    sessionId: Type.Optional(Type.String()),
    isFt: Type.Optional(Type.Boolean()),
    isPaper: Type.Optional(Type.Boolean()),
  },
  { ref: 'userAccountsResponse' },
)

export type UserAccountsResponse = Static<typeof UserAccountsResponseSchema>

export const UtcDateTimeSchema = Type.String({
  ref: 'utcDateTime',
  description: 'UTC datetime string in format YYYYMMDD-hh:mm:ss.',
  examples: ['20231018-16:00:00'],
})

export type UtcDateTime = Static<typeof UtcDateTimeSchema>

export const WatchlistDeleteSuccessSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object({
        deleted: Type.Optional(
          Type.String({ description: 'Watchlist ID of the deleted watchlist.' }),
        ),
      }),
    ),
    action: Type.Optional(
      Type.Literal('context', { description: "Internal use. Always has value 'context'." }),
    ),
    MID: Type.Optional(
      Type.String({
        description: 'Internal use. Number of times endpoint has been visited during session.',
      }),
    ),
  },
  {
    ref: 'watchlistDeleteSuccess',
    description: 'Object detailing the successful deletion of a watchlist.',
  },
)

export type WatchlistDeleteSuccess = Static<typeof WatchlistDeleteSuccessSchema>

export const WatchlistsResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object(
        {
          scanners_only: Type.Optional(
            Type.Boolean({
              description: 'Indicates if query results contain only market scanners.',
            }),
          ),
          show_scanners: Type.Optional(
            Type.Boolean({
              description: 'Indicates if market scanners are included in query results.',
            }),
          ),
          bulk_delete: Type.Optional(
            Type.Boolean({
              description: "Indicates if username's watchlists can be bulk-deleted.",
            }),
          ),
          user_lists: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  is_open: Type.Optional(
                    Type.Boolean({
                      description: 'Internal use. Indicates if the watchlist is currently in use.',
                    }),
                  ),
                  read_only: Type.Optional(
                    Type.Boolean({ description: 'Indicates if the watchlist can be edited.' }),
                  ),
                  name: Type.Optional(
                    Type.String({ description: 'Display name of the watchlist.' }),
                  ),
                  modified: Type.Optional(
                    Type.Integer({
                      description:
                        'Unix timestamp in milliseconds of the last modification of the watchlist.',
                    }),
                  ),
                  id: Type.Optional(Type.String({ description: 'Watchlist ID of the watchlist.' })),
                  type: Type.Optional(
                    Type.Literal('watchlist', { description: "Always has value 'watchlist'." }),
                  ),
                },
                { description: 'Details of a single watchlist.' },
              ),
              {
                description:
                  'Array of objects detailing the watchlists saved for the username in use in the current Web API session.',
              },
            ),
          ),
        },
        { description: 'Contains the watchlist query results.' },
      ),
    ),
    action: Type.Optional(
      Type.Literal('content', { description: "Internal use. Always has value 'content'." }),
    ),
    MID: Type.Optional(
      Type.String({
        description: 'Internal use. Number of times endpoint has been visited during session.',
      }),
    ),
  },
  {
    ref: 'watchlistsResponse',
    description:
      'Object containing a successful query for watchlists saved for the username in use in the current Web API session.',
  },
)

export type WatchlistsResponse = Static<typeof WatchlistsResponseSchema>

export const AccountIdRequestParamParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['UXXXX'] })),
)
export const AuthorizationHeaderParamParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['Bearer eyJ0eXAiOiJKV1...'] })),
)
export const IsEmpTrackParamsSchema = resolver(toStandardSchemaV1(Type.String({ examples: ['T'] })))
export const MasterUserNameParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ maxLength: 64, examples: ['user1'] })),
)
export const TaxYearRequestParamParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['2024'] })),
)
export const ClientIdPathParamParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ examples: ['abc123'] })),
)
export const ClientInstructionIdPathParamParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const InstructionIdPathParamParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const InstructionSetIdPathParamParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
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
  content: {
    'application/jwt': { schema: resolver(toStandardSchemaV1(CreateBrowserSessionRequestSchema)) },
  },
  required: true,
}
export const CreateSessionRequestBodyRequestBody = {
  description: 'Create session on behalf of end-user.',
  content: {
    'application/jwt': { schema: resolver(toStandardSchemaV1(CreateSessionRequestSchema)) },
  },
  required: true,
}
export const SignedJwtEchoRequestBodyRequestBody = {
  description: 'Create a Signed JWT echo request.',
  content: {
    'application/jwt': { schema: resolver(toStandardSchemaV1(SignedJwtEchoRequestSchema)) },
  },
  required: true,
}

export const BadRequestResponse = {
  description:
    'Missing, empty, non-numeric, or out-of-range parameter. The `error` field is always prefixed with `Bad Request:`.',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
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
      schema: resolver(toStandardSchemaV1(CSVResponseSchema)),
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
      schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
      examples: { forbidden: { value: { error: 'Access denied', statusCode: 403 } } },
    },
  },
}
export const IServerAccountBadRequestResponse = {
  description: 'bad request; passed input cannot pass initial validation and detected right away',
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(ErrorResponse2Schema)),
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
      schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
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
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ErrorOnlyResponseSchema)) },
  },
}
export const NoContentResponse = { description: 'no content' }
export const ServiceUnavailableResponse = {
  description:
    'service is unavailable. For example if request takes more than 10s due to some internal service unavailability,  request aborted and this status returned\n',
  content: {
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(ErrorResponse2Schema)),
    },
  },
}
export const UnauthorizedResponse = {
  description: 'Missing, invalid, or unparseable Authorization token.',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorResponseSchema)),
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
