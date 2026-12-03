import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const OBInternalAccountIdentification4CodeSchema = z
  .string()
  .meta({
    description:
      'Name of the identification scheme, in a coded form as published in an external list. <br /> For a full list of enumeration values refer to `OBInternalAccountIdentification4Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  })
  .meta({ ref: 'OBInternalAccountIdentification4Code' })

export type OBInternalAccountIdentification4Code = z.infer<
  typeof OBInternalAccountIdentification4CodeSchema
>

export const LEISchema = z
  .string()
  .regex(/^[A-Z0-9]{18,18}[0-9]{2,2}$/)
  .min(1)
  .max(20)
  .meta({
    description:
      'Legal entity identification as an alternate identification for a party. Legal Entity Identifier is a code allocated to a party as described in ISO 17442 "Financial Services - Legal Entity Identifier (LEI)".',
    examples: ['IZ9Q00LZEVUKWCQY6X15'],
  })
  .meta({ ref: 'LEI' })

export type LEI = z.infer<typeof LEISchema>

export const OBAddressType2CodeSchema = z
  .enum(['BIZZ', 'DLVY', 'MLTO', 'PBOX', 'ADDR', 'HOME', 'CORR', 'STAT'])
  .meta({
    description:
      'Identifies the nature of the postal address. <br /> For a full set of codes see `OBAddressType2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets).',
    examples: ['BIZZ'],
  })
  .meta({ ref: 'OBAddressType2Code' })

export type OBAddressType2Code = z.infer<typeof OBAddressType2CodeSchema>

export const StreetNameSchema = z
  .string()
  .min(1)
  .max(140)
  .meta({ description: 'Name of a street or thoroughfare.', examples: ['Bank Street'] })
  .meta({ ref: 'StreetName' })

export type StreetName = z.infer<typeof StreetNameSchema>

export const BuildingNumberSchema = z
  .string()
  .min(1)
  .max(16)
  .meta({
    description: 'Number that identifies the position of a building on a street.',
    examples: ['11'],
  })
  .meta({ ref: 'BuildingNumber' })

export type BuildingNumber = z.infer<typeof BuildingNumberSchema>

export const BuildingNameSchema = z
  .string()
  .min(1)
  .max(140)
  .meta({ description: 'Name of a referenced building.' })
  .meta({ ref: 'BuildingName' })

export type BuildingName = z.infer<typeof BuildingNameSchema>

export const FloorSchema = z
  .string()
  .min(1)
  .max(70)
  .meta({ description: 'Number that identifies the level within a building', examples: ['11'] })
  .meta({ ref: 'Floor' })

export type Floor = z.infer<typeof FloorSchema>

export const UnitNumberSchema = z
  .string()
  .min(1)
  .max(16)
  .meta({
    description: 'Number that identifies the unit of a specific address .',
    examples: ['A88'],
  })
  .meta({ ref: 'UnitNumber' })

export type UnitNumber = z.infer<typeof UnitNumberSchema>

export const RoomSchema = z
  .string()
  .min(1)
  .max(70)
  .meta({
    description: 'Information that locates and identifies a room to form part of an address',
    examples: ['Basement 03'],
  })
  .meta({ ref: 'Room' })

export type Room = z.infer<typeof RoomSchema>

export const PostBoxSchema = z
  .string()
  .min(1)
  .max(16)
  .meta({
    description:
      'Information that locates and identifies a box in a post office assigned to a person or organization, where letters for them are kept until called for.',
    examples: ['PO Box 123456'],
  })
  .meta({ ref: 'PostBox' })

export type PostBox = z.infer<typeof PostBoxSchema>

export const TownNameSchema = z
  .string()
  .min(1)
  .max(140)
  .meta({
    description: 'Name of a built-up area, with defined boundaries, and a local government.',
    examples: ['London'],
  })
  .meta({ ref: 'TownName' })

export type TownName = z.infer<typeof TownNameSchema>

export const DistrictNameSchema = z
  .string()
  .min(1)
  .max(140)
  .meta({
    description:
      'Number that of the regional area, known as a district, which forms part of an address',
    examples: ['Greater London'],
  })
  .meta({ ref: 'DistrictName' })

export type DistrictName = z.infer<typeof DistrictNameSchema>

export const CareOfSchema = z
  .string()
  .min(1)
  .max(140)
  .meta({
    description:
      "The 'care of' address is used whenever sending mail to a person or organisation who does not actually live or work at the address. They will receive the mail for the individual.",
    examples: ['Jane Smith'],
  })
  .meta({ ref: 'CareOf' })

export type CareOf = z.infer<typeof CareOfSchema>

export const PostCodeSchema = z
  .string()
  .min(1)
  .max(16)
  .meta({
    description:
      'Identifier consisting of a group of letters and/or numbers that is added to a postal address to assist the sorting of mail.',
    examples: ['EC2N 4AG'],
  })
  .meta({ ref: 'PostCode' })

export type PostCode = z.infer<typeof PostCodeSchema>

export const OBPostalAddress7Schema = z
  .object({
    AddressType: OBAddressType2CodeSchema.exactOptional(),
    Department: z
      .string()
      .min(1)
      .max(70)
      .meta({
        description: 'Identification of a division of a large organisation or building.',
        examples: ['Finance'],
      })
      .exactOptional(),
    SubDepartment: z
      .string()
      .min(1)
      .max(70)
      .meta({
        description: 'Identification of a sub-division of a large organisation or building.',
        examples: ['Payroll'],
      })
      .exactOptional(),
    StreetName: StreetNameSchema.exactOptional(),
    BuildingNumber: BuildingNumberSchema.exactOptional(),
    BuildingName: BuildingNameSchema.exactOptional(),
    Floor: FloorSchema.exactOptional(),
    UnitNumber: UnitNumberSchema.exactOptional(),
    Room: RoomSchema.exactOptional(),
    PostBox: PostBoxSchema.exactOptional(),
    TownLocationName: TownNameSchema.exactOptional(),
    DistrictName: DistrictNameSchema.exactOptional(),
    CareOf: CareOfSchema.exactOptional(),
    PostCode: PostCodeSchema.exactOptional(),
    TownName: TownNameSchema.exactOptional(),
    CountrySubDivision: z
      .string()
      .min(1)
      .max(35)
      .meta({ description: 'Identifies a subdivision of a country such as state, region, county.' })
      .exactOptional(),
    Country: z
      .string()
      .regex(/^[A-Z]{2,2}$/)
      .meta({ description: 'Nation with its own government.' })
      .exactOptional(),
    AddressLine: z
      .array(
        z
          .string()
          .min(1)
          .max(70)
          .meta({
            description:
              'Information that locates and identifies a specific address, as defined by postal services, presented in free format text.',
          }),
      )
      .min(0)
      .max(7)
      .exactOptional(),
  })
  .meta({
    description:
      'Information that locates and identifies a specific address, as defined by postal services.',
  })
  .meta({ ref: 'OBPostalAddress7' })

export type OBPostalAddress7 = z.infer<typeof OBPostalAddress7Schema>

export const OBIntermediaryAgentSchema = z
  .object({
    Name: z
      .string()
      .min(1)
      .max(140)
      .meta({
        description:
          'Name by which an agent is known and which is usually used to identify that agent.',
      })
      .exactOptional(),
    SchemeName: OBInternalAccountIdentification4CodeSchema.exactOptional(),
    Identification: z
      .string()
      .min(1)
      .max(35)
      .meta({
        description:
          'Unique and unambiguous identification of a financial institution or a branch of a financial institution.',
      })
      .exactOptional(),
    LEI: LEISchema.exactOptional(),
    PostalAddress: OBPostalAddress7Schema.exactOptional(),
    ProcessingStatus: z
      .enum(['PDNG', 'RCVD', 'ACSP', 'ACSC', 'RJCT', 'UNKN', 'CANC'])
      .meta({
        description:
          'Status of the payment at the Intermediary Agent. For a full list of enumeration values refer to `OBIntermediaryAgentStatus1Code` in `OB_Internal_CodeSet` [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
      })
      .exactOptional(),
  })
  .meta({ description: 'The intermediary agent associated with this transaction.' })
  .meta({ ref: 'OBIntermediaryAgent' })

export type OBIntermediaryAgent = z.infer<typeof OBIntermediaryAgentSchema>

export const ExternalCreditorReferenceType1CodeSchema = z
  .enum(['DISP', 'FXDR', 'PUOR', 'RPIN', 'RADM', 'SCOR'])
  .meta({
    description:
      'Specifies the type of creditor reference as published in an external creditor reference type code set. For more information see `ExternalCreditorReferenceType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  })
  .meta({ ref: 'ExternalCreditorReferenceType1Code' })

export type ExternalCreditorReferenceType1Code = z.infer<
  typeof ExternalCreditorReferenceType1CodeSchema
>

export const ExternalDocumentType1CodeSchema = z
  .enum([
    'AROI',
    'BOLD',
    'CINV',
    'CMCN',
    'CNFA',
    'CONT',
    'CREN',
    'DEBN',
    'DISP',
    'DNFA',
    'HIRI',
    'INVS',
    'MSIN',
    'PROF',
    'PUOR',
    'QUOT',
    'SBIN',
    'SOAC',
    'SPRR',
    'TISH',
    'TSUT',
    'USAR',
    'VCHR',
  ])
  .meta({
    description:
      'Specifies the document type as published in an external document type code list. For more information see `ExternalDocumentType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  })
  .meta({ ref: 'ExternalDocumentType1Code' })

export type ExternalDocumentType1Code = z.infer<typeof ExternalDocumentType1CodeSchema>

export const OBReferredDocumentInformationSchema = z
  .object({
    Code: ExternalDocumentType1CodeSchema.exactOptional(),
    Issuer: z
      .string()
      .min(1)
      .max(140)
      .meta({ description: 'Identification of the issuer of the reference document type.' })
      .exactOptional(),
    Number: z
      .string()
      .min(1)
      .max(35)
      .meta({ description: 'Identification of the type specified for the referred document line.' })
      .exactOptional(),
    RelatedDate: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Date associated with the referred document line.' })
      .exactOptional(),
    LineDetails: z
      .array(z.string().min(1).max(2048))
      .meta({
        description: 'Set of elements used to provide the content of the referred document line.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'OBReferredDocumentInformation' })

export type OBReferredDocumentInformation = z.infer<typeof OBReferredDocumentInformationSchema>

export const OBActiveCurrencyAndAmountSimpleTypeSchema = z
  .string()
  .regex(/^\d{1,13}$|^\d{1,13}\.\d{1,5}$/)
  .meta({
    description:
      'A number of monetary units specified in an active currency where the unit of currency is explicit and compliant with ISO 4217.',
    examples: ['1209.06'],
  })
  .meta({ ref: 'OBActiveCurrencyAndAmount_SimpleType' })

export type OBActiveCurrencyAndAmountSimpleType = z.infer<
  typeof OBActiveCurrencyAndAmountSimpleTypeSchema
>

export const Identification3Schema = z
  .string()
  .min(1)
  .max(256)
  .meta({
    description:
      'Identification of the organisation issuing the invoice, when it is different from the creditor or ultimate creditor',
    examples: ['80200112344562'],
  })
  .meta({ ref: 'Identification_3' })

export type Identification3 = z.infer<typeof Identification3Schema>

export const Identification4Schema = z
  .string()
  .min(1)
  .max(256)
  .meta({
    description:
      'Identification of the party to whom an invoice is issued, when it is different from the debtor or ultimate debtor.',
    examples: ['80200112344562'],
  })
  .meta({ ref: 'Identification_4' })

export type Identification4 = z.infer<typeof Identification4Schema>

export const OBRemittanceInformationStructuredSchema = z
  .object({
    ReferredDocumentInformation: z.array(OBReferredDocumentInformationSchema).exactOptional(),
    ReferredDocumentAmount: OBActiveCurrencyAndAmountSimpleTypeSchema.exactOptional(),
    CreditorReferenceInformation: z
      .object({
        Code: ExternalCreditorReferenceType1CodeSchema.exactOptional(),
        Issuer: z
          .string()
          .min(1)
          .max(35)
          .meta({ description: 'Entity that assigns the identification.' })
          .exactOptional(),
        Reference: z
          .string()
          .min(1)
          .max(35)
          .meta({
            description:
              'Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Reference information provided by the creditor to allow the identification of the underlying documents.',
      })
      .exactOptional(),
    Invoicer: Identification3Schema.exactOptional(),
    Invoicee: Identification4Schema.exactOptional(),
    TaxRemittance: z
      .string()
      .min(1)
      .max(140)
      .meta({
        description:
          'Provides remittance information about a payment made for tax-related purposes.',
      })
      .exactOptional(),
    AdditionalRemittanceInformation: z
      .array(z.string().min(1).max(140))
      .max(3)
      .meta({
        description:
          'Additional information, in free text form, to complement the structured remittance information.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'OBRemittanceInformationStructured' })

export type OBRemittanceInformationStructured = z.infer<
  typeof OBRemittanceInformationStructuredSchema
>

export const OBRemittanceInformation2Schema = z
  .object({
    Structured: z.array(OBRemittanceInformationStructuredSchema).exactOptional(),
    Unstructured: z
      .array(z.string().min(1).max(140))
      .meta({
        description:
          "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system",
  })
  .meta({ ref: 'OBRemittanceInformation2' })

export type OBRemittanceInformation2 = z.infer<typeof OBRemittanceInformation2Schema>

export const OBUltimateCreditor1Schema = z
  .object({
    Name: z
      .string()
      .min(1)
      .max(140)
      .meta({
        description:
          'Name by which a party is known and which is usually used to identify that party.',
      })
      .exactOptional(),
    Identification: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'Identification assigned by an institution.' })
      .exactOptional(),
    LEI: LEISchema.exactOptional(),
    SchemeName: OBInternalAccountIdentification4CodeSchema.exactOptional(),
    PostalAddress: OBPostalAddress7Schema.exactOptional(),
  })
  .meta({ description: 'Ultimate party to which an amount of money is due.' })
  .meta({ ref: 'OBUltimateCreditor1' })

export type OBUltimateCreditor1 = z.infer<typeof OBUltimateCreditor1Schema>

export const OBUltimateDebtor1Schema = z
  .object({
    Name: z
      .string()
      .min(1)
      .max(140)
      .meta({
        description:
          'Name by which a party is known and which is usually used to identify that party.',
      })
      .exactOptional(),
    Identification: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'Identification assigned by an institution.' })
      .exactOptional(),
    LEI: LEISchema.exactOptional(),
    SchemeName: OBInternalAccountIdentification4CodeSchema.exactOptional(),
    PostalAddress: OBPostalAddress7Schema.exactOptional(),
  })
  .meta({ description: 'Ultimate party that owes an amount of money to the (ultimate) creditor.' })
  .meta({ ref: 'OBUltimateDebtor1' })

export type OBUltimateDebtor1 = z.infer<typeof OBUltimateDebtor1Schema>

export const OBFrequency6CodeSchema = z
  .enum([
    'ADHO',
    'YEAR',
    'DAIL',
    'FRTN',
    'INDA',
    'MNTH',
    'QURT',
    'MIAN',
    'WEEK',
    'WODL',
    'FOWK',
    'TWMH',
    'FOMH',
    'FIMH',
    'ALMH',
    'NONE',
    'LWMH',
    'LXMH',
    'TWYR',
  ])
  .meta({
    description:
      'For a full list of values see `OBFrequency6Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    examples: ['MNTH'],
  })
  .meta({ ref: 'OBFrequency6Code' })

export type OBFrequency6Code = z.infer<typeof OBFrequency6CodeSchema>

export const Frequency1Schema = z
  .string()
  .regex(
    /^(NotKnown)$|^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$/,
  )
  .meta({
    description:
      'Individual Definitions:\nNotKnown - Not Known\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlDay - An interval specified in number of calendar days (02 to 31)\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-05 to -01, 01 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED)\nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December.\nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December.\nIndividual Patterns:\nNotKnown (ScheduleCode)\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlDay:NoOfDay (ScheduleCode + NoOfDay)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nNotKnown\nEvryDay\nEvryWorkgDay\nIntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1])\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(NotKnown)$|^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
  })
  .meta({ ref: 'Frequency_1' })

export type Frequency1 = z.infer<typeof Frequency1Schema>

export const PointInTimeSchema = z
  .string()
  .max(2)
  .meta({
    description:
      'Exact2NumericText - Further information on the exact point in time the event should take place. Specifies a frequency in terms of an exact point in time or moment within a specified frequency type. Note: should not be used alongside `CountPerPeriod`.',
    examples: ['00'],
  })
  .meta({ ref: 'PointInTime' })

export type PointInTime = z.infer<typeof PointInTimeSchema>

export const OBFrequency6Schema = z
  .object({
    Type: z.xor([OBFrequency6CodeSchema, Frequency1Schema]),
    CountPerPeriod: z
      .int32()
      .meta({
        description:
          'Number of instructions to be created and processed during the specified period. Specifies a frequency in terms of a count per period within a specified frequency type. Note: should not be used alongside `PointInTime`',
        examples: [1],
      })
      .exactOptional(),
    PointInTime: PointInTimeSchema.exactOptional(),
  })
  .meta({
    description:
      'Regularity with which credit transfer instructions are to be created and processed',
  })
  .meta({ ref: 'OBFrequency6' })

export type OBFrequency6 = z.infer<typeof OBFrequency6Schema>

export const ExternalProxyAccountType1CodeSchema = z
  .enum([
    'TELE',
    'EMAL',
    'DNAM',
    'CINC',
    'COTX',
    'COID',
    'CUST',
    'DRLC',
    'EIDN',
    'EWAL',
    'PVTX',
    'LEIC',
    'MBNO',
    'NIDN',
    'CCPT',
    'SHID',
    'SOSE',
    'TOKN',
    'UBIL',
    'VIPN',
    'BIID',
  ])
  .meta({
    description:
      'Specifies the external proxy account type code, as published in the proxy account type external code set.<br /> For more information and a full list of values see `ExternalProxyAccountType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    examples: ['TELE'],
  })
  .meta({ ref: 'ExternalProxyAccountType1Code' })

export type ExternalProxyAccountType1Code = z.infer<typeof ExternalProxyAccountType1CodeSchema>

export const OBProxy1Schema = z
  .object({
    Identification: z
      .string()
      .min(1)
      .max(2048)
      .meta({
        description:
          'Identification used to indicate the account identification under another specified name.',
        examples: ['2360549017905188'],
      }),
    Code: ExternalProxyAccountType1CodeSchema,
    Type: z
      .string()
      .min(1)
      .max(35)
      .meta({ description: 'Type of the proxy identification.' })
      .exactOptional(),
  })
  .meta({
    description: 'Specifies an alternate assumed name for the identification of the account.',
  })
  .meta({ ref: 'OBProxy1' })

export type OBProxy1 = z.infer<typeof OBProxy1Schema>

export const AccountIdSchema = z
  .string()
  .min(1)
  .max(40)
  .meta({
    description:
      'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
    examples: ['22289'],
  })
  .meta({ ref: 'AccountId' })

export type AccountId = z.infer<typeof AccountIdSchema>

export const ActiveOrHistoricCurrencyCode0Schema = z
  .string()
  .regex(/^[A-Z]{3,3}$/)
  .meta({
    description:
      'Identification of the currency in which the account is held. \nUsage: Currency should only be used in case one and the same account number covers several currencies\nand the initiating party needs to identify which currency needs to be used for settlement on the account.',
  })
  .meta({ ref: 'ActiveOrHistoricCurrencyCode_0' })

export type ActiveOrHistoricCurrencyCode0 = z.infer<typeof ActiveOrHistoricCurrencyCode0Schema>

export const ActiveOrHistoricCurrencyCode1Schema = z
  .string()
  .regex(/^[A-Z]{3,3}$/)
  .meta({
    description:
      'A code allocated to a currency by a Maintenance Agency under an international identification scheme, as described in the latest edition of the international standard ISO 4217 "Codes for the representation of currencies and funds".',
    examples: ['GBP'],
  })
  .meta({ ref: 'ActiveOrHistoricCurrencyCode_1' })

export type ActiveOrHistoricCurrencyCode1 = z.infer<typeof ActiveOrHistoricCurrencyCode1Schema>

export const AddressLineSchema = z
  .string()
  .min(1)
  .max(70)
  .meta({
    description:
      'Information that locates and identifies a specific address for a transaction entry, that is presented in free format text.',
  })
  .meta({ ref: 'AddressLine' })

export type AddressLine = z.infer<typeof AddressLineSchema>

export const BeneficiaryIdSchema = z
  .string()
  .min(1)
  .max(40)
  .meta({
    description:
      'A unique and immutable identifier used to identify the beneficiary resource. This identifier has no meaning to the account owner.',
    examples: ['Ben1'],
  })
  .meta({ ref: 'BeneficiaryId' })

export type BeneficiaryId = z.infer<typeof BeneficiaryIdSchema>

export const BookingDateTimeSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      "Date and time when a transaction entry is posted to an account on the account servicer's books.\nUsage: Booking date is the expected booking date, unless the status is booked, in which case it is the actual booking date. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
  })
  .meta({ ref: 'BookingDateTime' })

export type BookingDateTime = z.infer<typeof BookingDateTimeSchema>

export const CountryCodeSchema = z
  .string()
  .regex(/^[A-Z]{2,2}$/)
  .meta({ description: 'Nation with its own government, occupying a particular territory.' })
  .meta({ ref: 'CountryCode' })

export type CountryCode = z.infer<typeof CountryCodeSchema>

export const CountrySubDivisionSchema = z
  .string()
  .min(1)
  .max(35)
  .meta({ description: 'Identifies a subdivision of a country eg, state, region, county.' })
  .meta({ ref: 'CountrySubDivision' })

export type CountrySubDivision = z.infer<typeof CountrySubDivisionSchema>

export const CreationDateTimeSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    examples: ['2024-05-29T00:00:00Z'],
  })
  .meta({ ref: 'CreationDateTime' })

export type CreationDateTime = z.infer<typeof CreationDateTimeSchema>

export const DateSchema = z.iso
  .date()
  .meta({
    description:
      'Date and time associated with the date time type. All dates in the JSON payloads are represented in ISO 8601 date format. \n An example is below:\n2017-04-05',
  })
  .meta({ ref: 'Date' })

export type Date = z.infer<typeof DateSchema>

export const DateTimeSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'Date and time associated with the date time type. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    examples: ['2024-05-29T00:00:00Z'],
  })
  .meta({ ref: 'DateTime' })

export type DateTime = z.infer<typeof DateTimeSchema>

export const DebtorReferenceSchema = z
  .string()
  .min(1)
  .max(35)
  .meta({
    description:
      'A reference value provided by the PSU to the PISP while setting up the scheduled payment.',
    examples: ['REF51561806'],
  })
  .meta({ ref: 'DebtorReference' })

export type DebtorReference = z.infer<typeof DebtorReferenceSchema>

export const Description0Schema = z
  .string()
  .min(1)
  .max(35)
  .meta({ description: 'Specifies the description of the account type.' })
  .meta({ ref: 'Description_0' })

export type Description0 = z.infer<typeof Description0Schema>

export const Description1Schema = z
  .string()
  .min(1)
  .max(128)
  .meta({
    description: 'Description that may be available for the statement fee.',
    examples: ['International usage charge'],
  })
  .meta({ ref: 'Description_1' })

export type Description1 = z.infer<typeof Description1Schema>

export const Description2Schema = z
  .string()
  .min(1)
  .max(128)
  .meta({
    description: 'Description that may be available for the statement interest.',
    examples: ['Interest occurred over statement duration'],
  })
  .meta({ ref: 'Description_2' })

export type Description2 = z.infer<typeof Description2Schema>

export const Description3Schema = z
  .string()
  .min(1)
  .max(350)
  .meta({ description: 'Description to describe the purpose of the code' })
  .meta({ ref: 'Description_3' })

export type Description3 = z.infer<typeof Description3Schema>

export const DirectDebitIdSchema = z
  .string()
  .min(1)
  .max(40)
  .meta({
    description:
      'A unique and immutable identifier used to identify the direct debit resource. This identifier has no meaning to the account owner.',
  })
  .meta({ ref: 'DirectDebitId' })

export type DirectDebitId = z.infer<typeof DirectDebitIdSchema>

export const EmailAddressSchema = z
  .string()
  .min(1)
  .max(256)
  .meta({
    description: 'Address for electronic mail (e-mail).',
    examples: ['d.user@semiotec.co.jp'],
  })
  .meta({ ref: 'EmailAddress' })

export type EmailAddress = z.infer<typeof EmailAddressSchema>

export const EndDateTimeSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'Date and time at which the statement period ends. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    examples: ['2017-07-12T00:00:00+00:00'],
  })
  .meta({ ref: 'EndDateTime' })

export type EndDateTime = z.infer<typeof EndDateTimeSchema>

export const FileSchema = z.object({}).meta({ ref: 'File' })

export type File = z.infer<typeof FileSchema>

export const FinalPaymentDateTimeSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'The date on which the final payment for a Standing Order schedule will be made. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
  })
  .meta({ ref: 'FinalPaymentDateTime' })

export type FinalPaymentDateTime = z.infer<typeof FinalPaymentDateTimeSchema>

export const FirstPaymentDateTimeSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'The date on which the first payment for a Standing Order schedule will be made. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
  })
  .meta({ ref: 'FirstPaymentDateTime' })

export type FirstPaymentDateTime = z.infer<typeof FirstPaymentDateTimeSchema>

export const FullLegalNameSchema = z
  .string()
  .min(1)
  .max(350)
  .meta({ description: 'The full legal name of the party.', examples: ['Jane Smith'] })
  .meta({ ref: 'FullLegalName' })

export type FullLegalName = z.infer<typeof FullLegalNameSchema>

export const ISODateTimeSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
  })
  .meta({ ref: 'ISODateTime' })

export type ISODateTime = z.infer<typeof ISODateTimeSchema>

export const Identification0Schema = z
  .string()
  .min(1)
  .max(256)
  .meta({
    description:
      'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
    examples: ['80200112344562'],
  })
  .meta({ ref: 'Identification_0' })

export type Identification0 = z.infer<typeof Identification0Schema>

export const Identification1Schema = z
  .string()
  .min(1)
  .max(35)
  .meta({
    description: 'Unique and unambiguous identification of the servicing institution.',
    examples: ['80200112344562'],
  })
  .meta({ ref: 'Identification_1' })

export type Identification1 = z.infer<typeof Identification1Schema>

export const Identification2Schema = z
  .string()
  .min(1)
  .max(35)
  .meta({
    description:
      'Unique and unambiguous identification of a financial institution or a branch of a financial institution.',
  })
  .meta({ ref: 'Identification_2' })

export type Identification2 = z.infer<typeof Identification2Schema>

export const LastPaymentDateTimeSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'The date on which the last (most recent) payment for a Standing Order schedule was made. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    examples: ['2017-07-12T00:00:00+00:00'],
  })
  .meta({ ref: 'LastPaymentDateTime' })

export type LastPaymentDateTime = z.infer<typeof LastPaymentDateTimeSchema>

export const LinksSchema = z
  .strictObject({
    Self: z.url(),
    First: z.url().exactOptional(),
    Prev: z.url().exactOptional(),
    Next: z.url().exactOptional(),
    Last: z.url().exactOptional(),
  })
  .meta({ description: 'Links relevant to the payload' })
  .meta({ ref: 'Links' })

export type Links = z.infer<typeof LinksSchema>

export const MandateIdentificationSchema = z
  .string()
  .min(1)
  .max(35)
  .meta({
    description:
      'Direct Debit reference. For AUDDIS service users provide Core Reference. For non AUDDIS service users provide Core reference if possible or last used reference.',
  })
  .meta({ ref: 'MandateIdentification' })

export type MandateIdentification = z.infer<typeof MandateIdentificationSchema>

export const MaturityDateSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'Maturity date of the account. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
  })
  .meta({ ref: 'MaturityDate' })

export type MaturityDate = z.infer<typeof MaturityDateSchema>

export const MetaSchema = z
  .strictObject({
    TotalPages: z.int32().exactOptional(),
    FirstAvailableDateTime: ISODateTimeSchema.exactOptional(),
    LastAvailableDateTime: ISODateTimeSchema.exactOptional(),
  })
  .meta({ description: 'Meta Data relevant to the payload' })
  .meta({ ref: 'Meta' })

export type Meta = z.infer<typeof MetaSchema>

export const Name0Schema = z
  .string()
  .min(1)
  .max(350)
  .meta({
    description:
      "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
    examples: ['Jane Smith'],
  })
  .meta({ ref: 'Name_0' })

export type Name0 = z.infer<typeof Name0Schema>

export const Name1Schema = z
  .string()
  .min(1)
  .max(140)
  .meta({
    description:
      'Name by which an agent is known and which is usually used to identify that agent.',
    examples: ['Agent Name'],
  })
  .meta({ ref: 'Name_1' })

export type Name1 = z.infer<typeof Name1Schema>

export const Name2Schema = z
  .string()
  .min(1)
  .max(70)
  .meta({ description: 'Name of Service User.' })
  .meta({ ref: 'Name_2' })

export type Name2 = z.infer<typeof Name2Schema>

export const Name3Schema = z
  .string()
  .min(1)
  .max(350)
  .meta({
    description: 'Name by which a party is known and which is usually used to identify that party.',
    examples: ['Mx Jane Smith'],
  })
  .meta({ ref: 'Name_3' })

export type Name3 = z.infer<typeof Name3Schema>

export const Name4Schema = z
  .string()
  .min(1)
  .max(70)
  .meta({ description: 'Long name associated with the code' })
  .meta({ ref: 'Name_4' })

export type Name4 = z.infer<typeof Name4Schema>

export const NextPaymentDateTimeSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'The date on which the next payment for a Standing Order schedule will be made. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    examples: ['2017-07-12T00:00:00+00:00'],
  })
  .meta({ ref: 'NextPaymentDateTime' })

export type NextPaymentDateTime = z.infer<typeof NextPaymentDateTimeSchema>

export const NicknameSchema = z
  .string()
  .min(1)
  .max(70)
  .meta({
    description:
      'The nickname of the account, assigned by the account owner in order to provide an additional means of identification of the account.',
  })
  .meta({ ref: 'Nickname' })

export type Nickname = z.infer<typeof NicknameSchema>

export const NumberOfPaymentsSchema = z
  .string()
  .min(1)
  .max(35)
  .meta({
    description:
      'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
  })
  .meta({ ref: 'NumberOfPayments' })

export type NumberOfPayments = z.infer<typeof NumberOfPaymentsSchema>

export const Number0Schema = z
  .int()
  .meta({
    description:
      'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it s part of a government scheme, or whether the rate may vary dependent on the applicant s circumstances.',
  })
  .meta({ ref: 'Number_0' })

export type Number0 = z.infer<typeof Number0Schema>

export const Number1Schema = z
  .int()
  .meta({
    description:
      'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
  })
  .meta({ ref: 'Number_1' })

export type Number1 = z.infer<typeof Number1Schema>

export const OBInternalAccountStatus1CodeSchema = z
  .enum(['Deleted', 'Disabled', 'Enabled', 'Pending', 'ProForma'])
  .meta({
    description:
      'Specifies the status of account resource in code form. <br />\nFor a full list of enumeration values refer to `OBInternalAccountStatus1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    examples: ['Enabled'],
  })
  .meta({ ref: 'OBInternalAccountStatus1Code' })

export type OBInternalAccountStatus1Code = z.infer<typeof OBInternalAccountStatus1CodeSchema>

export const StatusUpdateDateTimeSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
  })
  .meta({ ref: 'StatusUpdateDateTime' })

export type StatusUpdateDateTime = z.infer<typeof StatusUpdateDateTimeSchema>

export const OBInternalAccountType1CodeSchema = z
  .enum(['Business', 'Personal'])
  .meta({
    description:
      "Specifies the type of account (personal or business). <br /> For a full list of enumeration values refer to 'OBInternalAccountType1Code' in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)",
  })
  .meta({ ref: 'OBInternalAccountType1Code' })

export type OBInternalAccountType1Code = z.infer<typeof OBInternalAccountType1CodeSchema>

export const OBExternalAccountSubType1CodeSchema = z
  .enum([
    'CACC',
    'CARD',
    'CASH',
    'CHAR',
    'CISH',
    'COMM',
    'CPAC',
    'LLSV',
    'LOAN',
    'MGLD',
    'MOMA',
    'NREX',
    'ODFT',
    'ONDP',
    'OTHR',
    'SACC',
    'SLRY',
    'SVGS',
    'TAXE',
    'TRAN',
    'TRAS',
    'VACC',
    'NFCA',
    'MORT',
    'WALT',
  ])
  .meta({
    description:
      'Specifies the sub type of account (product family group) <br /> For a full list of enumeration values refer to `OBExternalCashAccountType1Code` *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  })
  .meta({ ref: 'OBExternalAccountSubType1Code' })

export type OBExternalAccountSubType1Code = z.infer<typeof OBExternalAccountSubType1CodeSchema>

export const OpeningDateSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'Date on which the account and related basic services are effectively operational for the account owner. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
  })
  .meta({ ref: 'OpeningDate' })

export type OpeningDate = z.infer<typeof OpeningDateSchema>

export const OBInternalSwitchStatusCodeSchema = z
  .string()
  .meta({
    description:
      'Specifies the switch status for the account, in a coded form. <br /> For a full list of enumeration values refer to `OBInternalSwitchStatusCode` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  })
  .meta({ ref: 'OBInternalSwitchStatusCode' })

export type OBInternalSwitchStatusCode = z.infer<typeof OBInternalSwitchStatusCodeSchema>

export const SecondaryIdentificationSchema = z
  .string()
  .min(1)
  .max(34)
  .meta({
    description:
      'This is secondary identification of the account, as assigned by the account servicing institution. \nThis can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination).',
    examples: ['87562298675897'],
  })
  .meta({ ref: 'SecondaryIdentification' })

export type SecondaryIdentification = z.infer<typeof SecondaryIdentificationSchema>

export const OBFrequency2Schema = z
  .enum(['YEAR', 'DAIL', 'INDA', 'MNTH', 'QURT', 'MIAN', 'TEND', 'MOVE', 'WEEK', 'NONE', 'SLCT'])
  .meta({
    description:
      'For a full list of enumeration values refer to `OBFrequency2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_internal_CodeSets)',
  })
  .meta({ ref: 'OBFrequency2' })

export type OBFrequency2 = z.infer<typeof OBFrequency2Schema>

export const OBCommunicationMethodSchema = z
  .enum(['EMAL', 'FAXI', 'FILE', 'ONLI', 'POST'])
  .meta({
    description:
      'For a full list of enumeration values see `OBExternalCommunicationMethod2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_internal_CodeSets) ',
  })
  .meta({ ref: 'OBCommunicationMethod' })

export type OBCommunicationMethod = z.infer<typeof OBCommunicationMethodSchema>

export const OBFileFormatSchema = z
  .enum(['DPDF', 'DXML', 'SDSH', 'WORD', 'XSLT', 'DCSV'])
  .meta({
    description:
      'For a full list of enumeration values refer to `ExternalDocumentFormat1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_internal_CodeSets)',
  })
  .meta({ ref: 'OBFileFormat' })

export type OBFileFormat = z.infer<typeof OBFileFormatSchema>

export const StatementFrequencyAndFormatSchema = z
  .array(
    z
      .object({
        Frequency: OBFrequency2Schema.exactOptional(),
        CommunicationMethod: OBCommunicationMethodSchema.exactOptional(),
        Format: OBFileFormatSchema.exactOptional(),
        DeliveryAddress: OBPostalAddress7Schema.exactOptional(),
      })
      .meta({ description: 'Frequency and format of statements for an account' }),
  )
  .meta({ ref: 'StatementFrequencyAndFormat' })

export type StatementFrequencyAndFormat = z.infer<typeof StatementFrequencyAndFormatSchema>

export const OBInternalFinancialInstitutionIdentification4CodeSchema = z
  .string()
  .meta({
    description:
      'Name of the identification scheme, in a coded form as published in an external list.<br/> For a full list of enumeration values refer to `OBInternalFinancialInstitutionIdentification4Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    examples: ['UK.OBIE.BICFI'],
  })
  .meta({ ref: 'OBInternalFinancialInstitutionIdentification4Code' })

export type OBInternalFinancialInstitutionIdentification4Code = z.infer<
  typeof OBInternalFinancialInstitutionIdentification4CodeSchema
>

export const OBBranchAndFinancialInstitutionIdentification50Schema = z
  .object({
    SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema,
    Identification: Identification1Schema,
    Name: Name1Schema.exactOptional(),
  })
  .meta({
    description:
      'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.',
  })
  .meta({ ref: 'OBBranchAndFinancialInstitutionIdentification5_0' })

export type OBBranchAndFinancialInstitutionIdentification50 = z.infer<
  typeof OBBranchAndFinancialInstitutionIdentification50Schema
>

export const OBAccount6Schema = z
  .strictObject({
    AccountId: AccountIdSchema,
    Status: OBInternalAccountStatus1CodeSchema.exactOptional(),
    StatusUpdateDateTime: StatusUpdateDateTimeSchema.exactOptional(),
    Currency: ActiveOrHistoricCurrencyCode0Schema.exactOptional(),
    AccountCategory: OBInternalAccountType1CodeSchema.exactOptional(),
    AccountTypeCode: OBExternalAccountSubType1CodeSchema.exactOptional(),
    Description: Description0Schema.exactOptional(),
    Nickname: NicknameSchema.exactOptional(),
    OpeningDate: OpeningDateSchema.exactOptional(),
    MaturityDate: MaturityDateSchema.exactOptional(),
    SwitchStatus: OBInternalSwitchStatusCodeSchema.exactOptional(),
    Account: z
      .array(
        z
          .object({
            SchemeName: OBInternalAccountIdentification4CodeSchema,
            Identification: Identification0Schema,
            Name: Name0Schema.exactOptional(),
            LEI: LEISchema.exactOptional(),
            SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
          })
          .meta({ description: 'Provides the details to identify an account.' }),
      )
      .exactOptional(),
    StatementFrequencyAndFormat: StatementFrequencyAndFormatSchema.exactOptional(),
    Servicer: OBBranchAndFinancialInstitutionIdentification50Schema.exactOptional(),
  })
  .meta({
    description:
      'Unambiguous identification of the account to which credit and debit entries are made. The following fields are optional only for accounts that are switched:\n\n  * Data.Currency  \n  * Data.AccountCategory  \n  * Data.AccountTypeCode\n\nFor all other accounts, the fields must be populated by the ASPSP.',
  })
  .meta({ ref: 'OBAccount6' })

export type OBAccount6 = z.infer<typeof OBAccount6Schema>

export const OBAccount6BasicSchema = z
  .strictObject({
    AccountId: AccountIdSchema,
    Status: OBInternalAccountStatus1CodeSchema.exactOptional(),
    StatusUpdateDateTime: StatusUpdateDateTimeSchema.exactOptional(),
    Currency: ActiveOrHistoricCurrencyCode0Schema.exactOptional(),
    AccountCategory: OBInternalAccountType1CodeSchema.exactOptional(),
    AccountTypeCode: OBExternalAccountSubType1CodeSchema.exactOptional(),
    Description: Description0Schema.exactOptional(),
    Nickname: NicknameSchema.exactOptional(),
    OpeningDate: OpeningDateSchema.exactOptional(),
    MaturityDate: MaturityDateSchema.exactOptional(),
    SwitchStatus: OBInternalSwitchStatusCodeSchema.exactOptional(),
  })
  .meta({
    description:
      'Unambiguous identification of the account to which credit and debit entries are made.',
  })
  .meta({ ref: 'OBAccount6Basic' })

export type OBAccount6Basic = z.infer<typeof OBAccount6BasicSchema>

export const OBAccount6DetailSchema = z
  .strictObject({
    AccountId: AccountIdSchema,
    Status: OBInternalAccountStatus1CodeSchema.exactOptional(),
    StatusUpdateDateTime: StatusUpdateDateTimeSchema.exactOptional(),
    Currency: ActiveOrHistoricCurrencyCode0Schema.exactOptional(),
    AccountCategory: OBInternalAccountType1CodeSchema.exactOptional(),
    AccountTypeCode: OBExternalAccountSubType1CodeSchema.exactOptional(),
    Description: Description0Schema.exactOptional(),
    Nickname: NicknameSchema.exactOptional(),
    OpeningDate: OpeningDateSchema.exactOptional(),
    MaturityDate: MaturityDateSchema.exactOptional(),
    SwitchStatus: OBInternalSwitchStatusCodeSchema.exactOptional(),
    Account: z.array(
      z
        .object({
          SchemeName: OBInternalAccountIdentification4CodeSchema,
          Identification: Identification0Schema,
          Name: Name0Schema.exactOptional(),
          LEI: LEISchema.exactOptional(),
          SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
        })
        .meta({ description: 'Provides the details to identify an account.' }),
    ),
    StatementFrequencyAndFormat: StatementFrequencyAndFormatSchema.exactOptional(),
    Servicer: OBBranchAndFinancialInstitutionIdentification50Schema.exactOptional(),
  })
  .meta({
    description:
      'Unambiguous identification of the account to which credit and debit entries are made.',
  })
  .meta({ ref: 'OBAccount6Detail' })

export type OBAccount6Detail = z.infer<typeof OBAccount6DetailSchema>

export const OBActiveOrHistoricCurrencyAndAmount0Schema = z
  .object({
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  })
  .meta({ description: 'The amount of the most recent direct debit collection.' })
  .meta({ ref: 'OBActiveOrHistoricCurrencyAndAmount_0' })

export type OBActiveOrHistoricCurrencyAndAmount0 = z.infer<
  typeof OBActiveOrHistoricCurrencyAndAmount0Schema
>

export const OBActiveOrHistoricCurrencyAndAmount1Schema = z
  .object({
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  })
  .meta({
    description:
      'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
  })
  .meta({ ref: 'OBActiveOrHistoricCurrencyAndAmount_1' })

export type OBActiveOrHistoricCurrencyAndAmount1 = z.infer<
  typeof OBActiveOrHistoricCurrencyAndAmount1Schema
>

export const OBActiveOrHistoricCurrencyAndAmount10Schema = z
  .object({
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  })
  .meta({ description: 'Transaction charges to be paid by the charge bearer.' })
  .meta({ ref: 'OBActiveOrHistoricCurrencyAndAmount_10' })

export type OBActiveOrHistoricCurrencyAndAmount10 = z.infer<
  typeof OBActiveOrHistoricCurrencyAndAmount10Schema
>

export const OBActiveOrHistoricCurrencyAndAmount11Schema = z
  .object({
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  })
  .meta({ description: 'The amount of the last (most recent) Standing Order instruction.' })
  .meta({ ref: 'OBActiveOrHistoricCurrencyAndAmount_11' })

export type OBActiveOrHistoricCurrencyAndAmount11 = z.infer<
  typeof OBActiveOrHistoricCurrencyAndAmount11Schema
>

export const OBActiveOrHistoricCurrencyAndAmount2Schema = z
  .object({
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  })
  .meta({ description: 'The amount of the first Standing Order' })
  .meta({ ref: 'OBActiveOrHistoricCurrencyAndAmount_2' })

export type OBActiveOrHistoricCurrencyAndAmount2 = z.infer<
  typeof OBActiveOrHistoricCurrencyAndAmount2Schema
>

export const OBActiveOrHistoricCurrencyAndAmount3Schema = z
  .object({
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  })
  .meta({ description: 'The amount of the next Standing Order.' })
  .meta({ ref: 'OBActiveOrHistoricCurrencyAndAmount_3' })

export type OBActiveOrHistoricCurrencyAndAmount3 = z.infer<
  typeof OBActiveOrHistoricCurrencyAndAmount3Schema
>

export const OBActiveOrHistoricCurrencyAndAmount4Schema = z
  .object({
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  })
  .meta({ description: 'The amount of the final Standing Order' })
  .meta({ ref: 'OBActiveOrHistoricCurrencyAndAmount_4' })

export type OBActiveOrHistoricCurrencyAndAmount4 = z.infer<
  typeof OBActiveOrHistoricCurrencyAndAmount4Schema
>

export const OBActiveOrHistoricCurrencyAndAmount5Schema = z
  .object({
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  })
  .meta({ description: 'Amount of money associated with the statement benefit type.' })
  .meta({ ref: 'OBActiveOrHistoricCurrencyAndAmount_5' })

export type OBActiveOrHistoricCurrencyAndAmount5 = z.infer<
  typeof OBActiveOrHistoricCurrencyAndAmount5Schema
>

export const OBActiveOrHistoricCurrencyAndAmount6Schema = z
  .object({
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  })
  .meta({ description: 'Amount of money associated with the statement fee type.' })
  .meta({ ref: 'OBActiveOrHistoricCurrencyAndAmount_6' })

export type OBActiveOrHistoricCurrencyAndAmount6 = z.infer<
  typeof OBActiveOrHistoricCurrencyAndAmount6Schema
>

export const OBActiveOrHistoricCurrencyAndAmount7Schema = z
  .object({
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  })
  .meta({ description: 'Amount of money associated with the statement interest amount type.' })
  .meta({ ref: 'OBActiveOrHistoricCurrencyAndAmount_7' })

export type OBActiveOrHistoricCurrencyAndAmount7 = z.infer<
  typeof OBActiveOrHistoricCurrencyAndAmount7Schema
>

export const OBExternalBalanceSubType1CodeSchema = z
  .enum(['BCUR', 'LCUR'])
  .meta({
    description:
      'Amount sub type, in a coded form. Default if not specified is BCUR of the account.',
  })
  .meta({ ref: 'OBExternalBalanceSubType1Code' })

export type OBExternalBalanceSubType1Code = z.infer<typeof OBExternalBalanceSubType1CodeSchema>

export const OBActiveOrHistoricCurrencyAndAmount8Schema = z
  .object({
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
    SubType: OBExternalBalanceSubType1CodeSchema.exactOptional(),
  })
  .meta({ description: 'Amount of money associated with the amount type.' })
  .meta({ ref: 'OBActiveOrHistoricCurrencyAndAmount_8' })

export type OBActiveOrHistoricCurrencyAndAmount8 = z.infer<
  typeof OBActiveOrHistoricCurrencyAndAmount8Schema
>

export const OBActiveOrHistoricCurrencyAndAmount9Schema = z
  .object({
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCode1Schema,
  })
  .meta({ description: 'Amount of money in the cash transaction entry.' })
  .meta({ ref: 'OBActiveOrHistoricCurrencyAndAmount_9' })

export type OBActiveOrHistoricCurrencyAndAmount9 = z.infer<
  typeof OBActiveOrHistoricCurrencyAndAmount9Schema
>

export const OBBCAData1Schema = z
  .strictObject({
    ProductDetails: z
      .strictObject({
        Segment: z
          .array(
            z
              .enum([
                'ClientAccount',
                'Standard',
                'NonCommercialChaitiesClbSoc',
                'NonCommercialPublicAuthGovt',
                'Religious',
                'SectorSpecific',
                'Startup',
                'Switcher',
              ])
              .meta({
                description:
                  'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd \nWith respect to BCA products, they are segmented in relation to different markets that they wish to focus on. ',
              }),
          )
          .meta({
            description:
              'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd \nWith respect to BCA products, they are segmented in relation to different markets that they wish to focus on. ',
          })
          .exactOptional(),
        FeeFreeLength: z
          .float32()
          .meta({ description: 'The length/duration of the fee free period' })
          .exactOptional(),
        FeeFreeLengthPeriod: z
          .enum(['Day', 'Half Year', 'Month', 'Quarter', 'Week', 'Year'])
          .meta({
            description: 'The unit of period (days, weeks, months etc.) of the promotional length',
          })
          .exactOptional(),
        Notes: z
          .array(z.string().min(1).max(2000).meta({ description: 'maxLength 2000 text' }))
          .meta({ description: 'Optional additional notes to supplement the Core product details' })
          .exactOptional(),
      })
      .exactOptional(),
    CreditInterest: z
      .strictObject({
        TierBandSet: z
          .array(
            z
              .object({
                TierBandMethod: z
                  .enum(['Banded', 'Tiered', 'Whole'])
                  .meta({
                    description:
                      'The methodology of how credit interest is paid/applied. It can be:-\n\n1. Banded\nInterest rates are banded. i.e. Increasing rate on whole balance as balance increases.\n\n2. Tiered\nInterest rates are tiered. i.e. increasing rate for each tier as balance increases, but interest paid on tier fixed for that tier and not on whole balance.\n\n3. Whole\nThe same interest rate is applied irrespective of the BCA balance',
                  }),
                CalculationMethod: z
                  .enum(['Compound', 'SimpleInterest'])
                  .meta({ description: 'Methods of calculating interest' })
                  .exactOptional(),
                Destination: z
                  .enum(['PayAway', 'SelfCredit'])
                  .meta({
                    description:
                      'Describes whether accrued interest is payable only to the BCA or to another bank account',
                  }),
                Notes: z
                  .array(z.string().min(1).max(2000).meta({ description: 'maxLength 2000 text' }))
                  .meta({
                    description:
                      'Optional additional notes to supplement the Tier Band Set details',
                  })
                  .exactOptional(),
                TierBand: z
                  .array(
                    z
                      .object({
                        Identification: z
                          .string()
                          .min(1)
                          .max(35)
                          .meta({
                            description:
                              'Unique and unambiguous identification of a  Tier Band for a BCA.',
                          })
                          .exactOptional(),
                        TierValueMinimum: z
                          .string()
                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                          .meta({
                            description:
                              'Minimum deposit value for which the credit interest tier applies.',
                          }),
                        TierValueMaximum: z
                          .string()
                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                          .meta({
                            description:
                              'Maximum deposit value for which the credit interest tier applies.',
                          })
                          .exactOptional(),
                        CalculationFrequency: z
                          .enum([
                            'Daily',
                            'HalfYearly',
                            'Monthly',
                            'Other',
                            'Quarterly',
                            'PerStatementDate',
                            'Weekly',
                            'Yearly',
                          ])
                          .meta({
                            description: 'How often is credit interest calculated for the account.',
                          })
                          .exactOptional(),
                        ApplicationFrequency: z
                          .enum([
                            'Daily',
                            'HalfYearly',
                            'Monthly',
                            'Other',
                            'Quarterly',
                            'PerStatementDate',
                            'Weekly',
                            'Yearly',
                          ])
                          .meta({
                            description:
                              "How often is interest applied to the BCA for this tier/band i.e. how often the financial institution pays accumulated interest to the customer's BCA.",
                          }),
                        DepositInterestAppliedCoverage: z
                          .enum(['Banded', 'Tiered', 'Whole'])
                          .meta({ description: 'Amount on which Interest applied.' })
                          .exactOptional(),
                        FixedVariableInterestRateType: z
                          .enum(['Fixed', 'Variable'])
                          .meta({ description: 'Type of interest rate, Fixed or Variable' }),
                        AER: z
                          .string()
                          .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                          .meta({
                            description:
                              'The annual equivalent rate (AER) is interest that is calculated under the assumption that any interest paid is combined with the original balance and the next interest payment will be based on the slightly higher account balance. Overall, this means that interest can be compounded several times in a year depending on the number of times that interest payments are made. \nRead more: Annual Equivalent Rate (AER) http://www.investopedia.com/terms/a/aer.asp#ixzz4gfR7IO1A',
                          }),
                        BankInterestRateType: z
                          .enum(['Gross', 'Other'])
                          .meta({
                            description:
                              'Interest rate types, other than AER, which financial institutions may use to describe the annual interest rate payable to the BCA.',
                          })
                          .exactOptional(),
                        BankInterestRate: z
                          .string()
                          .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                          .meta({ description: 'Bank Interest for the BCA product' })
                          .exactOptional(),
                        Notes: z
                          .array(
                            z
                              .string()
                              .min(1)
                              .max(2000)
                              .meta({ description: 'maxLength 2000 text' }),
                          )
                          .meta({
                            description:
                              'Optional additional notes to supplement the Tier Band details',
                          })
                          .exactOptional(),
                        OtherBankInterestType: z
                          .strictObject({
                            Code: z
                              .string()
                              .regex(/^\w{0,4}$/)
                              .min(0)
                              .max(4)
                              .meta({
                                description:
                                  'The four letter Mnemonic used within an XML file to identify a code',
                              })
                              .exactOptional(),
                            Name: z
                              .string()
                              .min(1)
                              .max(70)
                              .meta({ description: 'Long name associated with the code' }),
                            Description: z
                              .string()
                              .min(1)
                              .max(350)
                              .meta({
                                description: 'Description to describe the purpose of the code',
                              }),
                          })
                          .meta({
                            description:
                              'Other interest rate types which are not available in the standard code list',
                          })
                          .exactOptional(),
                        OtherApplicationFrequency: z
                          .strictObject({
                            Code: z
                              .string()
                              .regex(/^\w{0,4}$/)
                              .min(0)
                              .max(4)
                              .meta({
                                description:
                                  'The four letter Mnemonic used within an XML file to identify a code',
                              })
                              .exactOptional(),
                            Name: z
                              .string()
                              .min(1)
                              .max(70)
                              .meta({ description: 'Long name associated with the code' }),
                            Description: z
                              .string()
                              .min(1)
                              .max(350)
                              .meta({
                                description: 'Description to describe the purpose of the code',
                              }),
                          })
                          .meta({
                            description:
                              'Other application frequencies that are not available in the standard code list',
                          })
                          .exactOptional(),
                        OtherCalculationFrequency: z
                          .strictObject({
                            Code: z
                              .string()
                              .regex(/^\w{0,4}$/)
                              .min(0)
                              .max(4)
                              .meta({
                                description:
                                  'The four letter Mnemonic used within an XML file to identify a code',
                              })
                              .exactOptional(),
                            Name: z
                              .string()
                              .min(1)
                              .max(70)
                              .meta({ description: 'Long name associated with the code' }),
                            Description: z
                              .string()
                              .min(1)
                              .max(350)
                              .meta({
                                description: 'Description to describe the purpose of the code',
                              }),
                          })
                          .meta({
                            description:
                              'Other calculation frequency which is not available in the standard code set.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Tier Band Details' }),
                  )
                  .min(1)
                  .meta({ description: 'Tier Band Details' }),
              })
              .meta({
                description:
                  'The group of tiers or bands for which credit interest can be applied.',
              }),
          )
          .min(1)
          .meta({
            description: 'The group of tiers or bands for which credit interest can be applied.',
          }),
      })
      .meta({
        description: 'Details about the interest that may be payable to the BCA account holders',
      })
      .exactOptional(),
    Overdraft: z
      .strictObject({
        Notes: z
          .array(z.string().min(1).max(2000).meta({ description: 'maxLength 2000 text' }))
          .meta({ description: 'Associated Notes about the overdraft rates' })
          .exactOptional(),
        OverdraftTierBandSet: z
          .array(
            z
              .object({
                TierBandMethod: z
                  .enum(['Banded', 'Tiered', 'Whole'])
                  .meta({
                    description:
                      "The methodology of how overdraft is charged. It can be:\n'Whole'  Where the same charge/rate is applied to the entirety of the overdraft balance (where charges are applicable). \n'Tiered' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount tiers defined by the lending financial organisation\n'Banded' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount bands defined by a government organisation.",
                  }),
                OverdraftType: z
                  .enum(['Committed', 'OnDemand'])
                  .meta({
                    description:
                      "An overdraft can either be 'committed' which means that the facility cannot be withdrawn without reasonable notification before it's agreed end date, or 'on demand' which means that the financial institution can demand repayment at any point in time.",
                  })
                  .exactOptional(),
                Identification: z
                  .string()
                  .min(1)
                  .max(35)
                  .meta({
                    description:
                      'Unique and unambiguous identification of a  Tier Band for a overdraft product.',
                  })
                  .exactOptional(),
                AuthorisedIndicator: z
                  .boolean()
                  .meta({
                    description: 'Indicates if the Overdraft is authorised (Y) or unauthorised (N)',
                  })
                  .exactOptional(),
                BufferAmount: z
                  .string()
                  .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                  .meta({
                    description:
                      'When a customer exceeds their credit limit, a financial institution will not charge the customer unauthorised overdraft charges if they do not exceed by more than the buffer amount. Note: Authorised overdraft charges may still apply.',
                  })
                  .exactOptional(),
                Notes: z
                  .array(z.string().min(1).max(2000).meta({ description: 'maxLength 2000 text' }))
                  .meta({
                    description:
                      'Optional additional notes to supplement the overdraft Tier Band Set details',
                  })
                  .exactOptional(),
                OverdraftTierBand: z
                  .array(
                    z
                      .object({
                        Identification: z
                          .string()
                          .min(1)
                          .max(35)
                          .meta({
                            description:
                              'Unique and unambiguous identification of a  Tier Band for a overdraft.',
                          })
                          .exactOptional(),
                        TierValueMin: z
                          .string()
                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                          .meta({ description: 'Minimum value of Overdraft Tier/Band' }),
                        TierValueMax: z
                          .string()
                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                          .meta({ description: 'Maximum value of Overdraft Tier/Band' })
                          .exactOptional(),
                        EAR: z
                          .string()
                          .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                          .meta({
                            description:
                              'EAR means Effective Annual Rate and/or Equivalent Annual Rate (frequently\nused interchangeably), being the actual annual interest rate of an Overdraft.',
                          })
                          .exactOptional(),
                        RepresentativeAPR: z
                          .string()
                          .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                          .meta({
                            description:
                              'An annual percentage rate (APR) is the annual rate charged for borrowing or earned through an investment. APR is expressed as a percentage that represents the actual yearly cost of funds over the term of a loan. This includes any fees or additional costs associated with the transaction but does not take compounding into account.',
                          })
                          .exactOptional(),
                        AgreementLengthMin: z
                          .float32()
                          .meta({
                            description:
                              'Specifies the minimum length of a band for a fixed overdraft agreement',
                          })
                          .exactOptional(),
                        AgreementLengthMax: z
                          .float32()
                          .meta({
                            description:
                              'Specifies the maximum length of a band for a fixed overdraft agreement',
                          })
                          .exactOptional(),
                        AgreementPeriod: z
                          .enum(['Day', 'Half Year', 'Month', 'Quarter', 'Week', 'Year'])
                          .meta({
                            description:
                              'Specifies the period of a fixed length overdraft agreement',
                          })
                          .exactOptional(),
                        OverdraftInterestChargingCoverage: z
                          .enum(['Banded', 'Tiered', 'Whole'])
                          .meta({
                            description:
                              'Refers to which interest rate is applied when interests are tiered. For example, if an overdraft balance is £2k and the interest tiers are:- 0-£500 0.1%, 500-1000 0.2%, 1000-10000 0.5%, then the applicable interest rate could either be 0.5% of the entire balance (since the account balance sits in the top interest tier) or (0.1%*500)+(0.2%*500)+(0.5%*1000). In the 1st situation, we say the interest is applied to the ‘Whole’ of the account balance,  and in the 2nd that it is ‘Tiered’.',
                          })
                          .exactOptional(),
                        BankGuaranteedIndicator: z
                          .boolean()
                          .meta({
                            description:
                              'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                          })
                          .exactOptional(),
                        Notes: z
                          .array(
                            z
                              .string()
                              .min(1)
                              .max(2000)
                              .meta({ description: 'maxLength 2000 text' }),
                          )
                          .meta({
                            description:
                              'Optional additional notes to supplement the Tier/band details',
                          })
                          .exactOptional(),
                        OverdraftFeesCharges: z
                          .array(
                            z
                              .object({
                                OverdraftFeeChargeCap: z
                                  .array(
                                    z
                                      .object({
                                        FeeType: z
                                          .array(
                                            z
                                              .enum([
                                                'ArrangedOverdraft',
                                                'AnnualReview',
                                                'EmergencyBorrowing',
                                                'BorrowingItem',
                                                'OverdraftRenewal',
                                                'OverdraftSetup',
                                                'Surcharge',
                                                'TempOverdraft',
                                                'UnauthorisedBorrowing',
                                                'UnauthorisedPaidTrans',
                                                'Other',
                                                'UnauthorisedUnpaidTrans',
                                              ])
                                              .meta({ description: 'Overdraft fee type' }),
                                          )
                                          .min(1)
                                          .meta({
                                            description: 'Fee/charge type which is being capped',
                                          }),
                                        MinMaxType: z
                                          .enum(['Minimum', 'Maximum'])
                                          .meta({ description: 'Min Max type' }),
                                        FeeCapOccurrence: z
                                          .float32()
                                          .meta({
                                            description:
                                              'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                                          })
                                          .exactOptional(),
                                        FeeCapAmount: z
                                          .string()
                                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                                          .meta({
                                            description: 'Cap amount charged for a fee/charge',
                                          })
                                          .exactOptional(),
                                        CappingPeriod: z
                                          .enum([
                                            'Day',
                                            'Half Year',
                                            'Month',
                                            'Quarter',
                                            'Week',
                                            'Year',
                                          ])
                                          .meta({
                                            description:
                                              'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                          })
                                          .exactOptional(),
                                        Notes: z
                                          .array(
                                            z
                                              .string()
                                              .min(1)
                                              .max(2000)
                                              .meta({ description: 'maxLength 2000 text' }),
                                          )
                                          .meta({
                                            description:
                                              'Notes related to Overdraft fee charge cap',
                                          })
                                          .exactOptional(),
                                        OtherFeeType: z
                                          .array(
                                            z
                                              .object({
                                                Code: z
                                                  .string()
                                                  .regex(/^\w{0,4}$/)
                                                  .min(0)
                                                  .max(4)
                                                  .meta({
                                                    description:
                                                      'The four letter Mnemonic used within an XML file to identify a code',
                                                  })
                                                  .exactOptional(),
                                                Name: z
                                                  .string()
                                                  .min(1)
                                                  .max(70)
                                                  .meta({
                                                    description:
                                                      'Long name associated with the code',
                                                  }),
                                                Description: z
                                                  .string()
                                                  .min(1)
                                                  .max(350)
                                                  .meta({
                                                    description:
                                                      'Description to describe the purpose of the code',
                                                  }),
                                              })
                                              .meta({
                                                description:
                                                  'Other fee type code which is not available in the standard code set',
                                              }),
                                          )
                                          .meta({
                                            description:
                                              'Other fee type code which is not available in the standard code set',
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description:
                                          'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                      }),
                                  )
                                  .meta({
                                    description:
                                      'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                  })
                                  .exactOptional(),
                                OverdraftFeeChargeDetail: z
                                  .array(
                                    z
                                      .object({
                                        FeeType: z
                                          .enum([
                                            'ArrangedOverdraft',
                                            'AnnualReview',
                                            'EmergencyBorrowing',
                                            'BorrowingItem',
                                            'OverdraftRenewal',
                                            'OverdraftSetup',
                                            'Surcharge',
                                            'TempOverdraft',
                                            'UnauthorisedBorrowing',
                                            'UnauthorisedPaidTrans',
                                            'Other',
                                            'UnauthorisedUnpaidTrans',
                                          ])
                                          .meta({ description: 'Overdraft fee type' }),
                                        NegotiableIndicator: z
                                          .boolean()
                                          .meta({
                                            description:
                                              'Indicates whether fee and charges are negotiable',
                                          })
                                          .exactOptional(),
                                        OverdraftControlIndicator: z
                                          .boolean()
                                          .meta({
                                            description:
                                              "Indicates if the fee/charge is already covered by an 'Overdraft Control' fee or not.",
                                          })
                                          .exactOptional(),
                                        IncrementalBorrowingAmount: z
                                          .string()
                                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                                          .meta({
                                            description:
                                              'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
                                          })
                                          .exactOptional(),
                                        FeeAmount: z
                                          .string()
                                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                                          .meta({
                                            description:
                                              'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
                                          })
                                          .exactOptional(),
                                        FeeRate: z
                                          .string()
                                          .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                                          .meta({
                                            description:
                                              'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                          })
                                          .exactOptional(),
                                        FeeRateType: z
                                          .enum(['Gross', 'Other'])
                                          .meta({
                                            description:
                                              'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                          })
                                          .exactOptional(),
                                        ApplicationFrequency: z
                                          .enum([
                                            'OnClosing',
                                            'OnOpening',
                                            'ChargingPeriod',
                                            'Daily',
                                            'PerItem',
                                            'Monthly',
                                            'OnAnniversary',
                                            'Other',
                                            'PerHundredPounds',
                                            'PerHour',
                                            'PerOccurrence',
                                            'PerSheet',
                                            'PerTransaction',
                                            'PerTransactionAmount',
                                            'PerTransactionPercentage',
                                            'Quarterly',
                                            'SixMonthly',
                                            'StatementMonthly',
                                            'Weekly',
                                            'Yearly',
                                          ])
                                          .meta({
                                            description:
                                              'Frequency at which the overdraft charge is applied to the account',
                                          }),
                                        CalculationFrequency: z
                                          .enum([
                                            'OnClosing',
                                            'OnOpening',
                                            'ChargingPeriod',
                                            'Daily',
                                            'PerItem',
                                            'Monthly',
                                            'OnAnniversary',
                                            'Other',
                                            'PerHundredPounds',
                                            'PerHour',
                                            'PerOccurrence',
                                            'PerSheet',
                                            'PerTransaction',
                                            'PerTransactionAmount',
                                            'PerTransactionPercentage',
                                            'Quarterly',
                                            'SixMonthly',
                                            'StatementMonthly',
                                            'Weekly',
                                            'Yearly',
                                          ])
                                          .meta({
                                            description:
                                              'How often is the overdraft fee/charge calculated for the account.',
                                          })
                                          .exactOptional(),
                                        Notes: z
                                          .array(
                                            z
                                              .string()
                                              .min(1)
                                              .max(2000)
                                              .meta({ description: 'maxLength 2000 text' }),
                                          )
                                          .meta({
                                            description:
                                              'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                          })
                                          .exactOptional(),
                                        OverdraftFeeChargeCap: z
                                          .array(
                                            z
                                              .object({
                                                FeeType: z
                                                  .array(
                                                    z
                                                      .enum([
                                                        'ArrangedOverdraft',
                                                        'AnnualReview',
                                                        'EmergencyBorrowing',
                                                        'BorrowingItem',
                                                        'OverdraftRenewal',
                                                        'OverdraftSetup',
                                                        'Surcharge',
                                                        'TempOverdraft',
                                                        'UnauthorisedBorrowing',
                                                        'UnauthorisedPaidTrans',
                                                        'Other',
                                                        'UnauthorisedUnpaidTrans',
                                                      ])
                                                      .meta({ description: 'Overdraft fee type' }),
                                                  )
                                                  .min(1)
                                                  .meta({
                                                    description:
                                                      'Fee/charge type which is being capped',
                                                  }),
                                                MinMaxType: z
                                                  .enum(['Minimum', 'Maximum'])
                                                  .meta({ description: 'Min Max type' }),
                                                FeeCapOccurrence: z
                                                  .float32()
                                                  .meta({
                                                    description:
                                                      'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                                                  })
                                                  .exactOptional(),
                                                FeeCapAmount: z
                                                  .string()
                                                  .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                                                  .meta({
                                                    description:
                                                      'Cap amount charged for a fee/charge',
                                                  })
                                                  .exactOptional(),
                                                CappingPeriod: z
                                                  .enum([
                                                    'Day',
                                                    'Half Year',
                                                    'Month',
                                                    'Quarter',
                                                    'Week',
                                                    'Year',
                                                  ])
                                                  .meta({
                                                    description:
                                                      'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                                  })
                                                  .exactOptional(),
                                                Notes: z
                                                  .array(
                                                    z
                                                      .string()
                                                      .min(1)
                                                      .max(2000)
                                                      .meta({ description: 'maxLength 2000 text' }),
                                                  )
                                                  .meta({
                                                    description:
                                                      'Notes related to Overdraft fee charge cap',
                                                  })
                                                  .exactOptional(),
                                                OtherFeeType: z
                                                  .array(
                                                    z
                                                      .object({
                                                        Code: z
                                                          .string()
                                                          .regex(/^\w{0,4}$/)
                                                          .min(0)
                                                          .max(4)
                                                          .meta({
                                                            description:
                                                              'The four letter Mnemonic used within an XML file to identify a code',
                                                          })
                                                          .exactOptional(),
                                                        Name: z
                                                          .string()
                                                          .min(1)
                                                          .max(70)
                                                          .meta({
                                                            description:
                                                              'Long name associated with the code',
                                                          }),
                                                        Description: z
                                                          .string()
                                                          .min(1)
                                                          .max(350)
                                                          .meta({
                                                            description:
                                                              'Description to describe the purpose of the code',
                                                          }),
                                                      })
                                                      .meta({
                                                        description:
                                                          'Other fee type code which is not available in the standard code set',
                                                      }),
                                                  )
                                                  .meta({
                                                    description:
                                                      'Other fee type code which is not available in the standard code set',
                                                  })
                                                  .exactOptional(),
                                              })
                                              .meta({
                                                description:
                                                  'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                              }),
                                          )
                                          .meta({
                                            description:
                                              'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                          })
                                          .exactOptional(),
                                        OtherFeeType: z
                                          .strictObject({
                                            Code: z
                                              .string()
                                              .regex(/^\w{0,4}$/)
                                              .min(0)
                                              .max(4)
                                              .meta({
                                                description:
                                                  'The four letter Mnemonic used within an XML file to identify a code',
                                              })
                                              .exactOptional(),
                                            Name: z
                                              .string()
                                              .min(1)
                                              .max(70)
                                              .meta({
                                                description: 'Long name associated with the code',
                                              }),
                                            Description: z
                                              .string()
                                              .min(1)
                                              .max(350)
                                              .meta({
                                                description:
                                                  'Description to describe the purpose of the code',
                                              }),
                                          })
                                          .meta({
                                            description:
                                              'Other Fee type which is not available in the standard code set',
                                          })
                                          .exactOptional(),
                                        OtherFeeRateType: z
                                          .strictObject({
                                            Code: z
                                              .string()
                                              .regex(/^\w{0,4}$/)
                                              .min(0)
                                              .max(4)
                                              .meta({
                                                description:
                                                  'The four letter Mnemonic used within an XML file to identify a code',
                                              })
                                              .exactOptional(),
                                            Name: z
                                              .string()
                                              .min(1)
                                              .max(70)
                                              .meta({
                                                description: 'Long name associated with the code',
                                              }),
                                            Description: z
                                              .string()
                                              .min(1)
                                              .max(350)
                                              .meta({
                                                description:
                                                  'Description to describe the purpose of the code',
                                              }),
                                          })
                                          .meta({
                                            description:
                                              'Other fee rate type code which is not available in the standard code set',
                                          })
                                          .exactOptional(),
                                        OtherApplicationFrequency: z
                                          .strictObject({
                                            Code: z
                                              .string()
                                              .regex(/^\w{0,4}$/)
                                              .min(0)
                                              .max(4)
                                              .meta({
                                                description:
                                                  'The four letter Mnemonic used within an XML file to identify a code',
                                              })
                                              .exactOptional(),
                                            Name: z
                                              .string()
                                              .min(1)
                                              .max(70)
                                              .meta({
                                                description: 'Long name associated with the code',
                                              }),
                                            Description: z
                                              .string()
                                              .min(1)
                                              .max(350)
                                              .meta({
                                                description:
                                                  'Description to describe the purpose of the code',
                                              }),
                                          })
                                          .meta({
                                            description:
                                              'Other application frequencies that are not available in the standard code list',
                                          })
                                          .exactOptional(),
                                        OtherCalculationFrequency: z
                                          .strictObject({
                                            Code: z
                                              .string()
                                              .regex(/^\w{0,4}$/)
                                              .min(0)
                                              .max(4)
                                              .meta({
                                                description:
                                                  'The four letter Mnemonic used within an XML file to identify a code',
                                              })
                                              .exactOptional(),
                                            Name: z
                                              .string()
                                              .min(1)
                                              .max(70)
                                              .meta({
                                                description: 'Long name associated with the code',
                                              }),
                                            Description: z
                                              .string()
                                              .min(1)
                                              .max(350)
                                              .meta({
                                                description:
                                                  'Description to describe the purpose of the code',
                                              }),
                                          })
                                          .meta({
                                            description:
                                              'Other calculation frequency which is not available in the standard code set.',
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({ description: 'Details about the fees/charges' }),
                                  )
                                  .min(1)
                                  .meta({ description: 'Details about the fees/charges' }),
                              })
                              .meta({ description: 'Overdraft fees and charges' }),
                          )
                          .meta({ description: 'Overdraft fees and charges' })
                          .exactOptional(),
                      })
                      .meta({
                        description: 'Provides overdraft details for a specific tier or band',
                      }),
                  )
                  .min(1)
                  .meta({ description: 'Provides overdraft details for a specific tier or band' }),
                OverdraftFeesCharges: z
                  .array(
                    z
                      .object({
                        OverdraftFeeChargeCap: z
                          .array(
                            z
                              .object({
                                FeeType: z
                                  .array(
                                    z
                                      .enum([
                                        'ArrangedOverdraft',
                                        'AnnualReview',
                                        'EmergencyBorrowing',
                                        'BorrowingItem',
                                        'OverdraftRenewal',
                                        'OverdraftSetup',
                                        'Surcharge',
                                        'TempOverdraft',
                                        'UnauthorisedBorrowing',
                                        'UnauthorisedPaidTrans',
                                        'Other',
                                        'UnauthorisedUnpaidTrans',
                                      ])
                                      .meta({ description: 'Overdraft fee type' }),
                                  )
                                  .min(1)
                                  .meta({ description: 'Fee/charge type which is being capped' }),
                                MinMaxType: z
                                  .enum(['Minimum', 'Maximum'])
                                  .meta({ description: 'Min Max type' }),
                                FeeCapOccurrence: z
                                  .float32()
                                  .meta({
                                    description:
                                      'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                                  })
                                  .exactOptional(),
                                FeeCapAmount: z
                                  .string()
                                  .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                                  .meta({ description: 'Cap amount charged for a fee/charge' })
                                  .exactOptional(),
                                CappingPeriod: z
                                  .enum(['Day', 'Half Year', 'Month', 'Quarter', 'Week', 'Year'])
                                  .meta({
                                    description:
                                      'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                  })
                                  .exactOptional(),
                                Notes: z
                                  .array(
                                    z
                                      .string()
                                      .min(1)
                                      .max(2000)
                                      .meta({ description: 'maxLength 2000 text' }),
                                  )
                                  .meta({
                                    description: 'Notes related to Overdraft fee charge cap',
                                  })
                                  .exactOptional(),
                                OtherFeeType: z
                                  .array(
                                    z
                                      .object({
                                        Code: z
                                          .string()
                                          .regex(/^\w{0,4}$/)
                                          .min(0)
                                          .max(4)
                                          .meta({
                                            description:
                                              'The four letter Mnemonic used within an XML file to identify a code',
                                          })
                                          .exactOptional(),
                                        Name: z
                                          .string()
                                          .min(1)
                                          .max(70)
                                          .meta({
                                            description: 'Long name associated with the code',
                                          }),
                                        Description: z
                                          .string()
                                          .min(1)
                                          .max(350)
                                          .meta({
                                            description:
                                              'Description to describe the purpose of the code',
                                          }),
                                      })
                                      .meta({
                                        description:
                                          'Other fee type code which is not available in the standard code set',
                                      }),
                                  )
                                  .meta({
                                    description:
                                      'Other fee type code which is not available in the standard code set',
                                  })
                                  .exactOptional(),
                              })
                              .meta({
                                description:
                                  'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                              }),
                          )
                          .meta({
                            description:
                              'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                          })
                          .exactOptional(),
                        OverdraftFeeChargeDetail: z
                          .array(
                            z
                              .object({
                                FeeType: z
                                  .enum([
                                    'ArrangedOverdraft',
                                    'AnnualReview',
                                    'EmergencyBorrowing',
                                    'BorrowingItem',
                                    'OverdraftRenewal',
                                    'OverdraftSetup',
                                    'Surcharge',
                                    'TempOverdraft',
                                    'UnauthorisedBorrowing',
                                    'UnauthorisedPaidTrans',
                                    'Other',
                                    'UnauthorisedUnpaidTrans',
                                  ])
                                  .meta({ description: 'Overdraft fee type' }),
                                NegotiableIndicator: z
                                  .boolean()
                                  .meta({
                                    description: 'Indicates whether fee and charges are negotiable',
                                  })
                                  .exactOptional(),
                                OverdraftControlIndicator: z
                                  .boolean()
                                  .meta({
                                    description:
                                      "Indicates if the fee/charge is already covered by an 'Overdraft Control' fee or not.",
                                  })
                                  .exactOptional(),
                                IncrementalBorrowingAmount: z
                                  .string()
                                  .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                                  .meta({
                                    description:
                                      'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
                                  })
                                  .exactOptional(),
                                FeeAmount: z
                                  .string()
                                  .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                                  .meta({
                                    description:
                                      'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
                                  })
                                  .exactOptional(),
                                FeeRate: z
                                  .string()
                                  .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                                  .meta({
                                    description:
                                      'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                  })
                                  .exactOptional(),
                                FeeRateType: z
                                  .enum(['Gross', 'Other'])
                                  .meta({
                                    description:
                                      'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                  })
                                  .exactOptional(),
                                ApplicationFrequency: z
                                  .enum([
                                    'OnClosing',
                                    'OnOpening',
                                    'ChargingPeriod',
                                    'Daily',
                                    'PerItem',
                                    'Monthly',
                                    'OnAnniversary',
                                    'Other',
                                    'PerHundredPounds',
                                    'PerHour',
                                    'PerOccurrence',
                                    'PerSheet',
                                    'PerTransaction',
                                    'PerTransactionAmount',
                                    'PerTransactionPercentage',
                                    'Quarterly',
                                    'SixMonthly',
                                    'StatementMonthly',
                                    'Weekly',
                                    'Yearly',
                                  ])
                                  .meta({
                                    description:
                                      'Frequency at which the overdraft charge is applied to the account',
                                  }),
                                CalculationFrequency: z
                                  .enum([
                                    'OnClosing',
                                    'OnOpening',
                                    'ChargingPeriod',
                                    'Daily',
                                    'PerItem',
                                    'Monthly',
                                    'OnAnniversary',
                                    'Other',
                                    'PerHundredPounds',
                                    'PerHour',
                                    'PerOccurrence',
                                    'PerSheet',
                                    'PerTransaction',
                                    'PerTransactionAmount',
                                    'PerTransactionPercentage',
                                    'Quarterly',
                                    'SixMonthly',
                                    'StatementMonthly',
                                    'Weekly',
                                    'Yearly',
                                  ])
                                  .meta({
                                    description:
                                      'How often is the overdraft fee/charge calculated for the account.',
                                  })
                                  .exactOptional(),
                                Notes: z
                                  .array(
                                    z
                                      .string()
                                      .min(1)
                                      .max(2000)
                                      .meta({ description: 'maxLength 2000 text' }),
                                  )
                                  .meta({
                                    description:
                                      'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                  })
                                  .exactOptional(),
                                OverdraftFeeChargeCap: z
                                  .array(
                                    z
                                      .object({
                                        FeeType: z
                                          .array(
                                            z
                                              .enum([
                                                'ArrangedOverdraft',
                                                'AnnualReview',
                                                'EmergencyBorrowing',
                                                'BorrowingItem',
                                                'OverdraftRenewal',
                                                'OverdraftSetup',
                                                'Surcharge',
                                                'TempOverdraft',
                                                'UnauthorisedBorrowing',
                                                'UnauthorisedPaidTrans',
                                                'Other',
                                                'UnauthorisedUnpaidTrans',
                                              ])
                                              .meta({ description: 'Overdraft fee type' }),
                                          )
                                          .min(1)
                                          .meta({
                                            description: 'Fee/charge type which is being capped',
                                          }),
                                        MinMaxType: z
                                          .enum(['Minimum', 'Maximum'])
                                          .meta({ description: 'Min Max type' }),
                                        FeeCapOccurrence: z
                                          .float32()
                                          .meta({
                                            description:
                                              'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                                          })
                                          .exactOptional(),
                                        FeeCapAmount: z
                                          .string()
                                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                                          .meta({
                                            description: 'Cap amount charged for a fee/charge',
                                          })
                                          .exactOptional(),
                                        CappingPeriod: z
                                          .enum([
                                            'Day',
                                            'Half Year',
                                            'Month',
                                            'Quarter',
                                            'Week',
                                            'Year',
                                          ])
                                          .meta({
                                            description:
                                              'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                          })
                                          .exactOptional(),
                                        Notes: z
                                          .array(
                                            z
                                              .string()
                                              .min(1)
                                              .max(2000)
                                              .meta({ description: 'maxLength 2000 text' }),
                                          )
                                          .meta({
                                            description:
                                              'Notes related to Overdraft fee charge cap',
                                          })
                                          .exactOptional(),
                                        OtherFeeType: z
                                          .array(
                                            z
                                              .object({
                                                Code: z
                                                  .string()
                                                  .regex(/^\w{0,4}$/)
                                                  .min(0)
                                                  .max(4)
                                                  .meta({
                                                    description:
                                                      'The four letter Mnemonic used within an XML file to identify a code',
                                                  })
                                                  .exactOptional(),
                                                Name: z
                                                  .string()
                                                  .min(1)
                                                  .max(70)
                                                  .meta({
                                                    description:
                                                      'Long name associated with the code',
                                                  }),
                                                Description: z
                                                  .string()
                                                  .min(1)
                                                  .max(350)
                                                  .meta({
                                                    description:
                                                      'Description to describe the purpose of the code',
                                                  }),
                                              })
                                              .meta({
                                                description:
                                                  'Other fee type code which is not available in the standard code set',
                                              }),
                                          )
                                          .meta({
                                            description:
                                              'Other fee type code which is not available in the standard code set',
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description:
                                          'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                      }),
                                  )
                                  .meta({
                                    description:
                                      'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                  })
                                  .exactOptional(),
                                OtherFeeType: z
                                  .strictObject({
                                    Code: z
                                      .string()
                                      .regex(/^\w{0,4}$/)
                                      .min(0)
                                      .max(4)
                                      .meta({
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      })
                                      .exactOptional(),
                                    Name: z
                                      .string()
                                      .min(1)
                                      .max(70)
                                      .meta({ description: 'Long name associated with the code' }),
                                    Description: z
                                      .string()
                                      .min(1)
                                      .max(350)
                                      .meta({
                                        description:
                                          'Description to describe the purpose of the code',
                                      }),
                                  })
                                  .meta({
                                    description:
                                      'Other Fee type which is not available in the standard code set',
                                  })
                                  .exactOptional(),
                                OtherFeeRateType: z
                                  .strictObject({
                                    Code: z
                                      .string()
                                      .regex(/^\w{0,4}$/)
                                      .min(0)
                                      .max(4)
                                      .meta({
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      })
                                      .exactOptional(),
                                    Name: z
                                      .string()
                                      .min(1)
                                      .max(70)
                                      .meta({ description: 'Long name associated with the code' }),
                                    Description: z
                                      .string()
                                      .min(1)
                                      .max(350)
                                      .meta({
                                        description:
                                          'Description to describe the purpose of the code',
                                      }),
                                  })
                                  .meta({
                                    description:
                                      'Other fee rate type code which is not available in the standard code set',
                                  })
                                  .exactOptional(),
                                OtherApplicationFrequency: z
                                  .strictObject({
                                    Code: z
                                      .string()
                                      .regex(/^\w{0,4}$/)
                                      .min(0)
                                      .max(4)
                                      .meta({
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      })
                                      .exactOptional(),
                                    Name: z
                                      .string()
                                      .min(1)
                                      .max(70)
                                      .meta({ description: 'Long name associated with the code' }),
                                    Description: z
                                      .string()
                                      .min(1)
                                      .max(350)
                                      .meta({
                                        description:
                                          'Description to describe the purpose of the code',
                                      }),
                                  })
                                  .meta({
                                    description:
                                      'Other application frequencies that are not available in the standard code list',
                                  })
                                  .exactOptional(),
                                OtherCalculationFrequency: z
                                  .strictObject({
                                    Code: z
                                      .string()
                                      .regex(/^\w{0,4}$/)
                                      .min(0)
                                      .max(4)
                                      .meta({
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      })
                                      .exactOptional(),
                                    Name: z
                                      .string()
                                      .min(1)
                                      .max(70)
                                      .meta({ description: 'Long name associated with the code' }),
                                    Description: z
                                      .string()
                                      .min(1)
                                      .max(350)
                                      .meta({
                                        description:
                                          'Description to describe the purpose of the code',
                                      }),
                                  })
                                  .meta({
                                    description:
                                      'Other calculation frequency which is not available in the standard code set.',
                                  })
                                  .exactOptional(),
                              })
                              .meta({ description: 'Details about the fees/charges' }),
                          )
                          .min(1)
                          .meta({ description: 'Details about the fees/charges' }),
                      })
                      .meta({ description: 'Overdraft fees and charges details' }),
                  )
                  .meta({ description: 'Overdraft fees and charges details' })
                  .exactOptional(),
              })
              .meta({ description: 'Tier band set details' }),
          )
          .min(1)
          .meta({ description: 'Tier band set details' }),
      })
      .meta({ description: 'Borrowing details' })
      .exactOptional(),
    OtherFeesCharges: z
      .array(
        z
          .object({
            TariffType: z
              .enum(['Electronic', 'Mixed', 'Other'])
              .meta({ description: 'TariffType which defines the fee and charges.' })
              .exactOptional(),
            TariffName: z
              .string()
              .min(1)
              .max(350)
              .meta({ description: 'Name of the tariff' })
              .exactOptional(),
            OtherTariffType: z
              .strictObject({
                Code: z
                  .string()
                  .regex(/^\w{0,4}$/)
                  .min(0)
                  .max(4)
                  .meta({
                    description:
                      'The four letter Mnemonic used within an XML file to identify a code',
                  })
                  .exactOptional(),
                Name: z
                  .string()
                  .min(1)
                  .max(70)
                  .meta({ description: 'Long name associated with the code' }),
                Description: z
                  .string()
                  .min(1)
                  .max(350)
                  .meta({ description: 'Description to describe the purpose of the code' }),
              })
              .meta({ description: 'Other tariff type which is not in the standard list.' })
              .exactOptional(),
            FeeChargeDetail: z
              .array(
                z
                  .object({
                    FeeCategory: z
                      .enum(['Other', 'Servicing'])
                      .meta({
                        description: 'Categorisation of fees and charges into standard categories.',
                      }),
                    FeeType: z
                      .enum([
                        'Other',
                        'ServiceCAccountFee',
                        'ServiceCAccountFeeMonthly',
                        'ServiceCAccountFeeQuarterly',
                        'ServiceCFixedTariff',
                        'ServiceCBusiDepAccBreakage',
                        'ServiceCMinimumMonthlyFee',
                        'ServiceCOther',
                      ])
                      .meta({ description: 'Fee/Charge Type' }),
                    NegotiableIndicator: z
                      .boolean()
                      .meta({
                        description:
                          'Fee/charge which is usually negotiable rather than a fixed amount',
                      })
                      .exactOptional(),
                    FeeAmount: z
                      .string()
                      .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                      .meta({
                        description:
                          'Fee Amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                      })
                      .exactOptional(),
                    FeeRate: z
                      .string()
                      .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                      .meta({
                        description:
                          'Rate charged for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
                      })
                      .exactOptional(),
                    FeeRateType: z
                      .enum(['Gross', 'Other'])
                      .meta({
                        description:
                          'Rate type for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
                      })
                      .exactOptional(),
                    ApplicationFrequency: z
                      .enum([
                        'OnClosing',
                        'OnOpening',
                        'ChargingPeriod',
                        'Daily',
                        'PerItem',
                        'Monthly',
                        'OnAnniversary',
                        'Other',
                        'PerHundredPounds',
                        'PerHour',
                        'PerOccurrence',
                        'PerSheet',
                        'PerTransaction',
                        'PerTransactionAmount',
                        'PerTransactionPercentage',
                        'Quarterly',
                        'SixMonthly',
                        'StatementMonthly',
                        'Weekly',
                        'Yearly',
                      ])
                      .meta({
                        description: 'How frequently the fee/charge is applied to the account',
                      }),
                    CalculationFrequency: z
                      .enum([
                        'OnClosing',
                        'OnOpening',
                        'ChargingPeriod',
                        'Daily',
                        'PerItem',
                        'Monthly',
                        'OnAnniversary',
                        'Other',
                        'PerHundredPounds',
                        'PerHour',
                        'PerOccurrence',
                        'PerSheet',
                        'PerTransaction',
                        'PerTransactionAmount',
                        'PerTransactionPercentage',
                        'Quarterly',
                        'SixMonthly',
                        'StatementMonthly',
                        'Weekly',
                        'Yearly',
                      ])
                      .meta({ description: 'How frequently the fee/charge is calculated' })
                      .exactOptional(),
                    Notes: z
                      .array(
                        z.string().min(1).max(2000).meta({ description: 'maxLength 2000 text' }),
                      )
                      .meta({
                        description:
                          'Optional additional notes to supplement the fee/charge details.',
                      })
                      .exactOptional(),
                    FeeChargeCap: z
                      .array(
                        z
                          .object({
                            FeeType: z
                              .array(
                                z
                                  .enum([
                                    'Other',
                                    'ServiceCAccountFee',
                                    'ServiceCAccountFeeMonthly',
                                    'ServiceCAccountFeeQuarterly',
                                    'ServiceCFixedTariff',
                                    'ServiceCBusiDepAccBreakage',
                                    'ServiceCMinimumMonthlyFee',
                                    'ServiceCOther',
                                  ])
                                  .meta({ description: 'Fee/charge type which is being capped' }),
                              )
                              .min(1)
                              .meta({ description: 'Fee/charge type which is being capped' }),
                            MinMaxType: z
                              .enum(['Minimum', 'Maximum'])
                              .meta({ description: 'Min Max type' }),
                            FeeCapOccurrence: z
                              .float32()
                              .meta({
                                description:
                                  'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                              })
                              .exactOptional(),
                            FeeCapAmount: z
                              .string()
                              .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                              .meta({
                                description:
                                  'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                              })
                              .exactOptional(),
                            CappingPeriod: z
                              .enum(['Day', 'Half Year', 'Month', 'Quarter', 'Week', 'Year'])
                              .meta({
                                description:
                                  'Period e.g. day, week, month etc. for which the fee/charge is capped',
                              })
                              .exactOptional(),
                            Notes: z
                              .array(
                                z
                                  .string()
                                  .min(1)
                                  .max(2000)
                                  .meta({ description: 'maxLength 2000 text' }),
                              )
                              .meta({
                                description:
                                  'Free text for adding  extra details for fee charge cap',
                              })
                              .exactOptional(),
                            OtherFeeType: z
                              .array(
                                z
                                  .object({
                                    Code: z
                                      .string()
                                      .regex(/^\w{0,4}$/)
                                      .min(0)
                                      .max(4)
                                      .meta({
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      })
                                      .exactOptional(),
                                    Name: z
                                      .string()
                                      .min(1)
                                      .max(70)
                                      .meta({ description: 'Long name associated with the code' }),
                                    Description: z
                                      .string()
                                      .min(1)
                                      .max(350)
                                      .meta({
                                        description:
                                          'Description to describe the purpose of the code',
                                      }),
                                  })
                                  .meta({
                                    description:
                                      'Other fee type code which is not available in the standard code set',
                                  }),
                              )
                              .meta({
                                description:
                                  'Other fee type code which is not available in the standard code set',
                              })
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
                          }),
                      )
                      .meta({
                        description:
                          'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
                      })
                      .exactOptional(),
                    OtherFeeCategoryType: z
                      .strictObject({
                        Code: z
                          .string()
                          .regex(/^\w{0,4}$/)
                          .min(0)
                          .max(4)
                          .meta({
                            description:
                              'The four letter Mnemonic used within an XML file to identify a code',
                          })
                          .exactOptional(),
                        Name: z
                          .string()
                          .min(1)
                          .max(70)
                          .meta({ description: 'Long name associated with the code' }),
                        Description: z
                          .string()
                          .min(1)
                          .max(350)
                          .meta({ description: 'Description to describe the purpose of the code' }),
                      })
                      .exactOptional(),
                    OtherFeeType: z
                      .strictObject({
                        Code: z
                          .string()
                          .regex(/^\w{0,4}$/)
                          .min(0)
                          .max(4)
                          .meta({
                            description:
                              'The four letter Mnemonic used within an XML file to identify a code',
                          })
                          .exactOptional(),
                        FeeCategory: z
                          .enum(['Other', 'Servicing'])
                          .meta({
                            description:
                              'Categorisation of fees and charges into standard categories.',
                          }),
                        Name: z
                          .string()
                          .min(1)
                          .max(70)
                          .meta({ description: 'Long name associated with the code' }),
                        Description: z
                          .string()
                          .min(1)
                          .max(350)
                          .meta({ description: 'Description to describe the purpose of the code' }),
                      })
                      .meta({
                        description:
                          'Other Fee/charge type which is not available in the standard code set',
                      })
                      .exactOptional(),
                    OtherFeeRateType: z
                      .strictObject({
                        Code: z
                          .string()
                          .regex(/^\w{0,4}$/)
                          .min(0)
                          .max(4)
                          .meta({
                            description:
                              'The four letter Mnemonic used within an XML file to identify a code',
                          })
                          .exactOptional(),
                        Name: z
                          .string()
                          .min(1)
                          .max(70)
                          .meta({ description: 'Long name associated with the code' }),
                        Description: z
                          .string()
                          .min(1)
                          .max(350)
                          .meta({ description: 'Description to describe the purpose of the code' }),
                      })
                      .meta({
                        description:
                          'Other fee rate type which is not available in the standard code set',
                      })
                      .exactOptional(),
                    OtherApplicationFrequency: z
                      .strictObject({
                        Code: z
                          .string()
                          .regex(/^\w{0,4}$/)
                          .min(0)
                          .max(4)
                          .meta({
                            description:
                              'The four letter Mnemonic used within an XML file to identify a code',
                          })
                          .exactOptional(),
                        Name: z
                          .string()
                          .min(1)
                          .max(70)
                          .meta({ description: 'Long name associated with the code' }),
                        Description: z
                          .string()
                          .min(1)
                          .max(350)
                          .meta({ description: 'Description to describe the purpose of the code' }),
                      })
                      .meta({
                        description:
                          'Other application frequencies not covered in the standard code list',
                      })
                      .exactOptional(),
                    OtherCalculationFrequency: z
                      .strictObject({
                        Code: z
                          .string()
                          .regex(/^\w{0,4}$/)
                          .min(0)
                          .max(4)
                          .meta({
                            description:
                              'The four letter Mnemonic used within an XML file to identify a code',
                          })
                          .exactOptional(),
                        Name: z
                          .string()
                          .min(1)
                          .max(70)
                          .meta({ description: 'Long name associated with the code' }),
                        Description: z
                          .string()
                          .min(1)
                          .max(350)
                          .meta({ description: 'Description to describe the purpose of the code' }),
                      })
                      .meta({
                        description:
                          'Other calculation frequency which is not available in standard code set.',
                      })
                      .exactOptional(),
                    FeeApplicableRange: z
                      .strictObject({
                        MinimumAmount: z
                          .string()
                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                          .meta({
                            description:
                              'Minimum Amount on which fee/charge is applicable (where it is expressed as an amount)',
                          })
                          .exactOptional(),
                        MaximumAmount: z
                          .string()
                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                          .meta({
                            description:
                              'Maximum Amount on which fee is applicable (where it is expressed as an amount)',
                          })
                          .exactOptional(),
                        MinimumRate: z
                          .string()
                          .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                          .meta({
                            description:
                              'Minimum rate on which fee/charge is applicable(where it is expressed as a rate)',
                          })
                          .exactOptional(),
                        MaximumRate: z
                          .string()
                          .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                          .meta({
                            description:
                              'Maximum rate on which fee/charge is applicable(where it is expressed as a rate)',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description: 'Range or amounts or rates for which the fee/charge applies',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: 'Other fees/charges details' }),
              )
              .min(1)
              .meta({ description: 'Other fees/charges details' }),
            FeeChargeCap: z
              .array(
                z
                  .object({
                    FeeType: z
                      .array(
                        z
                          .enum([
                            'Other',
                            'ServiceCAccountFee',
                            'ServiceCAccountFeeMonthly',
                            'ServiceCAccountFeeQuarterly',
                            'ServiceCFixedTariff',
                            'ServiceCBusiDepAccBreakage',
                            'ServiceCMinimumMonthlyFee',
                            'ServiceCOther',
                          ])
                          .meta({ description: 'Fee/charge type which is being capped' }),
                      )
                      .min(1)
                      .meta({ description: 'Fee/charge type which is being capped' }),
                    MinMaxType: z
                      .enum(['Minimum', 'Maximum'])
                      .meta({ description: 'Min Max type' }),
                    FeeCapOccurrence: z
                      .float32()
                      .meta({
                        description:
                          'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                      })
                      .exactOptional(),
                    FeeCapAmount: z
                      .string()
                      .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                      .meta({
                        description:
                          'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                      })
                      .exactOptional(),
                    CappingPeriod: z
                      .enum(['Day', 'Half Year', 'Month', 'Quarter', 'Week', 'Year'])
                      .meta({
                        description:
                          'Period e.g. day, week, month etc. for which the fee/charge is capped',
                      })
                      .exactOptional(),
                    Notes: z
                      .array(
                        z.string().min(1).max(2000).meta({ description: 'maxLength 2000 text' }),
                      )
                      .meta({
                        description: 'Free text for adding  extra details for fee charge cap',
                      })
                      .exactOptional(),
                    OtherFeeType: z
                      .array(
                        z
                          .object({
                            Code: z
                              .string()
                              .regex(/^\w{0,4}$/)
                              .min(0)
                              .max(4)
                              .meta({
                                description:
                                  'The four letter Mnemonic used within an XML file to identify a code',
                              })
                              .exactOptional(),
                            Name: z
                              .string()
                              .min(1)
                              .max(70)
                              .meta({ description: 'Long name associated with the code' }),
                            Description: z
                              .string()
                              .min(1)
                              .max(350)
                              .meta({
                                description: 'Description to describe the purpose of the code',
                              }),
                          })
                          .meta({
                            description:
                              'Other fee type code which is not available in the standard code set',
                          }),
                      )
                      .meta({
                        description:
                          'Other fee type code which is not available in the standard code set',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description:
                      'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
                  }),
              )
              .meta({
                description:
                  'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Contains details of fees and charges which are not associated with either Overdraft or features/benefits',
          }),
      )
      .meta({
        description:
          'Contains details of fees and charges which are not associated with either Overdraft or features/benefits',
      })
      .exactOptional(),
  })
  .meta({ ref: 'OBBCAData1' })

export type OBBCAData1 = z.infer<typeof OBBCAData1Schema>

export const OBBalanceType1CodeSchema = z
  .enum(['CLAV', 'CLBD', 'FWAV', 'INFO', 'ITAV', 'ITBD', 'OPAV', 'OPBD', 'PRCD', 'XPCD'])
  .meta({
    description:
      'Balance type, in a coded form. <br /> For a full list of enumeration values refer to `ExternalBalanceType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets).',
    examples: ['CLAV'],
  })
  .meta({ ref: 'OBBalanceType1Code' })

export type OBBalanceType1Code = z.infer<typeof OBBalanceType1CodeSchema>

export const OBBankTransactionCodeStructure1Schema = z
  .object({
    Code: z.string().meta({ description: 'Specifies the family within a domain.' }),
    SubCode: z
      .string()
      .meta({ description: 'Specifies the sub-product family within a specific family.' }),
  })
  .meta({
    description:
      'Set of elements used to fully identify the type of underlying transaction resulting in an entry.',
  })
  .meta({ ref: 'OBBankTransactionCodeStructure1' })

export type OBBankTransactionCodeStructure1 = z.infer<typeof OBBankTransactionCodeStructure1Schema>

export const OBInternalBeneficiaryType1CodeSchema = z
  .enum(['Trusted', 'Ordinary'])
  .meta({ description: 'Specifies the Beneficiary Type.', examples: ['Ordinary'] })
  .meta({ ref: 'OBInternalBeneficiaryType1Code' })

export type OBInternalBeneficiaryType1Code = z.infer<typeof OBInternalBeneficiaryType1CodeSchema>

export const ReferenceSchema = z
  .string()
  .min(1)
  .max(35)
  .meta({
    description:
      "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
    examples: ['Towbar Club'],
  })
  .meta({ ref: 'Reference' })

export type Reference = z.infer<typeof ReferenceSchema>

export const OBSupplementaryData1Schema = z
  .looseObject({})
  .meta({
    description:
      'Additional information that can not be captured in the structured fields and/or any other specific block.',
  })
  .meta({ ref: 'OBSupplementaryData1' })

export type OBSupplementaryData1 = z.infer<typeof OBSupplementaryData1Schema>

export const OBBranchAndFinancialInstitutionIdentification60Schema = z
  .object({
    SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema.exactOptional(),
    Identification: Identification1Schema.exactOptional(),
    Name: Name1Schema.exactOptional(),
    PostalAddress: OBPostalAddress7Schema.exactOptional(),
    LEI: LEISchema.exactOptional(),
  })
  .meta({
    description:
      'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
  })
  .meta({ ref: 'OBBranchAndFinancialInstitutionIdentification6_0' })

export type OBBranchAndFinancialInstitutionIdentification60 = z.infer<
  typeof OBBranchAndFinancialInstitutionIdentification60Schema
>

export const OBCashAccount50Schema = z
  .object({
    SchemeName: OBInternalAccountIdentification4CodeSchema,
    Identification: Identification0Schema,
    Name: Name0Schema.exactOptional(),
    SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
    Proxy: OBProxy1Schema.exactOptional(),
  })
  .meta({ description: 'Provides the details to identify the beneficiary account.' })
  .meta({ ref: 'OBCashAccount5_0' })

export type OBCashAccount50 = z.infer<typeof OBCashAccount50Schema>

export const OBBeneficiary5Schema = z
  .strictObject({
    AccountId: AccountIdSchema.exactOptional(),
    BeneficiaryId: BeneficiaryIdSchema.exactOptional(),
    BeneficiaryType: OBInternalBeneficiaryType1CodeSchema.exactOptional(),
    Reference: ReferenceSchema.exactOptional(),
    SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
    CreditorAgent: OBBranchAndFinancialInstitutionIdentification60Schema.exactOptional(),
    CreditorAccount: OBCashAccount50Schema.exactOptional(),
  })
  .meta({ ref: 'OBBeneficiary5' })

export type OBBeneficiary5 = z.infer<typeof OBBeneficiary5Schema>

export const OBBeneficiary5BasicSchema = z
  .strictObject({
    AccountId: AccountIdSchema.exactOptional(),
    BeneficiaryId: BeneficiaryIdSchema.exactOptional(),
    BeneficiaryType: OBInternalBeneficiaryType1CodeSchema.exactOptional(),
    Reference: ReferenceSchema.exactOptional(),
    SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
  })
  .meta({ ref: 'OBBeneficiary5Basic' })

export type OBBeneficiary5Basic = z.infer<typeof OBBeneficiary5BasicSchema>

export const OBBeneficiary5DetailSchema = z
  .strictObject({
    AccountId: AccountIdSchema.exactOptional(),
    BeneficiaryId: BeneficiaryIdSchema.exactOptional(),
    BeneficiaryType: OBInternalBeneficiaryType1CodeSchema.exactOptional(),
    Reference: ReferenceSchema.exactOptional(),
    SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
    CreditorAgent: OBBranchAndFinancialInstitutionIdentification60Schema.exactOptional(),
    CreditorAccount: OBCashAccount50Schema,
  })
  .meta({ ref: 'OBBeneficiary5Detail' })

export type OBBeneficiary5Detail = z.infer<typeof OBBeneficiary5DetailSchema>

export const OBBranchAndFinancialInstitutionIdentification51Schema = z
  .object({
    SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema,
    Identification: Identification1Schema,
    Name: Name1Schema.exactOptional(),
    PostalAddress: OBPostalAddress7Schema.exactOptional(),
    LEI: LEISchema.exactOptional(),
  })
  .meta({
    description:
      'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
  })
  .meta({ ref: 'OBBranchAndFinancialInstitutionIdentification5_1' })

export type OBBranchAndFinancialInstitutionIdentification51 = z.infer<
  typeof OBBranchAndFinancialInstitutionIdentification51Schema
>

export const OBBranchAndFinancialInstitutionIdentification61Schema = z
  .object({
    SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema.exactOptional(),
    Identification: Identification2Schema.exactOptional(),
    Name: Name1Schema.exactOptional(),
    LEI: LEISchema.exactOptional(),
    PostalAddress: OBPostalAddress7Schema.exactOptional(),
  })
  .meta({ description: 'Financial institution servicing an account for the creditor.' })
  .meta({ ref: 'OBBranchAndFinancialInstitutionIdentification6_1' })

export type OBBranchAndFinancialInstitutionIdentification61 = z.infer<
  typeof OBBranchAndFinancialInstitutionIdentification61Schema
>

export const OBBranchAndFinancialInstitutionIdentification62Schema = z
  .object({
    SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema.exactOptional(),
    Identification: Identification2Schema.exactOptional(),
    Name: Name1Schema.exactOptional(),
    LEI: LEISchema.exactOptional(),
    PostalAddress: OBPostalAddress7Schema.exactOptional(),
  })
  .meta({ description: 'Financial institution servicing an account for the debtor.' })
  .meta({ ref: 'OBBranchAndFinancialInstitutionIdentification6_2' })

export type OBBranchAndFinancialInstitutionIdentification62 = z.infer<
  typeof OBBranchAndFinancialInstitutionIdentification62Schema
>

export const OBCashAccount51Schema = z
  .object({
    SchemeName: OBInternalAccountIdentification4CodeSchema,
    Identification: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'Beneficiary account identification.' }),
    Name: Name0Schema.exactOptional(),
    SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
    Proxy: OBProxy1Schema.exactOptional(),
  })
  .meta({ description: 'Provides the details to identify the beneficiary account.' })
  .meta({ ref: 'OBCashAccount5_1' })

export type OBCashAccount51 = z.infer<typeof OBCashAccount51Schema>

export const OBCashAccount60Schema = z
  .object({
    SchemeName: OBInternalAccountIdentification4CodeSchema.exactOptional(),
    Identification: Identification0Schema.exactOptional(),
    Name: Name0Schema.exactOptional(),
    SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
    Proxy: OBProxy1Schema.exactOptional(),
  })
  .meta({
    description:
      'Unambiguous identification of the account of the creditor, in the case of a debit transaction.',
  })
  .meta({ ref: 'OBCashAccount6_0' })

export type OBCashAccount60 = z.infer<typeof OBCashAccount60Schema>

export const OBCashAccount61Schema = z
  .object({
    SchemeName: OBInternalAccountIdentification4CodeSchema,
    Identification: Identification0Schema,
    Name: Name0Schema.exactOptional(),
    SecondaryIdentification: SecondaryIdentificationSchema.exactOptional(),
    Proxy: OBProxy1Schema.exactOptional(),
  })
  .meta({
    description:
      'Unambiguous identification of the account of the debtor, in the case of a credit transaction.',
  })
  .meta({ ref: 'OBCashAccount6_1' })

export type OBCashAccount61 = z.infer<typeof OBCashAccount61Schema>

export const ExternalCategoryPurpose1CodeSchema = z
  .enum([
    'BONU',
    'CASH',
    'CBLK',
    'CCRD',
    'CGWV',
    'CIPC',
    'CONC',
    'CORT',
    'DCRD',
    'DIVI',
    'DVPM',
    'EPAY',
    'FCDT',
    'FCIN',
    'FCOL',
    'GOVT',
    'GP2P',
    'HEDG',
    'ICCP',
    'IDCP',
    'INTC',
    'INTE',
    'LBOX',
    'LOAN',
    'MP2B',
    'MP2P',
    'OTHR',
    'PENS',
    'RPRE',
    'RRCT',
    'RVPM',
    'SALA',
    'SECU',
    'SSBE',
    'SUPP',
    'SWEP',
    'TAXS',
    'TOPG',
    'TRAD',
    'TREA',
    'VATX',
    'VOST',
    'WHLD',
    'ZABA',
  ])
  .meta({
    description:
      'Enumeration of codes that outlines the type of purpose behind a transaction, payment or risk.  For all enum values see `ExternalCategoryPurpose1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  })
  .meta({ ref: 'ExternalCategoryPurpose1Code' })

export type ExternalCategoryPurpose1Code = z.infer<typeof ExternalCategoryPurpose1CodeSchema>

export const OBExternalMandateClassification1CodeSchema = z
  .enum(['FIXE', 'USGB', 'VARI'])
  .meta({
    description:
      'Type of mandate instruction. For a full list of values see `OBExternalClassification1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    examples: ['FIXE'],
  })
  .meta({ ref: 'OBExternalMandateClassification1Code' })

export type OBExternalMandateClassification1Code = z.infer<
  typeof OBExternalMandateClassification1CodeSchema
>

export const OBCreditDebitCode0Schema = z
  .enum(['Credit', 'Debit'])
  .meta({
    description:
      'Indicates whether the amount is a credit or a debit. For a full list of values see `OBInternalCreditDebitCode` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)<br />\nUsage: A zero amount is considered to be a credit amount.',
    examples: ['Credit'],
  })
  .meta({ ref: 'OBCreditDebitCode_0' })

export type OBCreditDebitCode0 = z.infer<typeof OBCreditDebitCode0Schema>

export const OBCreditDebitCode1Schema = z
  .enum(['Credit', 'Debit'])
  .meta({
    description:
      'Indicates whether the transaction is a credit or a debit entry. <br />\n<br />\nFor a full list of enumeration values refer to `OBInternalCreditDebitCode` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  })
  .meta({ ref: 'OBCreditDebitCode_1' })

export type OBCreditDebitCode1 = z.infer<typeof OBCreditDebitCode1Schema>

export const OBCreditDebitCode2Schema = z
  .enum(['Credit', 'Debit'])
  .meta({
    description:
      'Indicates whether the balance is a credit or a debit balance. \nUsage: A zero balance is considered to be a credit balance.\n<br />\nFor a full list of enumeration values refer to `OBInternalCreditDebitCode` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    examples: ['Credit'],
  })
  .meta({ ref: 'OBCreditDebitCode_2' })

export type OBCreditDebitCode2 = z.infer<typeof OBCreditDebitCode2Schema>

export const OBCurrencyExchange5Schema = z
  .object({
    SourceCurrency: z
      .string()
      .regex(/^[A-Z]{3,3}$/)
      .meta({
        description: 'Currency from which an amount is to be converted in a currency conversion.',
      }),
    TargetCurrency: z
      .string()
      .regex(/^[A-Z]{3,3}$/)
      .meta({
        description: 'Currency into which an amount is to be converted in a currency conversion.',
      })
      .exactOptional(),
    UnitCurrency: z
      .string()
      .regex(/^[A-Z]{3,3}$/)
      .meta({
        description:
          'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
      })
      .exactOptional(),
    ExchangeRate: z
      .number()
      .meta({
        description:
          'Factor used to convert an amount from one currency into another. This reflects the price at which one currency was bought with another currency.\nUsage: ExchangeRate expresses the ratio between UnitCurrency and QuotedCurrency (ExchangeRate = UnitCurrency/QuotedCurrency).',
      }),
    ContractIdentification: z
      .string()
      .min(1)
      .max(35)
      .meta({
        description:
          'Unique identification to unambiguously identify the foreign exchange contract.',
      })
      .exactOptional(),
    QuotationDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'Date and time at which an exchange rate is quoted. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      })
      .exactOptional(),
    InstructedAmount: z
      .object({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCode1Schema,
      })
      .meta({
        description:
          'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Set of elements used to provide details on the currency exchange.' })
  .meta({ ref: 'OBCurrencyExchange5' })

export type OBCurrencyExchange5 = z.infer<typeof OBCurrencyExchange5Schema>

export const ExternalEntryStatus1CodeSchema = z
  .enum(['BOOK', 'FUTR', 'INFO', 'PDNG', 'RJCT'])
  .meta({
    description:
      'Status of a transaction entry on the books of the account servicer. <br />\nFor a full list of enumeration values refer to `ExternalEntryStatus1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  })
  .meta({ ref: 'ExternalEntryStatus1Code' })

export type ExternalEntryStatus1Code = z.infer<typeof ExternalEntryStatus1CodeSchema>

export const OBInternalTransactionMutability1CodeSchema = z
  .enum(['Mutable', 'Immutable'])
  .meta({
    description:
      'Specifies the Mutability of the Transaction record. <br />\nFor a full list of enumeration values refer to `OBInternalTransactionMutability1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  })
  .meta({ ref: 'OBInternalTransactionMutability1Code' })

export type OBInternalTransactionMutability1Code = z.infer<
  typeof OBInternalTransactionMutability1CodeSchema
>

export const OBExternalStatusReason1CodeSchema = z
  .string()
  .length(4)
  .meta({
    description:
      'Low level textual error code, for all enum values see `OBExternalStatusReason1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    examples: ['U001'],
  })
  .meta({ ref: 'OBExternalStatusReason1Code' })

export type OBExternalStatusReason1Code = z.infer<typeof OBExternalStatusReason1CodeSchema>

export const OBError1Schema = z
  .strictObject({
    ErrorCode: OBExternalStatusReason1CodeSchema,
    Message: z
      .string()
      .min(1)
      .max(500)
      .meta({
        description:
          "A description of the error that occurred. e.g., 'A mandatory field isn't supplied' or 'RequestedExecutionDateTime must be in future'\nOBL doesn't standardise this field",
      })
      .exactOptional(),
    Path: z
      .string()
      .min(1)
      .max(500)
      .meta({
        description:
          'Recommended but optional reference to the JSON Path of the field with error, e.g., Data.Initiation.InstructedAmount.Currency',
      })
      .exactOptional(),
    Url: z
      .string()
      .meta({
        description:
          'URL to help remediate the problem, or provide more information, or to API Reference, or help etc',
      })
      .exactOptional(),
  })
  .refine((val) => Object.keys(val).length >= 1)
  .meta({ ref: 'OBError1' })

export type OBError1 = z.infer<typeof OBError1Schema>

export const OBErrorResponse1Schema = z
  .strictObject({
    Id: z
      .string()
      .min(1)
      .max(40)
      .meta({
        description:
          'A unique reference for the error instance, for audit purposes, in case of unknown/unclassified errors.',
      })
      .exactOptional(),
    Code: z
      .string()
      .min(1)
      .max(40)
      .meta({
        description:
          'Deprecated <br />High level textual error code, to help categorise the errors.',
        examples: ['400 BadRequest'],
      })
      .exactOptional(),
    Message: z
      .string()
      .min(1)
      .max(500)
      .meta({
        description: 'Deprecated <br />Brief Error message',
        examples: ['There is something wrong with the request parameters provided'],
      })
      .exactOptional(),
    Errors: z.array(OBError1Schema).min(1),
  })
  .meta({
    description:
      'An array of detail error codes, and messages, and URLs to documentation to help remediation.',
  })
  .meta({ ref: 'OBErrorResponse1' })

export type OBErrorResponse1 = z.infer<typeof OBErrorResponse1Schema>

export const OBInternalAccountRole1CodeSchema = z
  .string()
  .meta({
    description:
      'A party’s role with respect to the related account. For a full list refer to `OBInternalAccountRole1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  })
  .meta({ ref: 'OBInternalAccountRole1Code' })

export type OBInternalAccountRole1Code = z.infer<typeof OBInternalAccountRole1CodeSchema>

export const OBInternalLegalStructureType1CodeSchema = z
  .string()
  .meta({
    description:
      'Legal standing of the party. For a full list refer to `OBInternalLegalStructureType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    examples: ['UK.OBIE.Individual'],
  })
  .meta({ ref: 'OBInternalLegalStructureType1Code' })

export type OBInternalLegalStructureType1Code = z.infer<
  typeof OBInternalLegalStructureType1CodeSchema
>

export const OBInternalPartyType1CodeSchema = z
  .enum(['Delegate', 'Joint', 'Sole'])
  .meta({
    description:
      'Party type, in a coded form. For a full list see `OBInternalPartyType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    examples: ['Joint'],
  })
  .meta({ ref: 'OBInternalPartyType1Code' })

export type OBInternalPartyType1Code = z.infer<typeof OBInternalPartyType1CodeSchema>

export const OBExternalPurpose1CodeSchema = z
  .enum([
    'BKDF',
    'BKFE',
    'BKFM',
    'BKIP',
    'BKPP',
    'CBLK',
    'CDCB',
    'CDCD',
    'CDCS',
    'CDDP',
    'CDOC',
    'CDQC',
    'ETUP',
    'FCOL',
    'MTUP',
    'ACCT',
    'CASH',
    'COLL',
    'CSDB',
    'DEPT',
    'INTC',
    'INTP',
    'LIMA',
    'NETT',
    'BFWD',
    'CCIR',
    'CCPC',
    'CCPM',
    'CCSM',
    'CRDS',
    'CRPR',
    'CRSP',
    'CRTL',
    'EQPT',
    'EQUS',
    'EXPT',
    'EXTD',
    'FIXI',
    'FWBC',
    'FWCC',
    'FWSB',
    'FWSC',
    'MARG',
    'MBSB',
    'MBSC',
    'MGCC',
    'MGSC',
    'OCCC',
    'OPBC',
    'OPCC',
    'OPSB',
    'OPSC',
    'OPTN',
    'OTCD',
    'REPO',
    'RPBC',
    'RPCC',
    'RPSB',
    'RPSC',
    'RVPO',
    'SBSC',
    'SCIE',
    'SCIR',
    'SCRP',
    'SHBC',
    'SHCC',
    'SHSL',
    'SLEB',
    'SLOA',
    'SWBC',
    'SWCC',
    'SWPT',
    'SWSB',
    'SWSC',
    'TBAS',
    'TBBC',
    'TBCC',
    'TRCP',
    'AGRT',
    'AREN',
    'BEXP',
    'BOCE',
    'COMC',
    'CPYR',
    'GDDS',
    'GDSV',
    'GSCB',
    'LICF',
    'MP2B',
    'POPE',
    'ROYA',
    'SCVE',
    'SERV',
    'SUBS',
    'SUPP',
    'TRAD',
    'CHAR',
    'COMT',
    'MP2P',
    'ECPG',
    'ECPR',
    'ECPU',
    'EPAY',
    'CLPR',
    'COMP',
    'DBTC',
    'GOVI',
    'HLRP',
    'HLST',
    'INPC',
    'INPR',
    'INSC',
    'INSU',
    'INTE',
    'LBRI',
    'LIFI',
    'LOAN',
    'LOAR',
    'PENO',
    'PPTI',
    'RELG',
    'RINP',
    'TRFD',
    'FORW',
    'FXNT',
    'ADMG',
    'ADVA',
    'BCDM',
    'BCFG',
    'BLDM',
    'BNET',
    'CBFF',
    'CBFR',
    'CCRD',
    'CDBL',
    'CFEE',
    'CGDD',
    'CORT',
    'COST',
    'CPKC',
    'DCRD',
    'DSMT',
    'DVPM',
    'EDUC',
    'FACT',
    'FAND',
    'FCPM',
    'FEES',
    'GIFT',
    'GOVT',
    'ICCP',
    'IDCP',
    'IHRP',
    'INSM',
    'IVPT',
    'MCDM',
    'MCFG',
    'MSVC',
    'NOWS',
    'OCDM',
    'OCFG',
    'OFEE',
    'OTHR',
    'PADD',
    'PTSP',
    'RCKE',
    'RCPT',
    'REBT',
    'REFU',
    'RENT',
    'REOD',
    'RIMB',
    'RPNT',
    'RRBN',
    'RRCT',
    'RRTP',
    'RVPM',
    'SLPI',
    'SPLT',
    'STDY',
    'TBAN',
    'TBIL',
    'TCSC',
    'TELI',
    'TMPG',
    'TPRI',
    'TPRP',
    'TRNC',
    'TRVC',
    'WEBI',
    'IPAY',
    'IPCA',
    'IPDO',
    'IPEA',
    'IPEC',
    'IPEW',
    'IPPS',
    'IPRT',
    'IPU2',
    'IPUW',
    'ANNI',
    'CAFI',
    'CFDI',
    'CMDT',
    'DERI',
    'DIVD',
    'FREX',
    'HEDG',
    'INVS',
    'PRME',
    'SAVG',
    'SECU',
    'SEPI',
    'TREA',
    'UNIT',
    'FNET',
    'FUTR',
    'ANTS',
    'CVCF',
    'DMEQ',
    'DNTS',
    'HLTC',
    'HLTI',
    'HSPC',
    'ICRF',
    'LTCF',
    'MAFC',
    'MARF',
    'MDCS',
    'VIEW',
    'CDEP',
    'SWFP',
    'SWPP',
    'SWRS',
    'SWUF',
    'ADCS',
    'AEMP',
    'ALLW',
    'ALMY',
    'BBSC',
    'BECH',
    'BENE',
    'BONU',
    'CCHD',
    'COMM',
    'CSLP',
    'GFRP',
    'GVEA',
    'GVEB',
    'GVEC',
    'GVED',
    'GWLT',
    'HREC',
    'PAYR',
    'PEFC',
    'PENS',
    'PRCP',
    'RHBS',
    'SALA',
    'SPSP',
    'SSBE',
    'LBIN',
    'LCOL',
    'LFEE',
    'LMEQ',
    'LMFI',
    'LMRK',
    'LREB',
    'LREV',
    'LSFL',
    'ESTX',
    'FWLV',
    'GSTX',
    'HSTX',
    'INTX',
    'NITX',
    'PTXP',
    'RDTX',
    'TAXS',
    'VATX',
    'WHLD',
    'TAXR',
    'B112',
    'BR12',
    'TLRF',
    'TLRR',
    'AIRB',
    'BUSB',
    'FERB',
    'RLWY',
    'TRPT',
    'CBTV',
    'ELEC',
    'ENRG',
    'GASB',
    'NWCH',
    'NWCM',
    'OTLC',
    'PHON',
    'UBIL',
    'WTER',
    'BOND',
    'CABD',
    'CAEQ',
    'CBCR',
    'DBCR',
    'DICL',
    'EQTS',
    'FLCR',
    'EFTC',
    'EFTD',
    'MOMA',
    'RAPI',
    'GAMB',
    'LOTT',
    'AMEX',
    'SASW',
    'AUCO',
    'PCOM',
    'PDEP',
    'PLDS',
    'PLRF',
    'GAFA',
    'GAHO',
    'CPEN',
    'DEPD',
    'RETL',
    'DEBT',
    'CRYP',
  ])
  .meta({
    description:
      'For a full list of enumeration values refer to `ExternalPurpose1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  })
  .meta({ ref: 'OBExternalPurpose1Code' })

export type OBExternalPurpose1Code = z.infer<typeof OBExternalPurpose1CodeSchema>

export const OBInternalScheduleType1CodeSchema = z
  .enum(['Arrival', 'Execution'])
  .meta({
    description:
      'Specifies the scheduled payment date type requested. For a full list of enumeration values refer to `OBInternalScheduleType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    examples: ['Arrival'],
  })
  .meta({ ref: 'OBInternalScheduleType1Code' })

export type OBInternalScheduleType1Code = z.infer<typeof OBInternalScheduleType1CodeSchema>

export const ExternalMandateStatus1CodeSchema = z
  .enum(['ACTV', 'CANC', 'EXPI', 'SUSP'])
  .meta({
    description:
      "Specifies the status of the standing order in code form. For a full list of enumeration values refer to 'ExternalMandateStatus1Code' in *ISO_External_Codeset* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)",
    examples: ['ACTV'],
  })
  .meta({ ref: 'ExternalMandateStatus1Code' })

export type ExternalMandateStatus1Code = z.infer<typeof ExternalMandateStatus1CodeSchema>

export const OBInternalStatementAmountType1CodeSchema = z
  .string()
  .meta({ description: 'Amount type, in a coded form.', examples: ['UK.OBIE.CreditLimit'] })
  .meta({ ref: 'OBInternalStatementAmountType1Code' })

export type OBInternalStatementAmountType1Code = z.infer<
  typeof OBInternalStatementAmountType1CodeSchema
>

export const OBInternalStatementBenefitType1CodeSchema = z
  .string()
  .meta({
    description:
      'Benefit type, in a coded form. For a full list of values see `OBInternalStatementBenefitType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    examples: ['UK.OBIE.Cashback'],
  })
  .meta({ ref: 'OBInternalStatementBenefitType1Code' })

export type OBInternalStatementBenefitType1Code = z.infer<
  typeof OBInternalStatementBenefitType1CodeSchema
>

export const OBInternalStatementDateTimeType1CodeSchema = z
  .string()
  .meta({
    description:
      'Date time type, in a coded form. For a full list of values see `OBInternalStatementDateTimeType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    examples: ['UK.OBIE.NextStatement'],
  })
  .meta({ ref: 'OBInternalStatementDateTimeType1Code' })

export type OBInternalStatementDateTimeType1Code = z.infer<
  typeof OBInternalStatementDateTimeType1CodeSchema
>

export const OBInternalStatementFeeFrequency1CodeSchema = z
  .string()
  .meta({
    description:
      'How frequently the fee is applied to the Account. For a full list of values see `OBInternalStatementFeeFrequency1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    examples: ['UK.OBIE.StatementMonthly'],
  })
  .meta({ ref: 'OBInternalStatementFeeFrequency1Code' })

export type OBInternalStatementFeeFrequency1Code = z.infer<
  typeof OBInternalStatementFeeFrequency1CodeSchema
>

export const OBInternalStatementFeeRateType1CodeSchema = z
  .string()
  .meta({
    description:
      'This code indicates the specific type of fee rate (e.g., AER, EAR). For a full list of values see `OBInternalStatementFeeRateType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    examples: ['UK.OBIE.AER'],
  })
  .meta({ ref: 'OBInternalStatementFeeRateType1Code' })

export type OBInternalStatementFeeRateType1Code = z.infer<
  typeof OBInternalStatementFeeRateType1CodeSchema
>

export const OBInternalStatementFeeType1CodeSchema = z
  .string()
  .meta({
    description:
      'Fee type, in a coded form. For a full list of values see `OBInternalStatementFeeType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    examples: ['UK.OBIE.Annual'],
  })
  .meta({ ref: 'OBInternalStatementFeeType1Code' })

export type OBInternalStatementFeeType1Code = z.infer<typeof OBInternalStatementFeeType1CodeSchema>

export const OBInternalStatementInterestFrequency1CodeSchema = z
  .string()
  .meta({
    description:
      'Specifies the statement fee type requested. For a full list of values see `OBInternalStatementInterestFrequency1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    examples: ['UK.OBIE.Monthly'],
  })
  .meta({ ref: 'OBInternalStatementInterestFrequency1Code' })

export type OBInternalStatementInterestFrequency1Code = z.infer<
  typeof OBInternalStatementInterestFrequency1CodeSchema
>

export const OBInternalStatementInterestRateType1CodeSchema = z
  .string()
  .meta({
    description:
      'This code specifies the type of interest (e.g., BOE Base Rate, Fixed Rate, Gross).',
    examples: ['UK.OBIE.FixedRate'],
  })
  .meta({ ref: 'OBInternalStatementInterestRateType1Code' })

export type OBInternalStatementInterestRateType1Code = z.infer<
  typeof OBInternalStatementInterestRateType1CodeSchema
>

export const OBInternalStatementInterestType1CodeSchema = z
  .string()
  .meta({
    description:
      'Interest amount type, in a coded form. For a full list of values see `OBInternalStatementInterestType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    examples: ['UK.OBIE.Total'],
  })
  .meta({ ref: 'OBInternalStatementInterestType1Code' })

export type OBInternalStatementInterestType1Code = z.infer<
  typeof OBInternalStatementInterestType1CodeSchema
>

export const OBInternalStatementRateType1CodeSchema = z
  .string()
  .meta({
    description:
      'Statement rate type, in a coded form. For a full list of values see `OBInternalStatementRateType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    examples: ['UK.OBIE.AnnualCash'],
  })
  .meta({ ref: 'OBInternalStatementRateType1Code' })

export type OBInternalStatementRateType1Code = z.infer<
  typeof OBInternalStatementRateType1CodeSchema
>

export const OBInternalStatementType1CodeSchema = z
  .enum(['AccountClosure', 'AccountOpening', 'Annual', 'Interim', 'RegularPeriodic'])
  .meta({
    description:
      'Statement type, in a coded form. For a full list of values see `OBInternalStatementType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    examples: ['RegularPeriodic'],
  })
  .meta({ ref: 'OBInternalStatementType1Code' })

export type OBInternalStatementType1Code = z.infer<typeof OBInternalStatementType1CodeSchema>

export const OBInternalStatementValueType1CodeSchema = z
  .string()
  .meta({
    description:
      'Statement value type, in a coded form. For a full list of values see `OBInternalStatementValueType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    examples: ['UK.OBIE.Credit'],
  })
  .meta({ ref: 'OBInternalStatementValueType1Code' })

export type OBInternalStatementValueType1Code = z.infer<
  typeof OBInternalStatementValueType1CodeSchema
>

export const OBFrequencyPeriodTypeSchema = z
  .enum(['ADHO', 'YEAR', 'DAIL', 'INDA', 'MNTH', 'QURT', 'MIAN', 'WEEK'])
  .meta({
    description:
      'Individual Definitions:\n ADHO - Adhoc \n YEAR - Annual\nDAIL - Daily\nINDA - Intra Day\nMNTH - Monthly\nQURT - Quarterly\nWEEK - Weekly ',
  })
  .meta({ ref: 'OBFrequencyPeriodType' })

export type OBFrequencyPeriodType = z.infer<typeof OBFrequencyPeriodTypeSchema>

export const OBMandateRelatedInformation1Schema = z
  .object({
    MandateIdentification: z
      .string()
      .min(1)
      .max(35)
      .meta({
        description:
          'Unique identification, as assigned by the creditor, to unambiguously identify the mandate.',
        examples: ['Golfers'],
      })
      .exactOptional(),
    Classification: OBExternalMandateClassification1CodeSchema.exactOptional(),
    CategoryPurposeCode: ExternalCategoryPurpose1CodeSchema.exactOptional(),
    FirstPaymentDateTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date on which the first payment for a recurrent credit transfer will be made.',
        examples: ['2024-04-25T12:46:49.425Z'],
      })
      .exactOptional(),
    RecurringPaymentDateTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date on which the first recurring payment for a Standing Order schedule will be made. \nUsage: This must be populated only if the first recurring date is different to the first payment date. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        examples: ['2024-04-25T12:46:49.425Z'],
      })
      .exactOptional(),
    FinalPaymentDateTime: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date on which the final payment for a recurrent credit transfer will be made.',
        examples: ['2024-04-25T12:46:49.425Z'],
      })
      .exactOptional(),
    Frequency: OBFrequency6Schema,
    Reason: z
      .string()
      .min(1)
      .max(256)
      .meta({
        description: 'Reason for the setup of the credit transfer mandate.',
        examples: ['To pay monthly membership'],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Provides further details of the mandate signed between the creditor and the debtor.',
  })
  .meta({ ref: 'OBMandateRelatedInformation1' })

export type OBMandateRelatedInformation1 = z.infer<typeof OBMandateRelatedInformation1Schema>

export const OBMerchantDetails1Schema = z
  .object({
    MerchantName: z
      .string()
      .min(1)
      .max(350)
      .meta({ description: 'Name by which the merchant is known.' })
      .exactOptional(),
    MerchantCategoryCode: z
      .string()
      .min(3)
      .max(4)
      .meta({
        description:
          'Category code conform to ISO 18245, related to the type of services or goods the merchant provides for the transaction.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Details of the merchant involved in the transaction.' })
  .meta({ ref: 'OBMerchantDetails1' })

export type OBMerchantDetails1 = z.infer<typeof OBMerchantDetails1Schema>

export const OBPCAData1Schema = z
  .strictObject({
    ProductDetails: z
      .strictObject({
        Segment: z
          .array(
            z
              .enum([
                'Basic',
                'BenefitAndReward',
                'CreditInterest',
                'Cashback',
                'General',
                'Graduate',
                'Other',
                'Overdraft',
                'Packaged',
                'Premium',
                'Reward',
                'Student',
                'YoungAdult',
                'Youth',
              ])
              .meta({
                description:
                  'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd \nWith respect to PCA products, they are segmented in relation to different markets that they wish to focus on. ',
              }),
          )
          .meta({
            description:
              'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd \nWith respect to PCA products, they are segmented in relation to different markets that they wish to focus on. ',
          })
          .exactOptional(),
        MonthlyMaximumCharge: z
          .string()
          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
          .meta({
            description:
              'The maximum relevant charges that could accrue as defined fully in Part 7 of the CMA order',
          })
          .exactOptional(),
        Notes: z
          .array(z.string().min(1).max(2000).meta({ description: 'maxLength 2000 text' }))
          .meta({ description: 'Optional additional notes to supplement the Core product details' })
          .exactOptional(),
      })
      .exactOptional(),
    CreditInterest: z
      .strictObject({
        TierBandSet: z
          .array(
            z
              .object({
                TierBandMethod: z
                  .enum(['Tiered', 'Whole'])
                  .meta({
                    description:
                      'The methodology of how credit interest is charged. It can be:-\n\n1. Banded\nInterest rates are banded. i.e. Increasing rate on whole balance as balance increases.\n\n2. Tiered\nInterest rates are tiered. i.e. increasing rate for each tier as balance increases, but interest paid on tier fixed for that tier and not on whole balance.\n\n3. Whole\nThe same interest rate is applied irrespective of the PCA balance',
                  }),
                CalculationMethod: z
                  .enum(['Compound', 'SimpleInterest'])
                  .meta({ description: 'Methods of calculating interest' })
                  .exactOptional(),
                Destination: z
                  .enum(['PayAway', 'SelfCredit'])
                  .meta({
                    description:
                      'Describes whether accrued interest is payable only to the PCA or to another bank account',
                  })
                  .exactOptional(),
                Notes: z
                  .array(z.string().min(1).max(2000).meta({ description: 'maxLength 2000 text' }))
                  .meta({
                    description:
                      'Optional additional notes to supplement the Tier Band Set details',
                  })
                  .exactOptional(),
                TierBand: z
                  .array(
                    z
                      .object({
                        Identification: z
                          .string()
                          .min(1)
                          .max(35)
                          .meta({
                            description:
                              'Unique and unambiguous identification of a  Tier Band for a PCA.',
                          })
                          .exactOptional(),
                        TierValueMinimum: z
                          .string()
                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                          .meta({
                            description:
                              'Minimum deposit value for which the credit interest tier applies.',
                          }),
                        TierValueMaximum: z
                          .string()
                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                          .meta({
                            description:
                              'Maximum deposit value for which the credit interest tier applies.',
                          })
                          .exactOptional(),
                        CalculationFrequency: z
                          .enum([
                            'PerAcademicTerm',
                            'Daily',
                            'HalfYearly',
                            'Monthly',
                            'Other',
                            'Quarterly',
                            'PerStatementDate',
                            'Weekly',
                            'Yearly',
                          ])
                          .meta({
                            description: 'How often is credit interest calculated for the account.',
                          })
                          .exactOptional(),
                        ApplicationFrequency: z
                          .enum([
                            'PerAcademicTerm',
                            'Daily',
                            'HalfYearly',
                            'Monthly',
                            'Other',
                            'Quarterly',
                            'PerStatementDate',
                            'Weekly',
                            'Yearly',
                          ])
                          .meta({
                            description:
                              "How often is interest applied to the PCA for this tier/band i.e. how often the financial institution pays accumulated interest to the customer's PCA.",
                          }),
                        DepositInterestAppliedCoverage: z
                          .enum(['Tiered', 'Whole'])
                          .meta({ description: 'Amount on which Interest applied.' })
                          .exactOptional(),
                        FixedVariableInterestRateType: z
                          .enum(['Fixed', 'Variable'])
                          .meta({ description: 'Type of interest rate, Fixed or Variable' }),
                        AER: z
                          .string()
                          .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                          .meta({
                            description:
                              'The annual equivalent rate (AER) is interest that is calculated under the assumption that any interest paid is combined with the original balance and the next interest payment will be based on the slightly higher account balance. Overall, this means that interest can be compounded several times in a year depending on the number of times that interest payments are made. \nRead more: Annual Equivalent Rate (AER) http://www.investopedia.com/terms/a/aer.asp#ixzz4gfR7IO1A',
                          }),
                        BankInterestRateType: z
                          .enum(['LinkedBaseRate', 'Gross', 'Net', 'Other'])
                          .meta({
                            description:
                              'Interest rate types, other than AER, which financial institutions may use to describe the annual interest rate payable to the PCA.',
                          })
                          .exactOptional(),
                        BankInterestRate: z
                          .string()
                          .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                          .meta({ description: 'Bank Interest for the PCA product' })
                          .exactOptional(),
                        Notes: z
                          .array(
                            z
                              .string()
                              .min(1)
                              .max(2000)
                              .meta({ description: 'maxLength 2000 text' }),
                          )
                          .meta({
                            description:
                              'Optional additional notes to supplement the Tier Band details',
                          })
                          .exactOptional(),
                        OtherBankInterestType: z
                          .strictObject({
                            Code: z
                              .string()
                              .regex(/^\w{0,4}$/)
                              .min(0)
                              .max(4)
                              .meta({
                                description:
                                  'The four letter Mnemonic used within an XML file to identify a code',
                              })
                              .exactOptional(),
                            Name: z
                              .string()
                              .min(1)
                              .max(70)
                              .meta({ description: 'Long name associated with the code' }),
                            Description: z
                              .string()
                              .min(1)
                              .max(350)
                              .meta({
                                description: 'Description to describe the purpose of the code',
                              }),
                          })
                          .meta({
                            description:
                              'Other interest rate types which are not available in the standard code list',
                          })
                          .exactOptional(),
                        OtherApplicationFrequency: z
                          .strictObject({
                            Code: z
                              .string()
                              .regex(/^\w{0,4}$/)
                              .min(0)
                              .max(4)
                              .meta({
                                description:
                                  'The four letter Mnemonic used within an XML file to identify a code',
                              })
                              .exactOptional(),
                            Name: z
                              .string()
                              .min(1)
                              .max(70)
                              .meta({ description: 'Long name associated with the code' }),
                            Description: z
                              .string()
                              .min(1)
                              .max(350)
                              .meta({
                                description: 'Description to describe the purpose of the code',
                              }),
                          })
                          .meta({
                            description:
                              'Other application frequencies that are not available in the standard code list',
                          })
                          .exactOptional(),
                        OtherCalculationFrequency: z
                          .strictObject({
                            Code: z
                              .string()
                              .regex(/^\w{0,4}$/)
                              .min(0)
                              .max(4)
                              .meta({
                                description:
                                  'The four letter Mnemonic used within an XML file to identify a code',
                              })
                              .exactOptional(),
                            Name: z
                              .string()
                              .min(1)
                              .max(70)
                              .meta({ description: 'Long name associated with the code' }),
                            Description: z
                              .string()
                              .min(1)
                              .max(350)
                              .meta({
                                description: 'Description to describe the purpose of the code',
                              }),
                          })
                          .meta({
                            description:
                              'Other calculation frequency which is not available in the standard code set.',
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'Tier Band Details' }),
                  )
                  .min(1)
                  .meta({ description: 'Tier Band Details' }),
              })
              .meta({
                description:
                  'The group of tiers or bands for which credit interest can be applied.',
              }),
          )
          .min(1)
          .meta({
            description: 'The group of tiers or bands for which credit interest can be applied.',
          }),
      })
      .meta({
        description: 'Details about the interest that may be payable to the PCA account holders',
      })
      .exactOptional(),
    Overdraft: z
      .strictObject({
        Notes: z
          .array(z.string().min(1).max(2000).meta({ description: 'maxLength 2000 text' }))
          .meta({ description: 'Associated Notes about the overdraft rates' })
          .exactOptional(),
        OverdraftTierBandSet: z
          .array(
            z
              .object({
                TierBandMethod: z
                  .enum(['Tiered', 'Whole', 'Banded'])
                  .meta({
                    description:
                      "The methodology of how overdraft is charged. It can be:\n'Whole'  Where the same charge/rate is applied to the entirety of the overdraft balance (where charges are applicable). \n'Tiered' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount tiers defined by the lending financial organisation\n'Banded' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount bands defined by a government organisation.",
                  }),
                OverdraftType: z
                  .enum(['Committed', 'OnDemand', 'Other'])
                  .meta({
                    description:
                      "An overdraft can either be 'committed' which means that the facility cannot be withdrawn without reasonable notification before it's agreed end date, or 'on demand' which means that the financial institution can demand repayment at any point in time.",
                  })
                  .exactOptional(),
                Identification: z
                  .string()
                  .min(1)
                  .max(35)
                  .meta({
                    description:
                      'Unique and unambiguous identification of a  Tier Band for a overdraft product.',
                  })
                  .exactOptional(),
                AuthorisedIndicator: z
                  .boolean()
                  .meta({
                    description: 'Indicates if the Overdraft is authorised (Y) or unauthorised (N)',
                  })
                  .exactOptional(),
                BufferAmount: z
                  .string()
                  .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                  .meta({
                    description:
                      'When a customer exceeds their credit limit, a financial institution will not charge the customer unauthorised overdraft charges if they do not exceed by more than the buffer amount. Note: Authorised overdraft charges may still apply.',
                  })
                  .exactOptional(),
                Notes: z
                  .array(z.string().min(1).max(2000).meta({ description: 'maxLength 2000 text' }))
                  .meta({
                    description:
                      'Optional additional notes to supplement the overdraft Tier Band Set details',
                  })
                  .exactOptional(),
                OverdraftTierBand: z
                  .array(
                    z
                      .object({
                        Identification: z
                          .string()
                          .min(1)
                          .max(35)
                          .meta({
                            description:
                              'Unique and unambiguous identification of a  Tier Band for a overdraft.',
                          })
                          .exactOptional(),
                        TierValueMin: z
                          .string()
                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                          .meta({ description: 'Minimum value of Overdraft Tier/Band' }),
                        TierValueMax: z
                          .string()
                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                          .meta({ description: 'Maximum value of Overdraft Tier/Band' })
                          .exactOptional(),
                        OverdraftInterestChargingCoverage: z
                          .enum(['Tiered', 'Whole'])
                          .meta({
                            description: 'Interest charged on whole amount or tiered/banded',
                          })
                          .exactOptional(),
                        BankGuaranteedIndicator: z
                          .boolean()
                          .meta({
                            description:
                              'Indicates that a bank provides the overdraft limit up to TierValueMIn to all customers automatically',
                          })
                          .exactOptional(),
                        EAR: z
                          .string()
                          .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                          .meta({
                            description:
                              'EAR means Effective Annual Rate and/or Equivalent Annual Rate (frequently\nused interchangeably), being the actual annual interest rate of an Overdraft.',
                          })
                          .exactOptional(),
                        RepresentativeAPR: z
                          .string()
                          .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                          .meta({
                            description:
                              'An annual percentage rate (APR) is the annual rate charged for borrowing or earned through an investment. APR is expressed as a percentage that represents the actual yearly cost of funds over the term of a loan. This includes any fees or additional costs associated with the transaction but does not take compounding into account.',
                          })
                          .exactOptional(),
                        Notes: z
                          .array(
                            z
                              .string()
                              .min(1)
                              .max(2000)
                              .meta({ description: 'maxLength 2000 text' }),
                          )
                          .meta({
                            description:
                              'Optional additional notes to supplement the Tier/band details',
                          })
                          .exactOptional(),
                        OverdraftFeesCharges: z
                          .array(
                            z
                              .object({
                                OverdraftFeeChargeCap: z
                                  .array(
                                    z
                                      .object({
                                        FeeType: z
                                          .array(
                                            z
                                              .enum([
                                                'ArrangedOverdraft',
                                                'EmergencyBorrowing',
                                                'BorrowingItem',
                                                'OverdraftRenewal',
                                                'AnnualReview',
                                                'OverdraftSetup',
                                                'Surcharge',
                                                'TempOverdraft',
                                                'UnauthorisedBorrowing',
                                                'UnauthorisedPaidTrans',
                                                'Other',
                                                'UnauthorisedUnpaidTrans',
                                              ])
                                              .meta({ description: 'Overdraft fee type' }),
                                          )
                                          .min(1)
                                          .meta({
                                            description: 'Fee/charge type which is being capped',
                                          }),
                                        OverdraftControlIndicator: z
                                          .boolean()
                                          .meta({
                                            description:
                                              'Specifies for the overdraft control feature/benefit',
                                          })
                                          .exactOptional(),
                                        MinMaxType: z
                                          .enum(['Minimum', 'Maximum'])
                                          .meta({
                                            description:
                                              'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                                          }),
                                        FeeCapOccurrence: z
                                          .float32()
                                          .meta({
                                            description:
                                              'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                                          })
                                          .exactOptional(),
                                        FeeCapAmount: z
                                          .string()
                                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                                          .meta({
                                            description: 'Cap amount charged for a fee/charge',
                                          })
                                          .exactOptional(),
                                        CappingPeriod: z
                                          .enum([
                                            'AcademicTerm',
                                            'Day',
                                            'Half Year',
                                            'Month',
                                            'Quarter',
                                            'Week',
                                            'Year',
                                          ])
                                          .meta({
                                            description:
                                              'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                          })
                                          .exactOptional(),
                                        Notes: z
                                          .array(
                                            z
                                              .string()
                                              .min(1)
                                              .max(2000)
                                              .meta({ description: 'maxLength 2000 text' }),
                                          )
                                          .meta({
                                            description:
                                              'Notes related to Overdraft fee charge cap',
                                          })
                                          .exactOptional(),
                                        OtherFeeType: z
                                          .array(
                                            z
                                              .object({
                                                Code: z
                                                  .string()
                                                  .regex(/^\w{0,4}$/)
                                                  .min(0)
                                                  .max(4)
                                                  .meta({
                                                    description:
                                                      'The four letter Mnemonic used within an XML file to identify a code',
                                                  })
                                                  .exactOptional(),
                                                Name: z
                                                  .string()
                                                  .min(1)
                                                  .max(70)
                                                  .meta({
                                                    description:
                                                      'Long name associated with the code',
                                                  }),
                                                Description: z
                                                  .string()
                                                  .min(1)
                                                  .max(350)
                                                  .meta({
                                                    description:
                                                      'Description to describe the purpose of the code',
                                                  }),
                                              })
                                              .meta({
                                                description:
                                                  'Other fee type code which is not available in the standard code set',
                                              }),
                                          )
                                          .meta({
                                            description:
                                              'Other fee type code which is not available in the standard code set',
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description:
                                          'Details about any caps (maximum charges) that apply to a particular fee/charge',
                                      }),
                                  )
                                  .meta({
                                    description:
                                      'Details about any caps (maximum charges) that apply to a particular fee/charge',
                                  })
                                  .exactOptional(),
                                OverdraftFeeChargeDetail: z
                                  .array(
                                    z
                                      .object({
                                        FeeType: z
                                          .enum([
                                            'ArrangedOverdraft',
                                            'EmergencyBorrowing',
                                            'BorrowingItem',
                                            'OverdraftRenewal',
                                            'AnnualReview',
                                            'OverdraftSetup',
                                            'Surcharge',
                                            'TempOverdraft',
                                            'UnauthorisedBorrowing',
                                            'UnauthorisedPaidTrans',
                                            'Other',
                                            'UnauthorisedUnpaidTrans',
                                          ])
                                          .meta({ description: 'Overdraft fee type' }),
                                        OverdraftControlIndicator: z
                                          .boolean()
                                          .meta({
                                            description:
                                              'Specifies for the overdraft control feature/benefit',
                                          })
                                          .exactOptional(),
                                        IncrementalBorrowingAmount: z
                                          .string()
                                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                                          .meta({
                                            description:
                                              'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
                                          })
                                          .exactOptional(),
                                        FeeAmount: z
                                          .string()
                                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                                          .meta({
                                            description:
                                              'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
                                          })
                                          .exactOptional(),
                                        FeeRate: z
                                          .string()
                                          .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                                          .meta({
                                            description:
                                              'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                          })
                                          .exactOptional(),
                                        FeeRateType: z
                                          .enum(['LinkedBaseRate', 'Gross', 'Net', 'Other'])
                                          .meta({
                                            description:
                                              'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                          })
                                          .exactOptional(),
                                        ApplicationFrequency: z
                                          .enum([
                                            'AccountClosing',
                                            'AccountOpening',
                                            'AcademicTerm',
                                            'ChargingPeriod',
                                            'Daily',
                                            'PerItem',
                                            'Monthly',
                                            'OnAccountAnniversary',
                                            'Other',
                                            'PerHour',
                                            'PerOccurrence',
                                            'PerSheet',
                                            'PerTransaction',
                                            'PerTransactionAmount',
                                            'PerTransactionPercentage',
                                            'Quarterly',
                                            'SixMonthly',
                                            'StatementMonthly',
                                            'Weekly',
                                            'Yearly',
                                          ])
                                          .meta({
                                            description:
                                              'Frequency at which the overdraft charge is applied to the account',
                                          }),
                                        CalculationFrequency: z
                                          .enum([
                                            'AccountClosing',
                                            'AccountOpening',
                                            'AcademicTerm',
                                            'ChargingPeriod',
                                            'Daily',
                                            'PerItem',
                                            'Monthly',
                                            'OnAccountAnniversary',
                                            'Other',
                                            'PerHour',
                                            'PerOccurrence',
                                            'PerSheet',
                                            'PerTransaction',
                                            'PerTransactionAmount',
                                            'PerTransactionPercentage',
                                            'Quarterly',
                                            'SixMonthly',
                                            'StatementMonthly',
                                            'Weekly',
                                            'Yearly',
                                          ])
                                          .meta({
                                            description:
                                              'How often is the overdraft fee/charge calculated for the account.',
                                          })
                                          .exactOptional(),
                                        Notes: z
                                          .array(
                                            z
                                              .string()
                                              .min(1)
                                              .max(2000)
                                              .meta({ description: 'maxLength 2000 text' }),
                                          )
                                          .meta({
                                            description:
                                              'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                          })
                                          .exactOptional(),
                                        OtherFeeType: z
                                          .strictObject({
                                            Code: z
                                              .string()
                                              .regex(/^\w{0,4}$/)
                                              .min(0)
                                              .max(4)
                                              .meta({
                                                description:
                                                  'The four letter Mnemonic used within an XML file to identify a code',
                                              })
                                              .exactOptional(),
                                            Name: z
                                              .string()
                                              .min(1)
                                              .max(70)
                                              .meta({
                                                description: 'Long name associated with the code',
                                              }),
                                            Description: z
                                              .string()
                                              .min(1)
                                              .max(350)
                                              .meta({
                                                description:
                                                  'Description to describe the purpose of the code',
                                              }),
                                          })
                                          .meta({
                                            description:
                                              'Other Fee type which is not available in the standard code set',
                                          })
                                          .exactOptional(),
                                        OtherFeeRateType: z
                                          .strictObject({
                                            Code: z
                                              .string()
                                              .regex(/^\w{0,4}$/)
                                              .min(0)
                                              .max(4)
                                              .meta({
                                                description:
                                                  'The four letter Mnemonic used within an XML file to identify a code',
                                              })
                                              .exactOptional(),
                                            Name: z
                                              .string()
                                              .min(1)
                                              .max(70)
                                              .meta({
                                                description: 'Long name associated with the code',
                                              }),
                                            Description: z
                                              .string()
                                              .min(1)
                                              .max(350)
                                              .meta({
                                                description:
                                                  'Description to describe the purpose of the code',
                                              }),
                                          })
                                          .meta({
                                            description:
                                              'Other fee rate type code which is not available in the standard code set',
                                          })
                                          .exactOptional(),
                                        OtherApplicationFrequency: z
                                          .strictObject({
                                            Code: z
                                              .string()
                                              .regex(/^\w{0,4}$/)
                                              .min(0)
                                              .max(4)
                                              .meta({
                                                description:
                                                  'The four letter Mnemonic used within an XML file to identify a code',
                                              })
                                              .exactOptional(),
                                            Name: z
                                              .string()
                                              .min(1)
                                              .max(70)
                                              .meta({
                                                description: 'Long name associated with the code',
                                              }),
                                            Description: z
                                              .string()
                                              .min(1)
                                              .max(350)
                                              .meta({
                                                description:
                                                  'Description to describe the purpose of the code',
                                              }),
                                          })
                                          .meta({
                                            description:
                                              'Other application frequencies that are not available in the standard code list',
                                          })
                                          .exactOptional(),
                                        OtherCalculationFrequency: z
                                          .strictObject({
                                            Code: z
                                              .string()
                                              .regex(/^\w{0,4}$/)
                                              .min(0)
                                              .max(4)
                                              .meta({
                                                description:
                                                  'The four letter Mnemonic used within an XML file to identify a code',
                                              })
                                              .exactOptional(),
                                            Name: z
                                              .string()
                                              .min(1)
                                              .max(70)
                                              .meta({
                                                description: 'Long name associated with the code',
                                              }),
                                            Description: z
                                              .string()
                                              .min(1)
                                              .max(350)
                                              .meta({
                                                description:
                                                  'Description to describe the purpose of the code',
                                              }),
                                          })
                                          .meta({
                                            description:
                                              'Other calculation frequency which is not available in the standard code set.',
                                          })
                                          .exactOptional(),
                                        OverdraftFeeChargeCap: z
                                          .strictObject({
                                            FeeType: z
                                              .array(
                                                z
                                                  .enum([
                                                    'ArrangedOverdraft',
                                                    'EmergencyBorrowing',
                                                    'BorrowingItem',
                                                    'OverdraftRenewal',
                                                    'AnnualReview',
                                                    'OverdraftSetup',
                                                    'Surcharge',
                                                    'TempOverdraft',
                                                    'UnauthorisedBorrowing',
                                                    'UnauthorisedPaidTrans',
                                                    'Other',
                                                    'UnauthorisedUnpaidTrans',
                                                  ])
                                                  .meta({ description: 'Overdraft fee type' }),
                                              )
                                              .min(1)
                                              .meta({
                                                description:
                                                  'Fee/charge type which is being capped',
                                              }),
                                            OverdraftControlIndicator: z
                                              .boolean()
                                              .meta({
                                                description:
                                                  'Specifies for the overdraft control feature/benefit',
                                              })
                                              .exactOptional(),
                                            MinMaxType: z
                                              .enum(['Minimum', 'Maximum'])
                                              .meta({
                                                description:
                                                  'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                                              }),
                                            FeeCapOccurrence: z
                                              .float32()
                                              .meta({
                                                description:
                                                  'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                                              })
                                              .exactOptional(),
                                            FeeCapAmount: z
                                              .string()
                                              .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                                              .meta({
                                                description: 'Cap amount charged for a fee/charge',
                                              })
                                              .exactOptional(),
                                            CappingPeriod: z
                                              .enum([
                                                'AcademicTerm',
                                                'Day',
                                                'Half Year',
                                                'Month',
                                                'Quarter',
                                                'Week',
                                                'Year',
                                              ])
                                              .meta({
                                                description:
                                                  'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                              })
                                              .exactOptional(),
                                            Notes: z
                                              .array(
                                                z
                                                  .string()
                                                  .min(1)
                                                  .max(2000)
                                                  .meta({ description: 'maxLength 2000 text' }),
                                              )
                                              .meta({
                                                description:
                                                  'Notes related to Overdraft fee charge cap',
                                              })
                                              .exactOptional(),
                                            OtherFeeType: z
                                              .array(
                                                z
                                                  .object({
                                                    Code: z
                                                      .string()
                                                      .regex(/^\w{0,4}$/)
                                                      .min(0)
                                                      .max(4)
                                                      .meta({
                                                        description:
                                                          'The four letter Mnemonic used within an XML file to identify a code',
                                                      })
                                                      .exactOptional(),
                                                    Name: z
                                                      .string()
                                                      .min(1)
                                                      .max(70)
                                                      .meta({
                                                        description:
                                                          'Long name associated with the code',
                                                      }),
                                                    Description: z
                                                      .string()
                                                      .min(1)
                                                      .max(350)
                                                      .meta({
                                                        description:
                                                          'Description to describe the purpose of the code',
                                                      }),
                                                  })
                                                  .meta({
                                                    description:
                                                      'Other fee type code which is not available in the standard code set',
                                                  }),
                                              )
                                              .meta({
                                                description:
                                                  'Other fee type code which is not available in the standard code set',
                                              })
                                              .exactOptional(),
                                          })
                                          .meta({
                                            description:
                                              'Details about any caps (maximum charges) that apply to a particular fee/charge',
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({ description: 'Details about the fees/charges' }),
                                  )
                                  .min(1)
                                  .meta({ description: 'Details about the fees/charges' }),
                              })
                              .meta({ description: 'Overdraft fees and charges' }),
                          )
                          .meta({ description: 'Overdraft fees and charges' })
                          .exactOptional(),
                      })
                      .meta({
                        description: 'Provides overdraft details for a specific tier or band',
                      }),
                  )
                  .min(1)
                  .meta({ description: 'Provides overdraft details for a specific tier or band' }),
                OverdraftFeesCharges: z
                  .array(
                    z
                      .object({
                        OverdraftFeeChargeCap: z
                          .array(
                            z
                              .object({
                                FeeType: z
                                  .array(
                                    z
                                      .enum([
                                        'ArrangedOverdraft',
                                        'EmergencyBorrowing',
                                        'BorrowingItem',
                                        'OverdraftRenewal',
                                        'AnnualReview',
                                        'OverdraftSetup',
                                        'Surcharge',
                                        'TempOverdraft',
                                        'UnauthorisedBorrowing',
                                        'UnauthorisedPaidTrans',
                                        'Other',
                                        'UnauthorisedUnpaidTrans',
                                      ])
                                      .meta({ description: 'Overdraft fee type' }),
                                  )
                                  .min(1)
                                  .meta({ description: 'Fee/charge type which is being capped' }),
                                OverdraftControlIndicator: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'Specifies for the overdraft control feature/benefit',
                                  })
                                  .exactOptional(),
                                MinMaxType: z
                                  .enum(['Minimum', 'Maximum'])
                                  .meta({
                                    description:
                                      'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                                  }),
                                FeeCapOccurrence: z
                                  .float32()
                                  .meta({
                                    description:
                                      'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                                  })
                                  .exactOptional(),
                                FeeCapAmount: z
                                  .string()
                                  .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                                  .meta({ description: 'Cap amount charged for a fee/charge' })
                                  .exactOptional(),
                                CappingPeriod: z
                                  .enum([
                                    'AcademicTerm',
                                    'Day',
                                    'Half Year',
                                    'Month',
                                    'Quarter',
                                    'Week',
                                    'Year',
                                  ])
                                  .meta({
                                    description:
                                      'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                  })
                                  .exactOptional(),
                                Notes: z
                                  .array(
                                    z
                                      .string()
                                      .min(1)
                                      .max(2000)
                                      .meta({ description: 'maxLength 2000 text' }),
                                  )
                                  .meta({
                                    description: 'Notes related to Overdraft fee charge cap',
                                  })
                                  .exactOptional(),
                                OtherFeeType: z
                                  .array(
                                    z
                                      .object({
                                        Code: z
                                          .string()
                                          .regex(/^\w{0,4}$/)
                                          .min(0)
                                          .max(4)
                                          .meta({
                                            description:
                                              'The four letter Mnemonic used within an XML file to identify a code',
                                          })
                                          .exactOptional(),
                                        Name: z
                                          .string()
                                          .min(1)
                                          .max(70)
                                          .meta({
                                            description: 'Long name associated with the code',
                                          }),
                                        Description: z
                                          .string()
                                          .min(1)
                                          .max(350)
                                          .meta({
                                            description:
                                              'Description to describe the purpose of the code',
                                          }),
                                      })
                                      .meta({
                                        description:
                                          'Other fee type code which is not available in the standard code set',
                                      }),
                                  )
                                  .meta({
                                    description:
                                      'Other fee type code which is not available in the standard code set',
                                  })
                                  .exactOptional(),
                              })
                              .meta({
                                description:
                                  'Details about any caps (maximum charges) that apply to a particular fee/charge',
                              }),
                          )
                          .meta({
                            description:
                              'Details about any caps (maximum charges) that apply to a particular fee/charge',
                          })
                          .exactOptional(),
                        OverdraftFeeChargeDetail: z
                          .array(
                            z
                              .object({
                                FeeType: z
                                  .enum([
                                    'ArrangedOverdraft',
                                    'EmergencyBorrowing',
                                    'BorrowingItem',
                                    'OverdraftRenewal',
                                    'AnnualReview',
                                    'OverdraftSetup',
                                    'Surcharge',
                                    'TempOverdraft',
                                    'UnauthorisedBorrowing',
                                    'UnauthorisedPaidTrans',
                                    'Other',
                                    'UnauthorisedUnpaidTrans',
                                  ])
                                  .meta({ description: 'Overdraft fee type' }),
                                OverdraftControlIndicator: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'Specifies for the overdraft control feature/benefit',
                                  })
                                  .exactOptional(),
                                IncrementalBorrowingAmount: z
                                  .string()
                                  .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                                  .meta({
                                    description:
                                      'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
                                  })
                                  .exactOptional(),
                                FeeAmount: z
                                  .string()
                                  .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                                  .meta({
                                    description:
                                      'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
                                  })
                                  .exactOptional(),
                                FeeRate: z
                                  .string()
                                  .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                                  .meta({
                                    description:
                                      'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                  })
                                  .exactOptional(),
                                FeeRateType: z
                                  .enum(['LinkedBaseRate', 'Gross', 'Net', 'Other'])
                                  .meta({
                                    description:
                                      'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                  })
                                  .exactOptional(),
                                ApplicationFrequency: z
                                  .enum([
                                    'AccountClosing',
                                    'AccountOpening',
                                    'AcademicTerm',
                                    'ChargingPeriod',
                                    'Daily',
                                    'PerItem',
                                    'Monthly',
                                    'OnAccountAnniversary',
                                    'Other',
                                    'PerHour',
                                    'PerOccurrence',
                                    'PerSheet',
                                    'PerTransaction',
                                    'PerTransactionAmount',
                                    'PerTransactionPercentage',
                                    'Quarterly',
                                    'SixMonthly',
                                    'StatementMonthly',
                                    'Weekly',
                                    'Yearly',
                                  ])
                                  .meta({
                                    description:
                                      'Frequency at which the overdraft charge is applied to the account',
                                  }),
                                CalculationFrequency: z
                                  .enum([
                                    'AccountClosing',
                                    'AccountOpening',
                                    'AcademicTerm',
                                    'ChargingPeriod',
                                    'Daily',
                                    'PerItem',
                                    'Monthly',
                                    'OnAccountAnniversary',
                                    'Other',
                                    'PerHour',
                                    'PerOccurrence',
                                    'PerSheet',
                                    'PerTransaction',
                                    'PerTransactionAmount',
                                    'PerTransactionPercentage',
                                    'Quarterly',
                                    'SixMonthly',
                                    'StatementMonthly',
                                    'Weekly',
                                    'Yearly',
                                  ])
                                  .meta({
                                    description:
                                      'How often is the overdraft fee/charge calculated for the account.',
                                  })
                                  .exactOptional(),
                                Notes: z
                                  .array(
                                    z
                                      .string()
                                      .min(1)
                                      .max(2000)
                                      .meta({ description: 'maxLength 2000 text' }),
                                  )
                                  .meta({
                                    description:
                                      'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                  })
                                  .exactOptional(),
                                OtherFeeType: z
                                  .strictObject({
                                    Code: z
                                      .string()
                                      .regex(/^\w{0,4}$/)
                                      .min(0)
                                      .max(4)
                                      .meta({
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      })
                                      .exactOptional(),
                                    Name: z
                                      .string()
                                      .min(1)
                                      .max(70)
                                      .meta({ description: 'Long name associated with the code' }),
                                    Description: z
                                      .string()
                                      .min(1)
                                      .max(350)
                                      .meta({
                                        description:
                                          'Description to describe the purpose of the code',
                                      }),
                                  })
                                  .meta({
                                    description:
                                      'Other Fee type which is not available in the standard code set',
                                  })
                                  .exactOptional(),
                                OtherFeeRateType: z
                                  .strictObject({
                                    Code: z
                                      .string()
                                      .regex(/^\w{0,4}$/)
                                      .min(0)
                                      .max(4)
                                      .meta({
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      })
                                      .exactOptional(),
                                    Name: z
                                      .string()
                                      .min(1)
                                      .max(70)
                                      .meta({ description: 'Long name associated with the code' }),
                                    Description: z
                                      .string()
                                      .min(1)
                                      .max(350)
                                      .meta({
                                        description:
                                          'Description to describe the purpose of the code',
                                      }),
                                  })
                                  .meta({
                                    description:
                                      'Other fee rate type code which is not available in the standard code set',
                                  })
                                  .exactOptional(),
                                OtherApplicationFrequency: z
                                  .strictObject({
                                    Code: z
                                      .string()
                                      .regex(/^\w{0,4}$/)
                                      .min(0)
                                      .max(4)
                                      .meta({
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      })
                                      .exactOptional(),
                                    Name: z
                                      .string()
                                      .min(1)
                                      .max(70)
                                      .meta({ description: 'Long name associated with the code' }),
                                    Description: z
                                      .string()
                                      .min(1)
                                      .max(350)
                                      .meta({
                                        description:
                                          'Description to describe the purpose of the code',
                                      }),
                                  })
                                  .meta({
                                    description:
                                      'Other application frequencies that are not available in the standard code list',
                                  })
                                  .exactOptional(),
                                OtherCalculationFrequency: z
                                  .strictObject({
                                    Code: z
                                      .string()
                                      .regex(/^\w{0,4}$/)
                                      .min(0)
                                      .max(4)
                                      .meta({
                                        description:
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                      })
                                      .exactOptional(),
                                    Name: z
                                      .string()
                                      .min(1)
                                      .max(70)
                                      .meta({ description: 'Long name associated with the code' }),
                                    Description: z
                                      .string()
                                      .min(1)
                                      .max(350)
                                      .meta({
                                        description:
                                          'Description to describe the purpose of the code',
                                      }),
                                  })
                                  .meta({
                                    description:
                                      'Other calculation frequency which is not available in the standard code set.',
                                  })
                                  .exactOptional(),
                                OverdraftFeeChargeCap: z
                                  .strictObject({
                                    FeeType: z
                                      .array(
                                        z
                                          .enum([
                                            'ArrangedOverdraft',
                                            'EmergencyBorrowing',
                                            'BorrowingItem',
                                            'OverdraftRenewal',
                                            'AnnualReview',
                                            'OverdraftSetup',
                                            'Surcharge',
                                            'TempOverdraft',
                                            'UnauthorisedBorrowing',
                                            'UnauthorisedPaidTrans',
                                            'Other',
                                            'UnauthorisedUnpaidTrans',
                                          ])
                                          .meta({ description: 'Overdraft fee type' }),
                                      )
                                      .min(1)
                                      .meta({
                                        description: 'Fee/charge type which is being capped',
                                      }),
                                    OverdraftControlIndicator: z
                                      .boolean()
                                      .meta({
                                        description:
                                          'Specifies for the overdraft control feature/benefit',
                                      })
                                      .exactOptional(),
                                    MinMaxType: z
                                      .enum(['Minimum', 'Maximum'])
                                      .meta({
                                        description:
                                          'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                                      }),
                                    FeeCapOccurrence: z
                                      .float32()
                                      .meta({
                                        description:
                                          'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                                      })
                                      .exactOptional(),
                                    FeeCapAmount: z
                                      .string()
                                      .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                                      .meta({ description: 'Cap amount charged for a fee/charge' })
                                      .exactOptional(),
                                    CappingPeriod: z
                                      .enum([
                                        'AcademicTerm',
                                        'Day',
                                        'Half Year',
                                        'Month',
                                        'Quarter',
                                        'Week',
                                        'Year',
                                      ])
                                      .meta({
                                        description:
                                          'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                      })
                                      .exactOptional(),
                                    Notes: z
                                      .array(
                                        z
                                          .string()
                                          .min(1)
                                          .max(2000)
                                          .meta({ description: 'maxLength 2000 text' }),
                                      )
                                      .meta({
                                        description: 'Notes related to Overdraft fee charge cap',
                                      })
                                      .exactOptional(),
                                    OtherFeeType: z
                                      .array(
                                        z
                                          .object({
                                            Code: z
                                              .string()
                                              .regex(/^\w{0,4}$/)
                                              .min(0)
                                              .max(4)
                                              .meta({
                                                description:
                                                  'The four letter Mnemonic used within an XML file to identify a code',
                                              })
                                              .exactOptional(),
                                            Name: z
                                              .string()
                                              .min(1)
                                              .max(70)
                                              .meta({
                                                description: 'Long name associated with the code',
                                              }),
                                            Description: z
                                              .string()
                                              .min(1)
                                              .max(350)
                                              .meta({
                                                description:
                                                  'Description to describe the purpose of the code',
                                              }),
                                          })
                                          .meta({
                                            description:
                                              'Other fee type code which is not available in the standard code set',
                                          }),
                                      )
                                      .meta({
                                        description:
                                          'Other fee type code which is not available in the standard code set',
                                      })
                                      .exactOptional(),
                                  })
                                  .meta({
                                    description:
                                      'Details about any caps (maximum charges) that apply to a particular fee/charge',
                                  })
                                  .exactOptional(),
                              })
                              .meta({ description: 'Details about the fees/charges' }),
                          )
                          .min(1)
                          .meta({ description: 'Details about the fees/charges' }),
                      })
                      .meta({ description: 'Overdraft fees and charges details' }),
                  )
                  .meta({ description: 'Overdraft fees and charges details' })
                  .exactOptional(),
              })
              .meta({ description: 'Tier band set details' }),
          )
          .min(1)
          .meta({ description: 'Tier band set details' }),
      })
      .meta({ description: 'Details about Overdraft rates, fees & charges' })
      .exactOptional(),
    OtherFeesCharges: z
      .strictObject({
        FeeChargeDetail: z
          .array(
            z
              .object({
                FeeCategory: z
                  .enum(['Other', 'Servicing'])
                  .meta({
                    description: 'Categorisation of fees and charges into standard categories.',
                  }),
                FeeType: z
                  .enum([
                    'ServiceCAccountFee',
                    'ServiceCAccountFeeMonthly',
                    'ServiceCOther',
                    'Other',
                  ])
                  .meta({ description: 'Fee/Charge Type' }),
                FeeAmount: z
                  .string()
                  .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                  .meta({
                    description:
                      'Fee Amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                  })
                  .exactOptional(),
                FeeRate: z
                  .string()
                  .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                  .meta({
                    description:
                      'Rate charged for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
                  })
                  .exactOptional(),
                FeeRateType: z
                  .enum(['LinkedBaseRate', 'Gross', 'Net', 'Other'])
                  .meta({
                    description:
                      'Rate type for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
                  })
                  .exactOptional(),
                ApplicationFrequency: z
                  .enum([
                    'AccountClosing',
                    'AccountOpening',
                    'AcademicTerm',
                    'ChargingPeriod',
                    'Daily',
                    'PerItem',
                    'Monthly',
                    'OnAccountAnniversary',
                    'Other',
                    'PerHour',
                    'PerOccurrence',
                    'PerSheet',
                    'PerTransaction',
                    'PerTransactionAmount',
                    'PerTransactionPercentage',
                    'Quarterly',
                    'SixMonthly',
                    'StatementMonthly',
                    'Weekly',
                    'Yearly',
                  ])
                  .meta({ description: 'How frequently the fee/charge is applied to the account' }),
                CalculationFrequency: z
                  .enum([
                    'AccountClosing',
                    'AccountOpening',
                    'AcademicTerm',
                    'ChargingPeriod',
                    'Daily',
                    'PerItem',
                    'Monthly',
                    'OnAccountAnniversary',
                    'Other',
                    'PerHour',
                    'PerOccurrence',
                    'PerSheet',
                    'PerTransaction',
                    'PerTransactionAmount',
                    'PerTransactionPercentage',
                    'Quarterly',
                    'SixMonthly',
                    'StatementMonthly',
                    'Weekly',
                    'Yearly',
                  ])
                  .meta({ description: 'How frequently the fee/charge is calculated' })
                  .exactOptional(),
                Notes: z
                  .array(z.string().min(1).max(2000).meta({ description: 'maxLength 2000 text' }))
                  .meta({
                    description: 'Optional additional notes to supplement the fee/charge details.',
                  })
                  .exactOptional(),
                OtherFeeCategoryType: z
                  .strictObject({
                    Code: z
                      .string()
                      .regex(/^\w{0,4}$/)
                      .min(0)
                      .max(4)
                      .meta({
                        description:
                          'The four letter Mnemonic used within an XML file to identify a code',
                      })
                      .exactOptional(),
                    Name: z
                      .string()
                      .min(1)
                      .max(70)
                      .meta({ description: 'Long name associated with the code' }),
                    Description: z
                      .string()
                      .min(1)
                      .max(350)
                      .meta({ description: 'Description to describe the purpose of the code' }),
                  })
                  .exactOptional(),
                OtherFeeType: z
                  .strictObject({
                    Code: z
                      .string()
                      .regex(/^\w{0,4}$/)
                      .min(0)
                      .max(4)
                      .meta({
                        description:
                          'The four letter Mnemonic used within an XML file to identify a code',
                      })
                      .exactOptional(),
                    FeeCategory: z
                      .enum(['Other', 'Servicing'])
                      .meta({
                        description: 'Categorisation of fees and charges into standard categories.',
                      }),
                    Name: z
                      .string()
                      .min(1)
                      .max(70)
                      .meta({ description: 'Long name associated with the code' }),
                    Description: z
                      .string()
                      .min(1)
                      .max(350)
                      .meta({ description: 'Description to describe the purpose of the code' }),
                  })
                  .meta({
                    description:
                      'Other Fee/charge type which is not available in the standard code set',
                  })
                  .exactOptional(),
                OtherFeeRateType: z
                  .strictObject({
                    Code: z
                      .string()
                      .regex(/^\w{0,4}$/)
                      .min(0)
                      .max(4)
                      .meta({
                        description:
                          'The four letter Mnemonic used within an XML file to identify a code',
                      })
                      .exactOptional(),
                    Name: z
                      .string()
                      .min(1)
                      .max(70)
                      .meta({ description: 'Long name associated with the code' }),
                    Description: z
                      .string()
                      .min(1)
                      .max(350)
                      .meta({ description: 'Description to describe the purpose of the code' }),
                  })
                  .meta({
                    description:
                      'Other fee rate type which is not available in the standard code set',
                  })
                  .exactOptional(),
                OtherApplicationFrequency: z
                  .strictObject({
                    Code: z
                      .string()
                      .regex(/^\w{0,4}$/)
                      .min(0)
                      .max(4)
                      .meta({
                        description:
                          'The four letter Mnemonic used within an XML file to identify a code',
                      })
                      .exactOptional(),
                    Name: z
                      .string()
                      .min(1)
                      .max(70)
                      .meta({ description: 'Long name associated with the code' }),
                    Description: z
                      .string()
                      .min(1)
                      .max(350)
                      .meta({ description: 'Description to describe the purpose of the code' }),
                  })
                  .meta({
                    description:
                      'Other application frequencies not covered in the standard code list',
                  })
                  .exactOptional(),
                OtherCalculationFrequency: z
                  .strictObject({
                    Code: z
                      .string()
                      .regex(/^\w{0,4}$/)
                      .min(0)
                      .max(4)
                      .meta({
                        description:
                          'The four letter Mnemonic used within an XML file to identify a code',
                      })
                      .exactOptional(),
                    Name: z
                      .string()
                      .min(1)
                      .max(70)
                      .meta({ description: 'Long name associated with the code' }),
                    Description: z
                      .string()
                      .min(1)
                      .max(350)
                      .meta({ description: 'Description to describe the purpose of the code' }),
                  })
                  .meta({
                    description:
                      'Other calculation frequency which is not available in standard code set.',
                  })
                  .exactOptional(),
                FeeChargeCap: z
                  .array(
                    z
                      .object({
                        FeeType: z
                          .array(
                            z
                              .enum([
                                'ServiceCAccountFee',
                                'ServiceCAccountFeeMonthly',
                                'ServiceCOther',
                                'Other',
                              ])
                              .meta({ description: 'Fee/charge type which is being capped' }),
                          )
                          .min(1)
                          .meta({ description: 'Fee/charge type which is being capped' }),
                        MinMaxType: z
                          .enum(['Minimum', 'Maximum'])
                          .meta({
                            description:
                              'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                          }),
                        FeeCapOccurrence: z
                          .float32()
                          .meta({
                            description:
                              'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                          })
                          .exactOptional(),
                        FeeCapAmount: z
                          .string()
                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                          .meta({
                            description:
                              'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                          })
                          .exactOptional(),
                        CappingPeriod: z
                          .enum([
                            'AcademicTerm',
                            'Day',
                            'Half Year',
                            'Month',
                            'Quarter',
                            'Week',
                            'Year',
                          ])
                          .meta({
                            description:
                              'Period e.g. day, week, month etc. for which the fee/charge is capped',
                          })
                          .exactOptional(),
                        Notes: z
                          .array(
                            z
                              .string()
                              .min(1)
                              .max(2000)
                              .meta({ description: 'maxLength 2000 text' }),
                          )
                          .meta({
                            description: 'Free text for adding  extra details for fee charge cap',
                          })
                          .exactOptional(),
                        OtherFeeType: z
                          .array(
                            z
                              .object({
                                Code: z
                                  .string()
                                  .regex(/^\w{0,4}$/)
                                  .min(0)
                                  .max(4)
                                  .meta({
                                    description:
                                      'The four letter Mnemonic used within an XML file to identify a code',
                                  })
                                  .exactOptional(),
                                Name: z
                                  .string()
                                  .min(1)
                                  .max(70)
                                  .meta({ description: 'Long name associated with the code' }),
                                Description: z
                                  .string()
                                  .min(1)
                                  .max(350)
                                  .meta({
                                    description: 'Description to describe the purpose of the code',
                                  }),
                              })
                              .meta({
                                description:
                                  'Other fee type code which is not available in the standard code set',
                              }),
                          )
                          .meta({
                            description:
                              'Other fee type code which is not available in the standard code set',
                          })
                          .exactOptional(),
                      })
                      .meta({
                        description:
                          'Details about any caps (maximum charges) that apply to a particular fee/charge',
                      }),
                  )
                  .meta({
                    description:
                      'Details about any caps (maximum charges) that apply to a particular fee/charge',
                  })
                  .exactOptional(),
                FeeApplicableRange: z
                  .strictObject({
                    MinimumAmount: z
                      .string()
                      .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                      .meta({
                        description:
                          'Minimum Amount on which fee/charge is applicable (where it is expressed as an amount)',
                      })
                      .exactOptional(),
                    MaximumAmount: z
                      .string()
                      .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                      .meta({
                        description:
                          'Maximum Amount on which fee is applicable (where it is expressed as an amount)',
                      })
                      .exactOptional(),
                    MinimumRate: z
                      .string()
                      .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                      .meta({
                        description:
                          'Minimum rate on which fee/charge is applicable(where it is expressed as a rate)',
                      })
                      .exactOptional(),
                    MaximumRate: z
                      .string()
                      .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                      .meta({
                        description:
                          'Maximum rate on which fee/charge is applicable(where it is expressed as a rate)',
                      })
                      .exactOptional(),
                  })
                  .meta({
                    description: 'Range or amounts or rates for which the fee/charge applies',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Other fees/charges details' }),
          )
          .min(1)
          .meta({ description: 'Other fees/charges details' }),
        FeeChargeCap: z
          .array(
            z
              .object({
                FeeType: z
                  .array(
                    z
                      .enum([
                        'ServiceCAccountFee',
                        'ServiceCAccountFeeMonthly',
                        'ServiceCOther',
                        'Other',
                      ])
                      .meta({ description: 'Fee/charge type which is being capped' }),
                  )
                  .min(1)
                  .meta({ description: 'Fee/charge type which is being capped' }),
                MinMaxType: z
                  .enum(['Minimum', 'Maximum'])
                  .meta({
                    description:
                      'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                  }),
                FeeCapOccurrence: z
                  .float32()
                  .meta({
                    description:
                      'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                  })
                  .exactOptional(),
                FeeCapAmount: z
                  .string()
                  .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                  .meta({
                    description:
                      'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                  })
                  .exactOptional(),
                CappingPeriod: z
                  .enum(['AcademicTerm', 'Day', 'Half Year', 'Month', 'Quarter', 'Week', 'Year'])
                  .meta({
                    description:
                      'Period e.g. day, week, month etc. for which the fee/charge is capped',
                  })
                  .exactOptional(),
                Notes: z
                  .array(z.string().min(1).max(2000).meta({ description: 'maxLength 2000 text' }))
                  .meta({ description: 'Free text for adding  extra details for fee charge cap' })
                  .exactOptional(),
                OtherFeeType: z
                  .array(
                    z
                      .object({
                        Code: z
                          .string()
                          .regex(/^\w{0,4}$/)
                          .min(0)
                          .max(4)
                          .meta({
                            description:
                              'The four letter Mnemonic used within an XML file to identify a code',
                          })
                          .exactOptional(),
                        Name: z
                          .string()
                          .min(1)
                          .max(70)
                          .meta({ description: 'Long name associated with the code' }),
                        Description: z
                          .string()
                          .min(1)
                          .max(350)
                          .meta({ description: 'Description to describe the purpose of the code' }),
                      })
                      .meta({
                        description:
                          'Other fee type code which is not available in the standard code set',
                      }),
                  )
                  .meta({
                    description:
                      'Other fee type code which is not available in the standard code set',
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'Details about any caps (maximum charges) that apply to a particular fee/charge',
              }),
          )
          .meta({
            description:
              'Details about any caps (maximum charges) that apply to a particular fee/charge',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Contains details of fees and charges which are not associated with either borrowing or features/benefits',
      })
      .exactOptional(),
  })
  .meta({ ref: 'OBPCAData1' })

export type OBPCAData1 = z.infer<typeof OBPCAData1Schema>

export const PartyIdSchema = z
  .string()
  .min(1)
  .max(40)
  .meta({
    description:
      'A unique and immutable identifier used to identify the customer resource. This identifier has no meaning to the account owner.',
    examples: ['PXSIF023'],
  })
  .meta({ ref: 'PartyId' })

export type PartyId = z.infer<typeof PartyIdSchema>

export const PartyNumberSchema = z
  .string()
  .min(1)
  .max(35)
  .meta({
    description: 'Number assigned by an agent to identify its customer.',
    examples: ['20202002'],
  })
  .meta({ ref: 'PartyNumber' })

export type PartyNumber = z.infer<typeof PartyNumberSchema>

export const PhoneNumber0Schema = z
  .string()
  .regex(/\+[0-9]{1,3}-[0-9()+\-]{1,30}/)
  .meta({
    description:
      'Collection of information that identifies a phone number, as defined by telecom services.',
    examples: ['+44-2079460000'],
  })
  .meta({ ref: 'PhoneNumber_0' })

export type PhoneNumber0 = z.infer<typeof PhoneNumber0Schema>

export const PhoneNumber1Schema = z
  .string()
  .regex(/\+[0-9]{1,3}-[0-9()+\-]{1,30}/)
  .meta({
    description:
      'Collection of information that identifies a mobile phone number, as defined by telecom services.',
    examples: ['+44-7700900000'],
  })
  .meta({ ref: 'PhoneNumber_1' })

export type PhoneNumber1 = z.infer<typeof PhoneNumber1Schema>

export const OBPartyRelationships1Schema = z
  .object({
    Account: z
      .object({
        Related: z
          .url()
          .meta({
            description: 'Absolute URI to the related resource.',
            examples: ['https://api.alphabank.com/open-banking/v4.0/aisp/accounts/89019'],
          }),
        Id: z
          .string()
          .min(1)
          .max(40)
          .meta({
            description:
              'Unique identification as assigned by the ASPSP to uniquely identify the related resource.',
            examples: ['89019'],
          }),
      })
      .meta({ description: 'Relationship to the Account resource.' })
      .exactOptional(),
  })
  .meta({ description: "The Party's relationships with other resources." })
  .meta({ ref: 'OBPartyRelationships1' })

export type OBPartyRelationships1 = z.infer<typeof OBPartyRelationships1Schema>

export const OBParty2Schema = z
  .strictObject({
    PartyId: PartyIdSchema,
    PartyNumber: PartyNumberSchema.exactOptional(),
    PartyType: OBInternalPartyType1CodeSchema.exactOptional(),
    Name: Name3Schema.exactOptional(),
    FullLegalName: FullLegalNameSchema.exactOptional(),
    LegalStructure: OBInternalLegalStructureType1CodeSchema.exactOptional(),
    LEI: LEISchema.exactOptional(),
    BeneficialOwnership: z
      .boolean()
      .meta({
        description: "A flag to indicate a party's beneficial ownership of the related account",
      })
      .exactOptional(),
    AccountRole: OBInternalAccountRole1CodeSchema.exactOptional(),
    EmailAddress: EmailAddressSchema.exactOptional(),
    Phone: PhoneNumber0Schema.exactOptional(),
    Mobile: PhoneNumber1Schema.exactOptional(),
    Relationships: OBPartyRelationships1Schema.exactOptional(),
    Address: z.array(OBPostalAddress7Schema).exactOptional(),
  })
  .meta({ ref: 'OBParty2' })

export type OBParty2 = z.infer<typeof OBParty2Schema>

export const OBRate10Schema = z
  .number()
  .meta({
    description:
      'Rate charged for Statement Fee (where it is charged in terms of a rate rather than an amount)',
    examples: [0.05],
  })
  .meta({ ref: 'OBRate1_0' })

export type OBRate10 = z.infer<typeof OBRate10Schema>

export const OBRate11Schema = z
  .number()
  .meta({
    description:
      'Rate for Statement Interest (where it is applicable in terms of a rate rather than an amount)',
    examples: [0.05],
  })
  .meta({ ref: 'OBRate1_1' })

export type OBRate11 = z.infer<typeof OBRate11Schema>

export const OBReadAccount6Schema = z
  .strictObject({
    Data: z.object({ Account: z.array(OBAccount6Schema).exactOptional() }),
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'OBReadAccount6' })

export type OBReadAccount6 = z.infer<typeof OBReadAccount6Schema>

export const OBReadBalance1Schema = z
  .strictObject({
    Data: z.object({
      Balance: z
        .array(
          z
            .object({
              AccountId: AccountIdSchema,
              CreditDebitIndicator: OBCreditDebitCode2Schema,
              Type: OBBalanceType1CodeSchema,
              DateTime: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'Indicates the date (and time) of the balance. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              Amount: z
                .object({
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCode1Schema,
                  SubType: z
                    .enum(['BCUR', 'LCUR'])
                    .default('BCUR')
                    .meta({
                      description:
                        'Balance sub type, in a coded form. Default if not specified is BCUR of the account',
                    })
                    .exactOptional(),
                })
                .meta({ description: 'Amount of money of the cash balance.' }),
              CreditLine: z
                .array(
                  z
                    .object({
                      Included: z
                        .boolean()
                        .meta({
                          description:
                            'Indicates whether or not the credit line is included in the balance of the account.\nUsage: If not present, credit line is not included in the balance amount of the account.',
                        }),
                      Type: z
                        .enum(['Available', 'Credit', 'Emergency', 'Pre-Agreed', 'Temporary'])
                        .meta({
                          description:
                            'Limit type, in a coded form. <br /> For a full list of enumeration values refer to `OBInternalLimitType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
                        })
                        .exactOptional(),
                      Amount: z
                        .object({
                          Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                          Currency: ActiveOrHistoricCurrencyCode1Schema,
                        })
                        .meta({ description: 'Amount of money of the credit line.' })
                        .exactOptional(),
                    })
                    .meta({
                      description: 'Set of elements used to provide details on the credit line.',
                    }),
                )
                .exactOptional(),
              LocalAmount: z
                .object({
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCode1Schema,
                  SubType: z
                    .enum(['BCUR', 'LCUR'])
                    .default('LCUR')
                    .meta({
                      description:
                        'Balance sub type, in a coded form. Default if not specified is LCUR of the account',
                    })
                    .exactOptional(),
                })
                .meta({
                  description:
                    'Optional component providing the equivalent of Amount in local currency. Default is Local Currency (LCUR) if not specified',
                })
                .exactOptional(),
            })
            .meta({ description: 'Set of elements used to define the balance details.' }),
        )
        .min(1),
      TotalValue: z
        .object({
          Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
          Currency: ActiveOrHistoricCurrencyCode1Schema,
        })
        .meta({ description: 'Combined sum of all Amounts in the accounts base currency' })
        .exactOptional(),
    }),
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'OBReadBalance1' })

export type OBReadBalance1 = z.infer<typeof OBReadBalance1Schema>

export const OBReadBeneficiary5Schema = z
  .object({
    Data: z.object({ Beneficiary: z.array(OBBeneficiary5Schema).exactOptional() }),
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'OBReadBeneficiary5' })

export type OBReadBeneficiary5 = z.infer<typeof OBReadBeneficiary5Schema>

export const OBRisk2Schema = z
  .strictObject({})
  .meta({
    description:
      'The Risk section is sent by the initiating party to the ASPSP. <br />\nIt is used to specify additional details for risk scoring for Account Info.',
  })
  .meta({ ref: 'OBRisk2' })

export type OBRisk2 = z.infer<typeof OBRisk2Schema>

export const OBReadConsent1Schema = z
  .object({
    Data: z.object({
      Permissions: z
        .array(
          z
            .enum([
              'ReadAccountsBasic',
              'ReadAccountsDetail',
              'ReadBalances',
              'ReadBeneficiariesBasic',
              'ReadBeneficiariesDetail',
              'ReadDirectDebits',
              'ReadOffers',
              'ReadPAN',
              'ReadParty',
              'ReadPartyPSU',
              'ReadProducts',
              'ReadScheduledPaymentsBasic',
              'ReadScheduledPaymentsDetail',
              'ReadStandingOrdersBasic',
              'ReadStandingOrdersDetail',
              'ReadStatementsBasic',
              'ReadStatementsDetail',
              'ReadTransactionsBasic',
              'ReadTransactionsCredits',
              'ReadTransactionsDebits',
              'ReadTransactionsDetail',
            ])
            .meta({
              description:
                'Specifies the Open Banking account access data types. <br /> This is a list of the data clusters being consented by the PSU, and requested for authorisation with the ASPSP. <br /> For a full list of enumeration values refer to `OBInternalPermissions1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_internal_CodeSets)',
            }),
        )
        .min(1),
      ExpirationDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Specified date and time the permissions will expire.\nIf this is not populated, the permissions will be open ended. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      TransactionFromDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Specified start date and time for the transaction query period.\nIf this is not populated, the start date will be open ended, and data will be returned from the earliest available transaction. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      TransactionToDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Specified end date and time for the transaction query period.\nIf this is not populated, the end date will be open ended, and data will be returned to the latest available transaction. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
    }),
    Risk: OBRisk2Schema,
  })
  .meta({ ref: 'OBReadConsent1' })

export type OBReadConsent1 = z.infer<typeof OBReadConsent1Schema>

export const OBInternalConsentStatus1CodeSchema = z
  .enum(['AWAU', 'RJCT', 'AUTH', 'CANC', 'EXPD'])
  .meta({ description: 'Specifies the status of consent resource in code form.' })
  .meta({ ref: 'OBInternalConsentStatus1Code' })

export type OBInternalConsentStatus1Code = z.infer<typeof OBInternalConsentStatus1CodeSchema>

export const OBStatusReasonSchema = z
  .object({
    StatusReasonCode: z
      .string()
      .min(1)
      .max(4)
      .meta({
        description:
          'Specifies the status reason in a code form. \n For a full description see `OBExternalStatusReason1Code` [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
        examples: ['U004'],
      })
      .exactOptional(),
    StatusReasonDescription: z
      .string()
      .min(1)
      .max(500)
      .meta({
        description: 'Description supporting the StatusReasonCode.',
        examples: ['Permissions field is missing'],
      })
      .exactOptional(),
    Path: z
      .string()
      .min(1)
      .max(500)
      .meta({
        description:
          'Recommended but optional reference to JSON path if relevant to the StatusReasonCode.',
        examples: ['Data.Permissions'],
      })
      .exactOptional(),
  })
  .meta({ ref: 'OBStatusReason' })

export type OBStatusReason = z.infer<typeof OBStatusReasonSchema>

export const OBReadConsentResponse1Schema = z
  .strictObject({
    Data: z.object({
      ConsentId: z
        .string()
        .min(1)
        .max(128)
        .meta({
          description:
            'Unique identification as assigned to identify the account access consent resource.',
        }),
      CreationDateTime: CreationDateTimeSchema,
      Status: OBInternalConsentStatus1CodeSchema,
      StatusReason: z
        .array(OBStatusReasonSchema)
        .meta({ description: 'Specifies the status reason.' })
        .exactOptional(),
      StatusUpdateDateTime: StatusUpdateDateTimeSchema,
      Permissions: z
        .array(
          z
            .enum([
              'ReadAccountsBasic',
              'ReadAccountsDetail',
              'ReadBalances',
              'ReadBeneficiariesBasic',
              'ReadBeneficiariesDetail',
              'ReadDirectDebits',
              'ReadOffers',
              'ReadPAN',
              'ReadParty',
              'ReadPartyPSU',
              'ReadProducts',
              'ReadScheduledPaymentsBasic',
              'ReadScheduledPaymentsDetail',
              'ReadStandingOrdersBasic',
              'ReadStandingOrdersDetail',
              'ReadStatementsBasic',
              'ReadStatementsDetail',
              'ReadTransactionsBasic',
              'ReadTransactionsCredits',
              'ReadTransactionsDebits',
              'ReadTransactionsDetail',
            ])
            .meta({
              description:
                'Specifies the Open Banking account access data types. <br /> This is a list of the data clusters being consented by the PSU, and requested for authorisation with the ASPSP. <br /> For a full list of enumeration values refer to `OBInternalPermissions1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_internal_CodeSets)',
            }),
        )
        .min(1),
      ExpirationDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Specified date and time the permissions will expire.\nIf this is not populated, the permissions will be open ended. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      TransactionFromDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Specified start date and time for the transaction query period.\nIf this is not populated, the start date will be open ended, and data will be returned from the earliest available transaction. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
      TransactionToDateTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Specified end date and time for the transaction query period.\nIf this is not populated, the end date will be open ended, and data will be returned to the latest available transaction. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        })
        .exactOptional(),
    }),
    Risk: OBRisk2Schema,
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'OBReadConsentResponse1' })

export type OBReadConsentResponse1 = z.infer<typeof OBReadConsentResponse1Schema>

export const StatementIdSchema = z
  .string()
  .min(1)
  .max(40)
  .meta({
    description:
      'Unique identifier for the statement resource within a servicing institution. This identifier is both unique and immutable.',
    examples: ['8sfhke-sifhkeuf-97813'],
  })
  .meta({ ref: 'StatementId' })

export type StatementId = z.infer<typeof StatementIdSchema>

export const StatementReferenceSchema = z
  .string()
  .min(1)
  .max(35)
  .meta({
    description:
      'Unique reference for the statement. This reference may be optionally populated if available.',
    examples: ['002'],
  })
  .meta({ ref: 'StatementReference' })

export type StatementReference = z.infer<typeof StatementReferenceSchema>

export const StartDateTimeSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'Date and time at which the statement period starts. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    examples: ['2017-07-12T00:00:00+00:00'],
  })
  .meta({ ref: 'StartDateTime' })

export type StartDateTime = z.infer<typeof StartDateTimeSchema>

export const RateSchema = z
  .string()
  .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
  .max(40)
  .meta({ description: 'Rate associated with the statement rate type.', examples: ['0.224'] })
  .meta({ ref: 'Rate' })

export type Rate = z.infer<typeof RateSchema>

export const ValueSchema = z
  .string()
  .min(1)
  .max(40)
  .meta({ description: 'Value associated with the statement value type.' })
  .meta({ ref: 'Value' })

export type Value = z.infer<typeof ValueSchema>

export const OBStatement2Schema = z
  .strictObject({
    AccountId: AccountIdSchema,
    StatementId: StatementIdSchema.exactOptional(),
    StatementReference: StatementReferenceSchema.exactOptional(),
    Type: OBInternalStatementType1CodeSchema,
    StartDateTime: StartDateTimeSchema,
    EndDateTime: EndDateTimeSchema,
    CreationDateTime: CreationDateTimeSchema,
    StatementDescription: z
      .array(
        z
          .string()
          .min(1)
          .max(500)
          .meta({
            description: 'Other descriptions that may be available for the statement resource.',
            examples: ['August 2017 Statement'],
          }),
      )
      .exactOptional(),
    StatementBenefit: z
      .array(
        z
          .object({
            Type: OBInternalStatementBenefitType1CodeSchema,
            Amount: OBActiveOrHistoricCurrencyAndAmount5Schema,
          })
          .meta({
            description:
              'Set of elements used to provide details of a benefit or reward amount for the statement resource.',
          }),
      )
      .exactOptional(),
    StatementFee: z
      .array(
        z
          .object({
            Description: Description1Schema.exactOptional(),
            CreditDebitIndicator: OBCreditDebitCode0Schema,
            Type: OBInternalStatementFeeType1CodeSchema,
            Rate: OBRate10Schema.exactOptional(),
            RateType: OBInternalStatementFeeRateType1CodeSchema.exactOptional(),
            Frequency: OBInternalStatementFeeFrequency1CodeSchema.exactOptional(),
            Amount: OBActiveOrHistoricCurrencyAndAmount6Schema,
          })
          .meta({
            description:
              'Set of elements used to provide details of a fee for the statement resource.',
          }),
      )
      .exactOptional(),
    StatementInterest: z
      .array(
        z
          .object({
            Description: Description2Schema.exactOptional(),
            CreditDebitIndicator: OBCreditDebitCode0Schema,
            Type: OBInternalStatementInterestType1CodeSchema,
            Rate: OBRate11Schema.exactOptional(),
            RateType: OBInternalStatementInterestRateType1CodeSchema.exactOptional(),
            Frequency: OBInternalStatementInterestFrequency1CodeSchema.exactOptional(),
            Amount: OBActiveOrHistoricCurrencyAndAmount7Schema,
          })
          .meta({
            description:
              'Set of elements used to provide details of a generic interest amount related to the statement resource.',
          }),
      )
      .exactOptional(),
    StatementAmount: z
      .array(
        z
          .object({
            CreditDebitIndicator: OBCreditDebitCode0Schema,
            Type: OBInternalStatementAmountType1CodeSchema,
            Amount: z
              .object({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCode1Schema,
                SubType: z
                  .enum(['BCUR', 'LCUR'])
                  .default('BCUR')
                  .meta({
                    description:
                      'The amount in the domestic or base accounting currency. Default is Base Currency (BCUR) if not specified',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Amount of money of the cash balance.' }),
            LocalAmount: z
              .object({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCode1Schema,
                SubType: z
                  .enum(['BCUR', 'LCUR'])
                  .default('LCUR')
                  .meta({
                    description:
                      'The amount in the local market currency for which the asset is held. Default is Local Currency (LCUR) if not specified',
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'Optional component providing the equivalent of Amount in local currency.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Set of elements used to provide details of a generic amount for the statement resource.',
          }),
      )
      .exactOptional(),
    StatementDateTime: z
      .array(
        z
          .object({ DateTime: DateTimeSchema, Type: OBInternalStatementDateTimeType1CodeSchema })
          .meta({
            description:
              'Set of elements used to provide details of a generic date time for the statement resource.',
          }),
      )
      .exactOptional(),
    StatementRate: z
      .array(
        z
          .object({ Rate: RateSchema, Type: OBInternalStatementRateType1CodeSchema })
          .meta({
            description:
              'Set of elements used to provide details of a generic rate related to the statement resource.',
          }),
      )
      .exactOptional(),
    StatementValue: z
      .array(
        z
          .object({ Value: ValueSchema, Type: OBInternalStatementValueType1CodeSchema })
          .meta({
            description:
              'Set of elements used to provide details of a generic number value related to the statement resource.',
          }),
      )
      .exactOptional(),
    TotalValue: z
      .object({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCode1Schema,
      })
      .meta({ description: 'Combined sum of all Amounts in the accounts base currency' })
      .exactOptional(),
  })
  .meta({ description: 'Provides further details on a statement resource.' })
  .meta({ ref: 'OBStatement2' })

export type OBStatement2 = z.infer<typeof OBStatement2Schema>

export const OBReadDataStatement2Schema = z
  .strictObject({ Statement: z.array(OBStatement2Schema).exactOptional() })
  .meta({ ref: 'OBReadDataStatement2' })

export type OBReadDataStatement2 = z.infer<typeof OBReadDataStatement2Schema>

export const TransactionIdSchema = z
  .string()
  .min(1)
  .max(210)
  .meta({
    description:
      'Unique identifier for the transaction within a servicing institution. This identifier is both unique and immutable.',
  })
  .meta({ ref: 'TransactionId' })

export type TransactionId = z.infer<typeof TransactionIdSchema>

export const TransactionReferenceSchema = z
  .string()
  .min(1)
  .max(210)
  .meta({
    description:
      'Unique reference for the transaction. This reference is optionally populated, and may as an example be the FPID in the Faster Payments context.',
  })
  .meta({ ref: 'TransactionReference' })

export type TransactionReference = z.infer<typeof TransactionReferenceSchema>

export const ValueDateTimeSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'Date and time at which assets become available to the account owner in case of a credit entry, or cease to be available to the account owner in case of a debit transaction entry.\nUsage: If transaction entry status is pending and value date is present, then the value date refers to an expected/requested value date.\nFor transaction entries subject to availability/float and for which availability information is provided, the value date must not be used. In this case the availability component identifies the number of availability days. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
  })
  .meta({ ref: 'ValueDateTime' })

export type ValueDateTime = z.infer<typeof ValueDateTimeSchema>

export const TransactionInformationSchema = z
  .string()
  .min(1)
  .max(500)
  .meta({
    description:
      'Further details of the transaction. \nThis is the transaction narrative, which is unstructured text.',
  })
  .meta({ ref: 'TransactionInformation' })

export type TransactionInformation = z.infer<typeof TransactionInformationSchema>

export const ProprietaryBankTransactionCodeStructure1Schema = z
  .strictObject({
    Code: z
      .string()
      .min(1)
      .max(35)
      .meta({
        description: 'Proprietary bank transaction code to identify the underlying transaction.',
      }),
    Issuer: z
      .string()
      .min(1)
      .max(35)
      .meta({
        description: 'Identification of the issuer of the proprietary bank transaction code.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Set of elements to fully identify a proprietary bank transaction code.' })
  .meta({ ref: 'ProprietaryBankTransactionCodeStructure1' })

export type ProprietaryBankTransactionCodeStructure1 = z.infer<
  typeof ProprietaryBankTransactionCodeStructure1Schema
>

export const OBExtendedProprietaryBankTransactionCodeSchema = z
  .object({
    Code: z
      .string()
      .min(1)
      .max(35)
      .meta({
        description: 'Proprietary bank transaction code to identify the underlying transaction.',
      }),
    Issuer: z
      .string()
      .min(1)
      .max(35)
      .meta({
        description: 'Identification of the issuer of the proprietary bank transaction code.',
      })
      .exactOptional(),
    Description: z
      .string()
      .min(1)
      .max(500)
      .meta({ description: 'Description of the code and its usage on the ASPSP channel' })
      .exactOptional(),
  })
  .meta({
    description:
      'Additional proprietary bank transaction codes used by the ASPSP for the underlying transaction',
  })
  .meta({ ref: 'OBExtendedProprietaryBankTransactionCode' })

export type OBExtendedProprietaryBankTransactionCode = z.infer<
  typeof OBExtendedProprietaryBankTransactionCodeSchema
>

export const OBTransactionCashBalanceSchema = z
  .strictObject({
    CreditDebitIndicator: OBCreditDebitCode2Schema,
    Type: OBBalanceType1CodeSchema,
    Amount: z
      .object({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCode1Schema,
      })
      .meta({
        description:
          'Amount of money of the cash balance after a transaction entry is applied to the account..',
      }),
  })
  .meta({
    description:
      'Set of elements used to define the balance as a numerical representation of the net increases and decreases in an account after a transaction entry is applied to the account.',
  })
  .meta({ ref: 'OBTransactionCashBalance' })

export type OBTransactionCashBalance = z.infer<typeof OBTransactionCashBalanceSchema>

export const OBTransactionCardInstrument1Schema = z
  .strictObject({
    CardSchemeName: z
      .enum(['AmericanExpress', 'Diners', 'Discover', 'MasterCard', 'VISA'])
      .meta({
        description:
          'Name of the card scheme. <br />\nFor a full list of enumeration values refer to `OBInternalCardSchemeType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
      }),
    AuthorisationType: z
      .enum(['ConsumerDevice', 'Contactless', 'None', 'PIN'])
      .meta({
        description:
          'The card authorisation type. <br />\nFor a full list of enumeration values refer to `OBInternalCardAuthorisationType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
      })
      .exactOptional(),
    Name: z
      .string()
      .min(1)
      .max(70)
      .meta({ description: 'Name of the cardholder using the card instrument.' })
      .exactOptional(),
    Identification: z
      .string()
      .min(1)
      .max(34)
      .meta({
        description:
          'Identification assigned by an institution to identify the card instrument used in the transaction. This identification is known by the account owner, and may be masked.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Set of elements to describe the card instrument used in the transaction. <br />\nFor a full list of enumeration values refer to `OBInternalCardSchemeType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  })
  .meta({ ref: 'OBTransactionCardInstrument1' })

export type OBTransactionCardInstrument1 = z.infer<typeof OBTransactionCardInstrument1Schema>

export const OBTransaction6Schema = z
  .strictObject({
    AccountId: AccountIdSchema,
    TransactionId: TransactionIdSchema.exactOptional(),
    TransactionReference: TransactionReferenceSchema.exactOptional(),
    StatementReference: z.array(StatementReferenceSchema).exactOptional(),
    CreditDebitIndicator: OBCreditDebitCode1Schema,
    Status: ExternalEntryStatus1CodeSchema,
    TransactionMutability: OBInternalTransactionMutability1CodeSchema.exactOptional(),
    BookingDateTime: BookingDateTimeSchema,
    ValueDateTime: ValueDateTimeSchema.exactOptional(),
    TransactionInformation: TransactionInformationSchema.exactOptional(),
    AddressLine: AddressLineSchema.exactOptional(),
    Amount: OBActiveOrHistoricCurrencyAndAmount9Schema,
    ChargeAmount: OBActiveOrHistoricCurrencyAndAmount10Schema.exactOptional(),
    CurrencyExchange: OBCurrencyExchange5Schema.exactOptional(),
    BankTransactionCode: OBBankTransactionCodeStructure1Schema.exactOptional(),
    ProprietaryBankTransactionCode: ProprietaryBankTransactionCodeStructure1Schema.exactOptional(),
    ExtendedProprietaryBankTransactionCodes: z
      .array(OBExtendedProprietaryBankTransactionCodeSchema)
      .exactOptional(),
    Balance: OBTransactionCashBalanceSchema.exactOptional(),
    MerchantDetails: OBMerchantDetails1Schema.exactOptional(),
    CreditorAgent: OBBranchAndFinancialInstitutionIdentification61Schema.exactOptional(),
    CreditorAccount: OBCashAccount60Schema.exactOptional(),
    DebtorAgent: OBBranchAndFinancialInstitutionIdentification62Schema.exactOptional(),
    DebtorAccount: OBCashAccount61Schema.exactOptional(),
    CardInstrument: OBTransactionCardInstrument1Schema.exactOptional(),
    SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
    CategoryPurposeCode: ExternalCategoryPurpose1CodeSchema.exactOptional(),
    PaymentPurposeCode: OBExternalPurpose1CodeSchema.exactOptional(),
    UltimateCreditor: OBUltimateCreditor1Schema.exactOptional(),
    UltimateDebtor: OBUltimateDebtor1Schema.exactOptional(),
    IntermediaryAgent1: OBIntermediaryAgentSchema.exactOptional(),
    IntermediaryAgent2: OBIntermediaryAgentSchema.exactOptional(),
    IntermediaryAgent3: OBIntermediaryAgentSchema.exactOptional(),
  })
  .meta({ description: 'Provides further details on an entry in the report.' })
  .meta({ ref: 'OBTransaction6' })

export type OBTransaction6 = z.infer<typeof OBTransaction6Schema>

export const OBReadDataTransaction6Schema = z
  .strictObject({ Transaction: z.array(OBTransaction6Schema).exactOptional() })
  .meta({ ref: 'OBReadDataTransaction6' })

export type OBReadDataTransaction6 = z.infer<typeof OBReadDataTransaction6Schema>

export const PreviousPaymentDateTimeSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'Date of most recent direct debit collection. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
  })
  .meta({ ref: 'PreviousPaymentDateTime' })

export type PreviousPaymentDateTime = z.infer<typeof PreviousPaymentDateTimeSchema>

export const OBReadDirectDebit2Schema = z
  .strictObject({
    Data: z.object({
      DirectDebit: z
        .array(
          z
            .object({
              AccountId: AccountIdSchema,
              DirectDebitId: DirectDebitIdSchema.exactOptional(),
              DirectDebitStatusCode: ExternalMandateStatus1CodeSchema.exactOptional(),
              MandateRelatedInformation: OBMandateRelatedInformation1Schema.exactOptional(),
              Name: Name2Schema,
              PreviousPaymentDateTime: PreviousPaymentDateTimeSchema.exactOptional(),
              PreviousPaymentAmount: OBActiveOrHistoricCurrencyAndAmount0Schema.exactOptional(),
            })
            .meta({ description: 'Account to or from which a cash entry is made.' }),
        )
        .exactOptional(),
    }),
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'OBReadDirectDebit2' })

export type OBReadDirectDebit2 = z.infer<typeof OBReadDirectDebit2Schema>

export const OBReadOffer1Schema = z
  .strictObject({
    Data: z.object({
      Offer: z
        .array(
          z.object({
            AccountId: AccountIdSchema,
            OfferId: z
              .string()
              .min(1)
              .max(40)
              .meta({
                description:
                  'A unique and immutable identifier used to identify the offer resource. This identifier has no meaning to the account owner.',
                examples: ['Offer1'],
              })
              .exactOptional(),
            OfferType: z
              .enum([
                'BalanceTransfer',
                'LimitIncrease',
                'MoneyTransfer',
                'Other',
                'PromotionalRate',
              ])
              .meta({
                description:
                  'Offer type, in a coded form. For a full list of values refer to `OBExternalOfferType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
                examples: ['LimitIncrease'],
              })
              .exactOptional(),
            Description: z
              .string()
              .min(1)
              .max(500)
              .meta({
                description: 'Further details of the offer.',
                examples: ['Credit limit increase for the account up to £10000.00'],
              })
              .exactOptional(),
            StartDateTime: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'Date and time at which the offer starts. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                examples: ['2024-05-29T00:00:00Z'],
              })
              .exactOptional(),
            EndDateTime: z.iso
              .datetime({ offset: true })
              .meta({
                description:
                  'Date and time at which the offer ends. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                examples: ['2024-06-29T00:00:00Z'],
              })
              .exactOptional(),
            Rate: z
              .string()
              .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
              .meta({ description: 'Rate associated with the offer type.', examples: ['100.00'] })
              .exactOptional(),
            Value: z
              .int()
              .meta({ description: 'Value associated with the offer type.', examples: [10] })
              .exactOptional(),
            Term: z
              .string()
              .min(1)
              .max(500)
              .meta({
                description: 'Further details of the term of the offer.',
                examples: ['Starting first of the month and ending at the end of year'],
              })
              .exactOptional(),
            URL: z
              .string()
              .min(1)
              .max(256)
              .meta({
                description:
                  'URL (Uniform Resource Locator) where documentation on the offer can be found',
                examples: ['http://modelbank.com/offer/offer1'],
              })
              .exactOptional(),
            Amount: z
              .object({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCode1Schema,
              })
              .meta({ description: 'Amount of money associated with the offer type.' })
              .exactOptional(),
            Fee: z
              .object({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCode1Schema,
              })
              .meta({ description: 'Fee associated with the offer type.' })
              .exactOptional(),
          }),
        )
        .exactOptional(),
    }),
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'OBReadOffer1' })

export type OBReadOffer1 = z.infer<typeof OBReadOffer1Schema>

export const OBReadParty2Schema = z
  .strictObject({
    Data: z.object({ Party: OBParty2Schema.exactOptional() }),
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'OBReadParty2' })

export type OBReadParty2 = z.infer<typeof OBReadParty2Schema>

export const OBReadParty3Schema = z
  .strictObject({
    Data: z.object({ Party: z.array(OBParty2Schema).exactOptional() }),
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'OBReadParty3' })

export type OBReadParty3 = z.infer<typeof OBReadParty3Schema>

export const OBCodeMnemonicSchema = z
  .string()
  .regex(/^\w{0,4}$/)
  .meta({ description: 'The four letter Mnemonic used within an XML file to identify a code' })
  .meta({ ref: 'OB_CodeMnemonic' })

export type OBCodeMnemonic = z.infer<typeof OBCodeMnemonicSchema>

export const OBOtherCodeType10Schema = z
  .strictObject({
    Code: OBCodeMnemonicSchema.exactOptional(),
    Name: Name4Schema,
    Description: Description3Schema,
  })
  .meta({ ref: 'OB_OtherCodeType1_0' })

export type OBOtherCodeType10 = z.infer<typeof OBOtherCodeType10Schema>

export const OBInterestCalculationMethod1CodeSchema = z
  .enum(['ITCO', 'ITOT', 'ITSI'])
  .meta({ description: 'Methods of calculating interest' })
  .meta({ ref: 'OB_InterestCalculationMethod1Code' })

export type OBInterestCalculationMethod1Code = z.infer<
  typeof OBInterestCalculationMethod1CodeSchema
>

export const OBInterestFixedVariableType1CodeSchema = z
  .enum(['INFI', 'INVA'])
  .meta({ description: 'Type of interest rate, Fixed or Variable' })
  .meta({ ref: 'OB_InterestFixedVariableType1Code' })

export type OBInterestFixedVariableType1Code = z.infer<
  typeof OBInterestFixedVariableType1CodeSchema
>

export const OBOtherCodeType11Schema = z
  .strictObject({
    Code: OBCodeMnemonicSchema.exactOptional(),
    Name: Name4Schema,
    Description: Description3Schema,
  })
  .meta({
    description: 'Other application frequencies that are not available in the standard code list',
  })
  .meta({ ref: 'OB_OtherCodeType1_1' })

export type OBOtherCodeType11 = z.infer<typeof OBOtherCodeType11Schema>

export const OBOtherCodeType12Schema = z
  .strictObject({
    Code: OBCodeMnemonicSchema.exactOptional(),
    Name: Name4Schema,
    Description: Description3Schema,
  })
  .meta({
    description: 'Other calculation frequency which is not available in the standard code set.',
  })
  .meta({ ref: 'OB_OtherCodeType1_2' })

export type OBOtherCodeType12 = z.infer<typeof OBOtherCodeType12Schema>

export const OBMinMaxType1CodeSchema = z
  .enum(['FMMN', 'FMMX'])
  .meta({ description: 'Min Max type' })
  .meta({ ref: 'OB_MinMaxType1Code' })

export type OBMinMaxType1Code = z.infer<typeof OBMinMaxType1CodeSchema>

export const OBAmount10Schema = z
  .string()
  .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
  .meta({ description: 'Cap amount charged for a fee/charge' })
  .meta({ ref: 'OB_Amount1_0' })

export type OBAmount10 = z.infer<typeof OBAmount10Schema>

export const OBPeriod1CodeSchema = z
  .enum(['PACT', 'PDAY', 'PHYR', 'PMTH', 'PQTR', 'PWEK', 'PYER'])
  .meta({ description: 'Period e.g. day, week, month etc. for which the fee/charge is capped' })
  .meta({ ref: 'OB_Period1Code' })

export type OBPeriod1Code = z.infer<typeof OBPeriod1CodeSchema>

export const OBOverdraftFeeType1CodeSchema = z
  .enum([
    'FBAO',
    'FBAR',
    'FBEB',
    'FBIT',
    'FBOR',
    'FBOS',
    'FBSC',
    'FBTO',
    'FBUB',
    'FBUT',
    'FTOT',
    'FTUT',
  ])
  .meta({ description: 'Overdraft fee type' })
  .meta({ ref: 'OB_OverdraftFeeType1Code' })

export type OBOverdraftFeeType1Code = z.infer<typeof OBOverdraftFeeType1CodeSchema>

export const OBAmount11Schema = z
  .string()
  .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
  .meta({
    description:
      'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
  })
  .meta({ ref: 'OB_Amount1_1' })

export type OBAmount11 = z.infer<typeof OBAmount11Schema>

export const OBAmount12Schema = z
  .string()
  .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
  .meta({
    description:
      'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
  })
  .meta({ ref: 'OB_Amount1_2' })

export type OBAmount12 = z.infer<typeof OBAmount12Schema>

export const OBRate102Schema = z
  .string()
  .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
  .meta({
    description:
      'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
  })
  .meta({ ref: 'OB_Rate1_0' })

export type OBRate102 = z.infer<typeof OBRate102Schema>

export const OBInterestRateType1Code0Schema = z
  .enum(['INBB', 'INFR', 'INGR', 'INLR', 'INNE', 'INOT'])
  .meta({
    description:
      'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
  })
  .meta({ ref: 'OB_InterestRateType1Code_0' })

export type OBInterestRateType1Code0 = z.infer<typeof OBInterestRateType1Code0Schema>

export const OBFeeFrequency1Code0Schema = z
  .enum([
    'FEAC',
    'FEAO',
    'FECP',
    'FEDA',
    'FEHO',
    'FEI',
    'FEMO',
    'FEOA',
    'FEOT',
    'FEPC',
    'FEPH',
    'FEPO',
    'FEPS',
    'FEPT',
    'FEPTA',
    'FEPTP',
    'FEQU',
    'FESM',
    'FEST',
    'FEWE',
    'FEYE',
  ])
  .meta({ description: 'Frequency at which the overdraft charge is applied to the account' })
  .meta({ ref: 'OB_FeeFrequency1Code_0' })

export type OBFeeFrequency1Code0 = z.infer<typeof OBFeeFrequency1Code0Schema>

export const OBFeeFrequency1Code1Schema = z
  .enum([
    'FEAC',
    'FEAO',
    'FECP',
    'FEDA',
    'FEHO',
    'FEI',
    'FEMO',
    'FEOA',
    'FEOT',
    'FEPC',
    'FEPH',
    'FEPO',
    'FEPS',
    'FEPT',
    'FEPTA',
    'FEPTP',
    'FEQU',
    'FESM',
    'FEST',
    'FEWE',
    'FEYE',
  ])
  .meta({ description: 'How often is the overdraft fee/charge calculated for the account.' })
  .meta({ ref: 'OB_FeeFrequency1Code_1' })

export type OBFeeFrequency1Code1 = z.infer<typeof OBFeeFrequency1Code1Schema>

export const OBOtherCodeType13Schema = z
  .strictObject({
    Code: OBCodeMnemonicSchema.exactOptional(),
    Name: Name4Schema,
    Description: Description3Schema,
  })
  .meta({ description: 'Other Fee type which is not available in the standard code set' })
  .meta({ ref: 'OB_OtherCodeType1_3' })

export type OBOtherCodeType13 = z.infer<typeof OBOtherCodeType13Schema>

export const OBOtherCodeType14Schema = z
  .strictObject({
    Code: OBCodeMnemonicSchema.exactOptional(),
    Name: Name4Schema,
    Description: Description3Schema,
  })
  .meta({ description: 'Other fee rate type code which is not available in the standard code set' })
  .meta({ ref: 'OB_OtherCodeType1_4' })

export type OBOtherCodeType14 = z.infer<typeof OBOtherCodeType14Schema>

export const OBFeeType1CodeSchema = z
  .enum(['FEPF', 'FTOT', 'FYAF', 'FYAM', 'FYAQ', 'FYCP', 'FYDB', 'FYMI', 'FYXX'])
  .meta({ description: 'Fee/Charge Type' })
  .meta({ ref: 'OB_FeeType1Code' })

export type OBFeeType1Code = z.infer<typeof OBFeeType1CodeSchema>

export const OBAmount13Schema = z
  .string()
  .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
  .meta({
    description:
      'Fee Amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
  })
  .meta({ ref: 'OB_Amount1_3' })

export type OBAmount13 = z.infer<typeof OBAmount13Schema>

export const OBRate112Schema = z
  .string()
  .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
  .meta({
    description:
      'Rate charged for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
  })
  .meta({ ref: 'OB_Rate1_1' })

export type OBRate112 = z.infer<typeof OBRate112Schema>

export const OBInterestRateType1Code1Schema = z
  .enum(['INBB', 'INFR', 'INGR', 'INLR', 'INNE', 'INOT'])
  .meta({
    description:
      'Rate type for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
  })
  .meta({ ref: 'OB_InterestRateType1Code_1' })

export type OBInterestRateType1Code1 = z.infer<typeof OBInterestRateType1Code1Schema>

export const OBFeeFrequency1Code2Schema = z
  .enum([
    'FEAC',
    'FEAO',
    'FECP',
    'FEDA',
    'FEHO',
    'FEI',
    'FEMO',
    'FEOA',
    'FEOT',
    'FEPC',
    'FEPH',
    'FEPO',
    'FEPS',
    'FEPT',
    'FEPTA',
    'FEPTP',
    'FEQU',
    'FESM',
    'FEST',
    'FEWE',
    'FEYE',
  ])
  .meta({ description: 'How frequently the fee/charge is applied to the account' })
  .meta({ ref: 'OB_FeeFrequency1Code_2' })

export type OBFeeFrequency1Code2 = z.infer<typeof OBFeeFrequency1Code2Schema>

export const OBFeeFrequency1Code3Schema = z
  .enum([
    'FEAC',
    'FEAO',
    'FECP',
    'FEDA',
    'FEHO',
    'FEI',
    'FEMO',
    'FEOA',
    'FEOT',
    'FEPC',
    'FEPH',
    'FEPO',
    'FEPS',
    'FEPT',
    'FEPTA',
    'FEPTP',
    'FEQU',
    'FESM',
    'FEST',
    'FEWE',
    'FEYE',
  ])
  .meta({ description: 'How frequently the fee/charge is calculated' })
  .meta({ ref: 'OB_FeeFrequency1Code_3' })

export type OBFeeFrequency1Code3 = z.infer<typeof OBFeeFrequency1Code3Schema>

export const OBFeeCategory1CodeSchema = z
  .enum(['FCOT', 'FCRE', 'FCSV'])
  .meta({ description: 'Categorisation of fees and charges into standard categories.' })
  .meta({ ref: 'OB_FeeCategory1Code' })

export type OBFeeCategory1Code = z.infer<typeof OBFeeCategory1CodeSchema>

export const OBOtherFeeChargeDetailTypeSchema = z
  .strictObject({
    Code: OBCodeMnemonicSchema.exactOptional(),
    FeeCategory: OBFeeCategory1CodeSchema,
    Name: Name4Schema,
    Description: Description3Schema,
  })
  .meta({ description: 'Other Fee/charge type which is not available in the standard code set' })
  .meta({ ref: 'OB_OtherFeeChargeDetailType' })

export type OBOtherFeeChargeDetailType = z.infer<typeof OBOtherFeeChargeDetailTypeSchema>

export const OBOtherCodeType15Schema = z
  .strictObject({
    Code: OBCodeMnemonicSchema.exactOptional(),
    Name: Name4Schema,
    Description: Description3Schema,
  })
  .meta({ description: 'Other fee rate type which is not in the standard rate type list' })
  .meta({ ref: 'OB_OtherCodeType1_5' })

export type OBOtherCodeType15 = z.infer<typeof OBOtherCodeType15Schema>

export const OBOtherCodeType16Schema = z
  .strictObject({
    Code: OBCodeMnemonicSchema.exactOptional(),
    Name: Name4Schema,
    Description: Description3Schema,
  })
  .meta({ description: 'Other application frequencies not covered in the standard code list' })
  .meta({ ref: 'OB_OtherCodeType1_6' })

export type OBOtherCodeType16 = z.infer<typeof OBOtherCodeType16Schema>

export const OBOtherCodeType17Schema = z
  .strictObject({
    Code: OBCodeMnemonicSchema.exactOptional(),
    Name: Name4Schema,
    Description: Description3Schema,
  })
  .meta({ description: 'Other calculation frequency which is not available in standard code set.' })
  .meta({ ref: 'OB_OtherCodeType1_7' })

export type OBOtherCodeType17 = z.infer<typeof OBOtherCodeType17Schema>

export const OBAmount14Schema = z
  .string()
  .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
  .meta({
    description:
      'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
  })
  .meta({ ref: 'OB_Amount1_4' })

export type OBAmount14 = z.infer<typeof OBAmount14Schema>

export const OBFeeFrequency1Code4Schema = z
  .enum([
    'FEAC',
    'FEAO',
    'FECP',
    'FEDA',
    'FEHO',
    'FEI',
    'FEMO',
    'FEOA',
    'FEOT',
    'FEPC',
    'FEPH',
    'FEPO',
    'FEPS',
    'FEPT',
    'FEPTA',
    'FEPTP',
    'FEQU',
    'FESM',
    'FEST',
    'FEWE',
    'FEYE',
  ])
  .meta({ description: 'Period e.g. day, week, month etc. for which the fee/charge is capped' })
  .meta({ ref: 'OB_FeeFrequency1Code_4' })

export type OBFeeFrequency1Code4 = z.infer<typeof OBFeeFrequency1Code4Schema>

export const OBOtherCodeType18Schema = z
  .strictObject({
    Code: OBCodeMnemonicSchema.exactOptional(),
    Name: Name4Schema,
    Description: Description3Schema,
  })
  .meta({ description: 'Other fee rate type which is not available in the standard code set' })
  .meta({ ref: 'OB_OtherCodeType1_8' })

export type OBOtherCodeType18 = z.infer<typeof OBOtherCodeType18Schema>

export const OBReadProduct2Schema = z
  .strictObject({
    Data: z
      .object({
        Product: z
          .array(
            z
              .object({
                ProductName: z
                  .string()
                  .min(1)
                  .max(350)
                  .meta({
                    description:
                      'The name of the Product used for marketing purposes from a customer perspective. I.e. what the customer would recognise.',
                    examples: ['321 Product'],
                  })
                  .exactOptional(),
                ProductId: z
                  .string()
                  .min(1)
                  .max(40)
                  .meta({
                    description:
                      'Identifier within the parent organisation for the product. Must be unique in the organisation',
                    examples: ['51B'],
                  })
                  .exactOptional(),
                AccountId: AccountIdSchema,
                SecondaryProductId: z
                  .string()
                  .min(1)
                  .max(70)
                  .meta({
                    description:
                      'Any secondary Identification which supports Product Identifier to uniquely identify the current account banking products.',
                    examples: ['CA78'],
                  })
                  .exactOptional(),
                ProductType: z
                  .enum([
                    'BusinessCurrentAccount',
                    'CommercialCreditCard',
                    'Other',
                    'PersonalCurrentAccount',
                    'SMELoan',
                  ])
                  .meta({
                    description:
                      'Descriptive code for the product category.  For a full list refer to `OBInternalProductType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)<br /><br /> If ProductType - "Other" is chosen, the object OtherProductType must be populated with name, and description.',
                    examples: ['PersonalCurrentAccount'],
                  }),
                MarketingStateId: z
                  .string()
                  .min(1)
                  .max(35)
                  .meta({
                    description:
                      'Unique and unambiguous identification of a Product Marketing State.',
                    examples: ['22878123'],
                  })
                  .exactOptional(),
                OtherProductType: z
                  .object({
                    Name: z
                      .string()
                      .min(1)
                      .max(350)
                      .meta({
                        description: 'Name of "Other" product type.',
                        examples: ['e-Wallet'],
                      }),
                    Description: z
                      .string()
                      .min(1)
                      .max(350)
                      .meta({
                        description: 'Description of "Other" product type',
                        examples: ['Virtual wallet'],
                      }),
                    ProductDetails: z
                      .object({
                        Segment: z
                          .array(
                            z
                              .enum([
                                'GEAS',
                                'GEBA',
                                'GEBR',
                                'GEBU',
                                'GECI',
                                'GECS',
                                'GEFB',
                                'GEFG',
                                'GEG',
                                'GEGR',
                                'GEGS',
                                'GEOT',
                                'GEOV',
                                'GEPA',
                                'GEPR',
                                'GERE',
                                'GEST',
                                'GEYA',
                                'GEYO',
                                'PSCA',
                                'PSES',
                                'PSNC',
                                'PSNP',
                                'PSRG',
                                'PSSS',
                                'PSST',
                                'PSSW',
                              ])
                              .meta({
                                description:
                                  'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd ',
                              }),
                          )
                          .exactOptional(),
                        FeeFreeLength: z
                          .int()
                          .meta({ description: 'The length/duration of the fee free period' })
                          .exactOptional(),
                        FeeFreeLengthPeriod: z
                          .enum(['PACT', 'PDAY', 'PHYR', 'PMTH', 'PQTR', 'PWEK', 'PYER'])
                          .meta({
                            description:
                              'The unit of period (days, weeks, months etc.) of the promotional length',
                          })
                          .exactOptional(),
                        MonthlyMaximumCharge: z
                          .string()
                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                          .meta({
                            description:
                              'The maximum relevant charges that could accrue as defined fully in Part 7 of the CMA order',
                          })
                          .exactOptional(),
                        Notes: z
                          .array(
                            z
                              .string()
                              .min(1)
                              .max(2000)
                              .meta({
                                description:
                                  'Optional additional notes to supplement the Core product details',
                              }),
                          )
                          .exactOptional(),
                        OtherSegment: OBOtherCodeType10Schema.exactOptional(),
                      })
                      .exactOptional(),
                    CreditInterest: z
                      .object({
                        TierBandSet: z
                          .array(
                            z
                              .object({
                                TierBandMethod: z
                                  .enum(['INBA', 'INTI', 'INWH'])
                                  .meta({
                                    description:
                                      "The methodology of how credit interest is paid/applied. It can be:-\n1. Banded\nInterest rates are banded. i.e. Increasing rate on whole balance as balance increases.\n2. Tiered\nInterest rates are tiered. i.e. increasing rate for each tier as balance increases, but interest paid on tier fixed for that tier and not on whole balance.\n3. Whole\nThe same interest rate is applied irrespective of the product holder's account balance",
                                  }),
                                CalculationMethod:
                                  OBInterestCalculationMethod1CodeSchema.exactOptional(),
                                Destination: z
                                  .enum(['INOT', 'INPA', 'INSC'])
                                  .meta({
                                    description:
                                      'Describes whether accrued interest is payable only to the BCA or to another bank account',
                                  }),
                                Notes: z
                                  .array(
                                    z
                                      .string()
                                      .min(1)
                                      .max(2000)
                                      .meta({
                                        description:
                                          'Optional additional notes to supplement the Tier Band Set details',
                                      }),
                                  )
                                  .exactOptional(),
                                OtherCalculationMethod: OBOtherCodeType10Schema.exactOptional(),
                                OtherDestination: OBOtherCodeType10Schema.exactOptional(),
                                TierBand: z
                                  .array(
                                    z
                                      .object({
                                        Identification: z
                                          .string()
                                          .min(1)
                                          .max(35)
                                          .meta({
                                            description:
                                              'Unique and unambiguous identification of a  Tier Band for the Product.',
                                          })
                                          .exactOptional(),
                                        TierValueMinimum: z
                                          .string()
                                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                                          .meta({
                                            description:
                                              'Minimum deposit value for which the credit interest tier applies.',
                                          }),
                                        TierValueMaximum: z
                                          .string()
                                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                                          .meta({
                                            description:
                                              'Maximum deposit value for which the credit interest tier applies.',
                                          })
                                          .exactOptional(),
                                        CalculationFrequency: z
                                          .enum([
                                            'FQAT',
                                            'FQDY',
                                            'FQHY',
                                            'FQMY',
                                            'FQOT',
                                            'FQQY',
                                            'FQSD',
                                            'FQWY',
                                            'FQYY',
                                          ])
                                          .meta({
                                            description:
                                              'How often is credit interest calculated for the account.',
                                          })
                                          .exactOptional(),
                                        ApplicationFrequency: z
                                          .enum([
                                            'FQAT',
                                            'FQDY',
                                            'FQHY',
                                            'FQMY',
                                            'FQOT',
                                            'FQQY',
                                            'FQSD',
                                            'FQWY',
                                            'FQYY',
                                          ])
                                          .meta({
                                            description:
                                              "How often is interest applied to the Product for this tier/band i.e. how often the financial institution pays accumulated interest to the customer's account.",
                                          }),
                                        DepositInterestAppliedCoverage: z
                                          .enum(['INBA', 'INTI', 'INWH'])
                                          .meta({
                                            description: 'Amount on which Interest applied.',
                                          })
                                          .exactOptional(),
                                        FixedVariableInterestRateType:
                                          OBInterestFixedVariableType1CodeSchema,
                                        AER: z
                                          .string()
                                          .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                                          .meta({
                                            description:
                                              'The annual equivalent rate (AER) is interest that is calculated under the assumption that any interest paid is combined with the original balance and the next interest payment will be based on the slightly higher account balance. Overall, this means that interest can be compounded several times in a year depending on the number of times that interest payments are made. \nRead more: Annual Equivalent Rate (AER) http://www.investopedia.com/terms/a/aer.asp#ixzz4gfR7IO1A',
                                          }),
                                        BankInterestRateType: z
                                          .enum(['INBB', 'INFR', 'INGR', 'INLR', 'INNE', 'INOT'])
                                          .meta({
                                            description:
                                              "Interest rate types, other than AER, which financial institutions may use to describe the annual interest rate payable to the account holder's account.",
                                          })
                                          .exactOptional(),
                                        BankInterestRate: z
                                          .string()
                                          .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                                          .meta({ description: 'Bank Interest for the product' })
                                          .exactOptional(),
                                        Notes: z
                                          .array(
                                            z
                                              .string()
                                              .min(1)
                                              .max(2000)
                                              .meta({
                                                description:
                                                  'Optional additional notes to supplement the Tier Band details',
                                              }),
                                          )
                                          .exactOptional(),
                                        OtherBankInterestType: z
                                          .object({
                                            Code: OBCodeMnemonicSchema.exactOptional(),
                                            Name: Name4Schema,
                                            Description: Description3Schema,
                                          })
                                          .meta({
                                            description:
                                              'Other interest rate types which are not available in the standard code list',
                                          })
                                          .exactOptional(),
                                        OtherApplicationFrequency:
                                          OBOtherCodeType11Schema.exactOptional(),
                                        OtherCalculationFrequency:
                                          OBOtherCodeType12Schema.exactOptional(),
                                      })
                                      .meta({ description: 'Tier Band Details' }),
                                  )
                                  .min(1),
                              })
                              .meta({
                                description:
                                  'The group of tiers or bands for which credit interest can be applied.',
                              }),
                          )
                          .min(1),
                      })
                      .meta({
                        description:
                          'Details about the interest that may be payable to the Account holders',
                      })
                      .exactOptional(),
                    Overdraft: z
                      .object({
                        Notes: z
                          .array(
                            z
                              .string()
                              .min(1)
                              .max(2000)
                              .meta({ description: 'Associated Notes about the overdraft rates' }),
                          )
                          .exactOptional(),
                        OverdraftTierBandSet: z
                          .array(
                            z
                              .object({
                                TierBandMethod: z
                                  .enum(['INBA', 'INTI', 'INWH'])
                                  .meta({
                                    description:
                                      "The methodology of how overdraft is charged. It can be:\n'Whole'  Where the same charge/rate is applied to the entirety of the overdraft balance (where charges are applicable). \n'Tiered' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount tiers defined by the lending financial organisation\n'Banded' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount bands defined by a government organisation.",
                                  }),
                                OverdraftType: z
                                  .enum(['OVCO', 'OVOD', 'OVOT'])
                                  .meta({
                                    description:
                                      "An overdraft can either be 'committed' which means that the facility cannot be withdrawn without reasonable notification before it's agreed end date, or 'on demand' which means that the financial institution can demand repayment at any point in time.",
                                  })
                                  .exactOptional(),
                                Identification: z
                                  .string()
                                  .min(1)
                                  .max(35)
                                  .meta({
                                    description:
                                      'Unique and unambiguous identification of a  Tier Band for a overdraft product.',
                                  })
                                  .exactOptional(),
                                AuthorisedIndicator: z
                                  .boolean()
                                  .meta({
                                    description:
                                      'Indicates if the Overdraft is authorised (Y) or unauthorised (N)',
                                  })
                                  .exactOptional(),
                                BufferAmount: z
                                  .string()
                                  .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                                  .meta({
                                    description:
                                      'When a customer exceeds their credit limit, a financial institution will not charge the customer unauthorised overdraft charges if they do not exceed by more than the buffer amount. Note: Authorised overdraft charges may still apply.',
                                  })
                                  .exactOptional(),
                                Notes: z
                                  .array(
                                    z
                                      .string()
                                      .min(1)
                                      .max(2000)
                                      .meta({
                                        description:
                                          'Optional additional notes to supplement the overdraft Tier Band Set details',
                                      }),
                                  )
                                  .exactOptional(),
                                OverdraftTierBand: z
                                  .array(
                                    z
                                      .object({
                                        Identification: z
                                          .string()
                                          .min(1)
                                          .max(35)
                                          .meta({
                                            description:
                                              'Unique and unambiguous identification of a  Tier Band for a overdraft.',
                                          })
                                          .exactOptional(),
                                        TierValueMin: z
                                          .string()
                                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                                          .meta({
                                            description: 'Minimum value of Overdraft Tier/Band',
                                          }),
                                        TierValueMax: z
                                          .string()
                                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                                          .meta({
                                            description: 'Maximum value of Overdraft Tier/Band',
                                          })
                                          .exactOptional(),
                                        EAR: z
                                          .string()
                                          .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                                          .meta({
                                            description:
                                              'EAR means Effective Annual Rate and/or Equivalent Annual Rate (frequently\nused interchangeably), being the actual annual interest rate of an Overdraft.',
                                          })
                                          .exactOptional(),
                                        AgreementLengthMin: z
                                          .int()
                                          .meta({
                                            description:
                                              'Specifies the minimum length of a band for a fixed overdraft agreement',
                                          })
                                          .exactOptional(),
                                        AgreementLengthMax: z
                                          .int()
                                          .meta({
                                            description:
                                              'Specifies the maximum length of a band for a fixed overdraft agreement',
                                          })
                                          .exactOptional(),
                                        AgreementPeriod: z
                                          .enum([
                                            'PACT',
                                            'PDAY',
                                            'PHYR',
                                            'PMTH',
                                            'PQTR',
                                            'PWEK',
                                            'PYER',
                                          ])
                                          .meta({
                                            description:
                                              'Specifies the period of a fixed length overdraft agreement',
                                          })
                                          .exactOptional(),
                                        OverdraftInterestChargingCoverage: z
                                          .enum(['INBA', 'INTI', 'INWH'])
                                          .meta({
                                            description:
                                              'Refers to which interest rate is applied when interests are tiered. For example, if an overdraft balance is  2k and the interest tiers are:- 0- 500 0.1%, 500-1000 0.2%, 1000-10000 0.5%, then the applicable interest rate could either be 0.5% of the entire balance (since the account balance sits in the top interest tier) or (0.1%*500)+(0.2%*500)+(0.5%*1000). In the 1st situation, we say the interest is applied to the  Whole  of the account balance,  and in the 2nd that it is  Tiered .',
                                          })
                                          .exactOptional(),
                                        BankGuaranteedIndicator: z
                                          .boolean()
                                          .meta({
                                            description:
                                              'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it s part of a government scheme, or whether the rate may vary dependent on the applicant s circumstances.',
                                          })
                                          .exactOptional(),
                                        Notes: z
                                          .array(
                                            z
                                              .string()
                                              .min(1)
                                              .max(2000)
                                              .meta({
                                                description:
                                                  'Optional additional notes to supplement the Tier/band details',
                                              }),
                                          )
                                          .exactOptional(),
                                        OverdraftFeesCharges: z
                                          .array(
                                            z
                                              .object({
                                                OverdraftFeeChargeCap: z
                                                  .array(
                                                    z
                                                      .object({
                                                        FeeType: z
                                                          .array(
                                                            z
                                                              .enum([
                                                                'FBAO',
                                                                'FBAR',
                                                                'FBEB',
                                                                'FBIT',
                                                                'FBOR',
                                                                'FBOS',
                                                                'FBSC',
                                                                'FBTO',
                                                                'FBUB',
                                                                'FBUT',
                                                                'FTOT',
                                                                'FTUT',
                                                              ])
                                                              .meta({
                                                                description:
                                                                  'Fee/charge type which is being capped',
                                                              }),
                                                          )
                                                          .min(1),
                                                        MinMaxType: OBMinMaxType1CodeSchema,
                                                        FeeCapOccurrence:
                                                          Number0Schema.exactOptional(),
                                                        FeeCapAmount:
                                                          OBAmount10Schema.exactOptional(),
                                                        CappingPeriod:
                                                          OBPeriod1CodeSchema.exactOptional(),
                                                        Notes: z
                                                          .array(
                                                            z
                                                              .string()
                                                              .min(1)
                                                              .max(2000)
                                                              .meta({
                                                                description:
                                                                  'Notes related to Overdraft fee charge cap',
                                                              }),
                                                          )
                                                          .exactOptional(),
                                                        OtherFeeType: z
                                                          .array(
                                                            z
                                                              .object({
                                                                Code: OBCodeMnemonicSchema.exactOptional(),
                                                                Name: Name4Schema,
                                                                Description: Description3Schema,
                                                              })
                                                              .meta({
                                                                description:
                                                                  'Other fee type code which is not available in the standard code set',
                                                              }),
                                                          )
                                                          .exactOptional(),
                                                      })
                                                      .meta({
                                                        description:
                                                          'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                                      }),
                                                  )
                                                  .exactOptional(),
                                                OverdraftFeeChargeDetail: z
                                                  .array(
                                                    z
                                                      .object({
                                                        FeeType: OBOverdraftFeeType1CodeSchema,
                                                        NegotiableIndicator: z
                                                          .boolean()
                                                          .meta({
                                                            description:
                                                              'Indicates whether fee and charges are negotiable',
                                                          })
                                                          .exactOptional(),
                                                        OverdraftControlIndicator: z
                                                          .boolean()
                                                          .meta({
                                                            description:
                                                              "Indicates if the fee/charge is already covered by an 'Overdraft Control' fee or not.",
                                                          })
                                                          .exactOptional(),
                                                        IncrementalBorrowingAmount:
                                                          OBAmount11Schema.exactOptional(),
                                                        FeeAmount: OBAmount12Schema.exactOptional(),
                                                        FeeRate: OBRate102Schema.exactOptional(),
                                                        FeeRateType:
                                                          OBInterestRateType1Code0Schema.exactOptional(),
                                                        ApplicationFrequency:
                                                          OBFeeFrequency1Code0Schema,
                                                        CalculationFrequency:
                                                          OBFeeFrequency1Code1Schema.exactOptional(),
                                                        Notes: z
                                                          .array(
                                                            z
                                                              .string()
                                                              .min(1)
                                                              .max(2000)
                                                              .meta({
                                                                description:
                                                                  'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                                              }),
                                                          )
                                                          .exactOptional(),
                                                        OverdraftFeeChargeCap: z
                                                          .array(
                                                            z
                                                              .object({
                                                                FeeType: z
                                                                  .array(
                                                                    z
                                                                      .enum([
                                                                        'FBAO',
                                                                        'FBAR',
                                                                        'FBEB',
                                                                        'FBIT',
                                                                        'FBOR',
                                                                        'FBOS',
                                                                        'FBSC',
                                                                        'FBTO',
                                                                        'FBUB',
                                                                        'FBUT',
                                                                        'FTOT',
                                                                        'FTUT',
                                                                      ])
                                                                      .meta({
                                                                        description:
                                                                          'Fee/charge type which is being capped',
                                                                      }),
                                                                  )
                                                                  .min(1),
                                                                MinMaxType: OBMinMaxType1CodeSchema,
                                                                FeeCapOccurrence:
                                                                  Number0Schema.exactOptional(),
                                                                FeeCapAmount:
                                                                  OBAmount10Schema.exactOptional(),
                                                                CappingPeriod:
                                                                  OBPeriod1CodeSchema.exactOptional(),
                                                                Notes: z
                                                                  .array(
                                                                    z
                                                                      .string()
                                                                      .min(1)
                                                                      .max(2000)
                                                                      .meta({
                                                                        description:
                                                                          'Notes related to Overdraft fee charge cap',
                                                                      }),
                                                                  )
                                                                  .exactOptional(),
                                                                OtherFeeType: z
                                                                  .array(
                                                                    z
                                                                      .object({
                                                                        Code: OBCodeMnemonicSchema.exactOptional(),
                                                                        Name: Name4Schema,
                                                                        Description:
                                                                          Description3Schema,
                                                                      })
                                                                      .meta({
                                                                        description:
                                                                          'Other fee type code which is not available in the standard code set',
                                                                      }),
                                                                  )
                                                                  .exactOptional(),
                                                              })
                                                              .meta({
                                                                description:
                                                                  'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                                              }),
                                                          )
                                                          .exactOptional(),
                                                        OtherFeeType:
                                                          OBOtherCodeType13Schema.exactOptional(),
                                                        OtherFeeRateType:
                                                          OBOtherCodeType14Schema.exactOptional(),
                                                        OtherApplicationFrequency:
                                                          OBOtherCodeType11Schema.exactOptional(),
                                                        OtherCalculationFrequency:
                                                          OBOtherCodeType12Schema.exactOptional(),
                                                      })
                                                      .meta({
                                                        description:
                                                          'Details about the fees/charges',
                                                      }),
                                                  )
                                                  .min(1),
                                              })
                                              .meta({ description: 'Overdraft fees and charges' }),
                                          )
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description:
                                          'Provides overdraft details for a specific tier or band',
                                      }),
                                  )
                                  .min(1),
                                OverdraftFeesCharges: z
                                  .array(
                                    z
                                      .object({
                                        OverdraftFeeChargeCap: z
                                          .array(
                                            z
                                              .object({
                                                FeeType: z
                                                  .array(
                                                    z
                                                      .enum([
                                                        'FBAO',
                                                        'FBAR',
                                                        'FBEB',
                                                        'FBIT',
                                                        'FBOR',
                                                        'FBOS',
                                                        'FBSC',
                                                        'FBTO',
                                                        'FBUB',
                                                        'FBUT',
                                                        'FTOT',
                                                        'FTUT',
                                                      ])
                                                      .meta({
                                                        description:
                                                          'Fee/charge type which is being capped',
                                                      }),
                                                  )
                                                  .min(1),
                                                MinMaxType: OBMinMaxType1CodeSchema,
                                                FeeCapOccurrence: Number0Schema.exactOptional(),
                                                FeeCapAmount: OBAmount10Schema.exactOptional(),
                                                CappingPeriod: OBPeriod1CodeSchema.exactOptional(),
                                                Notes: z
                                                  .array(
                                                    z
                                                      .string()
                                                      .min(1)
                                                      .max(2000)
                                                      .meta({
                                                        description:
                                                          'Notes related to Overdraft fee charge cap',
                                                      }),
                                                  )
                                                  .exactOptional(),
                                                OtherFeeType: z
                                                  .array(
                                                    z
                                                      .object({
                                                        Code: OBCodeMnemonicSchema.exactOptional(),
                                                        Name: Name4Schema,
                                                        Description: Description3Schema,
                                                      })
                                                      .meta({
                                                        description:
                                                          'Other fee type code which is not available in the standard code set',
                                                      }),
                                                  )
                                                  .exactOptional(),
                                              })
                                              .meta({
                                                description:
                                                  'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                              }),
                                          )
                                          .exactOptional(),
                                        OverdraftFeeChargeDetail: z
                                          .array(
                                            z
                                              .object({
                                                FeeType: OBOverdraftFeeType1CodeSchema,
                                                NegotiableIndicator: z
                                                  .boolean()
                                                  .meta({
                                                    description:
                                                      'Indicates whether fee and charges are negotiable',
                                                  })
                                                  .exactOptional(),
                                                OverdraftControlIndicator: z
                                                  .boolean()
                                                  .meta({
                                                    description:
                                                      "Indicates if the fee/charge is already covered by an 'Overdraft Control' fee or not.",
                                                  })
                                                  .exactOptional(),
                                                IncrementalBorrowingAmount:
                                                  OBAmount11Schema.exactOptional(),
                                                FeeAmount: OBAmount12Schema.exactOptional(),
                                                FeeRate: OBRate102Schema.exactOptional(),
                                                FeeRateType:
                                                  OBInterestRateType1Code0Schema.exactOptional(),
                                                ApplicationFrequency: OBFeeFrequency1Code0Schema,
                                                CalculationFrequency:
                                                  OBFeeFrequency1Code1Schema.exactOptional(),
                                                Notes: z
                                                  .array(
                                                    z
                                                      .string()
                                                      .min(1)
                                                      .max(2000)
                                                      .meta({
                                                        description:
                                                          'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                                      }),
                                                  )
                                                  .exactOptional(),
                                                OverdraftFeeChargeCap: z
                                                  .array(
                                                    z
                                                      .object({
                                                        FeeType: z
                                                          .array(
                                                            z
                                                              .enum([
                                                                'FBAO',
                                                                'FBAR',
                                                                'FBEB',
                                                                'FBIT',
                                                                'FBOR',
                                                                'FBOS',
                                                                'FBSC',
                                                                'FBTO',
                                                                'FBUB',
                                                                'FBUT',
                                                                'FTOT',
                                                                'FTUT',
                                                              ])
                                                              .meta({
                                                                description:
                                                                  'Fee/charge type which is being capped',
                                                              }),
                                                          )
                                                          .min(1),
                                                        MinMaxType: OBMinMaxType1CodeSchema,
                                                        FeeCapOccurrence:
                                                          Number0Schema.exactOptional(),
                                                        FeeCapAmount:
                                                          OBAmount10Schema.exactOptional(),
                                                        CappingPeriod:
                                                          OBPeriod1CodeSchema.exactOptional(),
                                                        Notes: z
                                                          .array(
                                                            z
                                                              .string()
                                                              .min(1)
                                                              .max(2000)
                                                              .meta({
                                                                description:
                                                                  'Notes related to Overdraft fee charge cap',
                                                              }),
                                                          )
                                                          .exactOptional(),
                                                        OtherFeeType: z
                                                          .array(
                                                            z
                                                              .object({
                                                                Code: OBCodeMnemonicSchema.exactOptional(),
                                                                Name: Name4Schema,
                                                                Description: Description3Schema,
                                                              })
                                                              .meta({
                                                                description:
                                                                  'Other fee type code which is not available in the standard code set',
                                                              }),
                                                          )
                                                          .exactOptional(),
                                                      })
                                                      .meta({
                                                        description:
                                                          'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                                      }),
                                                  )
                                                  .exactOptional(),
                                                OtherFeeType:
                                                  OBOtherCodeType13Schema.exactOptional(),
                                                OtherFeeRateType:
                                                  OBOtherCodeType14Schema.exactOptional(),
                                                OtherApplicationFrequency:
                                                  OBOtherCodeType11Schema.exactOptional(),
                                                OtherCalculationFrequency:
                                                  OBOtherCodeType12Schema.exactOptional(),
                                              })
                                              .meta({
                                                description: 'Details about the fees/charges',
                                              }),
                                          )
                                          .min(1),
                                      })
                                      .meta({ description: 'Overdraft fees and charges details' }),
                                  )
                                  .exactOptional(),
                              })
                              .meta({ description: 'Tier band set details' }),
                          )
                          .min(1),
                      })
                      .meta({ description: 'Borrowing details' })
                      .exactOptional(),
                    LoanInterest: z
                      .object({
                        Notes: z
                          .array(
                            z
                              .string()
                              .min(1)
                              .max(2000)
                              .meta({
                                description:
                                  'Optional additional notes to supplement the LoanInterest',
                              }),
                          )
                          .exactOptional(),
                        LoanInterestTierBandSet: z
                          .array(
                            z
                              .object({
                                TierBandMethod: z
                                  .enum(['INBA', 'INTI', 'INWH'])
                                  .meta({
                                    description:
                                      'The methodology of how credit interest is charged. It can be:-\n1. Banded\nInterest rates are banded. i.e. Increasing rate on whole balance as balance increases.\n2. Tiered\nInterest rates are tiered. i.e. increasing rate for each tier as balance increases, but interest paid on tier fixed for that tier and not on whole balance.\n3. Whole\nThe same interest rate is applied irrespective of the SME Loan balance',
                                  }),
                                Identification: z
                                  .string()
                                  .min(1)
                                  .max(35)
                                  .meta({
                                    description:
                                      'Loan interest tierbandset identification. Used by  loan providers for internal use purpose.',
                                  })
                                  .exactOptional(),
                                CalculationMethod: OBInterestCalculationMethod1CodeSchema,
                                Notes: z
                                  .array(
                                    z
                                      .string()
                                      .min(1)
                                      .max(2000)
                                      .meta({
                                        description:
                                          'Optional additional notes to supplement the Tier Band Set details',
                                      }),
                                  )
                                  .exactOptional(),
                                OtherCalculationMethod: OBOtherCodeType10Schema.exactOptional(),
                                LoanInterestTierBand: z
                                  .array(
                                    z
                                      .object({
                                        Identification: z
                                          .string()
                                          .min(1)
                                          .max(35)
                                          .meta({
                                            description:
                                              'Unique and unambiguous identification of a  Tier Band for a SME Loan.',
                                          })
                                          .exactOptional(),
                                        TierValueMinimum: z
                                          .string()
                                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                                          .meta({
                                            description:
                                              'Minimum loan value for which the loan interest tier applies.',
                                          }),
                                        TierValueMaximum: z
                                          .string()
                                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                                          .meta({
                                            description:
                                              'Maximum loan value for which the loan interest tier applies.',
                                          })
                                          .exactOptional(),
                                        TierValueMinTerm: z
                                          .int()
                                          .meta({
                                            description:
                                              'Minimum loan term for which the loan interest tier applies.',
                                          }),
                                        MinTermPeriod: z
                                          .enum([
                                            'PACT',
                                            'PDAY',
                                            'PHYR',
                                            'PMTH',
                                            'PQTR',
                                            'PWEK',
                                            'PYER',
                                          ])
                                          .meta({
                                            description:
                                              'The unit of period (days, weeks, months etc.) of the Minimum Term',
                                          }),
                                        TierValueMaxTerm: z
                                          .int()
                                          .meta({
                                            description:
                                              'Maximum loan term for which the loan interest tier applies.',
                                          })
                                          .exactOptional(),
                                        MaxTermPeriod: z
                                          .enum([
                                            'PACT',
                                            'PDAY',
                                            'PHYR',
                                            'PMTH',
                                            'PQTR',
                                            'PWEK',
                                            'PYER',
                                          ])
                                          .meta({
                                            description:
                                              'The unit of period (days, weeks, months etc.) of the Maximum Term',
                                          })
                                          .exactOptional(),
                                        FixedVariableInterestRateType:
                                          OBInterestFixedVariableType1CodeSchema,
                                        RepAPR: z
                                          .string()
                                          .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                                          .meta({
                                            description:
                                              'The annual equivalent rate (AER) is interest that is calculated under the assumption that any interest paid is combined with the original balance and the next interest payment will be based on the slightly higher account balance. Overall, this means that interest can be compounded several times in a year depending on the number of times that interest payments are made. \nFor SME Loan, this APR is the representative APR which includes any account fees.',
                                          }),
                                        LoanProviderInterestRateType: z
                                          .enum(['INBB', 'INFR', 'INGR', 'INLR', 'INNE', 'INOT'])
                                          .meta({
                                            description:
                                              'Interest rate types, other than APR, which financial institutions may use to describe the annual interest rate payable for the SME Loan.',
                                          })
                                          .exactOptional(),
                                        LoanProviderInterestRate: z
                                          .string()
                                          .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                                          .meta({
                                            description:
                                              'Loan provider Interest for the SME Loan product',
                                          })
                                          .exactOptional(),
                                        Notes: z
                                          .array(
                                            z
                                              .string()
                                              .min(1)
                                              .max(2000)
                                              .meta({
                                                description:
                                                  'Optional additional notes to supplement the Tier Band details',
                                              }),
                                          )
                                          .exactOptional(),
                                        OtherLoanProviderInterestRateType: z
                                          .object({
                                            Code: OBCodeMnemonicSchema.exactOptional(),
                                            Name: Name4Schema,
                                            Description: Description3Schema,
                                          })
                                          .meta({
                                            description:
                                              'Other loan interest rate types which are not available in the standard code list',
                                          })
                                          .exactOptional(),
                                        LoanInterestFeesCharges: z
                                          .array(
                                            z
                                              .object({
                                                LoanInterestFeeChargeDetail: z
                                                  .array(
                                                    z
                                                      .object({
                                                        FeeType: OBFeeType1CodeSchema,
                                                        NegotiableIndicator: z
                                                          .boolean()
                                                          .meta({
                                                            description:
                                                              'Fee/charge which is usually negotiable rather than a fixed amount',
                                                          })
                                                          .exactOptional(),
                                                        FeeAmount: OBAmount13Schema.exactOptional(),
                                                        FeeRate: OBRate112Schema.exactOptional(),
                                                        FeeRateType:
                                                          OBInterestRateType1Code1Schema.exactOptional(),
                                                        ApplicationFrequency:
                                                          OBFeeFrequency1Code2Schema,
                                                        CalculationFrequency:
                                                          OBFeeFrequency1Code3Schema,
                                                        Notes: z
                                                          .array(
                                                            z
                                                              .string()
                                                              .min(1)
                                                              .max(2000)
                                                              .meta({
                                                                description:
                                                                  'Optional additional notes to supplement the fee/charge details.',
                                                              }),
                                                          )
                                                          .exactOptional(),
                                                        OtherFeeType:
                                                          OBOtherFeeChargeDetailTypeSchema.exactOptional(),
                                                        OtherFeeRateType:
                                                          OBOtherCodeType15Schema.exactOptional(),
                                                        OtherApplicationFrequency:
                                                          OBOtherCodeType16Schema.exactOptional(),
                                                        OtherCalculationFrequency:
                                                          OBOtherCodeType17Schema.exactOptional(),
                                                      })
                                                      .meta({
                                                        description: 'Other fees/charges details',
                                                      }),
                                                  )
                                                  .min(1),
                                                LoanInterestFeeChargeCap: z
                                                  .array(
                                                    z
                                                      .object({
                                                        FeeType: z
                                                          .array(
                                                            z
                                                              .enum([
                                                                'FEPF',
                                                                'FTOT',
                                                                'FYAF',
                                                                'FYAM',
                                                                'FYAQ',
                                                                'FYCP',
                                                                'FYDB',
                                                                'FYMI',
                                                                'FYXX',
                                                              ])
                                                              .meta({
                                                                description:
                                                                  'Fee/charge type which is being capped',
                                                              }),
                                                          )
                                                          .min(1),
                                                        MinMaxType: OBMinMaxType1CodeSchema,
                                                        FeeCapOccurrence:
                                                          Number1Schema.exactOptional(),
                                                        FeeCapAmount:
                                                          OBAmount14Schema.exactOptional(),
                                                        CappingPeriod:
                                                          OBFeeFrequency1Code4Schema.exactOptional(),
                                                        Notes: z
                                                          .array(
                                                            z
                                                              .string()
                                                              .min(1)
                                                              .max(2000)
                                                              .meta({
                                                                description:
                                                                  'Free text for adding  extra details for fee charge cap',
                                                              }),
                                                          )
                                                          .exactOptional(),
                                                        OtherFeeType: z
                                                          .array(
                                                            z
                                                              .object({
                                                                Code: OBCodeMnemonicSchema.exactOptional(),
                                                                Name: Name4Schema,
                                                                Description: Description3Schema,
                                                              })
                                                              .meta({
                                                                description:
                                                                  'Other fee type code which is not available in the standard code set',
                                                              }),
                                                          )
                                                          .exactOptional(),
                                                      })
                                                      .meta({
                                                        description:
                                                          'Details about any caps (minimum/maximum charges) that apply to a particular fee/charge',
                                                      }),
                                                  )
                                                  .exactOptional(),
                                              })
                                              .meta({
                                                description:
                                                  'Contains details of fees and charges which are not associated with either LoanRepayment or features/benefits',
                                              }),
                                          )
                                          .exactOptional(),
                                      })
                                      .meta({ description: 'Tier Band Details' }),
                                  )
                                  .min(1),
                                LoanInterestFeesCharges: z
                                  .array(
                                    z
                                      .object({
                                        LoanInterestFeeChargeDetail: z
                                          .array(
                                            z
                                              .object({
                                                FeeType: OBFeeType1CodeSchema,
                                                NegotiableIndicator: z
                                                  .boolean()
                                                  .meta({
                                                    description:
                                                      'Fee/charge which is usually negotiable rather than a fixed amount',
                                                  })
                                                  .exactOptional(),
                                                FeeAmount: OBAmount13Schema.exactOptional(),
                                                FeeRate: OBRate112Schema.exactOptional(),
                                                FeeRateType:
                                                  OBInterestRateType1Code1Schema.exactOptional(),
                                                ApplicationFrequency: OBFeeFrequency1Code2Schema,
                                                CalculationFrequency: OBFeeFrequency1Code3Schema,
                                                Notes: z
                                                  .array(
                                                    z
                                                      .string()
                                                      .min(1)
                                                      .max(2000)
                                                      .meta({
                                                        description:
                                                          'Optional additional notes to supplement the fee/charge details.',
                                                      }),
                                                  )
                                                  .exactOptional(),
                                                OtherFeeType:
                                                  OBOtherFeeChargeDetailTypeSchema.exactOptional(),
                                                OtherFeeRateType:
                                                  OBOtherCodeType15Schema.exactOptional(),
                                                OtherApplicationFrequency:
                                                  OBOtherCodeType16Schema.exactOptional(),
                                                OtherCalculationFrequency:
                                                  OBOtherCodeType17Schema.exactOptional(),
                                              })
                                              .meta({ description: 'Other fees/charges details' }),
                                          )
                                          .min(1),
                                        LoanInterestFeeChargeCap: z
                                          .array(
                                            z
                                              .object({
                                                FeeType: z
                                                  .array(
                                                    z
                                                      .enum([
                                                        'FEPF',
                                                        'FTOT',
                                                        'FYAF',
                                                        'FYAM',
                                                        'FYAQ',
                                                        'FYCP',
                                                        'FYDB',
                                                        'FYMI',
                                                        'FYXX',
                                                      ])
                                                      .meta({
                                                        description:
                                                          'Fee/charge type which is being capped',
                                                      }),
                                                  )
                                                  .min(1),
                                                MinMaxType: OBMinMaxType1CodeSchema,
                                                FeeCapOccurrence: Number1Schema.exactOptional(),
                                                FeeCapAmount: OBAmount14Schema.exactOptional(),
                                                CappingPeriod:
                                                  OBFeeFrequency1Code4Schema.exactOptional(),
                                                Notes: z
                                                  .array(
                                                    z
                                                      .string()
                                                      .min(1)
                                                      .max(2000)
                                                      .meta({
                                                        description:
                                                          'Free text for adding  extra details for fee charge cap',
                                                      }),
                                                  )
                                                  .exactOptional(),
                                                OtherFeeType: z
                                                  .array(
                                                    z
                                                      .object({
                                                        Code: OBCodeMnemonicSchema.exactOptional(),
                                                        Name: Name4Schema,
                                                        Description: Description3Schema,
                                                      })
                                                      .meta({
                                                        description:
                                                          'Other fee type code which is not available in the standard code set',
                                                      }),
                                                  )
                                                  .exactOptional(),
                                              })
                                              .meta({
                                                description:
                                                  'Details about any caps (minimum/maximum charges) that apply to a particular fee/charge',
                                              }),
                                          )
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description:
                                          'Contains details of fees and charges which are not associated with either LoanRepayment or features/benefits',
                                      }),
                                  )
                                  .exactOptional(),
                              })
                              .meta({
                                description:
                                  'The group of tiers or bands for which debit interest can be applied.',
                              }),
                          )
                          .min(1),
                      })
                      .meta({
                        description:
                          'Details about the interest that may be payable to the SME Loan holders',
                      })
                      .exactOptional(),
                    Repayment: z
                      .object({
                        RepaymentType: z
                          .enum([
                            'USBA',
                            'USBU',
                            'USCI',
                            'USCS',
                            'USER',
                            'USFA',
                            'USFB',
                            'USFI',
                            'USIO',
                            'USOT',
                            'USPF',
                            'USRW',
                            'USSL',
                          ])
                          .meta({ description: 'Repayment type' })
                          .exactOptional(),
                        RepaymentFrequency: z
                          .enum([
                            'SMDA',
                            'SMFL',
                            'SMFO',
                            'SMHY',
                            'SMMO',
                            'SMOT',
                            'SMQU',
                            'SMWE',
                            'SMYE',
                          ])
                          .meta({ description: 'Repayment frequency' })
                          .exactOptional(),
                        AmountType: z
                          .enum(['RABD', 'RABL', 'RACI', 'RAFC', 'RAIO', 'RALT', 'USOT'])
                          .meta({
                            description:
                              'The repayment is for paying just the interest only or both interest and capital or bullet amount or balance to date etc',
                          })
                          .exactOptional(),
                        Notes: z
                          .array(
                            z
                              .string()
                              .min(1)
                              .max(2000)
                              .meta({
                                description:
                                  'Optional additional notes to supplement the Repayment',
                              }),
                          )
                          .exactOptional(),
                        OtherRepaymentType: z
                          .object({
                            Code: OBCodeMnemonicSchema.exactOptional(),
                            Name: Name4Schema,
                            Description: Description3Schema,
                          })
                          .meta({
                            description:
                              'Other repayment type which is not in the standard code list',
                          })
                          .exactOptional(),
                        OtherRepaymentFrequency: z
                          .object({
                            Code: OBCodeMnemonicSchema.exactOptional(),
                            Name: Name4Schema,
                            Description: Description3Schema,
                          })
                          .meta({
                            description:
                              'Other repayment frequency which is not in the standard code list',
                          })
                          .exactOptional(),
                        OtherAmountType: z
                          .object({
                            Code: OBCodeMnemonicSchema.exactOptional(),
                            Name: Name4Schema,
                            Description: Description3Schema,
                          })
                          .meta({
                            description: 'Other amount type which is not in the standard code list',
                          })
                          .exactOptional(),
                        RepaymentFeeCharges: z
                          .object({
                            RepaymentFeeChargeDetail: z
                              .array(
                                z
                                  .object({
                                    FeeType: OBFeeType1CodeSchema,
                                    NegotiableIndicator: z
                                      .boolean()
                                      .meta({
                                        description:
                                          'Fee/charge which is usually negotiable rather than a fixed amount',
                                      })
                                      .exactOptional(),
                                    FeeAmount: OBAmount13Schema.exactOptional(),
                                    FeeRate: OBRate112Schema.exactOptional(),
                                    FeeRateType: OBInterestRateType1Code1Schema.exactOptional(),
                                    ApplicationFrequency: OBFeeFrequency1Code2Schema,
                                    CalculationFrequency: OBFeeFrequency1Code3Schema,
                                    Notes: z
                                      .array(
                                        z
                                          .string()
                                          .min(1)
                                          .max(2000)
                                          .meta({
                                            description:
                                              'Optional additional notes to supplement the fee/charge details.',
                                          }),
                                      )
                                      .exactOptional(),
                                    OtherFeeType: OBOtherFeeChargeDetailTypeSchema.exactOptional(),
                                    OtherFeeRateType: OBOtherCodeType18Schema.exactOptional(),
                                    OtherApplicationFrequency:
                                      OBOtherCodeType16Schema.exactOptional(),
                                    OtherCalculationFrequency:
                                      OBOtherCodeType17Schema.exactOptional(),
                                  })
                                  .meta({
                                    description:
                                      'Details about specific fees/charges that are applied for repayment',
                                  }),
                              )
                              .min(1),
                            RepaymentFeeChargeCap: z
                              .array(
                                z
                                  .object({
                                    FeeType: z
                                      .array(
                                        z
                                          .enum([
                                            'FEPF',
                                            'FTOT',
                                            'FYAF',
                                            'FYAM',
                                            'FYAQ',
                                            'FYCP',
                                            'FYDB',
                                            'FYMI',
                                            'FYXX',
                                          ])
                                          .meta({
                                            description: 'Fee/charge type which is being capped',
                                          }),
                                      )
                                      .min(1),
                                    MinMaxType: OBMinMaxType1CodeSchema,
                                    FeeCapOccurrence: Number1Schema.exactOptional(),
                                    FeeCapAmount: OBAmount14Schema.exactOptional(),
                                    CappingPeriod: OBPeriod1CodeSchema.exactOptional(),
                                    Notes: z
                                      .array(
                                        z
                                          .string()
                                          .min(1)
                                          .max(2000)
                                          .meta({
                                            description:
                                              'Free text for adding  extra details for fee charge cap',
                                          }),
                                      )
                                      .exactOptional(),
                                    OtherFeeType: z
                                      .array(
                                        z
                                          .object({
                                            Code: OBCodeMnemonicSchema.exactOptional(),
                                            Name: Name4Schema,
                                            Description: Description3Schema,
                                          })
                                          .meta({
                                            description:
                                              'Other fee type code which is not available in the standard code set',
                                          }),
                                      )
                                      .exactOptional(),
                                  })
                                  .meta({
                                    description:
                                      'RepaymentFeeChargeCap sets daily, weekly, monthly, yearly limits on the fees that are charged',
                                  }),
                              )
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Applicable fee/charges for repayment such as prepayment, full early repayment or non repayment.',
                          })
                          .exactOptional(),
                        RepaymentHoliday: z
                          .array(
                            z
                              .object({
                                MaxHolidayLength: z
                                  .int()
                                  .meta({
                                    description:
                                      'The maximum length/duration of a Repayment Holiday',
                                  })
                                  .exactOptional(),
                                MaxHolidayPeriod: z
                                  .enum(['PACT', 'PDAY', 'PHYR', 'PMTH', 'PQTR', 'PWEK', 'PYER'])
                                  .meta({
                                    description:
                                      'The unit of period (days, weeks, months etc.) of the repayment holiday',
                                  })
                                  .exactOptional(),
                                Notes: z
                                  .array(
                                    z
                                      .string()
                                      .min(1)
                                      .max(2000)
                                      .meta({
                                        description:
                                          'Free text for adding details for repayment holiday',
                                      }),
                                  )
                                  .exactOptional(),
                              })
                              .meta({ description: 'Details of capital repayment holiday if any' }),
                          )
                          .exactOptional(),
                      })
                      .meta({ description: 'Repayment details of the Loan product' })
                      .exactOptional(),
                    OtherFeesCharges: z
                      .array(
                        z
                          .object({
                            TariffType: z
                              .enum(['TTEL', 'TTMX', 'TTOT'])
                              .meta({
                                description: 'TariffType which defines the fee and charges.',
                              })
                              .exactOptional(),
                            TariffName: z
                              .string()
                              .min(1)
                              .max(350)
                              .meta({ description: 'Name of the tariff' })
                              .exactOptional(),
                            OtherTariffType: z
                              .object({
                                Code: OBCodeMnemonicSchema.exactOptional(),
                                Name: Name4Schema,
                                Description: Description3Schema,
                              })
                              .meta({
                                description: 'Other tariff type which is not in the standard list.',
                              })
                              .exactOptional(),
                            FeeChargeDetail: z
                              .array(
                                z
                                  .object({
                                    FeeCategory: OBFeeCategory1CodeSchema,
                                    FeeType: OBFeeType1CodeSchema,
                                    NegotiableIndicator: z
                                      .boolean()
                                      .meta({
                                        description:
                                          'Fee/charge which is usually negotiable rather than a fixed amount',
                                      })
                                      .exactOptional(),
                                    FeeAmount: OBAmount13Schema.exactOptional(),
                                    FeeRate: OBRate112Schema.exactOptional(),
                                    FeeRateType: OBInterestRateType1Code1Schema.exactOptional(),
                                    ApplicationFrequency: OBFeeFrequency1Code2Schema,
                                    CalculationFrequency:
                                      OBFeeFrequency1Code3Schema.exactOptional(),
                                    Notes: z
                                      .array(
                                        z
                                          .string()
                                          .min(1)
                                          .max(2000)
                                          .meta({
                                            description:
                                              'Optional additional notes to supplement the fee/charge details.',
                                          }),
                                      )
                                      .exactOptional(),
                                    FeeChargeCap: z
                                      .array(
                                        z
                                          .object({
                                            FeeType: z
                                              .array(
                                                z
                                                  .enum([
                                                    'FEPF',
                                                    'FTOT',
                                                    'FYAF',
                                                    'FYAM',
                                                    'FYAQ',
                                                    'FYCP',
                                                    'FYDB',
                                                    'FYMI',
                                                    'FYXX',
                                                  ])
                                                  .meta({
                                                    description:
                                                      'Fee/charge type which is being capped',
                                                  }),
                                              )
                                              .min(1),
                                            MinMaxType: OBMinMaxType1CodeSchema,
                                            FeeCapOccurrence: Number1Schema.exactOptional(),
                                            FeeCapAmount: OBAmount14Schema.exactOptional(),
                                            CappingPeriod: OBPeriod1CodeSchema.exactOptional(),
                                            Notes: z
                                              .array(
                                                z
                                                  .string()
                                                  .min(1)
                                                  .max(2000)
                                                  .meta({
                                                    description:
                                                      'Free text for adding  extra details for fee charge cap',
                                                  }),
                                              )
                                              .exactOptional(),
                                            OtherFeeType: z
                                              .array(
                                                z
                                                  .object({
                                                    Code: OBCodeMnemonicSchema.exactOptional(),
                                                    Name: Name4Schema,
                                                    Description: Description3Schema,
                                                  })
                                                  .meta({
                                                    description:
                                                      'Other fee type code which is not available in the standard code set',
                                                  }),
                                              )
                                              .exactOptional(),
                                          })
                                          .meta({
                                            description:
                                              'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
                                          }),
                                      )
                                      .exactOptional(),
                                    OtherFeeCategoryType: OBOtherCodeType10Schema.exactOptional(),
                                    OtherFeeType: OBOtherFeeChargeDetailTypeSchema.exactOptional(),
                                    OtherFeeRateType: OBOtherCodeType18Schema.exactOptional(),
                                    OtherApplicationFrequency:
                                      OBOtherCodeType16Schema.exactOptional(),
                                    OtherCalculationFrequency:
                                      OBOtherCodeType17Schema.exactOptional(),
                                    FeeApplicableRange: z
                                      .object({
                                        MinimumAmount: z
                                          .string()
                                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                                          .meta({
                                            description:
                                              'Minimum Amount on which fee/charge is applicable (where it is expressed as an amount)',
                                          })
                                          .exactOptional(),
                                        MaximumAmount: z
                                          .string()
                                          .regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)
                                          .meta({
                                            description:
                                              'Maximum Amount on which fee is applicable (where it is expressed as an amount)',
                                          })
                                          .exactOptional(),
                                        MinimumRate: z
                                          .string()
                                          .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                                          .meta({
                                            description:
                                              'Minimum rate on which fee/charge is applicable(where it is expressed as a rate)',
                                          })
                                          .exactOptional(),
                                        MaximumRate: z
                                          .string()
                                          .regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)
                                          .meta({
                                            description:
                                              'Maximum rate on which fee/charge is applicable(where it is expressed as a rate)',
                                          })
                                          .exactOptional(),
                                      })
                                      .meta({
                                        description:
                                          'Range or amounts or rates for which the fee/charge applies',
                                      })
                                      .exactOptional(),
                                  })
                                  .meta({ description: 'Other fees/charges details' }),
                              )
                              .min(1),
                            FeeChargeCap: z
                              .array(
                                z
                                  .object({
                                    FeeType: z
                                      .array(
                                        z
                                          .enum([
                                            'FEPF',
                                            'FTOT',
                                            'FYAF',
                                            'FYAM',
                                            'FYAQ',
                                            'FYCP',
                                            'FYDB',
                                            'FYMI',
                                            'FYXX',
                                          ])
                                          .meta({
                                            description: 'Fee/charge type which is being capped',
                                          }),
                                      )
                                      .min(1),
                                    MinMaxType: OBMinMaxType1CodeSchema,
                                    FeeCapOccurrence: Number1Schema.exactOptional(),
                                    FeeCapAmount: OBAmount14Schema.exactOptional(),
                                    CappingPeriod: OBPeriod1CodeSchema.exactOptional(),
                                    Notes: z
                                      .array(
                                        z
                                          .string()
                                          .min(1)
                                          .max(2000)
                                          .meta({
                                            description:
                                              'Free text for adding  extra details for fee charge cap',
                                          }),
                                      )
                                      .exactOptional(),
                                    OtherFeeType: z
                                      .array(
                                        z
                                          .object({
                                            Code: OBCodeMnemonicSchema.exactOptional(),
                                            Name: Name4Schema,
                                            Description: Description3Schema,
                                          })
                                          .meta({
                                            description:
                                              'Other fee type code which is not available in the standard code set',
                                          }),
                                      )
                                      .exactOptional(),
                                  })
                                  .meta({
                                    description:
                                      'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
                                  }),
                              )
                              .exactOptional(),
                          })
                          .meta({
                            description:
                              'Contains details of fees and charges which are not associated with either Overdraft or features/benefits',
                          }),
                      )
                      .exactOptional(),
                    SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
                  })
                  .meta({
                    description:
                      'This field provides extension to the ProductType enumeration. If ProductType - "Other" is chosen, this field must be populated with name, and description for ASPSP specific product type.',
                  })
                  .exactOptional(),
                BCA: OBBCAData1Schema.exactOptional(),
                PCA: OBPCAData1Schema.exactOptional(),
              })
              .meta({ description: 'Product details associated with the Account' }),
          )
          .exactOptional(),
      })
      .meta({ description: 'Aligning with the read write specs structure.' }),
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({
    description: 'Product details of Other Product which is not available in the standard list',
  })
  .meta({ ref: 'OBReadProduct2' })

export type OBReadProduct2 = z.infer<typeof OBReadProduct2Schema>

export const ScheduledPaymentIdSchema = z
  .string()
  .min(1)
  .max(40)
  .meta({
    description:
      'A unique and immutable identifier used to identify the scheduled payment resource. This identifier has no meaning to the account owner.',
    examples: ['SP03'],
  })
  .meta({ ref: 'ScheduledPaymentId' })

export type ScheduledPaymentId = z.infer<typeof ScheduledPaymentIdSchema>

export const ScheduledPaymentDateTimeSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description:
      'The date on which the scheduled payment will be made. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    examples: ['2017-07-12T00:00:00+00:00'],
  })
  .meta({ ref: 'ScheduledPaymentDateTime' })

export type ScheduledPaymentDateTime = z.infer<typeof ScheduledPaymentDateTimeSchema>

export const OBScheduledPayment3Schema = z
  .strictObject({
    AccountId: AccountIdSchema,
    ScheduledPaymentId: ScheduledPaymentIdSchema.exactOptional(),
    ScheduledPaymentDateTime: ScheduledPaymentDateTimeSchema,
    ScheduledType: OBInternalScheduleType1CodeSchema,
    Reference: ReferenceSchema.exactOptional(),
    DebtorReference: DebtorReferenceSchema.exactOptional(),
    InstructedAmount: OBActiveOrHistoricCurrencyAndAmount1Schema,
    CreditorAgent: OBBranchAndFinancialInstitutionIdentification51Schema.exactOptional(),
    CreditorAccount: OBCashAccount51Schema.exactOptional(),
  })
  .meta({ ref: 'OBScheduledPayment3' })

export type OBScheduledPayment3 = z.infer<typeof OBScheduledPayment3Schema>

export const OBReadScheduledPayment3Schema = z
  .strictObject({
    Data: z.object({ ScheduledPayment: z.array(OBScheduledPayment3Schema).exactOptional() }),
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'OBReadScheduledPayment3' })

export type OBReadScheduledPayment3 = z.infer<typeof OBReadScheduledPayment3Schema>

export const StandingOrderIdSchema = z
  .string()
  .min(1)
  .max(40)
  .meta({
    description:
      'A unique and immutable identifier used to identify the standing order resource. This identifier has no meaning to the account owner.',
    examples: ['Ben5'],
  })
  .meta({ ref: 'StandingOrderId' })

export type StandingOrderId = z.infer<typeof StandingOrderIdSchema>

export const OBStandingOrder6Schema = z
  .strictObject({
    AccountId: AccountIdSchema,
    StandingOrderId: StandingOrderIdSchema.exactOptional(),
    NextPaymentDateTime: NextPaymentDateTimeSchema.exactOptional(),
    LastPaymentDateTime: LastPaymentDateTimeSchema.exactOptional(),
    NumberOfPayments: NumberOfPaymentsSchema.exactOptional(),
    StandingOrderStatusCode: ExternalMandateStatus1CodeSchema.exactOptional(),
    FirstPaymentAmount: OBActiveOrHistoricCurrencyAndAmount2Schema.exactOptional(),
    NextPaymentAmount: OBActiveOrHistoricCurrencyAndAmount3Schema.exactOptional(),
    LastPaymentAmount: OBActiveOrHistoricCurrencyAndAmount11Schema.exactOptional(),
    FinalPaymentAmount: OBActiveOrHistoricCurrencyAndAmount4Schema.exactOptional(),
    CreditorAgent: OBBranchAndFinancialInstitutionIdentification51Schema.exactOptional(),
    CreditorAccount: OBCashAccount51Schema.exactOptional(),
    SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
    MandateRelatedInformation: OBMandateRelatedInformation1Schema.exactOptional(),
    RemittanceInformation: OBRemittanceInformation2Schema.exactOptional(),
  })
  .meta({ ref: 'OBStandingOrder6' })

export type OBStandingOrder6 = z.infer<typeof OBStandingOrder6Schema>

export const OBReadStandingOrder6Schema = z
  .strictObject({
    Data: z.object({ StandingOrder: z.array(OBStandingOrder6Schema).exactOptional() }),
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'OBReadStandingOrder6' })

export type OBReadStandingOrder6 = z.infer<typeof OBReadStandingOrder6Schema>

export const OBReadStatement2Schema = z
  .strictObject({
    Data: OBReadDataStatement2Schema,
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'OBReadStatement2' })

export type OBReadStatement2 = z.infer<typeof OBReadStatement2Schema>

export const OBReadTransaction6Schema = z
  .strictObject({
    Data: OBReadDataTransaction6Schema,
    Links: LinksSchema.exactOptional(),
    Meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'OBReadTransaction6' })

export type OBReadTransaction6 = z.infer<typeof OBReadTransaction6Schema>

export const OBScheduledPayment3BasicSchema = z
  .strictObject({
    AccountId: AccountIdSchema,
    ScheduledPaymentId: ScheduledPaymentIdSchema.exactOptional(),
    ScheduledPaymentDateTime: ScheduledPaymentDateTimeSchema,
    ScheduledType: OBInternalScheduleType1CodeSchema,
    Reference: ReferenceSchema.exactOptional(),
    DebtorReference: DebtorReferenceSchema.exactOptional(),
    InstructedAmount: OBActiveOrHistoricCurrencyAndAmount1Schema,
  })
  .meta({ ref: 'OBScheduledPayment3Basic' })

export type OBScheduledPayment3Basic = z.infer<typeof OBScheduledPayment3BasicSchema>

export const OBScheduledPayment3DetailSchema = z
  .strictObject({
    AccountId: AccountIdSchema,
    ScheduledPaymentId: ScheduledPaymentIdSchema.exactOptional(),
    ScheduledPaymentDateTime: ScheduledPaymentDateTimeSchema,
    ScheduledType: OBInternalScheduleType1CodeSchema,
    Reference: ReferenceSchema.exactOptional(),
    DebtorReference: DebtorReferenceSchema.exactOptional(),
    InstructedAmount: OBActiveOrHistoricCurrencyAndAmount1Schema,
    CreditorAgent: OBBranchAndFinancialInstitutionIdentification51Schema.exactOptional(),
    CreditorAccount: OBCashAccount51Schema,
  })
  .meta({ ref: 'OBScheduledPayment3Detail' })

export type OBScheduledPayment3Detail = z.infer<typeof OBScheduledPayment3DetailSchema>

export const OBStandingOrder6BasicSchema = z
  .strictObject({
    AccountId: AccountIdSchema,
    StandingOrderId: StandingOrderIdSchema.exactOptional(),
    NextPaymentDateTime: NextPaymentDateTimeSchema.exactOptional(),
    LastPaymentDateTime: LastPaymentDateTimeSchema.exactOptional(),
    NumberOfPayments: NumberOfPaymentsSchema.exactOptional(),
    StandingOrderStatusCode: ExternalMandateStatus1CodeSchema.exactOptional(),
    FirstPaymentAmount: OBActiveOrHistoricCurrencyAndAmount2Schema.exactOptional(),
    NextPaymentAmount: OBActiveOrHistoricCurrencyAndAmount3Schema.exactOptional(),
    LastPaymentAmount: OBActiveOrHistoricCurrencyAndAmount11Schema.exactOptional(),
    FinalPaymentAmount: OBActiveOrHistoricCurrencyAndAmount4Schema.exactOptional(),
    SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
    MandateRelatedInformation: OBMandateRelatedInformation1Schema.exactOptional(),
    RemittanceInformation: OBRemittanceInformation2Schema.exactOptional(),
  })
  .meta({ ref: 'OBStandingOrder6Basic' })

export type OBStandingOrder6Basic = z.infer<typeof OBStandingOrder6BasicSchema>

export const OBStandingOrder6DetailSchema = z
  .strictObject({
    AccountId: AccountIdSchema,
    StandingOrderId: StandingOrderIdSchema.exactOptional(),
    NextPaymentDateTime: NextPaymentDateTimeSchema.exactOptional(),
    LastPaymentDateTime: LastPaymentDateTimeSchema.exactOptional(),
    NumberOfPayments: NumberOfPaymentsSchema.exactOptional(),
    StandingOrderStatusCode: ExternalMandateStatus1CodeSchema.exactOptional(),
    FirstPaymentAmount: OBActiveOrHistoricCurrencyAndAmount2Schema.exactOptional(),
    NextPaymentAmount: OBActiveOrHistoricCurrencyAndAmount3Schema.exactOptional(),
    LastPaymentAmount: OBActiveOrHistoricCurrencyAndAmount11Schema.exactOptional(),
    FinalPaymentAmount: OBActiveOrHistoricCurrencyAndAmount4Schema.exactOptional(),
    CreditorAgent: OBBranchAndFinancialInstitutionIdentification51Schema.exactOptional(),
    CreditorAccount: OBCashAccount51Schema,
    SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
    MandateRelatedInformation: OBMandateRelatedInformation1Schema.exactOptional(),
    RemittanceInformation: OBRemittanceInformation2Schema.exactOptional(),
  })
  .meta({ ref: 'OBStandingOrder6Detail' })

export type OBStandingOrder6Detail = z.infer<typeof OBStandingOrder6DetailSchema>

export const OBStatement2BasicSchema = z
  .strictObject({
    AccountId: AccountIdSchema,
    StatementId: StatementIdSchema.exactOptional(),
    StatementReference: StatementReferenceSchema.exactOptional(),
    Type: OBInternalStatementType1CodeSchema,
    StartDateTime: StartDateTimeSchema,
    EndDateTime: EndDateTimeSchema,
    CreationDateTime: CreationDateTimeSchema,
    StatementDescription: z
      .array(
        z
          .string()
          .min(1)
          .max(500)
          .meta({
            description: 'Other descriptions that may be available for the statement resource.',
          }),
      )
      .exactOptional(),
    StatementBenefit: z
      .array(
        z
          .object({
            Type: OBInternalStatementBenefitType1CodeSchema,
            Amount: OBActiveOrHistoricCurrencyAndAmount5Schema,
          })
          .meta({
            description:
              'Set of elements used to provide details of a benefit or reward amount for the statement resource.',
          }),
      )
      .exactOptional(),
    StatementFee: z
      .array(
        z
          .object({
            Description: Description1Schema.exactOptional(),
            CreditDebitIndicator: OBCreditDebitCode0Schema,
            Type: OBInternalStatementFeeType1CodeSchema,
            Rate: OBRate10Schema.exactOptional(),
            RateType: OBInternalStatementFeeRateType1CodeSchema.exactOptional(),
            Frequency: OBInternalStatementFeeFrequency1CodeSchema.exactOptional(),
            Amount: OBActiveOrHistoricCurrencyAndAmount6Schema,
          })
          .meta({
            description:
              'Set of elements used to provide details of a fee for the statement resource.',
          }),
      )
      .exactOptional(),
    StatementInterest: z
      .array(
        z
          .object({
            Description: Description2Schema.exactOptional(),
            CreditDebitIndicator: OBCreditDebitCode0Schema,
            Type: OBInternalStatementInterestType1CodeSchema,
            Rate: OBRate11Schema.exactOptional(),
            RateType: OBInternalStatementInterestRateType1CodeSchema.exactOptional(),
            Frequency: OBInternalStatementInterestFrequency1CodeSchema.exactOptional(),
            Amount: OBActiveOrHistoricCurrencyAndAmount7Schema,
          })
          .meta({
            description:
              'Set of elements used to provide details of a generic interest amount related to the statement resource.',
          }),
      )
      .exactOptional(),
    StatementDateTime: z
      .array(
        z
          .object({ DateTime: DateTimeSchema, Type: OBInternalStatementDateTimeType1CodeSchema })
          .meta({
            description:
              'Set of elements used to provide details of a generic date time for the statement resource.',
          }),
      )
      .exactOptional(),
    StatementRate: z
      .array(
        z
          .object({ Rate: RateSchema, Type: OBInternalStatementRateType1CodeSchema })
          .meta({
            description:
              'Set of elements used to provide details of a generic rate related to the statement resource.',
          }),
      )
      .exactOptional(),
    StatementValue: z
      .array(
        z
          .object({ Value: ValueSchema, Type: OBInternalStatementValueType1CodeSchema })
          .meta({
            description:
              'Set of elements used to provide details of a generic number value related to the statement resource.',
          }),
      )
      .exactOptional(),
    TotalValue: z
      .object({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCode1Schema,
      })
      .meta({ description: 'Combined sum of all Amounts in the accounts base currency' })
      .exactOptional(),
  })
  .meta({ description: 'Provides further details on a statement resource.' })
  .meta({ ref: 'OBStatement2Basic' })

export type OBStatement2Basic = z.infer<typeof OBStatement2BasicSchema>

export const OBStatement2DetailSchema = z
  .strictObject({
    AccountId: AccountIdSchema,
    StatementId: StatementIdSchema.exactOptional(),
    StatementReference: StatementReferenceSchema.exactOptional(),
    Type: OBInternalStatementType1CodeSchema,
    StartDateTime: StartDateTimeSchema,
    EndDateTime: EndDateTimeSchema,
    CreationDateTime: CreationDateTimeSchema,
    StatementDescription: z
      .array(
        z
          .string()
          .min(1)
          .max(500)
          .meta({
            description: 'Other descriptions that may be available for the statement resource.',
          }),
      )
      .exactOptional(),
    StatementBenefit: z
      .array(
        z
          .object({
            Type: OBInternalStatementBenefitType1CodeSchema,
            Amount: OBActiveOrHistoricCurrencyAndAmount5Schema,
          })
          .meta({
            description:
              'Set of elements used to provide details of a benefit or reward amount for the statement resource.',
          }),
      )
      .exactOptional(),
    StatementFee: z
      .array(
        z
          .object({
            Description: Description1Schema.exactOptional(),
            CreditDebitIndicator: OBCreditDebitCode0Schema,
            Type: OBInternalStatementFeeType1CodeSchema,
            Rate: OBRate10Schema.exactOptional(),
            RateType: OBInternalStatementFeeRateType1CodeSchema.exactOptional(),
            Frequency: OBInternalStatementFeeFrequency1CodeSchema.exactOptional(),
            Amount: OBActiveOrHistoricCurrencyAndAmount6Schema,
          })
          .meta({
            description:
              'Set of elements used to provide details of a fee for the statement resource.',
          }),
      )
      .exactOptional(),
    StatementInterest: z
      .array(
        z
          .object({
            Description: Description2Schema.exactOptional(),
            CreditDebitIndicator: OBCreditDebitCode0Schema,
            Type: OBInternalStatementInterestType1CodeSchema,
            Rate: OBRate11Schema.exactOptional(),
            RateType: OBInternalStatementInterestRateType1CodeSchema.exactOptional(),
            Frequency: OBInternalStatementInterestFrequency1CodeSchema.exactOptional(),
            Amount: OBActiveOrHistoricCurrencyAndAmount7Schema,
          })
          .meta({
            description:
              'Set of elements used to provide details of a generic interest amount related to the statement resource.',
          }),
      )
      .exactOptional(),
    StatementAmount: z
      .array(
        z
          .object({
            CreditDebitIndicator: OBCreditDebitCode0Schema,
            Type: OBInternalStatementAmountType1CodeSchema,
            Amount: OBActiveOrHistoricCurrencyAndAmount8Schema,
            LocalAmount: z
              .object({
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCode1Schema,
                SubType: z
                  .enum(['BCUR', 'LCUR'])
                  .default('LCUR')
                  .meta({
                    description:
                      'The amount in the local market currency for which the asset is held. Default is Local Currency (LCUR) if not specified',
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'Optional component providing the equivalent of Amount in local currency.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Set of elements used to provide details of a generic amount for the statement resource.',
          }),
      )
      .exactOptional(),
    StatementDateTime: z
      .array(
        z
          .object({ DateTime: DateTimeSchema, Type: OBInternalStatementDateTimeType1CodeSchema })
          .meta({
            description:
              'Set of elements used to provide details of a generic date time for the statement resource.',
          }),
      )
      .exactOptional(),
    StatementRate: z
      .array(
        z
          .object({ Rate: RateSchema, Type: OBInternalStatementRateType1CodeSchema })
          .meta({
            description:
              'Set of elements used to provide details of a generic rate related to the statement resource.',
          }),
      )
      .exactOptional(),
    StatementValue: z
      .array(
        z
          .object({ Value: ValueSchema, Type: OBInternalStatementValueType1CodeSchema })
          .meta({
            description:
              'Set of elements used to provide details of a generic number value related to the statement resource.',
          }),
      )
      .exactOptional(),
    TotalValue: z
      .object({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCode1Schema,
      })
      .meta({ description: 'Combined sum of all Amounts in the accounts base currency' })
      .exactOptional(),
  })
  .meta({ description: 'Provides further details on a statement resource.' })
  .meta({ ref: 'OBStatement2Detail' })

export type OBStatement2Detail = z.infer<typeof OBStatement2DetailSchema>

export const OBTransaction6BasicSchema = z
  .strictObject({
    AccountId: AccountIdSchema,
    TransactionId: TransactionIdSchema.exactOptional(),
    TransactionReference: TransactionReferenceSchema.exactOptional(),
    StatementReference: z.array(StatementReferenceSchema).exactOptional(),
    CreditDebitIndicator: OBCreditDebitCode1Schema,
    Status: ExternalEntryStatus1CodeSchema,
    TransactionMutability: OBInternalTransactionMutability1CodeSchema.exactOptional(),
    BookingDateTime: BookingDateTimeSchema,
    ValueDateTime: ValueDateTimeSchema.exactOptional(),
    AddressLine: AddressLineSchema.exactOptional(),
    Amount: OBActiveOrHistoricCurrencyAndAmount9Schema,
    ChargeAmount: OBActiveOrHistoricCurrencyAndAmount10Schema.exactOptional(),
    CurrencyExchange: OBCurrencyExchange5Schema.exactOptional(),
    BankTransactionCode: OBBankTransactionCodeStructure1Schema.exactOptional(),
    ProprietaryBankTransactionCode: ProprietaryBankTransactionCodeStructure1Schema.exactOptional(),
    ExtendedProprietaryBankTransactionCodes: z
      .array(OBExtendedProprietaryBankTransactionCodeSchema)
      .exactOptional(),
    CardInstrument: OBTransactionCardInstrument1Schema.exactOptional(),
    SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
    CategoryPurposeCode: ExternalCategoryPurpose1CodeSchema.exactOptional(),
    PaymentPurposeCode: OBExternalPurpose1CodeSchema.exactOptional(),
  })
  .meta({ description: 'Provides further details on an entry in the report.' })
  .meta({ ref: 'OBTransaction6Basic' })

export type OBTransaction6Basic = z.infer<typeof OBTransaction6BasicSchema>

export const OBTransaction6DetailSchema = z
  .strictObject({
    AccountId: AccountIdSchema,
    TransactionId: TransactionIdSchema.exactOptional(),
    TransactionReference: TransactionReferenceSchema.exactOptional(),
    StatementReference: z.array(StatementReferenceSchema).exactOptional(),
    CreditDebitIndicator: OBCreditDebitCode1Schema,
    Status: ExternalEntryStatus1CodeSchema,
    TransactionMutability: OBInternalTransactionMutability1CodeSchema.exactOptional(),
    BookingDateTime: BookingDateTimeSchema,
    ValueDateTime: ValueDateTimeSchema.exactOptional(),
    TransactionInformation: TransactionInformationSchema.exactOptional(),
    AddressLine: AddressLineSchema.exactOptional(),
    Amount: OBActiveOrHistoricCurrencyAndAmount9Schema,
    ChargeAmount: OBActiveOrHistoricCurrencyAndAmount10Schema.exactOptional(),
    CurrencyExchange: OBCurrencyExchange5Schema.exactOptional(),
    BankTransactionCode: OBBankTransactionCodeStructure1Schema.exactOptional(),
    ProprietaryBankTransactionCode: ProprietaryBankTransactionCodeStructure1Schema.exactOptional(),
    ExtendedProprietaryBankTransactionCodes: z
      .array(OBExtendedProprietaryBankTransactionCodeSchema)
      .exactOptional(),
    Balance: OBTransactionCashBalanceSchema.exactOptional(),
    MerchantDetails: OBMerchantDetails1Schema.exactOptional(),
    CreditorAgent: OBBranchAndFinancialInstitutionIdentification61Schema.exactOptional(),
    CreditorAccount: OBCashAccount60Schema.exactOptional(),
    DebtorAgent: OBBranchAndFinancialInstitutionIdentification62Schema.exactOptional(),
    DebtorAccount: OBCashAccount61Schema.exactOptional(),
    CardInstrument: OBTransactionCardInstrument1Schema.exactOptional(),
    SupplementaryData: OBSupplementaryData1Schema.exactOptional(),
    CategoryPurposeCode: ExternalCategoryPurpose1CodeSchema.exactOptional(),
    PaymentPurposeCode: OBExternalPurpose1CodeSchema.exactOptional(),
    UltimateCreditor: OBUltimateCreditor1Schema.exactOptional(),
    UltimateDebtor: OBUltimateDebtor1Schema.exactOptional(),
  })
  .meta({ description: 'Provides further details on an entry in the report.' })
  .meta({ ref: 'OBTransaction6Detail' })

export type OBTransaction6Detail = z.infer<typeof OBTransaction6DetailSchema>

export const TimeSchema = z
  .string()
  .regex(/^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/)
  .meta({
    description:
      'Time at which assets become available to the account owner in case of a credit entry, or cease to be available to the account owner in case of a debit transaction entry.\nUsage: If transaction entry status is pending and value date is present, then the value date refers to an expected/requested value date.\nFor transaction entries subject to availability/float and for which availability information is provided, the value date must not be used. In this case the availability component identifies the number of availability days. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\nT10:43:07+00:00',
  })
  .meta({ ref: 'Time' })

export type Time = z.infer<typeof TimeSchema>

export const ModelSchema = z
  .object({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'Model' })

export type Model = z.infer<typeof ModelSchema>

export const FromBookingDateTimeParamParamsSchema = resolver(
  z.iso.datetime({ offset: true }).meta({ examples: ['2026-01-01T00:00:00'] }),
)
export const ToBookingDateTimeParamParamsSchema = resolver(
  z.iso.datetime({ offset: true }).meta({ examples: ['2026-12-31T23:59:59'] }),
)
export const FromStatementDateTimeParamParamsSchema = resolver(
  z.iso.datetime({ offset: true }).meta({ examples: ['2026-01-01T00:00:00'] }),
)
export const ToStatementDateTimeParamParamsSchema = resolver(
  z.iso.datetime({ offset: true }).meta({ examples: ['2026-12-31T23:59:59'] }),
)
export const ConsentIdParamsSchema = resolver(z.string())
export const AccountIdParamsSchema = resolver(z.string())
export const StatementIdParamsSchema = resolver(z.string())
export const AuthorizationParamsSchema = resolver(z.string())
export const XCustomerUserAgentParamsSchema = resolver(z.string())
export const XFapiCustomerIpAddressParamsSchema = resolver(z.string())
export const XFapiAuthDateParamsSchema = resolver(
  z
    .string()
    .regex(
      /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
    ),
)
export const XFapiInteractionIdParamsSchema = resolver(z.string())
export const XIdempotencyKeyParamsSchema = resolver(
  z
    .string()
    .regex(/^(?!\s)(.*)(\S)$/)
    .max(40),
)
export const XJwsSignatureParamsSchema = resolver(z.string())
export const XClientIdParamsSchema = resolver(z.string())

export const RateLimitPolicyHeaderSchema = resolver(z.string())
export const RateLimitHeaderSchema = resolver(z.string())

export const TPPOAuth2SecuritySecurityScheme = {
  type: 'oauth2',
  description: 'TPP client credential authorisation flow with the ASPSP',
  flows: {
    clientCredentials: {
      tokenUrl: 'https://authserver.example/token',
      scopes: { accounts: 'Ability to read Accounts information' },
    },
  },
}
export const PSUOAuth2SecuritySecurityScheme = {
  type: 'oauth2',
  description:
    'OAuth flow, it is required when the PSU needs to perform SCA with the ASPSP when a TPP wants to access an ASPSP resource owned by the PSU',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://authserver.example/authorization',
      tokenUrl: 'https://authserver.example/token',
      scopes: { accounts: 'Ability to read Accounts information' },
    },
  },
}

export const _201AccountAccessConsentsCreatedResponse = {
  description: 'Account Access Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(z.string()),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(OBReadConsentResponse1Schema) },
    'application/json': { schema: resolver(OBReadConsentResponse1Schema) },
    'application/jose+jwe': { schema: resolver(OBReadConsentResponse1Schema) },
  },
}
export const _200AccountAccessConsentsConsentIdReadResponse = {
  description: 'Account Access Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(z.string()),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(OBReadConsentResponse1Schema) },
    'application/json': { schema: resolver(OBReadConsentResponse1Schema) },
    'application/jose+jwe': { schema: resolver(OBReadConsentResponse1Schema) },
  },
}
export const _204AccountAccessConsentsConsentIdDeletedResponse = {
  description: 'Account Access Consents Deleted',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(z.string()),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
}
export const _200AccountsReadResponse = {
  description: 'Accounts Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(z.string()),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(OBReadAccount6Schema) },
    'application/json': { schema: resolver(OBReadAccount6Schema) },
    'application/jose+jwe': { schema: resolver(OBReadAccount6Schema) },
  },
}
export const _200AccountsAccountIdReadResponse = {
  description: 'Accounts Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(z.string()),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(OBReadAccount6Schema) },
    'application/json': { schema: resolver(OBReadAccount6Schema) },
    'application/jose+jwe': { schema: resolver(OBReadAccount6Schema) },
  },
}
export const _200AccountsAccountIdBalancesReadResponse = {
  description: 'Balances Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(z.string()),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(OBReadBalance1Schema) },
    'application/json': { schema: resolver(OBReadBalance1Schema) },
    'application/jose+jwe': { schema: resolver(OBReadBalance1Schema) },
  },
}
export const _200BalancesReadResponse = {
  description: 'Balances Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(z.string()),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(OBReadBalance1Schema) },
    'application/json': { schema: resolver(OBReadBalance1Schema) },
    'application/jose+jwe': { schema: resolver(OBReadBalance1Schema) },
  },
}
export const _200AccountsAccountIdBeneficiariesReadResponse = {
  description: 'Beneficiaries Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(z.string()),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(OBReadBeneficiary5Schema) },
    'application/json': { schema: resolver(OBReadBeneficiary5Schema) },
    'application/jose+jwe': { schema: resolver(OBReadBeneficiary5Schema) },
  },
}
export const _200BeneficiariesReadResponse = {
  description: 'Beneficiaries Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(z.string()),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(OBReadBeneficiary5Schema) },
    'application/json': { schema: resolver(OBReadBeneficiary5Schema) },
    'application/jose+jwe': { schema: resolver(OBReadBeneficiary5Schema) },
  },
}
export const _200AccountsAccountIdDirectDebitsReadResponse = {
  description: 'Direct Debits Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(z.string()),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(OBReadDirectDebit2Schema) },
    'application/json': { schema: resolver(OBReadDirectDebit2Schema) },
    'application/jose+jwe': { schema: resolver(OBReadDirectDebit2Schema) },
  },
}
export const _200DirectDebitsReadResponse = {
  description: 'Direct Debits Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(z.string()),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(OBReadDirectDebit2Schema) },
    'application/json': { schema: resolver(OBReadDirectDebit2Schema) },
    'application/jose+jwe': { schema: resolver(OBReadDirectDebit2Schema) },
  },
}
export const _200AccountsAccountIdOffersReadResponse = {
  description: 'Offers Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(z.string()),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(OBReadOffer1Schema) },
    'application/json': { schema: resolver(OBReadOffer1Schema) },
    'application/jose+jwe': { schema: resolver(OBReadOffer1Schema) },
  },
}
export const _200OffersReadResponse = {
  description: 'Offers Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(z.string()),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(OBReadOffer1Schema) },
    'application/json': { schema: resolver(OBReadOffer1Schema) },
    'application/jose+jwe': { schema: resolver(OBReadOffer1Schema) },
  },
}
export const _200AccountsAccountIdPartiesReadResponse = {
  description: 'Parties Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(z.string()),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(OBReadParty3Schema) },
    'application/json': { schema: resolver(OBReadParty3Schema) },
    'application/jose+jwe': { schema: resolver(OBReadParty3Schema) },
  },
}
export const _200AccountsAccountIdPartyReadResponse = {
  description: 'Parties Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(z.string()),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(OBReadParty2Schema) },
    'application/json': { schema: resolver(OBReadParty2Schema) },
    'application/jose+jwe': { schema: resolver(OBReadParty2Schema) },
  },
}
export const _200PartyReadResponse = {
  description: 'Parties Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(z.string()),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(OBReadParty2Schema) },
    'application/json': { schema: resolver(OBReadParty2Schema) },
    'application/jose+jwe': { schema: resolver(OBReadParty2Schema) },
  },
}
export const _200AccountsAccountIdProductReadResponse = {
  description: 'Products Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(z.string()),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(OBReadProduct2Schema) },
    'application/json': { schema: resolver(OBReadProduct2Schema) },
    'application/jose+jwe': { schema: resolver(OBReadProduct2Schema) },
  },
}
export const _200ProductsReadResponse = {
  description: 'Products Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(z.string()),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(OBReadProduct2Schema) },
    'application/json': { schema: resolver(OBReadProduct2Schema) },
    'application/jose+jwe': { schema: resolver(OBReadProduct2Schema) },
  },
}
export const _200AccountsAccountIdScheduledPaymentsReadResponse = {
  description: 'Scheduled Payments Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(z.string()),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(OBReadScheduledPayment3Schema) },
    'application/json': { schema: resolver(OBReadScheduledPayment3Schema) },
    'application/jose+jwe': { schema: resolver(OBReadScheduledPayment3Schema) },
  },
}
export const _200ScheduledPaymentsReadResponse = {
  description: 'Scheduled Payments Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(z.string()),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(OBReadScheduledPayment3Schema) },
    'application/json': { schema: resolver(OBReadScheduledPayment3Schema) },
    'application/jose+jwe': { schema: resolver(OBReadScheduledPayment3Schema) },
  },
}
export const _200AccountsAccountIdStandingOrdersReadResponse = {
  description: 'Standing Orders Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(z.string()),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(OBReadStandingOrder6Schema) },
    'application/json': { schema: resolver(OBReadStandingOrder6Schema) },
    'application/jose+jwe': { schema: resolver(OBReadStandingOrder6Schema) },
  },
}
export const _200StandingOrdersReadResponse = {
  description: 'Standing Orders Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(z.string()),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(OBReadStandingOrder6Schema) },
    'application/json': { schema: resolver(OBReadStandingOrder6Schema) },
    'application/jose+jwe': { schema: resolver(OBReadStandingOrder6Schema) },
  },
}
export const _200AccountsAccountIdStatementsReadResponse = {
  description: 'Statements Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(z.string()),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(OBReadStatement2Schema) },
    'application/json': { schema: resolver(OBReadStatement2Schema) },
    'application/jose+jwe': { schema: resolver(OBReadStatement2Schema) },
  },
}
export const _200AccountsAccountIdStatementsStatementIdReadResponse = {
  description: 'Statements Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(z.string()),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(OBReadStatement2Schema) },
    'application/json': { schema: resolver(OBReadStatement2Schema) },
    'application/jose+jwe': { schema: resolver(OBReadStatement2Schema) },
  },
}
export const _200AccountsAccountIdStatementsStatementIdFileReadResponse = {
  description: 'Statements Read\n\nASPSP will specify all available content types\n',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(z.string()),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(FileSchema) },
    'application/json': { schema: resolver(FileSchema) },
    'application/jose+jwe': { schema: resolver(FileSchema) },
  },
}
export const _200AccountsAccountIdStatementsStatementIdTransactionsReadResponse = {
  description: 'Transactions Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(z.string()),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(OBReadTransaction6Schema) },
    'application/json': { schema: resolver(OBReadTransaction6Schema) },
    'application/jose+jwe': { schema: resolver(OBReadTransaction6Schema) },
  },
}
export const _200StatementsReadResponse = {
  description: 'Statements Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(z.string()),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(OBReadStatement2Schema) },
    'application/json': { schema: resolver(OBReadStatement2Schema) },
    'application/jose+jwe': { schema: resolver(OBReadStatement2Schema) },
  },
}
export const _200AccountsAccountIdTransactionsReadResponse = {
  description: 'Transactions Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(z.string()),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(OBReadTransaction6Schema) },
    'application/json': { schema: resolver(OBReadTransaction6Schema) },
    'application/jose+jwe': { schema: resolver(OBReadTransaction6Schema) },
  },
}
export const _200TransactionsReadResponse = {
  description: 'Transactions Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(z.string()),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(OBReadTransaction6Schema) },
    'application/json': { schema: resolver(OBReadTransaction6Schema) },
    'application/jose+jwe': { schema: resolver(OBReadTransaction6Schema) },
  },
}
export const _400ErrorResponse = {
  description: 'Bad request',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(z.string()),
    },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(OBErrorResponse1Schema) },
    'application/json': { schema: resolver(OBErrorResponse1Schema) },
    'application/jose+jwe': { schema: resolver(OBErrorResponse1Schema) },
  },
}
export const _401ErrorResponse = {
  description: 'Unauthorized',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(z.string()),
    },
  },
}
export const _403ErrorResponse = {
  description: 'Forbidden',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(z.string()),
    },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(OBErrorResponse1Schema) },
    'application/json': { schema: resolver(OBErrorResponse1Schema) },
    'application/jose+jwe': { schema: resolver(OBErrorResponse1Schema) },
  },
}
export const _404ErrorResponse = {
  description: 'Not found',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(z.string()),
    },
  },
}
export const _405ErrorResponse = {
  description: 'Method Not Allowed',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(z.string()),
    },
  },
}
export const _406ErrorResponse = {
  description: 'Not Acceptable',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(z.string()),
    },
  },
}
export const _415ErrorResponse = {
  description: 'Unsupported Media Type',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(z.string()),
    },
  },
}
export const _429ErrorResponse = {
  description: 'Too Many Requests',
  headers: {
    'Retry-After': { description: 'Number in seconds to wait', schema: resolver(z.int()) },
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(z.string()),
    },
  },
}
export const _500ErrorResponse = {
  description: 'Internal Server Error',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(z.string()),
    },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(OBErrorResponse1Schema) },
    'application/json': { schema: resolver(OBErrorResponse1Schema) },
    'application/jose+jwe': { schema: resolver(OBErrorResponse1Schema) },
  },
}
