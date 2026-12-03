import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const OBInternalAccountIdentification4CodeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Name of the identification scheme, in a coded form as published in an external list. <br /> For a full list of enumeration values refer to `OBInternalAccountIdentification4Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    ),
  ),
  v.metadata({ ref: 'OBInternalAccountIdentification4Code' }),
)

export type OBInternalAccountIdentification4Code = v.InferOutput<
  typeof OBInternalAccountIdentification4CodeSchema
>

export const LEISchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(/^[A-Z0-9]{18,18}[0-9]{2,2}$/),
      v.minCodePoints(1),
      v.maxCodePoints(20),
    ),
    v.description(
      'Legal entity identification as an alternate identification for a party. Legal Entity Identifier is a code allocated to a party as described in ISO 17442 "Financial Services - Legal Entity Identifier (LEI)".',
    ),
    v.metadata({ examples: ['IZ9Q00LZEVUKWCQY6X15'] }),
  ),
  v.metadata({ ref: 'LEI' }),
)

export type LEI = v.InferOutput<typeof LEISchema>

export const OBAddressType2CodeSchema = v.pipe(
  v.pipe(
    v.picklist(['BIZZ', 'DLVY', 'MLTO', 'PBOX', 'ADDR', 'HOME', 'CORR', 'STAT']),
    v.description(
      'Identifies the nature of the postal address. <br /> For a full set of codes see `OBAddressType2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets).',
    ),
    v.metadata({ examples: ['BIZZ'] }),
  ),
  v.metadata({ ref: 'OBAddressType2Code' }),
)

export type OBAddressType2Code = v.InferOutput<typeof OBAddressType2CodeSchema>

export const StreetNameSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
    v.description('Name of a street or thoroughfare.'),
    v.metadata({ examples: ['Bank Street'] }),
  ),
  v.metadata({ ref: 'StreetName' }),
)

export type StreetName = v.InferOutput<typeof StreetNameSchema>

export const BuildingNumberSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
    v.description('Number that identifies the position of a building on a street.'),
    v.metadata({ examples: ['11'] }),
  ),
  v.metadata({ ref: 'BuildingNumber' }),
)

export type BuildingNumber = v.InferOutput<typeof BuildingNumberSchema>

export const BuildingNameSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
    v.description('Name of a referenced building.'),
  ),
  v.metadata({ ref: 'BuildingName' }),
)

export type BuildingName = v.InferOutput<typeof BuildingNameSchema>

export const FloorSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
    v.description('Number that identifies the level within a building'),
    v.metadata({ examples: ['11'] }),
  ),
  v.metadata({ ref: 'Floor' }),
)

export type Floor = v.InferOutput<typeof FloorSchema>

export const UnitNumberSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
    v.description('Number that identifies the unit of a specific address .'),
    v.metadata({ examples: ['A88'] }),
  ),
  v.metadata({ ref: 'UnitNumber' }),
)

export type UnitNumber = v.InferOutput<typeof UnitNumberSchema>

export const RoomSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
    v.description('Information that locates and identifies a room to form part of an address'),
    v.metadata({ examples: ['Basement 03'] }),
  ),
  v.metadata({ ref: 'Room' }),
)

export type Room = v.InferOutput<typeof RoomSchema>

export const PostBoxSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
    v.description(
      'Information that locates and identifies a box in a post office assigned to a person or organization, where letters for them are kept until called for.',
    ),
    v.metadata({ examples: ['PO Box 123456'] }),
  ),
  v.metadata({ ref: 'PostBox' }),
)

export type PostBox = v.InferOutput<typeof PostBoxSchema>

export const TownNameSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
    v.description('Name of a built-up area, with defined boundaries, and a local government.'),
    v.metadata({ examples: ['London'] }),
  ),
  v.metadata({ ref: 'TownName' }),
)

export type TownName = v.InferOutput<typeof TownNameSchema>

export const DistrictNameSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
    v.description(
      'Number that of the regional area, known as a district, which forms part of an address',
    ),
    v.metadata({ examples: ['Greater London'] }),
  ),
  v.metadata({ ref: 'DistrictName' }),
)

export type DistrictName = v.InferOutput<typeof DistrictNameSchema>

export const CareOfSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
    v.description(
      "The 'care of' address is used whenever sending mail to a person or organisation who does not actually live or work at the address. They will receive the mail for the individual.",
    ),
    v.metadata({ examples: ['Jane Smith'] }),
  ),
  v.metadata({ ref: 'CareOf' }),
)

export type CareOf = v.InferOutput<typeof CareOfSchema>

export const PostCodeSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
    v.description(
      'Identifier consisting of a group of letters and/or numbers that is added to a postal address to assist the sorting of mail.',
    ),
    v.metadata({ examples: ['EC2N 4AG'] }),
  ),
  v.metadata({ ref: 'PostCode' }),
)

export type PostCode = v.InferOutput<typeof PostCodeSchema>

export const OBPostalAddress7Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        AddressType: OBAddressType2CodeSchema,
        Department: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
          v.description('Identification of a division of a large organisation or building.'),
          v.metadata({ examples: ['Finance'] }),
        ),
        SubDepartment: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
          v.description('Identification of a sub-division of a large organisation or building.'),
          v.metadata({ examples: ['Payroll'] }),
        ),
        StreetName: StreetNameSchema,
        BuildingNumber: BuildingNumberSchema,
        BuildingName: BuildingNameSchema,
        Floor: FloorSchema,
        UnitNumber: UnitNumberSchema,
        Room: RoomSchema,
        PostBox: PostBoxSchema,
        TownLocationName: TownNameSchema,
        DistrictName: DistrictNameSchema,
        CareOf: CareOfSchema,
        PostCode: PostCodeSchema,
        TownName: TownNameSchema,
        CountrySubDivision: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description('Identifies a subdivision of a country such as state, region, county.'),
        ),
        Country: v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Z]{2,2}$/)),
          v.description('Nation with its own government.'),
        ),
        AddressLine: v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
              v.description(
                'Information that locates and identifies a specific address, as defined by postal services, presented in free format text.',
              ),
            ),
          ),
          v.minLength(0),
          v.maxLength(7),
        ),
      }),
    ),
    v.description(
      'Information that locates and identifies a specific address, as defined by postal services.',
    ),
  ),
  v.metadata({ ref: 'OBPostalAddress7' }),
)

export type OBPostalAddress7 = v.InferOutput<typeof OBPostalAddress7Schema>

export const OBIntermediaryAgentSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
          v.description(
            'Name by which an agent is known and which is usually used to identify that agent.',
          ),
        ),
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique and unambiguous identification of a financial institution or a branch of a financial institution.',
          ),
        ),
        LEI: LEISchema,
        PostalAddress: OBPostalAddress7Schema,
        ProcessingStatus: v.pipe(
          v.picklist(['PDNG', 'RCVD', 'ACSP', 'ACSC', 'RJCT', 'UNKN', 'CANC']),
          v.description(
            'Status of the payment at the Intermediary Agent. For a full list of enumeration values refer to `OBIntermediaryAgentStatus1Code` in `OB_Internal_CodeSet` [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
          ),
        ),
      }),
    ),
    v.description('The intermediary agent associated with this transaction.'),
  ),
  v.metadata({ ref: 'OBIntermediaryAgent' }),
)

export type OBIntermediaryAgent = v.InferOutput<typeof OBIntermediaryAgentSchema>

export const ExternalCreditorReferenceType1CodeSchema = v.pipe(
  v.pipe(
    v.picklist(['DISP', 'FXDR', 'PUOR', 'RPIN', 'RADM', 'SCOR']),
    v.description(
      'Specifies the type of creditor reference as published in an external creditor reference type code set. For more information see `ExternalCreditorReferenceType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    ),
  ),
  v.metadata({ ref: 'ExternalCreditorReferenceType1Code' }),
)

export type ExternalCreditorReferenceType1Code = v.InferOutput<
  typeof ExternalCreditorReferenceType1CodeSchema
>

export const ExternalDocumentType1CodeSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description(
      'Specifies the document type as published in an external document type code list. For more information see `ExternalDocumentType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    ),
  ),
  v.metadata({ ref: 'ExternalDocumentType1Code' }),
)

export type ExternalDocumentType1Code = v.InferOutput<typeof ExternalDocumentType1CodeSchema>

export const OBReferredDocumentInformationSchema = v.pipe(
  v.partial(
    v.object({
      Code: ExternalDocumentType1CodeSchema,
      Issuer: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
        v.description('Identification of the issuer of the reference document type.'),
      ),
      Number: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
        v.description('Identification of the type specified for the referred document line.'),
      ),
      RelatedDate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date associated with the referred document line.'),
      ),
      LineDetails: v.pipe(
        v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))),
        v.description('Set of elements used to provide the content of the referred document line.'),
      ),
    }),
  ),
  v.metadata({ ref: 'OBReferredDocumentInformation' }),
)

export type OBReferredDocumentInformation = v.InferOutput<
  typeof OBReferredDocumentInformationSchema
>

export const OBActiveCurrencyAndAmountSimpleTypeSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^\d{1,13}$|^\d{1,13}\.\d{1,5}$/)),
    v.description(
      'A number of monetary units specified in an active currency where the unit of currency is explicit and compliant with ISO 4217.',
    ),
    v.metadata({ examples: ['1209.06'] }),
  ),
  v.metadata({ ref: 'OBActiveCurrencyAndAmount_SimpleType' }),
)

export type OBActiveCurrencyAndAmountSimpleType = v.InferOutput<
  typeof OBActiveCurrencyAndAmountSimpleTypeSchema
>

export const Identification3Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
    v.description(
      'Identification of the organisation issuing the invoice, when it is different from the creditor or ultimate creditor',
    ),
    v.metadata({ examples: ['80200112344562'] }),
  ),
  v.metadata({ ref: 'Identification_3' }),
)

export type Identification3 = v.InferOutput<typeof Identification3Schema>

export const Identification4Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
    v.description(
      'Identification of the party to whom an invoice is issued, when it is different from the debtor or ultimate debtor.',
    ),
    v.metadata({ examples: ['80200112344562'] }),
  ),
  v.metadata({ ref: 'Identification_4' }),
)

export type Identification4 = v.InferOutput<typeof Identification4Schema>

export const OBRemittanceInformationStructuredSchema = v.pipe(
  v.partial(
    v.object({
      ReferredDocumentInformation: v.array(OBReferredDocumentInformationSchema),
      ReferredDocumentAmount: OBActiveCurrencyAndAmountSimpleTypeSchema,
      CreditorReferenceInformation: v.pipe(
        v.partial(
          v.object({
            Code: ExternalCreditorReferenceType1CodeSchema,
            Issuer: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
              v.description('Entity that assigns the identification.'),
            ),
            Reference: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
              v.description(
                'Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.',
              ),
            ),
          }),
        ),
        v.description(
          'Reference information provided by the creditor to allow the identification of the underlying documents.',
        ),
      ),
      Invoicer: Identification3Schema,
      Invoicee: Identification4Schema,
      TaxRemittance: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
        v.description(
          'Provides remittance information about a payment made for tax-related purposes.',
        ),
      ),
      AdditionalRemittanceInformation: v.pipe(
        v.pipe(
          v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140))),
          v.maxLength(3),
        ),
        v.description(
          'Additional information, in free text form, to complement the structured remittance information.',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'OBRemittanceInformationStructured' }),
)

export type OBRemittanceInformationStructured = v.InferOutput<
  typeof OBRemittanceInformationStructuredSchema
>

export const OBRemittanceInformation2Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Structured: v.array(OBRemittanceInformationStructuredSchema),
        Unstructured: v.pipe(
          v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140))),
          v.description(
            "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
          ),
        ),
      }),
    ),
    v.description(
      "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system",
    ),
  ),
  v.metadata({ ref: 'OBRemittanceInformation2' }),
)

export type OBRemittanceInformation2 = v.InferOutput<typeof OBRemittanceInformation2Schema>

export const OBUltimateCreditor1Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
          v.description(
            'Name by which a party is known and which is usually used to identify that party.',
          ),
        ),
        Identification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('Identification assigned by an institution.'),
        ),
        LEI: LEISchema,
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        PostalAddress: OBPostalAddress7Schema,
      }),
    ),
    v.description('Ultimate party to which an amount of money is due.'),
  ),
  v.metadata({ ref: 'OBUltimateCreditor1' }),
)

export type OBUltimateCreditor1 = v.InferOutput<typeof OBUltimateCreditor1Schema>

export const OBUltimateDebtor1Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
          v.description(
            'Name by which a party is known and which is usually used to identify that party.',
          ),
        ),
        Identification: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('Identification assigned by an institution.'),
        ),
        LEI: LEISchema,
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        PostalAddress: OBPostalAddress7Schema,
      }),
    ),
    v.description('Ultimate party that owes an amount of money to the (ultimate) creditor.'),
  ),
  v.metadata({ ref: 'OBUltimateDebtor1' }),
)

export type OBUltimateDebtor1 = v.InferOutput<typeof OBUltimateDebtor1Schema>

export const OBFrequency6CodeSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description(
      'For a full list of values see `OBFrequency6Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    ),
    v.metadata({ examples: ['MNTH'] }),
  ),
  v.metadata({ ref: 'OBFrequency6Code' }),
)

export type OBFrequency6Code = v.InferOutput<typeof OBFrequency6CodeSchema>

export const Frequency1Schema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(NotKnown)$|^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$/,
      ),
    ),
    v.description(
      'Individual Definitions:\nNotKnown - Not Known\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlDay - An interval specified in number of calendar days (02 to 31)\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-05 to -01, 01 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED)\nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December.\nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December.\nIndividual Patterns:\nNotKnown (ScheduleCode)\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlDay:NoOfDay (ScheduleCode + NoOfDay)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nNotKnown\nEvryDay\nEvryWorkgDay\nIntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1])\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(NotKnown)$|^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
    ),
  ),
  v.metadata({ ref: 'Frequency_1' }),
)

export type Frequency1 = v.InferOutput<typeof Frequency1Schema>

export const PointInTimeSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.maxCodePoints(2)),
    v.description(
      'Exact2NumericText - Further information on the exact point in time the event should take place. Specifies a frequency in terms of an exact point in time or moment within a specified frequency type. Note: should not be used alongside `CountPerPeriod`.',
    ),
    v.metadata({ examples: ['00'] }),
  ),
  v.metadata({ ref: 'PointInTime' }),
)

export type PointInTime = v.InferOutput<typeof PointInTimeSchema>

export const OBFrequency6Schema = v.pipe(
  v.pipe(
    v.object({
      Type: v.union([OBFrequency6CodeSchema, Frequency1Schema]),
      CountPerPeriod: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description(
            'Number of instructions to be created and processed during the specified period. Specifies a frequency in terms of a count per period within a specified frequency type. Note: should not be used alongside `PointInTime`',
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      PointInTime: v.optional(PointInTimeSchema),
    }),
    v.description(
      'Regularity with which credit transfer instructions are to be created and processed',
    ),
  ),
  v.metadata({ ref: 'OBFrequency6' }),
)

export type OBFrequency6 = v.InferOutput<typeof OBFrequency6Schema>

export const ExternalProxyAccountType1CodeSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description(
      'Specifies the external proxy account type code, as published in the proxy account type external code set.<br /> For more information and a full list of values see `ExternalProxyAccountType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    ),
    v.metadata({ examples: ['TELE'] }),
  ),
  v.metadata({ ref: 'ExternalProxyAccountType1Code' }),
)

export type ExternalProxyAccountType1Code = v.InferOutput<
  typeof ExternalProxyAccountType1CodeSchema
>

export const OBProxy1Schema = v.pipe(
  v.pipe(
    v.object({
      Identification: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
        v.description(
          'Identification used to indicate the account identification under another specified name.',
        ),
        v.metadata({ examples: ['2360549017905188'] }),
      ),
      Code: ExternalProxyAccountType1CodeSchema,
      Type: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description('Type of the proxy identification.'),
        ),
      ),
    }),
    v.description('Specifies an alternate assumed name for the identification of the account.'),
  ),
  v.metadata({ ref: 'OBProxy1' }),
)

export type OBProxy1 = v.InferOutput<typeof OBProxy1Schema>

export const AccountIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
    v.description(
      'A unique and immutable identifier used to identify the account resource. This identifier has no meaning to the account owner.',
    ),
    v.metadata({ examples: ['22289'] }),
  ),
  v.metadata({ ref: 'AccountId' }),
)

export type AccountId = v.InferOutput<typeof AccountIdSchema>

export const ActiveOrHistoricCurrencyCode0Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
    v.description(
      'Identification of the currency in which the account is held. \nUsage: Currency should only be used in case one and the same account number covers several currencies\nand the initiating party needs to identify which currency needs to be used for settlement on the account.',
    ),
  ),
  v.metadata({ ref: 'ActiveOrHistoricCurrencyCode_0' }),
)

export type ActiveOrHistoricCurrencyCode0 = v.InferOutput<
  typeof ActiveOrHistoricCurrencyCode0Schema
>

export const ActiveOrHistoricCurrencyCode1Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
    v.description(
      'A code allocated to a currency by a Maintenance Agency under an international identification scheme, as described in the latest edition of the international standard ISO 4217 "Codes for the representation of currencies and funds".',
    ),
    v.metadata({ examples: ['GBP'] }),
  ),
  v.metadata({ ref: 'ActiveOrHistoricCurrencyCode_1' }),
)

export type ActiveOrHistoricCurrencyCode1 = v.InferOutput<
  typeof ActiveOrHistoricCurrencyCode1Schema
>

export const AddressLineSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
    v.description(
      'Information that locates and identifies a specific address for a transaction entry, that is presented in free format text.',
    ),
  ),
  v.metadata({ ref: 'AddressLine' }),
)

export type AddressLine = v.InferOutput<typeof AddressLineSchema>

export const BeneficiaryIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
    v.description(
      'A unique and immutable identifier used to identify the beneficiary resource. This identifier has no meaning to the account owner.',
    ),
    v.metadata({ examples: ['Ben1'] }),
  ),
  v.metadata({ ref: 'BeneficiaryId' }),
)

export type BeneficiaryId = v.InferOutput<typeof BeneficiaryIdSchema>

export const BookingDateTimeSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      "Date and time when a transaction entry is posted to an account on the account servicer's books.\nUsage: Booking date is the expected booking date, unless the status is booked, in which case it is the actual booking date. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
    ),
  ),
  v.metadata({ ref: 'BookingDateTime' }),
)

export type BookingDateTime = v.InferOutput<typeof BookingDateTimeSchema>

export const CountryCodeSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[A-Z]{2,2}$/)),
    v.description('Nation with its own government, occupying a particular territory.'),
  ),
  v.metadata({ ref: 'CountryCode' }),
)

export type CountryCode = v.InferOutput<typeof CountryCodeSchema>

export const CountrySubDivisionSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
    v.description('Identifies a subdivision of a country eg, state, region, county.'),
  ),
  v.metadata({ ref: 'CountrySubDivision' }),
)

export type CountrySubDivision = v.InferOutput<typeof CountrySubDivisionSchema>

export const CreationDateTimeSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'Date and time at which the resource was created. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    v.metadata({ examples: ['2024-05-29T00:00:00Z'] }),
  ),
  v.metadata({ ref: 'CreationDateTime' }),
)

export type CreationDateTime = v.InferOutput<typeof CreationDateTimeSchema>

export const DateSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
    v.description(
      'Date and time associated with the date time type. All dates in the JSON payloads are represented in ISO 8601 date format. \n An example is below:\n2017-04-05',
    ),
  ),
  v.metadata({ ref: 'Date' }),
)

export type Date = v.InferOutput<typeof DateSchema>

export const DateTimeSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'Date and time associated with the date time type. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    v.metadata({ examples: ['2024-05-29T00:00:00Z'] }),
  ),
  v.metadata({ ref: 'DateTime' }),
)

export type DateTime = v.InferOutput<typeof DateTimeSchema>

export const DebtorReferenceSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
    v.description(
      'A reference value provided by the PSU to the PISP while setting up the scheduled payment.',
    ),
    v.metadata({ examples: ['REF51561806'] }),
  ),
  v.metadata({ ref: 'DebtorReference' }),
)

export type DebtorReference = v.InferOutput<typeof DebtorReferenceSchema>

export const Description0Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
    v.description('Specifies the description of the account type.'),
  ),
  v.metadata({ ref: 'Description_0' }),
)

export type Description0 = v.InferOutput<typeof Description0Schema>

export const Description1Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
    v.description('Description that may be available for the statement fee.'),
    v.metadata({ examples: ['International usage charge'] }),
  ),
  v.metadata({ ref: 'Description_1' }),
)

export type Description1 = v.InferOutput<typeof Description1Schema>

export const Description2Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
    v.description('Description that may be available for the statement interest.'),
    v.metadata({ examples: ['Interest occurred over statement duration'] }),
  ),
  v.metadata({ ref: 'Description_2' }),
)

export type Description2 = v.InferOutput<typeof Description2Schema>

export const Description3Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
    v.description('Description to describe the purpose of the code'),
  ),
  v.metadata({ ref: 'Description_3' }),
)

export type Description3 = v.InferOutput<typeof Description3Schema>

export const DirectDebitIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
    v.description(
      'A unique and immutable identifier used to identify the direct debit resource. This identifier has no meaning to the account owner.',
    ),
  ),
  v.metadata({ ref: 'DirectDebitId' }),
)

export type DirectDebitId = v.InferOutput<typeof DirectDebitIdSchema>

export const EmailAddressSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
    v.description('Address for electronic mail (e-mail).'),
    v.metadata({ examples: ['d.user@semiotec.co.jp'] }),
  ),
  v.metadata({ ref: 'EmailAddress' }),
)

export type EmailAddress = v.InferOutput<typeof EmailAddressSchema>

export const EndDateTimeSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'Date and time at which the statement period ends. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    v.metadata({ examples: ['2017-07-12T00:00:00+00:00'] }),
  ),
  v.metadata({ ref: 'EndDateTime' }),
)

export type EndDateTime = v.InferOutput<typeof EndDateTimeSchema>

export const FileSchema = v.pipe(v.partial(v.object({})), v.metadata({ ref: 'File' }))

export type File = v.InferOutput<typeof FileSchema>

export const FinalPaymentDateTimeSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date on which the final payment for a Standing Order schedule will be made. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
  ),
  v.metadata({ ref: 'FinalPaymentDateTime' }),
)

export type FinalPaymentDateTime = v.InferOutput<typeof FinalPaymentDateTimeSchema>

export const FirstPaymentDateTimeSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date on which the first payment for a Standing Order schedule will be made. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
  ),
  v.metadata({ ref: 'FirstPaymentDateTime' }),
)

export type FirstPaymentDateTime = v.InferOutput<typeof FirstPaymentDateTimeSchema>

export const FullLegalNameSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
    v.description('The full legal name of the party.'),
    v.metadata({ examples: ['Jane Smith'] }),
  ),
  v.metadata({ ref: 'FullLegalName' }),
)

export type FullLegalName = v.InferOutput<typeof FullLegalNameSchema>

export const ISODateTimeSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
  ),
  v.metadata({ ref: 'ISODateTime' }),
)

export type ISODateTime = v.InferOutput<typeof ISODateTimeSchema>

export const Identification0Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
    v.description(
      'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
    ),
    v.metadata({ examples: ['80200112344562'] }),
  ),
  v.metadata({ ref: 'Identification_0' }),
)

export type Identification0 = v.InferOutput<typeof Identification0Schema>

export const Identification1Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
    v.description('Unique and unambiguous identification of the servicing institution.'),
    v.metadata({ examples: ['80200112344562'] }),
  ),
  v.metadata({ ref: 'Identification_1' }),
)

export type Identification1 = v.InferOutput<typeof Identification1Schema>

export const Identification2Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
    v.description(
      'Unique and unambiguous identification of a financial institution or a branch of a financial institution.',
    ),
  ),
  v.metadata({ ref: 'Identification_2' }),
)

export type Identification2 = v.InferOutput<typeof Identification2Schema>

export const LastPaymentDateTimeSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date on which the last (most recent) payment for a Standing Order schedule was made. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    v.metadata({ examples: ['2017-07-12T00:00:00+00:00'] }),
  ),
  v.metadata({ ref: 'LastPaymentDateTime' }),
)

export type LastPaymentDateTime = v.InferOutput<typeof LastPaymentDateTimeSchema>

export const LinksSchema = v.pipe(
  v.pipe(
    v.strictObject({
      Self: v.pipe(v.string(), v.url()),
      First: v.optional(v.pipe(v.string(), v.url())),
      Prev: v.optional(v.pipe(v.string(), v.url())),
      Next: v.optional(v.pipe(v.string(), v.url())),
      Last: v.optional(v.pipe(v.string(), v.url())),
    }),
    v.description('Links relevant to the payload'),
  ),
  v.metadata({ ref: 'Links' }),
)

export type Links = v.InferOutput<typeof LinksSchema>

export const MandateIdentificationSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
    v.description(
      'Direct Debit reference. For AUDDIS service users provide Core Reference. For non AUDDIS service users provide Core reference if possible or last used reference.',
    ),
  ),
  v.metadata({ ref: 'MandateIdentification' }),
)

export type MandateIdentification = v.InferOutput<typeof MandateIdentificationSchema>

export const MaturityDateSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'Maturity date of the account. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
  ),
  v.metadata({ ref: 'MaturityDate' }),
)

export type MaturityDate = v.InferOutput<typeof MaturityDateSchema>

export const MetaSchema = v.pipe(
  v.pipe(
    v.partial(
      v.strictObject({
        TotalPages: v.pipe(
          v.number(),
          v.integer(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        FirstAvailableDateTime: ISODateTimeSchema,
        LastAvailableDateTime: ISODateTimeSchema,
      }),
    ),
    v.description('Meta Data relevant to the payload'),
  ),
  v.metadata({ ref: 'Meta' }),
)

export type Meta = v.InferOutput<typeof MetaSchema>

export const Name0Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
    v.description(
      "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
    ),
    v.metadata({ examples: ['Jane Smith'] }),
  ),
  v.metadata({ ref: 'Name_0' }),
)

export type Name0 = v.InferOutput<typeof Name0Schema>

export const Name1Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
    v.description(
      'Name by which an agent is known and which is usually used to identify that agent.',
    ),
    v.metadata({ examples: ['Agent Name'] }),
  ),
  v.metadata({ ref: 'Name_1' }),
)

export type Name1 = v.InferOutput<typeof Name1Schema>

export const Name2Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
    v.description('Name of Service User.'),
  ),
  v.metadata({ ref: 'Name_2' }),
)

export type Name2 = v.InferOutput<typeof Name2Schema>

export const Name3Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
    v.description(
      'Name by which a party is known and which is usually used to identify that party.',
    ),
    v.metadata({ examples: ['Mx Jane Smith'] }),
  ),
  v.metadata({ ref: 'Name_3' }),
)

export type Name3 = v.InferOutput<typeof Name3Schema>

export const Name4Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
    v.description('Long name associated with the code'),
  ),
  v.metadata({ ref: 'Name_4' }),
)

export type Name4 = v.InferOutput<typeof Name4Schema>

export const NextPaymentDateTimeSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date on which the next payment for a Standing Order schedule will be made. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    v.metadata({ examples: ['2017-07-12T00:00:00+00:00'] }),
  ),
  v.metadata({ ref: 'NextPaymentDateTime' }),
)

export type NextPaymentDateTime = v.InferOutput<typeof NextPaymentDateTimeSchema>

export const NicknameSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
    v.description(
      'The nickname of the account, assigned by the account owner in order to provide an additional means of identification of the account.',
    ),
  ),
  v.metadata({ ref: 'Nickname' }),
)

export type Nickname = v.InferOutput<typeof NicknameSchema>

export const NumberOfPaymentsSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
    v.description(
      'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
    ),
  ),
  v.metadata({ ref: 'NumberOfPayments' }),
)

export type NumberOfPayments = v.InferOutput<typeof NumberOfPaymentsSchema>

export const Number0Schema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it s part of a government scheme, or whether the rate may vary dependent on the applicant s circumstances.',
    ),
  ),
  v.metadata({ ref: 'Number_0' }),
)

export type Number0 = v.InferOutput<typeof Number0Schema>

export const Number1Schema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description(
      'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
    ),
  ),
  v.metadata({ ref: 'Number_1' }),
)

export type Number1 = v.InferOutput<typeof Number1Schema>

export const OBInternalAccountStatus1CodeSchema = v.pipe(
  v.pipe(
    v.picklist(['Deleted', 'Disabled', 'Enabled', 'Pending', 'ProForma']),
    v.description(
      'Specifies the status of account resource in code form. <br />\nFor a full list of enumeration values refer to `OBInternalAccountStatus1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    ),
    v.metadata({ examples: ['Enabled'] }),
  ),
  v.metadata({ ref: 'OBInternalAccountStatus1Code' }),
)

export type OBInternalAccountStatus1Code = v.InferOutput<typeof OBInternalAccountStatus1CodeSchema>

export const StatusUpdateDateTimeSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'Date and time at which the resource status was updated. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
  ),
  v.metadata({ ref: 'StatusUpdateDateTime' }),
)

export type StatusUpdateDateTime = v.InferOutput<typeof StatusUpdateDateTimeSchema>

export const OBInternalAccountType1CodeSchema = v.pipe(
  v.pipe(
    v.picklist(['Business', 'Personal']),
    v.description(
      "Specifies the type of account (personal or business). <br /> For a full list of enumeration values refer to 'OBInternalAccountType1Code' in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)",
    ),
  ),
  v.metadata({ ref: 'OBInternalAccountType1Code' }),
)

export type OBInternalAccountType1Code = v.InferOutput<typeof OBInternalAccountType1CodeSchema>

export const OBExternalAccountSubType1CodeSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description(
      'Specifies the sub type of account (product family group) <br /> For a full list of enumeration values refer to `OBExternalCashAccountType1Code` *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    ),
  ),
  v.metadata({ ref: 'OBExternalAccountSubType1Code' }),
)

export type OBExternalAccountSubType1Code = v.InferOutput<
  typeof OBExternalAccountSubType1CodeSchema
>

export const OpeningDateSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'Date on which the account and related basic services are effectively operational for the account owner. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
  ),
  v.metadata({ ref: 'OpeningDate' }),
)

export type OpeningDate = v.InferOutput<typeof OpeningDateSchema>

export const OBInternalSwitchStatusCodeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Specifies the switch status for the account, in a coded form. <br /> For a full list of enumeration values refer to `OBInternalSwitchStatusCode` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    ),
  ),
  v.metadata({ ref: 'OBInternalSwitchStatusCode' }),
)

export type OBInternalSwitchStatusCode = v.InferOutput<typeof OBInternalSwitchStatusCodeSchema>

export const SecondaryIdentificationSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(34)),
    v.description(
      'This is secondary identification of the account, as assigned by the account servicing institution. \nThis can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination).',
    ),
    v.metadata({ examples: ['87562298675897'] }),
  ),
  v.metadata({ ref: 'SecondaryIdentification' }),
)

export type SecondaryIdentification = v.InferOutput<typeof SecondaryIdentificationSchema>

export const OBFrequency2Schema = v.pipe(
  v.pipe(
    v.picklist([
      'YEAR',
      'DAIL',
      'INDA',
      'MNTH',
      'QURT',
      'MIAN',
      'TEND',
      'MOVE',
      'WEEK',
      'NONE',
      'SLCT',
    ]),
    v.description(
      'For a full list of enumeration values refer to `OBFrequency2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_internal_CodeSets)',
    ),
  ),
  v.metadata({ ref: 'OBFrequency2' }),
)

export type OBFrequency2 = v.InferOutput<typeof OBFrequency2Schema>

export const OBCommunicationMethodSchema = v.pipe(
  v.pipe(
    v.picklist(['EMAL', 'FAXI', 'FILE', 'ONLI', 'POST']),
    v.description(
      'For a full list of enumeration values see `OBExternalCommunicationMethod2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_internal_CodeSets) ',
    ),
  ),
  v.metadata({ ref: 'OBCommunicationMethod' }),
)

export type OBCommunicationMethod = v.InferOutput<typeof OBCommunicationMethodSchema>

export const OBFileFormatSchema = v.pipe(
  v.pipe(
    v.picklist(['DPDF', 'DXML', 'SDSH', 'WORD', 'XSLT', 'DCSV']),
    v.description(
      'For a full list of enumeration values refer to `ExternalDocumentFormat1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_internal_CodeSets)',
    ),
  ),
  v.metadata({ ref: 'OBFileFormat' }),
)

export type OBFileFormat = v.InferOutput<typeof OBFileFormatSchema>

export const StatementFrequencyAndFormatSchema = v.pipe(
  v.array(
    v.pipe(
      v.partial(
        v.object({
          Frequency: OBFrequency2Schema,
          CommunicationMethod: OBCommunicationMethodSchema,
          Format: OBFileFormatSchema,
          DeliveryAddress: OBPostalAddress7Schema,
        }),
      ),
      v.description('Frequency and format of statements for an account'),
    ),
  ),
  v.metadata({ ref: 'StatementFrequencyAndFormat' }),
)

export type StatementFrequencyAndFormat = v.InferOutput<typeof StatementFrequencyAndFormatSchema>

export const OBInternalFinancialInstitutionIdentification4CodeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Name of the identification scheme, in a coded form as published in an external list.<br/> For a full list of enumeration values refer to `OBInternalFinancialInstitutionIdentification4Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    ),
    v.metadata({ examples: ['UK.OBIE.BICFI'] }),
  ),
  v.metadata({ ref: 'OBInternalFinancialInstitutionIdentification4Code' }),
)

export type OBInternalFinancialInstitutionIdentification4Code = v.InferOutput<
  typeof OBInternalFinancialInstitutionIdentification4CodeSchema
>

export const OBBranchAndFinancialInstitutionIdentification50Schema = v.pipe(
  v.pipe(
    v.object({
      SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema,
      Identification: Identification1Schema,
      Name: v.optional(Name1Schema),
    }),
    v.description(
      'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.',
    ),
  ),
  v.metadata({ ref: 'OBBranchAndFinancialInstitutionIdentification5_0' }),
)

export type OBBranchAndFinancialInstitutionIdentification50 = v.InferOutput<
  typeof OBBranchAndFinancialInstitutionIdentification50Schema
>

export const OBAccount6Schema = v.pipe(
  v.pipe(
    v.strictObject({
      AccountId: AccountIdSchema,
      Status: v.optional(OBInternalAccountStatus1CodeSchema),
      StatusUpdateDateTime: v.optional(StatusUpdateDateTimeSchema),
      Currency: v.optional(ActiveOrHistoricCurrencyCode0Schema),
      AccountCategory: v.optional(OBInternalAccountType1CodeSchema),
      AccountTypeCode: v.optional(OBExternalAccountSubType1CodeSchema),
      Description: v.optional(Description0Schema),
      Nickname: v.optional(NicknameSchema),
      OpeningDate: v.optional(OpeningDateSchema),
      MaturityDate: v.optional(MaturityDateSchema),
      SwitchStatus: v.optional(OBInternalSwitchStatusCodeSchema),
      Account: v.optional(
        v.array(
          v.pipe(
            v.object({
              SchemeName: OBInternalAccountIdentification4CodeSchema,
              Identification: Identification0Schema,
              Name: v.optional(Name0Schema),
              LEI: v.optional(LEISchema),
              SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
            }),
            v.description('Provides the details to identify an account.'),
          ),
        ),
      ),
      StatementFrequencyAndFormat: v.optional(StatementFrequencyAndFormatSchema),
      Servicer: v.optional(OBBranchAndFinancialInstitutionIdentification50Schema),
    }),
    v.description(
      'Unambiguous identification of the account to which credit and debit entries are made. The following fields are optional only for accounts that are switched:\n\n  * Data.Currency  \n  * Data.AccountCategory  \n  * Data.AccountTypeCode\n\nFor all other accounts, the fields must be populated by the ASPSP.',
    ),
  ),
  v.metadata({ ref: 'OBAccount6' }),
)

export type OBAccount6 = v.InferOutput<typeof OBAccount6Schema>

export const OBAccount6BasicSchema = v.pipe(
  v.pipe(
    v.strictObject({
      AccountId: AccountIdSchema,
      Status: v.optional(OBInternalAccountStatus1CodeSchema),
      StatusUpdateDateTime: v.optional(StatusUpdateDateTimeSchema),
      Currency: v.optional(ActiveOrHistoricCurrencyCode0Schema),
      AccountCategory: v.optional(OBInternalAccountType1CodeSchema),
      AccountTypeCode: v.optional(OBExternalAccountSubType1CodeSchema),
      Description: v.optional(Description0Schema),
      Nickname: v.optional(NicknameSchema),
      OpeningDate: v.optional(OpeningDateSchema),
      MaturityDate: v.optional(MaturityDateSchema),
      SwitchStatus: v.optional(OBInternalSwitchStatusCodeSchema),
    }),
    v.description(
      'Unambiguous identification of the account to which credit and debit entries are made.',
    ),
  ),
  v.metadata({ ref: 'OBAccount6Basic' }),
)

export type OBAccount6Basic = v.InferOutput<typeof OBAccount6BasicSchema>

export const OBAccount6DetailSchema = v.pipe(
  v.pipe(
    v.strictObject({
      AccountId: AccountIdSchema,
      Status: v.optional(OBInternalAccountStatus1CodeSchema),
      StatusUpdateDateTime: v.optional(StatusUpdateDateTimeSchema),
      Currency: v.optional(ActiveOrHistoricCurrencyCode0Schema),
      AccountCategory: v.optional(OBInternalAccountType1CodeSchema),
      AccountTypeCode: v.optional(OBExternalAccountSubType1CodeSchema),
      Description: v.optional(Description0Schema),
      Nickname: v.optional(NicknameSchema),
      OpeningDate: v.optional(OpeningDateSchema),
      MaturityDate: v.optional(MaturityDateSchema),
      SwitchStatus: v.optional(OBInternalSwitchStatusCodeSchema),
      Account: v.array(
        v.pipe(
          v.object({
            SchemeName: OBInternalAccountIdentification4CodeSchema,
            Identification: Identification0Schema,
            Name: v.optional(Name0Schema),
            LEI: v.optional(LEISchema),
            SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
          }),
          v.description('Provides the details to identify an account.'),
        ),
      ),
      StatementFrequencyAndFormat: v.optional(StatementFrequencyAndFormatSchema),
      Servicer: v.optional(OBBranchAndFinancialInstitutionIdentification50Schema),
    }),
    v.description(
      'Unambiguous identification of the account to which credit and debit entries are made.',
    ),
  ),
  v.metadata({ ref: 'OBAccount6Detail' }),
)

export type OBAccount6Detail = v.InferOutput<typeof OBAccount6DetailSchema>

export const OBActiveOrHistoricCurrencyAndAmount0Schema = v.pipe(
  v.pipe(
    v.object({
      Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
      Currency: ActiveOrHistoricCurrencyCode1Schema,
    }),
    v.description('The amount of the most recent direct debit collection.'),
  ),
  v.metadata({ ref: 'OBActiveOrHistoricCurrencyAndAmount_0' }),
)

export type OBActiveOrHistoricCurrencyAndAmount0 = v.InferOutput<
  typeof OBActiveOrHistoricCurrencyAndAmount0Schema
>

export const OBActiveOrHistoricCurrencyAndAmount1Schema = v.pipe(
  v.pipe(
    v.object({
      Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
      Currency: ActiveOrHistoricCurrencyCode1Schema,
    }),
    v.description(
      'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
    ),
  ),
  v.metadata({ ref: 'OBActiveOrHistoricCurrencyAndAmount_1' }),
)

export type OBActiveOrHistoricCurrencyAndAmount1 = v.InferOutput<
  typeof OBActiveOrHistoricCurrencyAndAmount1Schema
>

export const OBActiveOrHistoricCurrencyAndAmount10Schema = v.pipe(
  v.pipe(
    v.object({
      Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
      Currency: ActiveOrHistoricCurrencyCode1Schema,
    }),
    v.description('Transaction charges to be paid by the charge bearer.'),
  ),
  v.metadata({ ref: 'OBActiveOrHistoricCurrencyAndAmount_10' }),
)

export type OBActiveOrHistoricCurrencyAndAmount10 = v.InferOutput<
  typeof OBActiveOrHistoricCurrencyAndAmount10Schema
>

export const OBActiveOrHistoricCurrencyAndAmount11Schema = v.pipe(
  v.pipe(
    v.object({
      Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
      Currency: ActiveOrHistoricCurrencyCode1Schema,
    }),
    v.description('The amount of the last (most recent) Standing Order instruction.'),
  ),
  v.metadata({ ref: 'OBActiveOrHistoricCurrencyAndAmount_11' }),
)

export type OBActiveOrHistoricCurrencyAndAmount11 = v.InferOutput<
  typeof OBActiveOrHistoricCurrencyAndAmount11Schema
>

export const OBActiveOrHistoricCurrencyAndAmount2Schema = v.pipe(
  v.pipe(
    v.object({
      Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
      Currency: ActiveOrHistoricCurrencyCode1Schema,
    }),
    v.description('The amount of the first Standing Order'),
  ),
  v.metadata({ ref: 'OBActiveOrHistoricCurrencyAndAmount_2' }),
)

export type OBActiveOrHistoricCurrencyAndAmount2 = v.InferOutput<
  typeof OBActiveOrHistoricCurrencyAndAmount2Schema
>

export const OBActiveOrHistoricCurrencyAndAmount3Schema = v.pipe(
  v.pipe(
    v.object({
      Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
      Currency: ActiveOrHistoricCurrencyCode1Schema,
    }),
    v.description('The amount of the next Standing Order.'),
  ),
  v.metadata({ ref: 'OBActiveOrHistoricCurrencyAndAmount_3' }),
)

export type OBActiveOrHistoricCurrencyAndAmount3 = v.InferOutput<
  typeof OBActiveOrHistoricCurrencyAndAmount3Schema
>

export const OBActiveOrHistoricCurrencyAndAmount4Schema = v.pipe(
  v.pipe(
    v.object({
      Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
      Currency: ActiveOrHistoricCurrencyCode1Schema,
    }),
    v.description('The amount of the final Standing Order'),
  ),
  v.metadata({ ref: 'OBActiveOrHistoricCurrencyAndAmount_4' }),
)

export type OBActiveOrHistoricCurrencyAndAmount4 = v.InferOutput<
  typeof OBActiveOrHistoricCurrencyAndAmount4Schema
>

export const OBActiveOrHistoricCurrencyAndAmount5Schema = v.pipe(
  v.pipe(
    v.object({
      Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
      Currency: ActiveOrHistoricCurrencyCode1Schema,
    }),
    v.description('Amount of money associated with the statement benefit type.'),
  ),
  v.metadata({ ref: 'OBActiveOrHistoricCurrencyAndAmount_5' }),
)

export type OBActiveOrHistoricCurrencyAndAmount5 = v.InferOutput<
  typeof OBActiveOrHistoricCurrencyAndAmount5Schema
>

export const OBActiveOrHistoricCurrencyAndAmount6Schema = v.pipe(
  v.pipe(
    v.object({
      Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
      Currency: ActiveOrHistoricCurrencyCode1Schema,
    }),
    v.description('Amount of money associated with the statement fee type.'),
  ),
  v.metadata({ ref: 'OBActiveOrHistoricCurrencyAndAmount_6' }),
)

export type OBActiveOrHistoricCurrencyAndAmount6 = v.InferOutput<
  typeof OBActiveOrHistoricCurrencyAndAmount6Schema
>

export const OBActiveOrHistoricCurrencyAndAmount7Schema = v.pipe(
  v.pipe(
    v.object({
      Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
      Currency: ActiveOrHistoricCurrencyCode1Schema,
    }),
    v.description('Amount of money associated with the statement interest amount type.'),
  ),
  v.metadata({ ref: 'OBActiveOrHistoricCurrencyAndAmount_7' }),
)

export type OBActiveOrHistoricCurrencyAndAmount7 = v.InferOutput<
  typeof OBActiveOrHistoricCurrencyAndAmount7Schema
>

export const OBExternalBalanceSubType1CodeSchema = v.pipe(
  v.pipe(
    v.picklist(['BCUR', 'LCUR']),
    v.description(
      'Amount sub type, in a coded form. Default if not specified is BCUR of the account.',
    ),
  ),
  v.metadata({ ref: 'OBExternalBalanceSubType1Code' }),
)

export type OBExternalBalanceSubType1Code = v.InferOutput<
  typeof OBExternalBalanceSubType1CodeSchema
>

export const OBActiveOrHistoricCurrencyAndAmount8Schema = v.pipe(
  v.pipe(
    v.object({
      Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
      Currency: ActiveOrHistoricCurrencyCode1Schema,
      SubType: v.optional(OBExternalBalanceSubType1CodeSchema),
    }),
    v.description('Amount of money associated with the amount type.'),
  ),
  v.metadata({ ref: 'OBActiveOrHistoricCurrencyAndAmount_8' }),
)

export type OBActiveOrHistoricCurrencyAndAmount8 = v.InferOutput<
  typeof OBActiveOrHistoricCurrencyAndAmount8Schema
>

export const OBActiveOrHistoricCurrencyAndAmount9Schema = v.pipe(
  v.pipe(
    v.object({
      Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
      Currency: ActiveOrHistoricCurrencyCode1Schema,
    }),
    v.description('Amount of money in the cash transaction entry.'),
  ),
  v.metadata({ ref: 'OBActiveOrHistoricCurrencyAndAmount_9' }),
)

export type OBActiveOrHistoricCurrencyAndAmount9 = v.InferOutput<
  typeof OBActiveOrHistoricCurrencyAndAmount9Schema
>

export const OBBCAData1Schema = v.pipe(
  v.partial(
    v.strictObject({
      ProductDetails: v.partial(
        v.strictObject({
          Segment: v.pipe(
            v.array(
              v.pipe(
                v.picklist([
                  'ClientAccount',
                  'Standard',
                  'NonCommercialChaitiesClbSoc',
                  'NonCommercialPublicAuthGovt',
                  'Religious',
                  'SectorSpecific',
                  'Startup',
                  'Switcher',
                ]),
                v.description(
                  'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd \nWith respect to BCA products, they are segmented in relation to different markets that they wish to focus on. ',
                ),
              ),
            ),
            v.description(
              'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd \nWith respect to BCA products, they are segmented in relation to different markets that they wish to focus on. ',
            ),
          ),
          FeeFreeLength: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('The length/duration of the fee free period'),
          ),
          FeeFreeLengthPeriod: v.pipe(
            v.picklist(['Day', 'Half Year', 'Month', 'Quarter', 'Week', 'Year']),
            v.description(
              'The unit of period (days, weeks, months etc.) of the promotional length',
            ),
          ),
          Notes: v.pipe(
            v.array(
              v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
                v.description('maxLength 2000 text'),
              ),
            ),
            v.description('Optional additional notes to supplement the Core product details'),
          ),
        }),
      ),
      CreditInterest: v.pipe(
        v.strictObject({
          TierBandSet: v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.object({
                    TierBandMethod: v.pipe(
                      v.picklist(['Banded', 'Tiered', 'Whole']),
                      v.description(
                        'The methodology of how credit interest is paid/applied. It can be:-\n\n1. Banded\nInterest rates are banded. i.e. Increasing rate on whole balance as balance increases.\n\n2. Tiered\nInterest rates are tiered. i.e. increasing rate for each tier as balance increases, but interest paid on tier fixed for that tier and not on whole balance.\n\n3. Whole\nThe same interest rate is applied irrespective of the BCA balance',
                      ),
                    ),
                    CalculationMethod: v.optional(
                      v.pipe(
                        v.picklist(['Compound', 'SimpleInterest']),
                        v.description('Methods of calculating interest'),
                      ),
                    ),
                    Destination: v.pipe(
                      v.picklist(['PayAway', 'SelfCredit']),
                      v.description(
                        'Describes whether accrued interest is payable only to the BCA or to another bank account',
                      ),
                    ),
                    Notes: v.optional(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
                            v.description('maxLength 2000 text'),
                          ),
                        ),
                        v.description(
                          'Optional additional notes to supplement the Tier Band Set details',
                        ),
                      ),
                    ),
                    TierBand: v.pipe(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.object({
                              Identification: v.optional(
                                v.pipe(
                                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                                  v.description(
                                    'Unique and unambiguous identification of a  Tier Band for a BCA.',
                                  ),
                                ),
                              ),
                              TierValueMinimum: v.pipe(
                                v.pipe(v.string(), v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)),
                                v.description(
                                  'Minimum deposit value for which the credit interest tier applies.',
                                ),
                              ),
                              TierValueMaximum: v.optional(
                                v.pipe(
                                  v.pipe(v.string(), v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)),
                                  v.description(
                                    'Maximum deposit value for which the credit interest tier applies.',
                                  ),
                                ),
                              ),
                              CalculationFrequency: v.optional(
                                v.pipe(
                                  v.picklist([
                                    'Daily',
                                    'HalfYearly',
                                    'Monthly',
                                    'Other',
                                    'Quarterly',
                                    'PerStatementDate',
                                    'Weekly',
                                    'Yearly',
                                  ]),
                                  v.description(
                                    'How often is credit interest calculated for the account.',
                                  ),
                                ),
                              ),
                              ApplicationFrequency: v.pipe(
                                v.picklist([
                                  'Daily',
                                  'HalfYearly',
                                  'Monthly',
                                  'Other',
                                  'Quarterly',
                                  'PerStatementDate',
                                  'Weekly',
                                  'Yearly',
                                ]),
                                v.description(
                                  "How often is interest applied to the BCA for this tier/band i.e. how often the financial institution pays accumulated interest to the customer's BCA.",
                                ),
                              ),
                              DepositInterestAppliedCoverage: v.optional(
                                v.pipe(
                                  v.picklist(['Banded', 'Tiered', 'Whole']),
                                  v.description('Amount on which Interest applied.'),
                                ),
                              ),
                              FixedVariableInterestRateType: v.pipe(
                                v.picklist(['Fixed', 'Variable']),
                                v.description('Type of interest rate, Fixed or Variable'),
                              ),
                              AER: v.pipe(
                                v.pipe(v.string(), v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)),
                                v.description(
                                  'The annual equivalent rate (AER) is interest that is calculated under the assumption that any interest paid is combined with the original balance and the next interest payment will be based on the slightly higher account balance. Overall, this means that interest can be compounded several times in a year depending on the number of times that interest payments are made. \nRead more: Annual Equivalent Rate (AER) http://www.investopedia.com/terms/a/aer.asp#ixzz4gfR7IO1A',
                                ),
                              ),
                              BankInterestRateType: v.optional(
                                v.pipe(
                                  v.picklist(['Gross', 'Other']),
                                  v.description(
                                    'Interest rate types, other than AER, which financial institutions may use to describe the annual interest rate payable to the BCA.',
                                  ),
                                ),
                              ),
                              BankInterestRate: v.optional(
                                v.pipe(
                                  v.pipe(v.string(), v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)),
                                  v.description('Bank Interest for the BCA product'),
                                ),
                              ),
                              Notes: v.optional(
                                v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
                                      v.description('maxLength 2000 text'),
                                    ),
                                  ),
                                  v.description(
                                    'Optional additional notes to supplement the Tier Band details',
                                  ),
                                ),
                              ),
                              OtherBankInterestType: v.optional(
                                v.pipe(
                                  v.strictObject({
                                    Code: v.optional(
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^\w{0,4}$/),
                                          v.minCodePoints(0),
                                          v.maxCodePoints(4),
                                        ),
                                        v.description(
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                        ),
                                      ),
                                    ),
                                    Name: v.pipe(
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
                                      v.description('Long name associated with the code'),
                                    ),
                                    Description: v.pipe(
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                                      v.description(
                                        'Description to describe the purpose of the code',
                                      ),
                                    ),
                                  }),
                                  v.description(
                                    'Other interest rate types which are not available in the standard code list',
                                  ),
                                ),
                              ),
                              OtherApplicationFrequency: v.optional(
                                v.pipe(
                                  v.strictObject({
                                    Code: v.optional(
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^\w{0,4}$/),
                                          v.minCodePoints(0),
                                          v.maxCodePoints(4),
                                        ),
                                        v.description(
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                        ),
                                      ),
                                    ),
                                    Name: v.pipe(
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
                                      v.description('Long name associated with the code'),
                                    ),
                                    Description: v.pipe(
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                                      v.description(
                                        'Description to describe the purpose of the code',
                                      ),
                                    ),
                                  }),
                                  v.description(
                                    'Other application frequencies that are not available in the standard code list',
                                  ),
                                ),
                              ),
                              OtherCalculationFrequency: v.optional(
                                v.pipe(
                                  v.strictObject({
                                    Code: v.optional(
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^\w{0,4}$/),
                                          v.minCodePoints(0),
                                          v.maxCodePoints(4),
                                        ),
                                        v.description(
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                        ),
                                      ),
                                    ),
                                    Name: v.pipe(
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
                                      v.description('Long name associated with the code'),
                                    ),
                                    Description: v.pipe(
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                                      v.description(
                                        'Description to describe the purpose of the code',
                                      ),
                                    ),
                                  }),
                                  v.description(
                                    'Other calculation frequency which is not available in the standard code set.',
                                  ),
                                ),
                              ),
                            }),
                            v.description('Tier Band Details'),
                          ),
                        ),
                        v.minLength(1),
                      ),
                      v.description('Tier Band Details'),
                    ),
                  }),
                  v.description(
                    'The group of tiers or bands for which credit interest can be applied.',
                  ),
                ),
              ),
              v.minLength(1),
            ),
            v.description('The group of tiers or bands for which credit interest can be applied.'),
          ),
        }),
        v.description('Details about the interest that may be payable to the BCA account holders'),
      ),
      Overdraft: v.pipe(
        v.strictObject({
          Notes: v.optional(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
                  v.description('maxLength 2000 text'),
                ),
              ),
              v.description('Associated Notes about the overdraft rates'),
            ),
          ),
          OverdraftTierBandSet: v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.object({
                    TierBandMethod: v.pipe(
                      v.picklist(['Banded', 'Tiered', 'Whole']),
                      v.description(
                        "The methodology of how overdraft is charged. It can be:\n'Whole'  Where the same charge/rate is applied to the entirety of the overdraft balance (where charges are applicable). \n'Tiered' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount tiers defined by the lending financial organisation\n'Banded' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount bands defined by a government organisation.",
                      ),
                    ),
                    OverdraftType: v.optional(
                      v.pipe(
                        v.picklist(['Committed', 'OnDemand']),
                        v.description(
                          "An overdraft can either be 'committed' which means that the facility cannot be withdrawn without reasonable notification before it's agreed end date, or 'on demand' which means that the financial institution can demand repayment at any point in time.",
                        ),
                      ),
                    ),
                    Identification: v.optional(
                      v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                        v.description(
                          'Unique and unambiguous identification of a  Tier Band for a overdraft product.',
                        ),
                      ),
                    ),
                    AuthorisedIndicator: v.optional(
                      v.pipe(
                        v.boolean(),
                        v.description(
                          'Indicates if the Overdraft is authorised (Y) or unauthorised (N)',
                        ),
                      ),
                    ),
                    BufferAmount: v.optional(
                      v.pipe(
                        v.pipe(v.string(), v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)),
                        v.description(
                          'When a customer exceeds their credit limit, a financial institution will not charge the customer unauthorised overdraft charges if they do not exceed by more than the buffer amount. Note: Authorised overdraft charges may still apply.',
                        ),
                      ),
                    ),
                    Notes: v.optional(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
                            v.description('maxLength 2000 text'),
                          ),
                        ),
                        v.description(
                          'Optional additional notes to supplement the overdraft Tier Band Set details',
                        ),
                      ),
                    ),
                    OverdraftTierBand: v.pipe(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.object({
                              Identification: v.optional(
                                v.pipe(
                                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                                  v.description(
                                    'Unique and unambiguous identification of a  Tier Band for a overdraft.',
                                  ),
                                ),
                              ),
                              TierValueMin: v.pipe(
                                v.pipe(v.string(), v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)),
                                v.description('Minimum value of Overdraft Tier/Band'),
                              ),
                              TierValueMax: v.optional(
                                v.pipe(
                                  v.pipe(v.string(), v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)),
                                  v.description('Maximum value of Overdraft Tier/Band'),
                                ),
                              ),
                              EAR: v.optional(
                                v.pipe(
                                  v.pipe(v.string(), v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)),
                                  v.description(
                                    'EAR means Effective Annual Rate and/or Equivalent Annual Rate (frequently\nused interchangeably), being the actual annual interest rate of an Overdraft.',
                                  ),
                                ),
                              ),
                              RepresentativeAPR: v.optional(
                                v.pipe(
                                  v.pipe(v.string(), v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)),
                                  v.description(
                                    'An annual percentage rate (APR) is the annual rate charged for borrowing or earned through an investment. APR is expressed as a percentage that represents the actual yearly cost of funds over the term of a loan. This includes any fees or additional costs associated with the transaction but does not take compounding into account.',
                                  ),
                                ),
                              ),
                              AgreementLengthMin: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.number(),
                                    v.minValue(-3.4028234663852886e38),
                                    v.maxValue(3.4028234663852886e38),
                                  ),
                                  v.description(
                                    'Specifies the minimum length of a band for a fixed overdraft agreement',
                                  ),
                                ),
                              ),
                              AgreementLengthMax: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.number(),
                                    v.minValue(-3.4028234663852886e38),
                                    v.maxValue(3.4028234663852886e38),
                                  ),
                                  v.description(
                                    'Specifies the maximum length of a band for a fixed overdraft agreement',
                                  ),
                                ),
                              ),
                              AgreementPeriod: v.optional(
                                v.pipe(
                                  v.picklist([
                                    'Day',
                                    'Half Year',
                                    'Month',
                                    'Quarter',
                                    'Week',
                                    'Year',
                                  ]),
                                  v.description(
                                    'Specifies the period of a fixed length overdraft agreement',
                                  ),
                                ),
                              ),
                              OverdraftInterestChargingCoverage: v.optional(
                                v.pipe(
                                  v.picklist(['Banded', 'Tiered', 'Whole']),
                                  v.description(
                                    'Refers to which interest rate is applied when interests are tiered. For example, if an overdraft balance is £2k and the interest tiers are:- 0-£500 0.1%, 500-1000 0.2%, 1000-10000 0.5%, then the applicable interest rate could either be 0.5% of the entire balance (since the account balance sits in the top interest tier) or (0.1%*500)+(0.2%*500)+(0.5%*1000). In the 1st situation, we say the interest is applied to the ‘Whole’ of the account balance,  and in the 2nd that it is ‘Tiered’.',
                                  ),
                                ),
                              ),
                              BankGuaranteedIndicator: v.optional(
                                v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                                  ),
                                ),
                              ),
                              Notes: v.optional(
                                v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
                                      v.description('maxLength 2000 text'),
                                    ),
                                  ),
                                  v.description(
                                    'Optional additional notes to supplement the Tier/band details',
                                  ),
                                ),
                              ),
                              OverdraftFeesCharges: v.optional(
                                v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.object({
                                        OverdraftFeeChargeCap: v.optional(
                                          v.pipe(
                                            v.array(
                                              v.pipe(
                                                v.object({
                                                  FeeType: v.pipe(
                                                    v.pipe(
                                                      v.array(
                                                        v.pipe(
                                                          v.picklist([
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
                                                          ]),
                                                          v.description('Overdraft fee type'),
                                                        ),
                                                      ),
                                                      v.minLength(1),
                                                    ),
                                                    v.description(
                                                      'Fee/charge type which is being capped',
                                                    ),
                                                  ),
                                                  MinMaxType: v.pipe(
                                                    v.picklist(['Minimum', 'Maximum']),
                                                    v.description('Min Max type'),
                                                  ),
                                                  FeeCapOccurrence: v.optional(
                                                    v.pipe(
                                                      v.pipe(
                                                        v.number(),
                                                        v.minValue(-3.4028234663852886e38),
                                                        v.maxValue(3.4028234663852886e38),
                                                      ),
                                                      v.description(
                                                        'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                                                      ),
                                                    ),
                                                  ),
                                                  FeeCapAmount: v.optional(
                                                    v.pipe(
                                                      v.pipe(
                                                        v.string(),
                                                        v.regex(
                                                          /^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/,
                                                        ),
                                                      ),
                                                      v.description(
                                                        'Cap amount charged for a fee/charge',
                                                      ),
                                                    ),
                                                  ),
                                                  CappingPeriod: v.optional(
                                                    v.pipe(
                                                      v.picklist([
                                                        'Day',
                                                        'Half Year',
                                                        'Month',
                                                        'Quarter',
                                                        'Week',
                                                        'Year',
                                                      ]),
                                                      v.description(
                                                        'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                                      ),
                                                    ),
                                                  ),
                                                  Notes: v.optional(
                                                    v.pipe(
                                                      v.array(
                                                        v.pipe(
                                                          v.pipe(
                                                            v.string(),
                                                            v.minCodePoints(1),
                                                            v.maxCodePoints(2000),
                                                          ),
                                                          v.description('maxLength 2000 text'),
                                                        ),
                                                      ),
                                                      v.description(
                                                        'Notes related to Overdraft fee charge cap',
                                                      ),
                                                    ),
                                                  ),
                                                  OtherFeeType: v.optional(
                                                    v.pipe(
                                                      v.array(
                                                        v.pipe(
                                                          v.object({
                                                            Code: v.optional(
                                                              v.pipe(
                                                                v.pipe(
                                                                  v.string(),
                                                                  v.regex(/^\w{0,4}$/),
                                                                  v.minCodePoints(0),
                                                                  v.maxCodePoints(4),
                                                                ),
                                                                v.description(
                                                                  'The four letter Mnemonic used within an XML file to identify a code',
                                                                ),
                                                              ),
                                                            ),
                                                            Name: v.pipe(
                                                              v.pipe(
                                                                v.string(),
                                                                v.minCodePoints(1),
                                                                v.maxCodePoints(70),
                                                              ),
                                                              v.description(
                                                                'Long name associated with the code',
                                                              ),
                                                            ),
                                                            Description: v.pipe(
                                                              v.pipe(
                                                                v.string(),
                                                                v.minCodePoints(1),
                                                                v.maxCodePoints(350),
                                                              ),
                                                              v.description(
                                                                'Description to describe the purpose of the code',
                                                              ),
                                                            ),
                                                          }),
                                                          v.description(
                                                            'Other fee type code which is not available in the standard code set',
                                                          ),
                                                        ),
                                                      ),
                                                      v.description(
                                                        'Other fee type code which is not available in the standard code set',
                                                      ),
                                                    ),
                                                  ),
                                                }),
                                                v.description(
                                                  'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                                ),
                                              ),
                                            ),
                                            v.description(
                                              'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                            ),
                                          ),
                                        ),
                                        OverdraftFeeChargeDetail: v.pipe(
                                          v.pipe(
                                            v.array(
                                              v.pipe(
                                                v.object({
                                                  FeeType: v.pipe(
                                                    v.picklist([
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
                                                    ]),
                                                    v.description('Overdraft fee type'),
                                                  ),
                                                  NegotiableIndicator: v.optional(
                                                    v.pipe(
                                                      v.boolean(),
                                                      v.description(
                                                        'Indicates whether fee and charges are negotiable',
                                                      ),
                                                    ),
                                                  ),
                                                  OverdraftControlIndicator: v.optional(
                                                    v.pipe(
                                                      v.boolean(),
                                                      v.description(
                                                        "Indicates if the fee/charge is already covered by an 'Overdraft Control' fee or not.",
                                                      ),
                                                    ),
                                                  ),
                                                  IncrementalBorrowingAmount: v.optional(
                                                    v.pipe(
                                                      v.pipe(
                                                        v.string(),
                                                        v.regex(
                                                          /^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/,
                                                        ),
                                                      ),
                                                      v.description(
                                                        'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
                                                      ),
                                                    ),
                                                  ),
                                                  FeeAmount: v.optional(
                                                    v.pipe(
                                                      v.pipe(
                                                        v.string(),
                                                        v.regex(
                                                          /^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/,
                                                        ),
                                                      ),
                                                      v.description(
                                                        'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
                                                      ),
                                                    ),
                                                  ),
                                                  FeeRate: v.optional(
                                                    v.pipe(
                                                      v.pipe(
                                                        v.string(),
                                                        v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/),
                                                      ),
                                                      v.description(
                                                        'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                                      ),
                                                    ),
                                                  ),
                                                  FeeRateType: v.optional(
                                                    v.pipe(
                                                      v.picklist(['Gross', 'Other']),
                                                      v.description(
                                                        'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                                      ),
                                                    ),
                                                  ),
                                                  ApplicationFrequency: v.pipe(
                                                    v.picklist([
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
                                                    ]),
                                                    v.description(
                                                      'Frequency at which the overdraft charge is applied to the account',
                                                    ),
                                                  ),
                                                  CalculationFrequency: v.optional(
                                                    v.pipe(
                                                      v.picklist([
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
                                                      ]),
                                                      v.description(
                                                        'How often is the overdraft fee/charge calculated for the account.',
                                                      ),
                                                    ),
                                                  ),
                                                  Notes: v.optional(
                                                    v.pipe(
                                                      v.array(
                                                        v.pipe(
                                                          v.pipe(
                                                            v.string(),
                                                            v.minCodePoints(1),
                                                            v.maxCodePoints(2000),
                                                          ),
                                                          v.description('maxLength 2000 text'),
                                                        ),
                                                      ),
                                                      v.description(
                                                        'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                                      ),
                                                    ),
                                                  ),
                                                  OverdraftFeeChargeCap: v.optional(
                                                    v.pipe(
                                                      v.array(
                                                        v.pipe(
                                                          v.object({
                                                            FeeType: v.pipe(
                                                              v.pipe(
                                                                v.array(
                                                                  v.pipe(
                                                                    v.picklist([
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
                                                                    ]),
                                                                    v.description(
                                                                      'Overdraft fee type',
                                                                    ),
                                                                  ),
                                                                ),
                                                                v.minLength(1),
                                                              ),
                                                              v.description(
                                                                'Fee/charge type which is being capped',
                                                              ),
                                                            ),
                                                            MinMaxType: v.pipe(
                                                              v.picklist(['Minimum', 'Maximum']),
                                                              v.description('Min Max type'),
                                                            ),
                                                            FeeCapOccurrence: v.optional(
                                                              v.pipe(
                                                                v.pipe(
                                                                  v.number(),
                                                                  v.minValue(
                                                                    -3.4028234663852886e38,
                                                                  ),
                                                                  v.maxValue(3.4028234663852886e38),
                                                                ),
                                                                v.description(
                                                                  'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                                                                ),
                                                              ),
                                                            ),
                                                            FeeCapAmount: v.optional(
                                                              v.pipe(
                                                                v.pipe(
                                                                  v.string(),
                                                                  v.regex(
                                                                    /^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/,
                                                                  ),
                                                                ),
                                                                v.description(
                                                                  'Cap amount charged for a fee/charge',
                                                                ),
                                                              ),
                                                            ),
                                                            CappingPeriod: v.optional(
                                                              v.pipe(
                                                                v.picklist([
                                                                  'Day',
                                                                  'Half Year',
                                                                  'Month',
                                                                  'Quarter',
                                                                  'Week',
                                                                  'Year',
                                                                ]),
                                                                v.description(
                                                                  'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                                                ),
                                                              ),
                                                            ),
                                                            Notes: v.optional(
                                                              v.pipe(
                                                                v.array(
                                                                  v.pipe(
                                                                    v.pipe(
                                                                      v.string(),
                                                                      v.minCodePoints(1),
                                                                      v.maxCodePoints(2000),
                                                                    ),
                                                                    v.description(
                                                                      'maxLength 2000 text',
                                                                    ),
                                                                  ),
                                                                ),
                                                                v.description(
                                                                  'Notes related to Overdraft fee charge cap',
                                                                ),
                                                              ),
                                                            ),
                                                            OtherFeeType: v.optional(
                                                              v.pipe(
                                                                v.array(
                                                                  v.pipe(
                                                                    v.object({
                                                                      Code: v.optional(
                                                                        v.pipe(
                                                                          v.pipe(
                                                                            v.string(),
                                                                            v.regex(/^\w{0,4}$/),
                                                                            v.minCodePoints(0),
                                                                            v.maxCodePoints(4),
                                                                          ),
                                                                          v.description(
                                                                            'The four letter Mnemonic used within an XML file to identify a code',
                                                                          ),
                                                                        ),
                                                                      ),
                                                                      Name: v.pipe(
                                                                        v.pipe(
                                                                          v.string(),
                                                                          v.minCodePoints(1),
                                                                          v.maxCodePoints(70),
                                                                        ),
                                                                        v.description(
                                                                          'Long name associated with the code',
                                                                        ),
                                                                      ),
                                                                      Description: v.pipe(
                                                                        v.pipe(
                                                                          v.string(),
                                                                          v.minCodePoints(1),
                                                                          v.maxCodePoints(350),
                                                                        ),
                                                                        v.description(
                                                                          'Description to describe the purpose of the code',
                                                                        ),
                                                                      ),
                                                                    }),
                                                                    v.description(
                                                                      'Other fee type code which is not available in the standard code set',
                                                                    ),
                                                                  ),
                                                                ),
                                                                v.description(
                                                                  'Other fee type code which is not available in the standard code set',
                                                                ),
                                                              ),
                                                            ),
                                                          }),
                                                          v.description(
                                                            'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                                          ),
                                                        ),
                                                      ),
                                                      v.description(
                                                        'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                                      ),
                                                    ),
                                                  ),
                                                  OtherFeeType: v.optional(
                                                    v.pipe(
                                                      v.strictObject({
                                                        Code: v.optional(
                                                          v.pipe(
                                                            v.pipe(
                                                              v.string(),
                                                              v.regex(/^\w{0,4}$/),
                                                              v.minCodePoints(0),
                                                              v.maxCodePoints(4),
                                                            ),
                                                            v.description(
                                                              'The four letter Mnemonic used within an XML file to identify a code',
                                                            ),
                                                          ),
                                                        ),
                                                        Name: v.pipe(
                                                          v.pipe(
                                                            v.string(),
                                                            v.minCodePoints(1),
                                                            v.maxCodePoints(70),
                                                          ),
                                                          v.description(
                                                            'Long name associated with the code',
                                                          ),
                                                        ),
                                                        Description: v.pipe(
                                                          v.pipe(
                                                            v.string(),
                                                            v.minCodePoints(1),
                                                            v.maxCodePoints(350),
                                                          ),
                                                          v.description(
                                                            'Description to describe the purpose of the code',
                                                          ),
                                                        ),
                                                      }),
                                                      v.description(
                                                        'Other Fee type which is not available in the standard code set',
                                                      ),
                                                    ),
                                                  ),
                                                  OtherFeeRateType: v.optional(
                                                    v.pipe(
                                                      v.strictObject({
                                                        Code: v.optional(
                                                          v.pipe(
                                                            v.pipe(
                                                              v.string(),
                                                              v.regex(/^\w{0,4}$/),
                                                              v.minCodePoints(0),
                                                              v.maxCodePoints(4),
                                                            ),
                                                            v.description(
                                                              'The four letter Mnemonic used within an XML file to identify a code',
                                                            ),
                                                          ),
                                                        ),
                                                        Name: v.pipe(
                                                          v.pipe(
                                                            v.string(),
                                                            v.minCodePoints(1),
                                                            v.maxCodePoints(70),
                                                          ),
                                                          v.description(
                                                            'Long name associated with the code',
                                                          ),
                                                        ),
                                                        Description: v.pipe(
                                                          v.pipe(
                                                            v.string(),
                                                            v.minCodePoints(1),
                                                            v.maxCodePoints(350),
                                                          ),
                                                          v.description(
                                                            'Description to describe the purpose of the code',
                                                          ),
                                                        ),
                                                      }),
                                                      v.description(
                                                        'Other fee rate type code which is not available in the standard code set',
                                                      ),
                                                    ),
                                                  ),
                                                  OtherApplicationFrequency: v.optional(
                                                    v.pipe(
                                                      v.strictObject({
                                                        Code: v.optional(
                                                          v.pipe(
                                                            v.pipe(
                                                              v.string(),
                                                              v.regex(/^\w{0,4}$/),
                                                              v.minCodePoints(0),
                                                              v.maxCodePoints(4),
                                                            ),
                                                            v.description(
                                                              'The four letter Mnemonic used within an XML file to identify a code',
                                                            ),
                                                          ),
                                                        ),
                                                        Name: v.pipe(
                                                          v.pipe(
                                                            v.string(),
                                                            v.minCodePoints(1),
                                                            v.maxCodePoints(70),
                                                          ),
                                                          v.description(
                                                            'Long name associated with the code',
                                                          ),
                                                        ),
                                                        Description: v.pipe(
                                                          v.pipe(
                                                            v.string(),
                                                            v.minCodePoints(1),
                                                            v.maxCodePoints(350),
                                                          ),
                                                          v.description(
                                                            'Description to describe the purpose of the code',
                                                          ),
                                                        ),
                                                      }),
                                                      v.description(
                                                        'Other application frequencies that are not available in the standard code list',
                                                      ),
                                                    ),
                                                  ),
                                                  OtherCalculationFrequency: v.optional(
                                                    v.pipe(
                                                      v.strictObject({
                                                        Code: v.optional(
                                                          v.pipe(
                                                            v.pipe(
                                                              v.string(),
                                                              v.regex(/^\w{0,4}$/),
                                                              v.minCodePoints(0),
                                                              v.maxCodePoints(4),
                                                            ),
                                                            v.description(
                                                              'The four letter Mnemonic used within an XML file to identify a code',
                                                            ),
                                                          ),
                                                        ),
                                                        Name: v.pipe(
                                                          v.pipe(
                                                            v.string(),
                                                            v.minCodePoints(1),
                                                            v.maxCodePoints(70),
                                                          ),
                                                          v.description(
                                                            'Long name associated with the code',
                                                          ),
                                                        ),
                                                        Description: v.pipe(
                                                          v.pipe(
                                                            v.string(),
                                                            v.minCodePoints(1),
                                                            v.maxCodePoints(350),
                                                          ),
                                                          v.description(
                                                            'Description to describe the purpose of the code',
                                                          ),
                                                        ),
                                                      }),
                                                      v.description(
                                                        'Other calculation frequency which is not available in the standard code set.',
                                                      ),
                                                    ),
                                                  ),
                                                }),
                                                v.description('Details about the fees/charges'),
                                              ),
                                            ),
                                            v.minLength(1),
                                          ),
                                          v.description('Details about the fees/charges'),
                                        ),
                                      }),
                                      v.description('Overdraft fees and charges'),
                                    ),
                                  ),
                                  v.description('Overdraft fees and charges'),
                                ),
                              ),
                            }),
                            v.description('Provides overdraft details for a specific tier or band'),
                          ),
                        ),
                        v.minLength(1),
                      ),
                      v.description('Provides overdraft details for a specific tier or band'),
                    ),
                    OverdraftFeesCharges: v.optional(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.object({
                              OverdraftFeeChargeCap: v.optional(
                                v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.object({
                                        FeeType: v.pipe(
                                          v.pipe(
                                            v.array(
                                              v.pipe(
                                                v.picklist([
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
                                                ]),
                                                v.description('Overdraft fee type'),
                                              ),
                                            ),
                                            v.minLength(1),
                                          ),
                                          v.description('Fee/charge type which is being capped'),
                                        ),
                                        MinMaxType: v.pipe(
                                          v.picklist(['Minimum', 'Maximum']),
                                          v.description('Min Max type'),
                                        ),
                                        FeeCapOccurrence: v.optional(
                                          v.pipe(
                                            v.pipe(
                                              v.number(),
                                              v.minValue(-3.4028234663852886e38),
                                              v.maxValue(3.4028234663852886e38),
                                            ),
                                            v.description(
                                              'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                                            ),
                                          ),
                                        ),
                                        FeeCapAmount: v.optional(
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                                            ),
                                            v.description('Cap amount charged for a fee/charge'),
                                          ),
                                        ),
                                        CappingPeriod: v.optional(
                                          v.pipe(
                                            v.picklist([
                                              'Day',
                                              'Half Year',
                                              'Month',
                                              'Quarter',
                                              'Week',
                                              'Year',
                                            ]),
                                            v.description(
                                              'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                            ),
                                          ),
                                        ),
                                        Notes: v.optional(
                                          v.pipe(
                                            v.array(
                                              v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.minCodePoints(1),
                                                  v.maxCodePoints(2000),
                                                ),
                                                v.description('maxLength 2000 text'),
                                              ),
                                            ),
                                            v.description(
                                              'Notes related to Overdraft fee charge cap',
                                            ),
                                          ),
                                        ),
                                        OtherFeeType: v.optional(
                                          v.pipe(
                                            v.array(
                                              v.pipe(
                                                v.object({
                                                  Code: v.optional(
                                                    v.pipe(
                                                      v.pipe(
                                                        v.string(),
                                                        v.regex(/^\w{0,4}$/),
                                                        v.minCodePoints(0),
                                                        v.maxCodePoints(4),
                                                      ),
                                                      v.description(
                                                        'The four letter Mnemonic used within an XML file to identify a code',
                                                      ),
                                                    ),
                                                  ),
                                                  Name: v.pipe(
                                                    v.pipe(
                                                      v.string(),
                                                      v.minCodePoints(1),
                                                      v.maxCodePoints(70),
                                                    ),
                                                    v.description(
                                                      'Long name associated with the code',
                                                    ),
                                                  ),
                                                  Description: v.pipe(
                                                    v.pipe(
                                                      v.string(),
                                                      v.minCodePoints(1),
                                                      v.maxCodePoints(350),
                                                    ),
                                                    v.description(
                                                      'Description to describe the purpose of the code',
                                                    ),
                                                  ),
                                                }),
                                                v.description(
                                                  'Other fee type code which is not available in the standard code set',
                                                ),
                                              ),
                                            ),
                                            v.description(
                                              'Other fee type code which is not available in the standard code set',
                                            ),
                                          ),
                                        ),
                                      }),
                                      v.description(
                                        'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                      ),
                                    ),
                                  ),
                                  v.description(
                                    'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                  ),
                                ),
                              ),
                              OverdraftFeeChargeDetail: v.pipe(
                                v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.object({
                                        FeeType: v.pipe(
                                          v.picklist([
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
                                          ]),
                                          v.description('Overdraft fee type'),
                                        ),
                                        NegotiableIndicator: v.optional(
                                          v.pipe(
                                            v.boolean(),
                                            v.description(
                                              'Indicates whether fee and charges are negotiable',
                                            ),
                                          ),
                                        ),
                                        OverdraftControlIndicator: v.optional(
                                          v.pipe(
                                            v.boolean(),
                                            v.description(
                                              "Indicates if the fee/charge is already covered by an 'Overdraft Control' fee or not.",
                                            ),
                                          ),
                                        ),
                                        IncrementalBorrowingAmount: v.optional(
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                                            ),
                                            v.description(
                                              'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
                                            ),
                                          ),
                                        ),
                                        FeeAmount: v.optional(
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                                            ),
                                            v.description(
                                              'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
                                            ),
                                          ),
                                        ),
                                        FeeRate: v.optional(
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/),
                                            ),
                                            v.description(
                                              'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                            ),
                                          ),
                                        ),
                                        FeeRateType: v.optional(
                                          v.pipe(
                                            v.picklist(['Gross', 'Other']),
                                            v.description(
                                              'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                            ),
                                          ),
                                        ),
                                        ApplicationFrequency: v.pipe(
                                          v.picklist([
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
                                          ]),
                                          v.description(
                                            'Frequency at which the overdraft charge is applied to the account',
                                          ),
                                        ),
                                        CalculationFrequency: v.optional(
                                          v.pipe(
                                            v.picklist([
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
                                            ]),
                                            v.description(
                                              'How often is the overdraft fee/charge calculated for the account.',
                                            ),
                                          ),
                                        ),
                                        Notes: v.optional(
                                          v.pipe(
                                            v.array(
                                              v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.minCodePoints(1),
                                                  v.maxCodePoints(2000),
                                                ),
                                                v.description('maxLength 2000 text'),
                                              ),
                                            ),
                                            v.description(
                                              'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                            ),
                                          ),
                                        ),
                                        OverdraftFeeChargeCap: v.optional(
                                          v.pipe(
                                            v.array(
                                              v.pipe(
                                                v.object({
                                                  FeeType: v.pipe(
                                                    v.pipe(
                                                      v.array(
                                                        v.pipe(
                                                          v.picklist([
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
                                                          ]),
                                                          v.description('Overdraft fee type'),
                                                        ),
                                                      ),
                                                      v.minLength(1),
                                                    ),
                                                    v.description(
                                                      'Fee/charge type which is being capped',
                                                    ),
                                                  ),
                                                  MinMaxType: v.pipe(
                                                    v.picklist(['Minimum', 'Maximum']),
                                                    v.description('Min Max type'),
                                                  ),
                                                  FeeCapOccurrence: v.optional(
                                                    v.pipe(
                                                      v.pipe(
                                                        v.number(),
                                                        v.minValue(-3.4028234663852886e38),
                                                        v.maxValue(3.4028234663852886e38),
                                                      ),
                                                      v.description(
                                                        'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it’s part of a government scheme, or whether the rate may vary dependent on the applicant’s circumstances.',
                                                      ),
                                                    ),
                                                  ),
                                                  FeeCapAmount: v.optional(
                                                    v.pipe(
                                                      v.pipe(
                                                        v.string(),
                                                        v.regex(
                                                          /^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/,
                                                        ),
                                                      ),
                                                      v.description(
                                                        'Cap amount charged for a fee/charge',
                                                      ),
                                                    ),
                                                  ),
                                                  CappingPeriod: v.optional(
                                                    v.pipe(
                                                      v.picklist([
                                                        'Day',
                                                        'Half Year',
                                                        'Month',
                                                        'Quarter',
                                                        'Week',
                                                        'Year',
                                                      ]),
                                                      v.description(
                                                        'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                                      ),
                                                    ),
                                                  ),
                                                  Notes: v.optional(
                                                    v.pipe(
                                                      v.array(
                                                        v.pipe(
                                                          v.pipe(
                                                            v.string(),
                                                            v.minCodePoints(1),
                                                            v.maxCodePoints(2000),
                                                          ),
                                                          v.description('maxLength 2000 text'),
                                                        ),
                                                      ),
                                                      v.description(
                                                        'Notes related to Overdraft fee charge cap',
                                                      ),
                                                    ),
                                                  ),
                                                  OtherFeeType: v.optional(
                                                    v.pipe(
                                                      v.array(
                                                        v.pipe(
                                                          v.object({
                                                            Code: v.optional(
                                                              v.pipe(
                                                                v.pipe(
                                                                  v.string(),
                                                                  v.regex(/^\w{0,4}$/),
                                                                  v.minCodePoints(0),
                                                                  v.maxCodePoints(4),
                                                                ),
                                                                v.description(
                                                                  'The four letter Mnemonic used within an XML file to identify a code',
                                                                ),
                                                              ),
                                                            ),
                                                            Name: v.pipe(
                                                              v.pipe(
                                                                v.string(),
                                                                v.minCodePoints(1),
                                                                v.maxCodePoints(70),
                                                              ),
                                                              v.description(
                                                                'Long name associated with the code',
                                                              ),
                                                            ),
                                                            Description: v.pipe(
                                                              v.pipe(
                                                                v.string(),
                                                                v.minCodePoints(1),
                                                                v.maxCodePoints(350),
                                                              ),
                                                              v.description(
                                                                'Description to describe the purpose of the code',
                                                              ),
                                                            ),
                                                          }),
                                                          v.description(
                                                            'Other fee type code which is not available in the standard code set',
                                                          ),
                                                        ),
                                                      ),
                                                      v.description(
                                                        'Other fee type code which is not available in the standard code set',
                                                      ),
                                                    ),
                                                  ),
                                                }),
                                                v.description(
                                                  'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                                ),
                                              ),
                                            ),
                                            v.description(
                                              'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                            ),
                                          ),
                                        ),
                                        OtherFeeType: v.optional(
                                          v.pipe(
                                            v.strictObject({
                                              Code: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^\w{0,4}$/),
                                                    v.minCodePoints(0),
                                                    v.maxCodePoints(4),
                                                  ),
                                                  v.description(
                                                    'The four letter Mnemonic used within an XML file to identify a code',
                                                  ),
                                                ),
                                              ),
                                              Name: v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.minCodePoints(1),
                                                  v.maxCodePoints(70),
                                                ),
                                                v.description('Long name associated with the code'),
                                              ),
                                              Description: v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.minCodePoints(1),
                                                  v.maxCodePoints(350),
                                                ),
                                                v.description(
                                                  'Description to describe the purpose of the code',
                                                ),
                                              ),
                                            }),
                                            v.description(
                                              'Other Fee type which is not available in the standard code set',
                                            ),
                                          ),
                                        ),
                                        OtherFeeRateType: v.optional(
                                          v.pipe(
                                            v.strictObject({
                                              Code: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^\w{0,4}$/),
                                                    v.minCodePoints(0),
                                                    v.maxCodePoints(4),
                                                  ),
                                                  v.description(
                                                    'The four letter Mnemonic used within an XML file to identify a code',
                                                  ),
                                                ),
                                              ),
                                              Name: v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.minCodePoints(1),
                                                  v.maxCodePoints(70),
                                                ),
                                                v.description('Long name associated with the code'),
                                              ),
                                              Description: v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.minCodePoints(1),
                                                  v.maxCodePoints(350),
                                                ),
                                                v.description(
                                                  'Description to describe the purpose of the code',
                                                ),
                                              ),
                                            }),
                                            v.description(
                                              'Other fee rate type code which is not available in the standard code set',
                                            ),
                                          ),
                                        ),
                                        OtherApplicationFrequency: v.optional(
                                          v.pipe(
                                            v.strictObject({
                                              Code: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^\w{0,4}$/),
                                                    v.minCodePoints(0),
                                                    v.maxCodePoints(4),
                                                  ),
                                                  v.description(
                                                    'The four letter Mnemonic used within an XML file to identify a code',
                                                  ),
                                                ),
                                              ),
                                              Name: v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.minCodePoints(1),
                                                  v.maxCodePoints(70),
                                                ),
                                                v.description('Long name associated with the code'),
                                              ),
                                              Description: v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.minCodePoints(1),
                                                  v.maxCodePoints(350),
                                                ),
                                                v.description(
                                                  'Description to describe the purpose of the code',
                                                ),
                                              ),
                                            }),
                                            v.description(
                                              'Other application frequencies that are not available in the standard code list',
                                            ),
                                          ),
                                        ),
                                        OtherCalculationFrequency: v.optional(
                                          v.pipe(
                                            v.strictObject({
                                              Code: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^\w{0,4}$/),
                                                    v.minCodePoints(0),
                                                    v.maxCodePoints(4),
                                                  ),
                                                  v.description(
                                                    'The four letter Mnemonic used within an XML file to identify a code',
                                                  ),
                                                ),
                                              ),
                                              Name: v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.minCodePoints(1),
                                                  v.maxCodePoints(70),
                                                ),
                                                v.description('Long name associated with the code'),
                                              ),
                                              Description: v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.minCodePoints(1),
                                                  v.maxCodePoints(350),
                                                ),
                                                v.description(
                                                  'Description to describe the purpose of the code',
                                                ),
                                              ),
                                            }),
                                            v.description(
                                              'Other calculation frequency which is not available in the standard code set.',
                                            ),
                                          ),
                                        ),
                                      }),
                                      v.description('Details about the fees/charges'),
                                    ),
                                  ),
                                  v.minLength(1),
                                ),
                                v.description('Details about the fees/charges'),
                              ),
                            }),
                            v.description('Overdraft fees and charges details'),
                          ),
                        ),
                        v.description('Overdraft fees and charges details'),
                      ),
                    ),
                  }),
                  v.description('Tier band set details'),
                ),
              ),
              v.minLength(1),
            ),
            v.description('Tier band set details'),
          ),
        }),
        v.description('Borrowing details'),
      ),
      OtherFeesCharges: v.pipe(
        v.array(
          v.pipe(
            v.object({
              TariffType: v.optional(
                v.pipe(
                  v.picklist(['Electronic', 'Mixed', 'Other']),
                  v.description('TariffType which defines the fee and charges.'),
                ),
              ),
              TariffName: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                  v.description('Name of the tariff'),
                ),
              ),
              OtherTariffType: v.optional(
                v.pipe(
                  v.strictObject({
                    Code: v.optional(
                      v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^\w{0,4}$/),
                          v.minCodePoints(0),
                          v.maxCodePoints(4),
                        ),
                        v.description(
                          'The four letter Mnemonic used within an XML file to identify a code',
                        ),
                      ),
                    ),
                    Name: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
                      v.description('Long name associated with the code'),
                    ),
                    Description: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                      v.description('Description to describe the purpose of the code'),
                    ),
                  }),
                  v.description('Other tariff type which is not in the standard list.'),
                ),
              ),
              FeeChargeDetail: v.pipe(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.object({
                        FeeCategory: v.pipe(
                          v.picklist(['Other', 'Servicing']),
                          v.description(
                            'Categorisation of fees and charges into standard categories.',
                          ),
                        ),
                        FeeType: v.pipe(
                          v.picklist([
                            'Other',
                            'ServiceCAccountFee',
                            'ServiceCAccountFeeMonthly',
                            'ServiceCAccountFeeQuarterly',
                            'ServiceCFixedTariff',
                            'ServiceCBusiDepAccBreakage',
                            'ServiceCMinimumMonthlyFee',
                            'ServiceCOther',
                          ]),
                          v.description('Fee/Charge Type'),
                        ),
                        NegotiableIndicator: v.optional(
                          v.pipe(
                            v.boolean(),
                            v.description(
                              'Fee/charge which is usually negotiable rather than a fixed amount',
                            ),
                          ),
                        ),
                        FeeAmount: v.optional(
                          v.pipe(
                            v.pipe(v.string(), v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)),
                            v.description(
                              'Fee Amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                            ),
                          ),
                        ),
                        FeeRate: v.optional(
                          v.pipe(
                            v.pipe(v.string(), v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)),
                            v.description(
                              'Rate charged for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
                            ),
                          ),
                        ),
                        FeeRateType: v.optional(
                          v.pipe(
                            v.picklist(['Gross', 'Other']),
                            v.description(
                              'Rate type for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
                            ),
                          ),
                        ),
                        ApplicationFrequency: v.pipe(
                          v.picklist([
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
                          ]),
                          v.description('How frequently the fee/charge is applied to the account'),
                        ),
                        CalculationFrequency: v.optional(
                          v.pipe(
                            v.picklist([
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
                            ]),
                            v.description('How frequently the fee/charge is calculated'),
                          ),
                        ),
                        Notes: v.optional(
                          v.pipe(
                            v.array(
                              v.pipe(
                                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
                                v.description('maxLength 2000 text'),
                              ),
                            ),
                            v.description(
                              'Optional additional notes to supplement the fee/charge details.',
                            ),
                          ),
                        ),
                        FeeChargeCap: v.optional(
                          v.pipe(
                            v.array(
                              v.pipe(
                                v.object({
                                  FeeType: v.pipe(
                                    v.pipe(
                                      v.array(
                                        v.pipe(
                                          v.picklist([
                                            'Other',
                                            'ServiceCAccountFee',
                                            'ServiceCAccountFeeMonthly',
                                            'ServiceCAccountFeeQuarterly',
                                            'ServiceCFixedTariff',
                                            'ServiceCBusiDepAccBreakage',
                                            'ServiceCMinimumMonthlyFee',
                                            'ServiceCOther',
                                          ]),
                                          v.description('Fee/charge type which is being capped'),
                                        ),
                                      ),
                                      v.minLength(1),
                                    ),
                                    v.description('Fee/charge type which is being capped'),
                                  ),
                                  MinMaxType: v.pipe(
                                    v.picklist(['Minimum', 'Maximum']),
                                    v.description('Min Max type'),
                                  ),
                                  FeeCapOccurrence: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.number(),
                                        v.minValue(-3.4028234663852886e38),
                                        v.maxValue(3.4028234663852886e38),
                                      ),
                                      v.description(
                                        'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                                      ),
                                    ),
                                  ),
                                  FeeCapAmount: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.string(),
                                        v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                                      ),
                                      v.description(
                                        'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                                      ),
                                    ),
                                  ),
                                  CappingPeriod: v.optional(
                                    v.pipe(
                                      v.picklist([
                                        'Day',
                                        'Half Year',
                                        'Month',
                                        'Quarter',
                                        'Week',
                                        'Year',
                                      ]),
                                      v.description(
                                        'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                      ),
                                    ),
                                  ),
                                  Notes: v.optional(
                                    v.pipe(
                                      v.array(
                                        v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.minCodePoints(1),
                                            v.maxCodePoints(2000),
                                          ),
                                          v.description('maxLength 2000 text'),
                                        ),
                                      ),
                                      v.description(
                                        'Free text for adding  extra details for fee charge cap',
                                      ),
                                    ),
                                  ),
                                  OtherFeeType: v.optional(
                                    v.pipe(
                                      v.array(
                                        v.pipe(
                                          v.object({
                                            Code: v.optional(
                                              v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.regex(/^\w{0,4}$/),
                                                  v.minCodePoints(0),
                                                  v.maxCodePoints(4),
                                                ),
                                                v.description(
                                                  'The four letter Mnemonic used within an XML file to identify a code',
                                                ),
                                              ),
                                            ),
                                            Name: v.pipe(
                                              v.pipe(
                                                v.string(),
                                                v.minCodePoints(1),
                                                v.maxCodePoints(70),
                                              ),
                                              v.description('Long name associated with the code'),
                                            ),
                                            Description: v.pipe(
                                              v.pipe(
                                                v.string(),
                                                v.minCodePoints(1),
                                                v.maxCodePoints(350),
                                              ),
                                              v.description(
                                                'Description to describe the purpose of the code',
                                              ),
                                            ),
                                          }),
                                          v.description(
                                            'Other fee type code which is not available in the standard code set',
                                          ),
                                        ),
                                      ),
                                      v.description(
                                        'Other fee type code which is not available in the standard code set',
                                      ),
                                    ),
                                  ),
                                }),
                                v.description(
                                  'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
                                ),
                              ),
                            ),
                            v.description(
                              'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
                            ),
                          ),
                        ),
                        OtherFeeCategoryType: v.optional(
                          v.strictObject({
                            Code: v.optional(
                              v.pipe(
                                v.pipe(
                                  v.string(),
                                  v.regex(/^\w{0,4}$/),
                                  v.minCodePoints(0),
                                  v.maxCodePoints(4),
                                ),
                                v.description(
                                  'The four letter Mnemonic used within an XML file to identify a code',
                                ),
                              ),
                            ),
                            Name: v.pipe(
                              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
                              v.description('Long name associated with the code'),
                            ),
                            Description: v.pipe(
                              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                              v.description('Description to describe the purpose of the code'),
                            ),
                          }),
                        ),
                        OtherFeeType: v.optional(
                          v.pipe(
                            v.strictObject({
                              Code: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^\w{0,4}$/),
                                    v.minCodePoints(0),
                                    v.maxCodePoints(4),
                                  ),
                                  v.description(
                                    'The four letter Mnemonic used within an XML file to identify a code',
                                  ),
                                ),
                              ),
                              FeeCategory: v.pipe(
                                v.picklist(['Other', 'Servicing']),
                                v.description(
                                  'Categorisation of fees and charges into standard categories.',
                                ),
                              ),
                              Name: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
                                v.description('Long name associated with the code'),
                              ),
                              Description: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                                v.description('Description to describe the purpose of the code'),
                              ),
                            }),
                            v.description(
                              'Other Fee/charge type which is not available in the standard code set',
                            ),
                          ),
                        ),
                        OtherFeeRateType: v.optional(
                          v.pipe(
                            v.strictObject({
                              Code: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^\w{0,4}$/),
                                    v.minCodePoints(0),
                                    v.maxCodePoints(4),
                                  ),
                                  v.description(
                                    'The four letter Mnemonic used within an XML file to identify a code',
                                  ),
                                ),
                              ),
                              Name: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
                                v.description('Long name associated with the code'),
                              ),
                              Description: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                                v.description('Description to describe the purpose of the code'),
                              ),
                            }),
                            v.description(
                              'Other fee rate type which is not available in the standard code set',
                            ),
                          ),
                        ),
                        OtherApplicationFrequency: v.optional(
                          v.pipe(
                            v.strictObject({
                              Code: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^\w{0,4}$/),
                                    v.minCodePoints(0),
                                    v.maxCodePoints(4),
                                  ),
                                  v.description(
                                    'The four letter Mnemonic used within an XML file to identify a code',
                                  ),
                                ),
                              ),
                              Name: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
                                v.description('Long name associated with the code'),
                              ),
                              Description: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                                v.description('Description to describe the purpose of the code'),
                              ),
                            }),
                            v.description(
                              'Other application frequencies not covered in the standard code list',
                            ),
                          ),
                        ),
                        OtherCalculationFrequency: v.optional(
                          v.pipe(
                            v.strictObject({
                              Code: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^\w{0,4}$/),
                                    v.minCodePoints(0),
                                    v.maxCodePoints(4),
                                  ),
                                  v.description(
                                    'The four letter Mnemonic used within an XML file to identify a code',
                                  ),
                                ),
                              ),
                              Name: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
                                v.description('Long name associated with the code'),
                              ),
                              Description: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                                v.description('Description to describe the purpose of the code'),
                              ),
                            }),
                            v.description(
                              'Other calculation frequency which is not available in standard code set.',
                            ),
                          ),
                        ),
                        FeeApplicableRange: v.optional(
                          v.pipe(
                            v.partial(
                              v.strictObject({
                                MinimumAmount: v.pipe(
                                  v.pipe(v.string(), v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)),
                                  v.description(
                                    'Minimum Amount on which fee/charge is applicable (where it is expressed as an amount)',
                                  ),
                                ),
                                MaximumAmount: v.pipe(
                                  v.pipe(v.string(), v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)),
                                  v.description(
                                    'Maximum Amount on which fee is applicable (where it is expressed as an amount)',
                                  ),
                                ),
                                MinimumRate: v.pipe(
                                  v.pipe(v.string(), v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)),
                                  v.description(
                                    'Minimum rate on which fee/charge is applicable(where it is expressed as a rate)',
                                  ),
                                ),
                                MaximumRate: v.pipe(
                                  v.pipe(v.string(), v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)),
                                  v.description(
                                    'Maximum rate on which fee/charge is applicable(where it is expressed as a rate)',
                                  ),
                                ),
                              }),
                            ),
                            v.description(
                              'Range or amounts or rates for which the fee/charge applies',
                            ),
                          ),
                        ),
                      }),
                      v.description('Other fees/charges details'),
                    ),
                  ),
                  v.minLength(1),
                ),
                v.description('Other fees/charges details'),
              ),
              FeeChargeCap: v.optional(
                v.pipe(
                  v.array(
                    v.pipe(
                      v.object({
                        FeeType: v.pipe(
                          v.pipe(
                            v.array(
                              v.pipe(
                                v.picklist([
                                  'Other',
                                  'ServiceCAccountFee',
                                  'ServiceCAccountFeeMonthly',
                                  'ServiceCAccountFeeQuarterly',
                                  'ServiceCFixedTariff',
                                  'ServiceCBusiDepAccBreakage',
                                  'ServiceCMinimumMonthlyFee',
                                  'ServiceCOther',
                                ]),
                                v.description('Fee/charge type which is being capped'),
                              ),
                            ),
                            v.minLength(1),
                          ),
                          v.description('Fee/charge type which is being capped'),
                        ),
                        MinMaxType: v.pipe(
                          v.picklist(['Minimum', 'Maximum']),
                          v.description('Min Max type'),
                        ),
                        FeeCapOccurrence: v.optional(
                          v.pipe(
                            v.pipe(
                              v.number(),
                              v.minValue(-3.4028234663852886e38),
                              v.maxValue(3.4028234663852886e38),
                            ),
                            v.description(
                              'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                            ),
                          ),
                        ),
                        FeeCapAmount: v.optional(
                          v.pipe(
                            v.pipe(v.string(), v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)),
                            v.description(
                              'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                            ),
                          ),
                        ),
                        CappingPeriod: v.optional(
                          v.pipe(
                            v.picklist(['Day', 'Half Year', 'Month', 'Quarter', 'Week', 'Year']),
                            v.description(
                              'Period e.g. day, week, month etc. for which the fee/charge is capped',
                            ),
                          ),
                        ),
                        Notes: v.optional(
                          v.pipe(
                            v.array(
                              v.pipe(
                                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
                                v.description('maxLength 2000 text'),
                              ),
                            ),
                            v.description('Free text for adding  extra details for fee charge cap'),
                          ),
                        ),
                        OtherFeeType: v.optional(
                          v.pipe(
                            v.array(
                              v.pipe(
                                v.object({
                                  Code: v.optional(
                                    v.pipe(
                                      v.pipe(
                                        v.string(),
                                        v.regex(/^\w{0,4}$/),
                                        v.minCodePoints(0),
                                        v.maxCodePoints(4),
                                      ),
                                      v.description(
                                        'The four letter Mnemonic used within an XML file to identify a code',
                                      ),
                                    ),
                                  ),
                                  Name: v.pipe(
                                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
                                    v.description('Long name associated with the code'),
                                  ),
                                  Description: v.pipe(
                                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                                    v.description(
                                      'Description to describe the purpose of the code',
                                    ),
                                  ),
                                }),
                                v.description(
                                  'Other fee type code which is not available in the standard code set',
                                ),
                              ),
                            ),
                            v.description(
                              'Other fee type code which is not available in the standard code set',
                            ),
                          ),
                        ),
                      }),
                      v.description(
                        'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
                      ),
                    ),
                  ),
                  v.description(
                    'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
                  ),
                ),
              ),
            }),
            v.description(
              'Contains details of fees and charges which are not associated with either Overdraft or features/benefits',
            ),
          ),
        ),
        v.description(
          'Contains details of fees and charges which are not associated with either Overdraft or features/benefits',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'OBBCAData1' }),
)

export type OBBCAData1 = v.InferOutput<typeof OBBCAData1Schema>

export const OBBalanceType1CodeSchema = v.pipe(
  v.pipe(
    v.picklist(['CLAV', 'CLBD', 'FWAV', 'INFO', 'ITAV', 'ITBD', 'OPAV', 'OPBD', 'PRCD', 'XPCD']),
    v.description(
      'Balance type, in a coded form. <br /> For a full list of enumeration values refer to `ExternalBalanceType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets).',
    ),
    v.metadata({ examples: ['CLAV'] }),
  ),
  v.metadata({ ref: 'OBBalanceType1Code' }),
)

export type OBBalanceType1Code = v.InferOutput<typeof OBBalanceType1CodeSchema>

export const OBBankTransactionCodeStructure1Schema = v.pipe(
  v.pipe(
    v.object({
      Code: v.pipe(v.string(), v.description('Specifies the family within a domain.')),
      SubCode: v.pipe(
        v.string(),
        v.description('Specifies the sub-product family within a specific family.'),
      ),
    }),
    v.description(
      'Set of elements used to fully identify the type of underlying transaction resulting in an entry.',
    ),
  ),
  v.metadata({ ref: 'OBBankTransactionCodeStructure1' }),
)

export type OBBankTransactionCodeStructure1 = v.InferOutput<
  typeof OBBankTransactionCodeStructure1Schema
>

export const OBInternalBeneficiaryType1CodeSchema = v.pipe(
  v.pipe(
    v.picklist(['Trusted', 'Ordinary']),
    v.description('Specifies the Beneficiary Type.'),
    v.metadata({ examples: ['Ordinary'] }),
  ),
  v.metadata({ ref: 'OBInternalBeneficiaryType1Code' }),
)

export type OBInternalBeneficiaryType1Code = v.InferOutput<
  typeof OBInternalBeneficiaryType1CodeSchema
>

export const ReferenceSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
    v.description(
      "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
    ),
    v.metadata({ examples: ['Towbar Club'] }),
  ),
  v.metadata({ ref: 'Reference' }),
)

export type Reference = v.InferOutput<typeof ReferenceSchema>

export const OBSupplementaryData1Schema = v.pipe(
  v.pipe(
    v.partial(v.looseObject({})),
    v.description(
      'Additional information that can not be captured in the structured fields and/or any other specific block.',
    ),
  ),
  v.metadata({ ref: 'OBSupplementaryData1' }),
)

export type OBSupplementaryData1 = v.InferOutput<typeof OBSupplementaryData1Schema>

export const OBBranchAndFinancialInstitutionIdentification60Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema,
        Identification: Identification1Schema,
        Name: Name1Schema,
        PostalAddress: OBPostalAddress7Schema,
        LEI: LEISchema,
      }),
    ),
    v.description(
      'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
    ),
  ),
  v.metadata({ ref: 'OBBranchAndFinancialInstitutionIdentification6_0' }),
)

export type OBBranchAndFinancialInstitutionIdentification60 = v.InferOutput<
  typeof OBBranchAndFinancialInstitutionIdentification60Schema
>

export const OBCashAccount50Schema = v.pipe(
  v.pipe(
    v.object({
      SchemeName: OBInternalAccountIdentification4CodeSchema,
      Identification: Identification0Schema,
      Name: v.optional(Name0Schema),
      SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
      Proxy: v.optional(OBProxy1Schema),
    }),
    v.description('Provides the details to identify the beneficiary account.'),
  ),
  v.metadata({ ref: 'OBCashAccount5_0' }),
)

export type OBCashAccount50 = v.InferOutput<typeof OBCashAccount50Schema>

export const OBBeneficiary5Schema = v.pipe(
  v.partial(
    v.strictObject({
      AccountId: AccountIdSchema,
      BeneficiaryId: BeneficiaryIdSchema,
      BeneficiaryType: OBInternalBeneficiaryType1CodeSchema,
      Reference: ReferenceSchema,
      SupplementaryData: OBSupplementaryData1Schema,
      CreditorAgent: OBBranchAndFinancialInstitutionIdentification60Schema,
      CreditorAccount: OBCashAccount50Schema,
    }),
  ),
  v.metadata({ ref: 'OBBeneficiary5' }),
)

export type OBBeneficiary5 = v.InferOutput<typeof OBBeneficiary5Schema>

export const OBBeneficiary5BasicSchema = v.pipe(
  v.partial(
    v.strictObject({
      AccountId: AccountIdSchema,
      BeneficiaryId: BeneficiaryIdSchema,
      BeneficiaryType: OBInternalBeneficiaryType1CodeSchema,
      Reference: ReferenceSchema,
      SupplementaryData: OBSupplementaryData1Schema,
    }),
  ),
  v.metadata({ ref: 'OBBeneficiary5Basic' }),
)

export type OBBeneficiary5Basic = v.InferOutput<typeof OBBeneficiary5BasicSchema>

export const OBBeneficiary5DetailSchema = v.pipe(
  v.strictObject({
    AccountId: v.optional(AccountIdSchema),
    BeneficiaryId: v.optional(BeneficiaryIdSchema),
    BeneficiaryType: v.optional(OBInternalBeneficiaryType1CodeSchema),
    Reference: v.optional(ReferenceSchema),
    SupplementaryData: v.optional(OBSupplementaryData1Schema),
    CreditorAgent: v.optional(OBBranchAndFinancialInstitutionIdentification60Schema),
    CreditorAccount: OBCashAccount50Schema,
  }),
  v.metadata({ ref: 'OBBeneficiary5Detail' }),
)

export type OBBeneficiary5Detail = v.InferOutput<typeof OBBeneficiary5DetailSchema>

export const OBBranchAndFinancialInstitutionIdentification51Schema = v.pipe(
  v.pipe(
    v.object({
      SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema,
      Identification: Identification1Schema,
      Name: v.optional(Name1Schema),
      PostalAddress: v.optional(OBPostalAddress7Schema),
      LEI: v.optional(LEISchema),
    }),
    v.description(
      'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
    ),
  ),
  v.metadata({ ref: 'OBBranchAndFinancialInstitutionIdentification5_1' }),
)

export type OBBranchAndFinancialInstitutionIdentification51 = v.InferOutput<
  typeof OBBranchAndFinancialInstitutionIdentification51Schema
>

export const OBBranchAndFinancialInstitutionIdentification61Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema,
        Identification: Identification2Schema,
        Name: Name1Schema,
        LEI: LEISchema,
        PostalAddress: OBPostalAddress7Schema,
      }),
    ),
    v.description('Financial institution servicing an account for the creditor.'),
  ),
  v.metadata({ ref: 'OBBranchAndFinancialInstitutionIdentification6_1' }),
)

export type OBBranchAndFinancialInstitutionIdentification61 = v.InferOutput<
  typeof OBBranchAndFinancialInstitutionIdentification61Schema
>

export const OBBranchAndFinancialInstitutionIdentification62Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema,
        Identification: Identification2Schema,
        Name: Name1Schema,
        LEI: LEISchema,
        PostalAddress: OBPostalAddress7Schema,
      }),
    ),
    v.description('Financial institution servicing an account for the debtor.'),
  ),
  v.metadata({ ref: 'OBBranchAndFinancialInstitutionIdentification6_2' }),
)

export type OBBranchAndFinancialInstitutionIdentification62 = v.InferOutput<
  typeof OBBranchAndFinancialInstitutionIdentification62Schema
>

export const OBCashAccount51Schema = v.pipe(
  v.pipe(
    v.object({
      SchemeName: OBInternalAccountIdentification4CodeSchema,
      Identification: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description('Beneficiary account identification.'),
      ),
      Name: v.optional(Name0Schema),
      SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
      Proxy: v.optional(OBProxy1Schema),
    }),
    v.description('Provides the details to identify the beneficiary account.'),
  ),
  v.metadata({ ref: 'OBCashAccount5_1' }),
)

export type OBCashAccount51 = v.InferOutput<typeof OBCashAccount51Schema>

export const OBCashAccount60Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        Name: Name0Schema,
        SecondaryIdentification: SecondaryIdentificationSchema,
        Proxy: OBProxy1Schema,
      }),
    ),
    v.description(
      'Unambiguous identification of the account of the creditor, in the case of a debit transaction.',
    ),
  ),
  v.metadata({ ref: 'OBCashAccount6_0' }),
)

export type OBCashAccount60 = v.InferOutput<typeof OBCashAccount60Schema>

export const OBCashAccount61Schema = v.pipe(
  v.pipe(
    v.object({
      SchemeName: OBInternalAccountIdentification4CodeSchema,
      Identification: Identification0Schema,
      Name: v.optional(Name0Schema),
      SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
      Proxy: v.optional(OBProxy1Schema),
    }),
    v.description(
      'Unambiguous identification of the account of the debtor, in the case of a credit transaction.',
    ),
  ),
  v.metadata({ ref: 'OBCashAccount6_1' }),
)

export type OBCashAccount61 = v.InferOutput<typeof OBCashAccount61Schema>

export const ExternalCategoryPurpose1CodeSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description(
      'Enumeration of codes that outlines the type of purpose behind a transaction, payment or risk.  For all enum values see `ExternalCategoryPurpose1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    ),
  ),
  v.metadata({ ref: 'ExternalCategoryPurpose1Code' }),
)

export type ExternalCategoryPurpose1Code = v.InferOutput<typeof ExternalCategoryPurpose1CodeSchema>

export const OBExternalMandateClassification1CodeSchema = v.pipe(
  v.pipe(
    v.picklist(['FIXE', 'USGB', 'VARI']),
    v.description(
      'Type of mandate instruction. For a full list of values see `OBExternalClassification1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    ),
    v.metadata({ examples: ['FIXE'] }),
  ),
  v.metadata({ ref: 'OBExternalMandateClassification1Code' }),
)

export type OBExternalMandateClassification1Code = v.InferOutput<
  typeof OBExternalMandateClassification1CodeSchema
>

export const OBCreditDebitCode0Schema = v.pipe(
  v.pipe(
    v.picklist(['Credit', 'Debit']),
    v.description(
      'Indicates whether the amount is a credit or a debit. For a full list of values see `OBInternalCreditDebitCode` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)<br />\nUsage: A zero amount is considered to be a credit amount.',
    ),
    v.metadata({ examples: ['Credit'] }),
  ),
  v.metadata({ ref: 'OBCreditDebitCode_0' }),
)

export type OBCreditDebitCode0 = v.InferOutput<typeof OBCreditDebitCode0Schema>

export const OBCreditDebitCode1Schema = v.pipe(
  v.pipe(
    v.picklist(['Credit', 'Debit']),
    v.description(
      'Indicates whether the transaction is a credit or a debit entry. <br />\n<br />\nFor a full list of enumeration values refer to `OBInternalCreditDebitCode` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    ),
  ),
  v.metadata({ ref: 'OBCreditDebitCode_1' }),
)

export type OBCreditDebitCode1 = v.InferOutput<typeof OBCreditDebitCode1Schema>

export const OBCreditDebitCode2Schema = v.pipe(
  v.pipe(
    v.picklist(['Credit', 'Debit']),
    v.description(
      'Indicates whether the balance is a credit or a debit balance. \nUsage: A zero balance is considered to be a credit balance.\n<br />\nFor a full list of enumeration values refer to `OBInternalCreditDebitCode` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    ),
    v.metadata({ examples: ['Credit'] }),
  ),
  v.metadata({ ref: 'OBCreditDebitCode_2' }),
)

export type OBCreditDebitCode2 = v.InferOutput<typeof OBCreditDebitCode2Schema>

export const OBCurrencyExchange5Schema = v.pipe(
  v.pipe(
    v.object({
      SourceCurrency: v.pipe(
        v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
        v.description('Currency from which an amount is to be converted in a currency conversion.'),
      ),
      TargetCurrency: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
          v.description(
            'Currency into which an amount is to be converted in a currency conversion.',
          ),
        ),
      ),
      UnitCurrency: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/)),
          v.description(
            'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
          ),
        ),
      ),
      ExchangeRate: v.pipe(
        v.number(),
        v.description(
          'Factor used to convert an amount from one currency into another. This reflects the price at which one currency was bought with another currency.\nUsage: ExchangeRate expresses the ratio between UnitCurrency and QuotedCurrency (ExchangeRate = UnitCurrency/QuotedCurrency).',
        ),
      ),
      ContractIdentification: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique identification to unambiguously identify the foreign exchange contract.',
          ),
        ),
      ),
      QuotationDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Date and time at which an exchange rate is quoted. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          ),
        ),
      ),
      InstructedAmount: v.optional(
        v.pipe(
          v.object({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCode1Schema,
          }),
          v.description(
            'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.',
          ),
        ),
      ),
    }),
    v.description('Set of elements used to provide details on the currency exchange.'),
  ),
  v.metadata({ ref: 'OBCurrencyExchange5' }),
)

export type OBCurrencyExchange5 = v.InferOutput<typeof OBCurrencyExchange5Schema>

export const ExternalEntryStatus1CodeSchema = v.pipe(
  v.pipe(
    v.picklist(['BOOK', 'FUTR', 'INFO', 'PDNG', 'RJCT']),
    v.description(
      'Status of a transaction entry on the books of the account servicer. <br />\nFor a full list of enumeration values refer to `ExternalEntryStatus1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    ),
  ),
  v.metadata({ ref: 'ExternalEntryStatus1Code' }),
)

export type ExternalEntryStatus1Code = v.InferOutput<typeof ExternalEntryStatus1CodeSchema>

export const OBInternalTransactionMutability1CodeSchema = v.pipe(
  v.pipe(
    v.picklist(['Mutable', 'Immutable']),
    v.description(
      'Specifies the Mutability of the Transaction record. <br />\nFor a full list of enumeration values refer to `OBInternalTransactionMutability1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    ),
  ),
  v.metadata({ ref: 'OBInternalTransactionMutability1Code' }),
)

export type OBInternalTransactionMutability1Code = v.InferOutput<
  typeof OBInternalTransactionMutability1CodeSchema
>

export const OBExternalStatusReason1CodeSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.codePoints(4)),
    v.description(
      'Low level textual error code, for all enum values see `OBExternalStatusReason1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    ),
    v.metadata({ examples: ['U001'] }),
  ),
  v.metadata({ ref: 'OBExternalStatusReason1Code' }),
)

export type OBExternalStatusReason1Code = v.InferOutput<typeof OBExternalStatusReason1CodeSchema>

export const OBError1Schema = v.pipe(
  v.pipe(
    v.strictObject({
      ErrorCode: OBExternalStatusReason1CodeSchema,
      Message: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
          v.description(
            "A description of the error that occurred. e.g., 'A mandatory field isn't supplied' or 'RequestedExecutionDateTime must be in future'\nOBL doesn't standardise this field",
          ),
        ),
      ),
      Path: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
          v.description(
            'Recommended but optional reference to the JSON Path of the field with error, e.g., Data.Initiation.InstructedAmount.Currency',
          ),
        ),
      ),
      Url: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'URL to help remediate the problem, or provide more information, or to API Reference, or help etc',
          ),
        ),
      ),
    }),
    v.check((input) => Object.keys(input).length >= 1),
  ),
  v.metadata({ ref: 'OBError1' }),
)

export type OBError1 = v.InferOutput<typeof OBError1Schema>

export const OBErrorResponse1Schema = v.pipe(
  v.pipe(
    v.strictObject({
      Id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
          v.description(
            'A unique reference for the error instance, for audit purposes, in case of unknown/unclassified errors.',
          ),
        ),
      ),
      Code: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
          v.description(
            'Deprecated <br />High level textual error code, to help categorise the errors.',
          ),
          v.metadata({ examples: ['400 BadRequest'] }),
        ),
      ),
      Message: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
          v.description('Deprecated <br />Brief Error message'),
          v.metadata({
            examples: ['There is something wrong with the request parameters provided'],
          }),
        ),
      ),
      Errors: v.pipe(v.array(OBError1Schema), v.minLength(1)),
    }),
    v.description(
      'An array of detail error codes, and messages, and URLs to documentation to help remediation.',
    ),
  ),
  v.metadata({ ref: 'OBErrorResponse1' }),
)

export type OBErrorResponse1 = v.InferOutput<typeof OBErrorResponse1Schema>

export const OBInternalAccountRole1CodeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'A party’s role with respect to the related account. For a full list refer to `OBInternalAccountRole1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    ),
  ),
  v.metadata({ ref: 'OBInternalAccountRole1Code' }),
)

export type OBInternalAccountRole1Code = v.InferOutput<typeof OBInternalAccountRole1CodeSchema>

export const OBInternalLegalStructureType1CodeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Legal standing of the party. For a full list refer to `OBInternalLegalStructureType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    ),
    v.metadata({ examples: ['UK.OBIE.Individual'] }),
  ),
  v.metadata({ ref: 'OBInternalLegalStructureType1Code' }),
)

export type OBInternalLegalStructureType1Code = v.InferOutput<
  typeof OBInternalLegalStructureType1CodeSchema
>

export const OBInternalPartyType1CodeSchema = v.pipe(
  v.pipe(
    v.picklist(['Delegate', 'Joint', 'Sole']),
    v.description(
      'Party type, in a coded form. For a full list see `OBInternalPartyType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    ),
    v.metadata({ examples: ['Joint'] }),
  ),
  v.metadata({ ref: 'OBInternalPartyType1Code' }),
)

export type OBInternalPartyType1Code = v.InferOutput<typeof OBInternalPartyType1CodeSchema>

export const OBExternalPurpose1CodeSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description(
      'For a full list of enumeration values refer to `ExternalPurpose1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    ),
  ),
  v.metadata({ ref: 'OBExternalPurpose1Code' }),
)

export type OBExternalPurpose1Code = v.InferOutput<typeof OBExternalPurpose1CodeSchema>

export const OBInternalScheduleType1CodeSchema = v.pipe(
  v.pipe(
    v.picklist(['Arrival', 'Execution']),
    v.description(
      'Specifies the scheduled payment date type requested. For a full list of enumeration values refer to `OBInternalScheduleType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    ),
    v.metadata({ examples: ['Arrival'] }),
  ),
  v.metadata({ ref: 'OBInternalScheduleType1Code' }),
)

export type OBInternalScheduleType1Code = v.InferOutput<typeof OBInternalScheduleType1CodeSchema>

export const ExternalMandateStatus1CodeSchema = v.pipe(
  v.pipe(
    v.picklist(['ACTV', 'CANC', 'EXPI', 'SUSP']),
    v.description(
      "Specifies the status of the standing order in code form. For a full list of enumeration values refer to 'ExternalMandateStatus1Code' in *ISO_External_Codeset* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)",
    ),
    v.metadata({ examples: ['ACTV'] }),
  ),
  v.metadata({ ref: 'ExternalMandateStatus1Code' }),
)

export type ExternalMandateStatus1Code = v.InferOutput<typeof ExternalMandateStatus1CodeSchema>

export const OBInternalStatementAmountType1CodeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description('Amount type, in a coded form.'),
    v.metadata({ examples: ['UK.OBIE.CreditLimit'] }),
  ),
  v.metadata({ ref: 'OBInternalStatementAmountType1Code' }),
)

export type OBInternalStatementAmountType1Code = v.InferOutput<
  typeof OBInternalStatementAmountType1CodeSchema
>

export const OBInternalStatementBenefitType1CodeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Benefit type, in a coded form. For a full list of values see `OBInternalStatementBenefitType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    ),
    v.metadata({ examples: ['UK.OBIE.Cashback'] }),
  ),
  v.metadata({ ref: 'OBInternalStatementBenefitType1Code' }),
)

export type OBInternalStatementBenefitType1Code = v.InferOutput<
  typeof OBInternalStatementBenefitType1CodeSchema
>

export const OBInternalStatementDateTimeType1CodeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Date time type, in a coded form. For a full list of values see `OBInternalStatementDateTimeType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    ),
    v.metadata({ examples: ['UK.OBIE.NextStatement'] }),
  ),
  v.metadata({ ref: 'OBInternalStatementDateTimeType1Code' }),
)

export type OBInternalStatementDateTimeType1Code = v.InferOutput<
  typeof OBInternalStatementDateTimeType1CodeSchema
>

export const OBInternalStatementFeeFrequency1CodeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'How frequently the fee is applied to the Account. For a full list of values see `OBInternalStatementFeeFrequency1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    ),
    v.metadata({ examples: ['UK.OBIE.StatementMonthly'] }),
  ),
  v.metadata({ ref: 'OBInternalStatementFeeFrequency1Code' }),
)

export type OBInternalStatementFeeFrequency1Code = v.InferOutput<
  typeof OBInternalStatementFeeFrequency1CodeSchema
>

export const OBInternalStatementFeeRateType1CodeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'This code indicates the specific type of fee rate (e.g., AER, EAR). For a full list of values see `OBInternalStatementFeeRateType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    ),
    v.metadata({ examples: ['UK.OBIE.AER'] }),
  ),
  v.metadata({ ref: 'OBInternalStatementFeeRateType1Code' }),
)

export type OBInternalStatementFeeRateType1Code = v.InferOutput<
  typeof OBInternalStatementFeeRateType1CodeSchema
>

export const OBInternalStatementFeeType1CodeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Fee type, in a coded form. For a full list of values see `OBInternalStatementFeeType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    ),
    v.metadata({ examples: ['UK.OBIE.Annual'] }),
  ),
  v.metadata({ ref: 'OBInternalStatementFeeType1Code' }),
)

export type OBInternalStatementFeeType1Code = v.InferOutput<
  typeof OBInternalStatementFeeType1CodeSchema
>

export const OBInternalStatementInterestFrequency1CodeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Specifies the statement fee type requested. For a full list of values see `OBInternalStatementInterestFrequency1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    ),
    v.metadata({ examples: ['UK.OBIE.Monthly'] }),
  ),
  v.metadata({ ref: 'OBInternalStatementInterestFrequency1Code' }),
)

export type OBInternalStatementInterestFrequency1Code = v.InferOutput<
  typeof OBInternalStatementInterestFrequency1CodeSchema
>

export const OBInternalStatementInterestRateType1CodeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'This code specifies the type of interest (e.g., BOE Base Rate, Fixed Rate, Gross).',
    ),
    v.metadata({ examples: ['UK.OBIE.FixedRate'] }),
  ),
  v.metadata({ ref: 'OBInternalStatementInterestRateType1Code' }),
)

export type OBInternalStatementInterestRateType1Code = v.InferOutput<
  typeof OBInternalStatementInterestRateType1CodeSchema
>

export const OBInternalStatementInterestType1CodeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Interest amount type, in a coded form. For a full list of values see `OBInternalStatementInterestType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    ),
    v.metadata({ examples: ['UK.OBIE.Total'] }),
  ),
  v.metadata({ ref: 'OBInternalStatementInterestType1Code' }),
)

export type OBInternalStatementInterestType1Code = v.InferOutput<
  typeof OBInternalStatementInterestType1CodeSchema
>

export const OBInternalStatementRateType1CodeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Statement rate type, in a coded form. For a full list of values see `OBInternalStatementRateType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    ),
    v.metadata({ examples: ['UK.OBIE.AnnualCash'] }),
  ),
  v.metadata({ ref: 'OBInternalStatementRateType1Code' }),
)

export type OBInternalStatementRateType1Code = v.InferOutput<
  typeof OBInternalStatementRateType1CodeSchema
>

export const OBInternalStatementType1CodeSchema = v.pipe(
  v.pipe(
    v.picklist(['AccountClosure', 'AccountOpening', 'Annual', 'Interim', 'RegularPeriodic']),
    v.description(
      'Statement type, in a coded form. For a full list of values see `OBInternalStatementType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    ),
    v.metadata({ examples: ['RegularPeriodic'] }),
  ),
  v.metadata({ ref: 'OBInternalStatementType1Code' }),
)

export type OBInternalStatementType1Code = v.InferOutput<typeof OBInternalStatementType1CodeSchema>

export const OBInternalStatementValueType1CodeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.description(
      'Statement value type, in a coded form. For a full list of values see `OBInternalStatementValueType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    ),
    v.metadata({ examples: ['UK.OBIE.Credit'] }),
  ),
  v.metadata({ ref: 'OBInternalStatementValueType1Code' }),
)

export type OBInternalStatementValueType1Code = v.InferOutput<
  typeof OBInternalStatementValueType1CodeSchema
>

export const OBFrequencyPeriodTypeSchema = v.pipe(
  v.pipe(
    v.picklist(['ADHO', 'YEAR', 'DAIL', 'INDA', 'MNTH', 'QURT', 'MIAN', 'WEEK']),
    v.description(
      'Individual Definitions:\n ADHO - Adhoc \n YEAR - Annual\nDAIL - Daily\nINDA - Intra Day\nMNTH - Monthly\nQURT - Quarterly\nWEEK - Weekly ',
    ),
  ),
  v.metadata({ ref: 'OBFrequencyPeriodType' }),
)

export type OBFrequencyPeriodType = v.InferOutput<typeof OBFrequencyPeriodTypeSchema>

export const OBMandateRelatedInformation1Schema = v.pipe(
  v.pipe(
    v.object({
      MandateIdentification: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique identification, as assigned by the creditor, to unambiguously identify the mandate.',
          ),
          v.metadata({ examples: ['Golfers'] }),
        ),
      ),
      Classification: v.optional(OBExternalMandateClassification1CodeSchema),
      CategoryPurposeCode: v.optional(ExternalCategoryPurpose1CodeSchema),
      FirstPaymentDateTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The date on which the first payment for a recurrent credit transfer will be made.',
          ),
          v.metadata({ examples: ['2024-04-25T12:46:49.425Z'] }),
        ),
      ),
      RecurringPaymentDateTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The date on which the first recurring payment for a Standing Order schedule will be made. \nUsage: This must be populated only if the first recurring date is different to the first payment date. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          ),
          v.metadata({ examples: ['2024-04-25T12:46:49.425Z'] }),
        ),
      ),
      FinalPaymentDateTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The date on which the final payment for a recurrent credit transfer will be made.',
          ),
          v.metadata({ examples: ['2024-04-25T12:46:49.425Z'] }),
        ),
      ),
      Frequency: OBFrequency6Schema,
      Reason: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
          v.description('Reason for the setup of the credit transfer mandate.'),
          v.metadata({ examples: ['To pay monthly membership'] }),
        ),
      ),
    }),
    v.description(
      'Provides further details of the mandate signed between the creditor and the debtor.',
    ),
  ),
  v.metadata({ ref: 'OBMandateRelatedInformation1' }),
)

export type OBMandateRelatedInformation1 = v.InferOutput<typeof OBMandateRelatedInformation1Schema>

export const OBMerchantDetails1Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        MerchantName: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
          v.description('Name by which the merchant is known.'),
        ),
        MerchantCategoryCode: v.pipe(
          v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(4)),
          v.description(
            'Category code conform to ISO 18245, related to the type of services or goods the merchant provides for the transaction.',
          ),
        ),
      }),
    ),
    v.description('Details of the merchant involved in the transaction.'),
  ),
  v.metadata({ ref: 'OBMerchantDetails1' }),
)

export type OBMerchantDetails1 = v.InferOutput<typeof OBMerchantDetails1Schema>

export const OBPCAData1Schema = v.pipe(
  v.partial(
    v.strictObject({
      ProductDetails: v.partial(
        v.strictObject({
          Segment: v.pipe(
            v.array(
              v.pipe(
                v.picklist([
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
                ]),
                v.description(
                  'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd \nWith respect to PCA products, they are segmented in relation to different markets that they wish to focus on. ',
                ),
              ),
            ),
            v.description(
              'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd \nWith respect to PCA products, they are segmented in relation to different markets that they wish to focus on. ',
            ),
          ),
          MonthlyMaximumCharge: v.pipe(
            v.pipe(v.string(), v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)),
            v.description(
              'The maximum relevant charges that could accrue as defined fully in Part 7 of the CMA order',
            ),
          ),
          Notes: v.pipe(
            v.array(
              v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
                v.description('maxLength 2000 text'),
              ),
            ),
            v.description('Optional additional notes to supplement the Core product details'),
          ),
        }),
      ),
      CreditInterest: v.pipe(
        v.strictObject({
          TierBandSet: v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.object({
                    TierBandMethod: v.pipe(
                      v.picklist(['Tiered', 'Whole']),
                      v.description(
                        'The methodology of how credit interest is charged. It can be:-\n\n1. Banded\nInterest rates are banded. i.e. Increasing rate on whole balance as balance increases.\n\n2. Tiered\nInterest rates are tiered. i.e. increasing rate for each tier as balance increases, but interest paid on tier fixed for that tier and not on whole balance.\n\n3. Whole\nThe same interest rate is applied irrespective of the PCA balance',
                      ),
                    ),
                    CalculationMethod: v.optional(
                      v.pipe(
                        v.picklist(['Compound', 'SimpleInterest']),
                        v.description('Methods of calculating interest'),
                      ),
                    ),
                    Destination: v.optional(
                      v.pipe(
                        v.picklist(['PayAway', 'SelfCredit']),
                        v.description(
                          'Describes whether accrued interest is payable only to the PCA or to another bank account',
                        ),
                      ),
                    ),
                    Notes: v.optional(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
                            v.description('maxLength 2000 text'),
                          ),
                        ),
                        v.description(
                          'Optional additional notes to supplement the Tier Band Set details',
                        ),
                      ),
                    ),
                    TierBand: v.pipe(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.object({
                              Identification: v.optional(
                                v.pipe(
                                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                                  v.description(
                                    'Unique and unambiguous identification of a  Tier Band for a PCA.',
                                  ),
                                ),
                              ),
                              TierValueMinimum: v.pipe(
                                v.pipe(v.string(), v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)),
                                v.description(
                                  'Minimum deposit value for which the credit interest tier applies.',
                                ),
                              ),
                              TierValueMaximum: v.optional(
                                v.pipe(
                                  v.pipe(v.string(), v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)),
                                  v.description(
                                    'Maximum deposit value for which the credit interest tier applies.',
                                  ),
                                ),
                              ),
                              CalculationFrequency: v.optional(
                                v.pipe(
                                  v.picklist([
                                    'PerAcademicTerm',
                                    'Daily',
                                    'HalfYearly',
                                    'Monthly',
                                    'Other',
                                    'Quarterly',
                                    'PerStatementDate',
                                    'Weekly',
                                    'Yearly',
                                  ]),
                                  v.description(
                                    'How often is credit interest calculated for the account.',
                                  ),
                                ),
                              ),
                              ApplicationFrequency: v.pipe(
                                v.picklist([
                                  'PerAcademicTerm',
                                  'Daily',
                                  'HalfYearly',
                                  'Monthly',
                                  'Other',
                                  'Quarterly',
                                  'PerStatementDate',
                                  'Weekly',
                                  'Yearly',
                                ]),
                                v.description(
                                  "How often is interest applied to the PCA for this tier/band i.e. how often the financial institution pays accumulated interest to the customer's PCA.",
                                ),
                              ),
                              DepositInterestAppliedCoverage: v.optional(
                                v.pipe(
                                  v.picklist(['Tiered', 'Whole']),
                                  v.description('Amount on which Interest applied.'),
                                ),
                              ),
                              FixedVariableInterestRateType: v.pipe(
                                v.picklist(['Fixed', 'Variable']),
                                v.description('Type of interest rate, Fixed or Variable'),
                              ),
                              AER: v.pipe(
                                v.pipe(v.string(), v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)),
                                v.description(
                                  'The annual equivalent rate (AER) is interest that is calculated under the assumption that any interest paid is combined with the original balance and the next interest payment will be based on the slightly higher account balance. Overall, this means that interest can be compounded several times in a year depending on the number of times that interest payments are made. \nRead more: Annual Equivalent Rate (AER) http://www.investopedia.com/terms/a/aer.asp#ixzz4gfR7IO1A',
                                ),
                              ),
                              BankInterestRateType: v.optional(
                                v.pipe(
                                  v.picklist(['LinkedBaseRate', 'Gross', 'Net', 'Other']),
                                  v.description(
                                    'Interest rate types, other than AER, which financial institutions may use to describe the annual interest rate payable to the PCA.',
                                  ),
                                ),
                              ),
                              BankInterestRate: v.optional(
                                v.pipe(
                                  v.pipe(v.string(), v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)),
                                  v.description('Bank Interest for the PCA product'),
                                ),
                              ),
                              Notes: v.optional(
                                v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
                                      v.description('maxLength 2000 text'),
                                    ),
                                  ),
                                  v.description(
                                    'Optional additional notes to supplement the Tier Band details',
                                  ),
                                ),
                              ),
                              OtherBankInterestType: v.optional(
                                v.pipe(
                                  v.strictObject({
                                    Code: v.optional(
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^\w{0,4}$/),
                                          v.minCodePoints(0),
                                          v.maxCodePoints(4),
                                        ),
                                        v.description(
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                        ),
                                      ),
                                    ),
                                    Name: v.pipe(
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
                                      v.description('Long name associated with the code'),
                                    ),
                                    Description: v.pipe(
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                                      v.description(
                                        'Description to describe the purpose of the code',
                                      ),
                                    ),
                                  }),
                                  v.description(
                                    'Other interest rate types which are not available in the standard code list',
                                  ),
                                ),
                              ),
                              OtherApplicationFrequency: v.optional(
                                v.pipe(
                                  v.strictObject({
                                    Code: v.optional(
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^\w{0,4}$/),
                                          v.minCodePoints(0),
                                          v.maxCodePoints(4),
                                        ),
                                        v.description(
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                        ),
                                      ),
                                    ),
                                    Name: v.pipe(
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
                                      v.description('Long name associated with the code'),
                                    ),
                                    Description: v.pipe(
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                                      v.description(
                                        'Description to describe the purpose of the code',
                                      ),
                                    ),
                                  }),
                                  v.description(
                                    'Other application frequencies that are not available in the standard code list',
                                  ),
                                ),
                              ),
                              OtherCalculationFrequency: v.optional(
                                v.pipe(
                                  v.strictObject({
                                    Code: v.optional(
                                      v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^\w{0,4}$/),
                                          v.minCodePoints(0),
                                          v.maxCodePoints(4),
                                        ),
                                        v.description(
                                          'The four letter Mnemonic used within an XML file to identify a code',
                                        ),
                                      ),
                                    ),
                                    Name: v.pipe(
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
                                      v.description('Long name associated with the code'),
                                    ),
                                    Description: v.pipe(
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                                      v.description(
                                        'Description to describe the purpose of the code',
                                      ),
                                    ),
                                  }),
                                  v.description(
                                    'Other calculation frequency which is not available in the standard code set.',
                                  ),
                                ),
                              ),
                            }),
                            v.description('Tier Band Details'),
                          ),
                        ),
                        v.minLength(1),
                      ),
                      v.description('Tier Band Details'),
                    ),
                  }),
                  v.description(
                    'The group of tiers or bands for which credit interest can be applied.',
                  ),
                ),
              ),
              v.minLength(1),
            ),
            v.description('The group of tiers or bands for which credit interest can be applied.'),
          ),
        }),
        v.description('Details about the interest that may be payable to the PCA account holders'),
      ),
      Overdraft: v.pipe(
        v.strictObject({
          Notes: v.optional(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
                  v.description('maxLength 2000 text'),
                ),
              ),
              v.description('Associated Notes about the overdraft rates'),
            ),
          ),
          OverdraftTierBandSet: v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.object({
                    TierBandMethod: v.pipe(
                      v.picklist(['Tiered', 'Whole', 'Banded']),
                      v.description(
                        "The methodology of how overdraft is charged. It can be:\n'Whole'  Where the same charge/rate is applied to the entirety of the overdraft balance (where charges are applicable). \n'Tiered' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount tiers defined by the lending financial organisation\n'Banded' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount bands defined by a government organisation.",
                      ),
                    ),
                    OverdraftType: v.optional(
                      v.pipe(
                        v.picklist(['Committed', 'OnDemand', 'Other']),
                        v.description(
                          "An overdraft can either be 'committed' which means that the facility cannot be withdrawn without reasonable notification before it's agreed end date, or 'on demand' which means that the financial institution can demand repayment at any point in time.",
                        ),
                      ),
                    ),
                    Identification: v.optional(
                      v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                        v.description(
                          'Unique and unambiguous identification of a  Tier Band for a overdraft product.',
                        ),
                      ),
                    ),
                    AuthorisedIndicator: v.optional(
                      v.pipe(
                        v.boolean(),
                        v.description(
                          'Indicates if the Overdraft is authorised (Y) or unauthorised (N)',
                        ),
                      ),
                    ),
                    BufferAmount: v.optional(
                      v.pipe(
                        v.pipe(v.string(), v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)),
                        v.description(
                          'When a customer exceeds their credit limit, a financial institution will not charge the customer unauthorised overdraft charges if they do not exceed by more than the buffer amount. Note: Authorised overdraft charges may still apply.',
                        ),
                      ),
                    ),
                    Notes: v.optional(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
                            v.description('maxLength 2000 text'),
                          ),
                        ),
                        v.description(
                          'Optional additional notes to supplement the overdraft Tier Band Set details',
                        ),
                      ),
                    ),
                    OverdraftTierBand: v.pipe(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.object({
                              Identification: v.optional(
                                v.pipe(
                                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                                  v.description(
                                    'Unique and unambiguous identification of a  Tier Band for a overdraft.',
                                  ),
                                ),
                              ),
                              TierValueMin: v.pipe(
                                v.pipe(v.string(), v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)),
                                v.description('Minimum value of Overdraft Tier/Band'),
                              ),
                              TierValueMax: v.optional(
                                v.pipe(
                                  v.pipe(v.string(), v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)),
                                  v.description('Maximum value of Overdraft Tier/Band'),
                                ),
                              ),
                              OverdraftInterestChargingCoverage: v.optional(
                                v.pipe(
                                  v.picklist(['Tiered', 'Whole']),
                                  v.description(
                                    'Interest charged on whole amount or tiered/banded',
                                  ),
                                ),
                              ),
                              BankGuaranteedIndicator: v.optional(
                                v.pipe(
                                  v.boolean(),
                                  v.description(
                                    'Indicates that a bank provides the overdraft limit up to TierValueMIn to all customers automatically',
                                  ),
                                ),
                              ),
                              EAR: v.optional(
                                v.pipe(
                                  v.pipe(v.string(), v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)),
                                  v.description(
                                    'EAR means Effective Annual Rate and/or Equivalent Annual Rate (frequently\nused interchangeably), being the actual annual interest rate of an Overdraft.',
                                  ),
                                ),
                              ),
                              RepresentativeAPR: v.optional(
                                v.pipe(
                                  v.pipe(v.string(), v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)),
                                  v.description(
                                    'An annual percentage rate (APR) is the annual rate charged for borrowing or earned through an investment. APR is expressed as a percentage that represents the actual yearly cost of funds over the term of a loan. This includes any fees or additional costs associated with the transaction but does not take compounding into account.',
                                  ),
                                ),
                              ),
                              Notes: v.optional(
                                v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
                                      v.description('maxLength 2000 text'),
                                    ),
                                  ),
                                  v.description(
                                    'Optional additional notes to supplement the Tier/band details',
                                  ),
                                ),
                              ),
                              OverdraftFeesCharges: v.optional(
                                v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.object({
                                        OverdraftFeeChargeCap: v.optional(
                                          v.pipe(
                                            v.array(
                                              v.pipe(
                                                v.object({
                                                  FeeType: v.pipe(
                                                    v.pipe(
                                                      v.array(
                                                        v.pipe(
                                                          v.picklist([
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
                                                          ]),
                                                          v.description('Overdraft fee type'),
                                                        ),
                                                      ),
                                                      v.minLength(1),
                                                    ),
                                                    v.description(
                                                      'Fee/charge type which is being capped',
                                                    ),
                                                  ),
                                                  OverdraftControlIndicator: v.optional(
                                                    v.pipe(
                                                      v.boolean(),
                                                      v.description(
                                                        'Specifies for the overdraft control feature/benefit',
                                                      ),
                                                    ),
                                                  ),
                                                  MinMaxType: v.pipe(
                                                    v.picklist(['Minimum', 'Maximum']),
                                                    v.description(
                                                      'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                                                    ),
                                                  ),
                                                  FeeCapOccurrence: v.optional(
                                                    v.pipe(
                                                      v.pipe(
                                                        v.number(),
                                                        v.minValue(-3.4028234663852886e38),
                                                        v.maxValue(3.4028234663852886e38),
                                                      ),
                                                      v.description(
                                                        'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                                                      ),
                                                    ),
                                                  ),
                                                  FeeCapAmount: v.optional(
                                                    v.pipe(
                                                      v.pipe(
                                                        v.string(),
                                                        v.regex(
                                                          /^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/,
                                                        ),
                                                      ),
                                                      v.description(
                                                        'Cap amount charged for a fee/charge',
                                                      ),
                                                    ),
                                                  ),
                                                  CappingPeriod: v.optional(
                                                    v.pipe(
                                                      v.picklist([
                                                        'AcademicTerm',
                                                        'Day',
                                                        'Half Year',
                                                        'Month',
                                                        'Quarter',
                                                        'Week',
                                                        'Year',
                                                      ]),
                                                      v.description(
                                                        'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                                      ),
                                                    ),
                                                  ),
                                                  Notes: v.optional(
                                                    v.pipe(
                                                      v.array(
                                                        v.pipe(
                                                          v.pipe(
                                                            v.string(),
                                                            v.minCodePoints(1),
                                                            v.maxCodePoints(2000),
                                                          ),
                                                          v.description('maxLength 2000 text'),
                                                        ),
                                                      ),
                                                      v.description(
                                                        'Notes related to Overdraft fee charge cap',
                                                      ),
                                                    ),
                                                  ),
                                                  OtherFeeType: v.optional(
                                                    v.pipe(
                                                      v.array(
                                                        v.pipe(
                                                          v.object({
                                                            Code: v.optional(
                                                              v.pipe(
                                                                v.pipe(
                                                                  v.string(),
                                                                  v.regex(/^\w{0,4}$/),
                                                                  v.minCodePoints(0),
                                                                  v.maxCodePoints(4),
                                                                ),
                                                                v.description(
                                                                  'The four letter Mnemonic used within an XML file to identify a code',
                                                                ),
                                                              ),
                                                            ),
                                                            Name: v.pipe(
                                                              v.pipe(
                                                                v.string(),
                                                                v.minCodePoints(1),
                                                                v.maxCodePoints(70),
                                                              ),
                                                              v.description(
                                                                'Long name associated with the code',
                                                              ),
                                                            ),
                                                            Description: v.pipe(
                                                              v.pipe(
                                                                v.string(),
                                                                v.minCodePoints(1),
                                                                v.maxCodePoints(350),
                                                              ),
                                                              v.description(
                                                                'Description to describe the purpose of the code',
                                                              ),
                                                            ),
                                                          }),
                                                          v.description(
                                                            'Other fee type code which is not available in the standard code set',
                                                          ),
                                                        ),
                                                      ),
                                                      v.description(
                                                        'Other fee type code which is not available in the standard code set',
                                                      ),
                                                    ),
                                                  ),
                                                }),
                                                v.description(
                                                  'Details about any caps (maximum charges) that apply to a particular fee/charge',
                                                ),
                                              ),
                                            ),
                                            v.description(
                                              'Details about any caps (maximum charges) that apply to a particular fee/charge',
                                            ),
                                          ),
                                        ),
                                        OverdraftFeeChargeDetail: v.pipe(
                                          v.pipe(
                                            v.array(
                                              v.pipe(
                                                v.object({
                                                  FeeType: v.pipe(
                                                    v.picklist([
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
                                                    ]),
                                                    v.description('Overdraft fee type'),
                                                  ),
                                                  OverdraftControlIndicator: v.optional(
                                                    v.pipe(
                                                      v.boolean(),
                                                      v.description(
                                                        'Specifies for the overdraft control feature/benefit',
                                                      ),
                                                    ),
                                                  ),
                                                  IncrementalBorrowingAmount: v.optional(
                                                    v.pipe(
                                                      v.pipe(
                                                        v.string(),
                                                        v.regex(
                                                          /^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/,
                                                        ),
                                                      ),
                                                      v.description(
                                                        'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
                                                      ),
                                                    ),
                                                  ),
                                                  FeeAmount: v.optional(
                                                    v.pipe(
                                                      v.pipe(
                                                        v.string(),
                                                        v.regex(
                                                          /^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/,
                                                        ),
                                                      ),
                                                      v.description(
                                                        'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
                                                      ),
                                                    ),
                                                  ),
                                                  FeeRate: v.optional(
                                                    v.pipe(
                                                      v.pipe(
                                                        v.string(),
                                                        v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/),
                                                      ),
                                                      v.description(
                                                        'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                                      ),
                                                    ),
                                                  ),
                                                  FeeRateType: v.optional(
                                                    v.pipe(
                                                      v.picklist([
                                                        'LinkedBaseRate',
                                                        'Gross',
                                                        'Net',
                                                        'Other',
                                                      ]),
                                                      v.description(
                                                        'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                                      ),
                                                    ),
                                                  ),
                                                  ApplicationFrequency: v.pipe(
                                                    v.picklist([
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
                                                    ]),
                                                    v.description(
                                                      'Frequency at which the overdraft charge is applied to the account',
                                                    ),
                                                  ),
                                                  CalculationFrequency: v.optional(
                                                    v.pipe(
                                                      v.picklist([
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
                                                      ]),
                                                      v.description(
                                                        'How often is the overdraft fee/charge calculated for the account.',
                                                      ),
                                                    ),
                                                  ),
                                                  Notes: v.optional(
                                                    v.pipe(
                                                      v.array(
                                                        v.pipe(
                                                          v.pipe(
                                                            v.string(),
                                                            v.minCodePoints(1),
                                                            v.maxCodePoints(2000),
                                                          ),
                                                          v.description('maxLength 2000 text'),
                                                        ),
                                                      ),
                                                      v.description(
                                                        'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                                      ),
                                                    ),
                                                  ),
                                                  OtherFeeType: v.optional(
                                                    v.pipe(
                                                      v.strictObject({
                                                        Code: v.optional(
                                                          v.pipe(
                                                            v.pipe(
                                                              v.string(),
                                                              v.regex(/^\w{0,4}$/),
                                                              v.minCodePoints(0),
                                                              v.maxCodePoints(4),
                                                            ),
                                                            v.description(
                                                              'The four letter Mnemonic used within an XML file to identify a code',
                                                            ),
                                                          ),
                                                        ),
                                                        Name: v.pipe(
                                                          v.pipe(
                                                            v.string(),
                                                            v.minCodePoints(1),
                                                            v.maxCodePoints(70),
                                                          ),
                                                          v.description(
                                                            'Long name associated with the code',
                                                          ),
                                                        ),
                                                        Description: v.pipe(
                                                          v.pipe(
                                                            v.string(),
                                                            v.minCodePoints(1),
                                                            v.maxCodePoints(350),
                                                          ),
                                                          v.description(
                                                            'Description to describe the purpose of the code',
                                                          ),
                                                        ),
                                                      }),
                                                      v.description(
                                                        'Other Fee type which is not available in the standard code set',
                                                      ),
                                                    ),
                                                  ),
                                                  OtherFeeRateType: v.optional(
                                                    v.pipe(
                                                      v.strictObject({
                                                        Code: v.optional(
                                                          v.pipe(
                                                            v.pipe(
                                                              v.string(),
                                                              v.regex(/^\w{0,4}$/),
                                                              v.minCodePoints(0),
                                                              v.maxCodePoints(4),
                                                            ),
                                                            v.description(
                                                              'The four letter Mnemonic used within an XML file to identify a code',
                                                            ),
                                                          ),
                                                        ),
                                                        Name: v.pipe(
                                                          v.pipe(
                                                            v.string(),
                                                            v.minCodePoints(1),
                                                            v.maxCodePoints(70),
                                                          ),
                                                          v.description(
                                                            'Long name associated with the code',
                                                          ),
                                                        ),
                                                        Description: v.pipe(
                                                          v.pipe(
                                                            v.string(),
                                                            v.minCodePoints(1),
                                                            v.maxCodePoints(350),
                                                          ),
                                                          v.description(
                                                            'Description to describe the purpose of the code',
                                                          ),
                                                        ),
                                                      }),
                                                      v.description(
                                                        'Other fee rate type code which is not available in the standard code set',
                                                      ),
                                                    ),
                                                  ),
                                                  OtherApplicationFrequency: v.optional(
                                                    v.pipe(
                                                      v.strictObject({
                                                        Code: v.optional(
                                                          v.pipe(
                                                            v.pipe(
                                                              v.string(),
                                                              v.regex(/^\w{0,4}$/),
                                                              v.minCodePoints(0),
                                                              v.maxCodePoints(4),
                                                            ),
                                                            v.description(
                                                              'The four letter Mnemonic used within an XML file to identify a code',
                                                            ),
                                                          ),
                                                        ),
                                                        Name: v.pipe(
                                                          v.pipe(
                                                            v.string(),
                                                            v.minCodePoints(1),
                                                            v.maxCodePoints(70),
                                                          ),
                                                          v.description(
                                                            'Long name associated with the code',
                                                          ),
                                                        ),
                                                        Description: v.pipe(
                                                          v.pipe(
                                                            v.string(),
                                                            v.minCodePoints(1),
                                                            v.maxCodePoints(350),
                                                          ),
                                                          v.description(
                                                            'Description to describe the purpose of the code',
                                                          ),
                                                        ),
                                                      }),
                                                      v.description(
                                                        'Other application frequencies that are not available in the standard code list',
                                                      ),
                                                    ),
                                                  ),
                                                  OtherCalculationFrequency: v.optional(
                                                    v.pipe(
                                                      v.strictObject({
                                                        Code: v.optional(
                                                          v.pipe(
                                                            v.pipe(
                                                              v.string(),
                                                              v.regex(/^\w{0,4}$/),
                                                              v.minCodePoints(0),
                                                              v.maxCodePoints(4),
                                                            ),
                                                            v.description(
                                                              'The four letter Mnemonic used within an XML file to identify a code',
                                                            ),
                                                          ),
                                                        ),
                                                        Name: v.pipe(
                                                          v.pipe(
                                                            v.string(),
                                                            v.minCodePoints(1),
                                                            v.maxCodePoints(70),
                                                          ),
                                                          v.description(
                                                            'Long name associated with the code',
                                                          ),
                                                        ),
                                                        Description: v.pipe(
                                                          v.pipe(
                                                            v.string(),
                                                            v.minCodePoints(1),
                                                            v.maxCodePoints(350),
                                                          ),
                                                          v.description(
                                                            'Description to describe the purpose of the code',
                                                          ),
                                                        ),
                                                      }),
                                                      v.description(
                                                        'Other calculation frequency which is not available in the standard code set.',
                                                      ),
                                                    ),
                                                  ),
                                                  OverdraftFeeChargeCap: v.optional(
                                                    v.pipe(
                                                      v.strictObject({
                                                        FeeType: v.pipe(
                                                          v.pipe(
                                                            v.array(
                                                              v.pipe(
                                                                v.picklist([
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
                                                                ]),
                                                                v.description('Overdraft fee type'),
                                                              ),
                                                            ),
                                                            v.minLength(1),
                                                          ),
                                                          v.description(
                                                            'Fee/charge type which is being capped',
                                                          ),
                                                        ),
                                                        OverdraftControlIndicator: v.optional(
                                                          v.pipe(
                                                            v.boolean(),
                                                            v.description(
                                                              'Specifies for the overdraft control feature/benefit',
                                                            ),
                                                          ),
                                                        ),
                                                        MinMaxType: v.pipe(
                                                          v.picklist(['Minimum', 'Maximum']),
                                                          v.description(
                                                            'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                                                          ),
                                                        ),
                                                        FeeCapOccurrence: v.optional(
                                                          v.pipe(
                                                            v.pipe(
                                                              v.number(),
                                                              v.minValue(-3.4028234663852886e38),
                                                              v.maxValue(3.4028234663852886e38),
                                                            ),
                                                            v.description(
                                                              'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                                                            ),
                                                          ),
                                                        ),
                                                        FeeCapAmount: v.optional(
                                                          v.pipe(
                                                            v.pipe(
                                                              v.string(),
                                                              v.regex(
                                                                /^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/,
                                                              ),
                                                            ),
                                                            v.description(
                                                              'Cap amount charged for a fee/charge',
                                                            ),
                                                          ),
                                                        ),
                                                        CappingPeriod: v.optional(
                                                          v.pipe(
                                                            v.picklist([
                                                              'AcademicTerm',
                                                              'Day',
                                                              'Half Year',
                                                              'Month',
                                                              'Quarter',
                                                              'Week',
                                                              'Year',
                                                            ]),
                                                            v.description(
                                                              'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                                            ),
                                                          ),
                                                        ),
                                                        Notes: v.optional(
                                                          v.pipe(
                                                            v.array(
                                                              v.pipe(
                                                                v.pipe(
                                                                  v.string(),
                                                                  v.minCodePoints(1),
                                                                  v.maxCodePoints(2000),
                                                                ),
                                                                v.description(
                                                                  'maxLength 2000 text',
                                                                ),
                                                              ),
                                                            ),
                                                            v.description(
                                                              'Notes related to Overdraft fee charge cap',
                                                            ),
                                                          ),
                                                        ),
                                                        OtherFeeType: v.optional(
                                                          v.pipe(
                                                            v.array(
                                                              v.pipe(
                                                                v.object({
                                                                  Code: v.optional(
                                                                    v.pipe(
                                                                      v.pipe(
                                                                        v.string(),
                                                                        v.regex(/^\w{0,4}$/),
                                                                        v.minCodePoints(0),
                                                                        v.maxCodePoints(4),
                                                                      ),
                                                                      v.description(
                                                                        'The four letter Mnemonic used within an XML file to identify a code',
                                                                      ),
                                                                    ),
                                                                  ),
                                                                  Name: v.pipe(
                                                                    v.pipe(
                                                                      v.string(),
                                                                      v.minCodePoints(1),
                                                                      v.maxCodePoints(70),
                                                                    ),
                                                                    v.description(
                                                                      'Long name associated with the code',
                                                                    ),
                                                                  ),
                                                                  Description: v.pipe(
                                                                    v.pipe(
                                                                      v.string(),
                                                                      v.minCodePoints(1),
                                                                      v.maxCodePoints(350),
                                                                    ),
                                                                    v.description(
                                                                      'Description to describe the purpose of the code',
                                                                    ),
                                                                  ),
                                                                }),
                                                                v.description(
                                                                  'Other fee type code which is not available in the standard code set',
                                                                ),
                                                              ),
                                                            ),
                                                            v.description(
                                                              'Other fee type code which is not available in the standard code set',
                                                            ),
                                                          ),
                                                        ),
                                                      }),
                                                      v.description(
                                                        'Details about any caps (maximum charges) that apply to a particular fee/charge',
                                                      ),
                                                    ),
                                                  ),
                                                }),
                                                v.description('Details about the fees/charges'),
                                              ),
                                            ),
                                            v.minLength(1),
                                          ),
                                          v.description('Details about the fees/charges'),
                                        ),
                                      }),
                                      v.description('Overdraft fees and charges'),
                                    ),
                                  ),
                                  v.description('Overdraft fees and charges'),
                                ),
                              ),
                            }),
                            v.description('Provides overdraft details for a specific tier or band'),
                          ),
                        ),
                        v.minLength(1),
                      ),
                      v.description('Provides overdraft details for a specific tier or band'),
                    ),
                    OverdraftFeesCharges: v.optional(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.object({
                              OverdraftFeeChargeCap: v.optional(
                                v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.object({
                                        FeeType: v.pipe(
                                          v.pipe(
                                            v.array(
                                              v.pipe(
                                                v.picklist([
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
                                                ]),
                                                v.description('Overdraft fee type'),
                                              ),
                                            ),
                                            v.minLength(1),
                                          ),
                                          v.description('Fee/charge type which is being capped'),
                                        ),
                                        OverdraftControlIndicator: v.optional(
                                          v.pipe(
                                            v.boolean(),
                                            v.description(
                                              'Specifies for the overdraft control feature/benefit',
                                            ),
                                          ),
                                        ),
                                        MinMaxType: v.pipe(
                                          v.picklist(['Minimum', 'Maximum']),
                                          v.description(
                                            'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                                          ),
                                        ),
                                        FeeCapOccurrence: v.optional(
                                          v.pipe(
                                            v.pipe(
                                              v.number(),
                                              v.minValue(-3.4028234663852886e38),
                                              v.maxValue(3.4028234663852886e38),
                                            ),
                                            v.description(
                                              'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                                            ),
                                          ),
                                        ),
                                        FeeCapAmount: v.optional(
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                                            ),
                                            v.description('Cap amount charged for a fee/charge'),
                                          ),
                                        ),
                                        CappingPeriod: v.optional(
                                          v.pipe(
                                            v.picklist([
                                              'AcademicTerm',
                                              'Day',
                                              'Half Year',
                                              'Month',
                                              'Quarter',
                                              'Week',
                                              'Year',
                                            ]),
                                            v.description(
                                              'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                            ),
                                          ),
                                        ),
                                        Notes: v.optional(
                                          v.pipe(
                                            v.array(
                                              v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.minCodePoints(1),
                                                  v.maxCodePoints(2000),
                                                ),
                                                v.description('maxLength 2000 text'),
                                              ),
                                            ),
                                            v.description(
                                              'Notes related to Overdraft fee charge cap',
                                            ),
                                          ),
                                        ),
                                        OtherFeeType: v.optional(
                                          v.pipe(
                                            v.array(
                                              v.pipe(
                                                v.object({
                                                  Code: v.optional(
                                                    v.pipe(
                                                      v.pipe(
                                                        v.string(),
                                                        v.regex(/^\w{0,4}$/),
                                                        v.minCodePoints(0),
                                                        v.maxCodePoints(4),
                                                      ),
                                                      v.description(
                                                        'The four letter Mnemonic used within an XML file to identify a code',
                                                      ),
                                                    ),
                                                  ),
                                                  Name: v.pipe(
                                                    v.pipe(
                                                      v.string(),
                                                      v.minCodePoints(1),
                                                      v.maxCodePoints(70),
                                                    ),
                                                    v.description(
                                                      'Long name associated with the code',
                                                    ),
                                                  ),
                                                  Description: v.pipe(
                                                    v.pipe(
                                                      v.string(),
                                                      v.minCodePoints(1),
                                                      v.maxCodePoints(350),
                                                    ),
                                                    v.description(
                                                      'Description to describe the purpose of the code',
                                                    ),
                                                  ),
                                                }),
                                                v.description(
                                                  'Other fee type code which is not available in the standard code set',
                                                ),
                                              ),
                                            ),
                                            v.description(
                                              'Other fee type code which is not available in the standard code set',
                                            ),
                                          ),
                                        ),
                                      }),
                                      v.description(
                                        'Details about any caps (maximum charges) that apply to a particular fee/charge',
                                      ),
                                    ),
                                  ),
                                  v.description(
                                    'Details about any caps (maximum charges) that apply to a particular fee/charge',
                                  ),
                                ),
                              ),
                              OverdraftFeeChargeDetail: v.pipe(
                                v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.object({
                                        FeeType: v.pipe(
                                          v.picklist([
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
                                          ]),
                                          v.description('Overdraft fee type'),
                                        ),
                                        OverdraftControlIndicator: v.optional(
                                          v.pipe(
                                            v.boolean(),
                                            v.description(
                                              'Specifies for the overdraft control feature/benefit',
                                            ),
                                          ),
                                        ),
                                        IncrementalBorrowingAmount: v.optional(
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                                            ),
                                            v.description(
                                              'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
                                            ),
                                          ),
                                        ),
                                        FeeAmount: v.optional(
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                                            ),
                                            v.description(
                                              'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
                                            ),
                                          ),
                                        ),
                                        FeeRate: v.optional(
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/),
                                            ),
                                            v.description(
                                              'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                            ),
                                          ),
                                        ),
                                        FeeRateType: v.optional(
                                          v.pipe(
                                            v.picklist(['LinkedBaseRate', 'Gross', 'Net', 'Other']),
                                            v.description(
                                              'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
                                            ),
                                          ),
                                        ),
                                        ApplicationFrequency: v.pipe(
                                          v.picklist([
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
                                          ]),
                                          v.description(
                                            'Frequency at which the overdraft charge is applied to the account',
                                          ),
                                        ),
                                        CalculationFrequency: v.optional(
                                          v.pipe(
                                            v.picklist([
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
                                            ]),
                                            v.description(
                                              'How often is the overdraft fee/charge calculated for the account.',
                                            ),
                                          ),
                                        ),
                                        Notes: v.optional(
                                          v.pipe(
                                            v.array(
                                              v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.minCodePoints(1),
                                                  v.maxCodePoints(2000),
                                                ),
                                                v.description('maxLength 2000 text'),
                                              ),
                                            ),
                                            v.description(
                                              'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                            ),
                                          ),
                                        ),
                                        OtherFeeType: v.optional(
                                          v.pipe(
                                            v.strictObject({
                                              Code: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^\w{0,4}$/),
                                                    v.minCodePoints(0),
                                                    v.maxCodePoints(4),
                                                  ),
                                                  v.description(
                                                    'The four letter Mnemonic used within an XML file to identify a code',
                                                  ),
                                                ),
                                              ),
                                              Name: v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.minCodePoints(1),
                                                  v.maxCodePoints(70),
                                                ),
                                                v.description('Long name associated with the code'),
                                              ),
                                              Description: v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.minCodePoints(1),
                                                  v.maxCodePoints(350),
                                                ),
                                                v.description(
                                                  'Description to describe the purpose of the code',
                                                ),
                                              ),
                                            }),
                                            v.description(
                                              'Other Fee type which is not available in the standard code set',
                                            ),
                                          ),
                                        ),
                                        OtherFeeRateType: v.optional(
                                          v.pipe(
                                            v.strictObject({
                                              Code: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^\w{0,4}$/),
                                                    v.minCodePoints(0),
                                                    v.maxCodePoints(4),
                                                  ),
                                                  v.description(
                                                    'The four letter Mnemonic used within an XML file to identify a code',
                                                  ),
                                                ),
                                              ),
                                              Name: v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.minCodePoints(1),
                                                  v.maxCodePoints(70),
                                                ),
                                                v.description('Long name associated with the code'),
                                              ),
                                              Description: v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.minCodePoints(1),
                                                  v.maxCodePoints(350),
                                                ),
                                                v.description(
                                                  'Description to describe the purpose of the code',
                                                ),
                                              ),
                                            }),
                                            v.description(
                                              'Other fee rate type code which is not available in the standard code set',
                                            ),
                                          ),
                                        ),
                                        OtherApplicationFrequency: v.optional(
                                          v.pipe(
                                            v.strictObject({
                                              Code: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^\w{0,4}$/),
                                                    v.minCodePoints(0),
                                                    v.maxCodePoints(4),
                                                  ),
                                                  v.description(
                                                    'The four letter Mnemonic used within an XML file to identify a code',
                                                  ),
                                                ),
                                              ),
                                              Name: v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.minCodePoints(1),
                                                  v.maxCodePoints(70),
                                                ),
                                                v.description('Long name associated with the code'),
                                              ),
                                              Description: v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.minCodePoints(1),
                                                  v.maxCodePoints(350),
                                                ),
                                                v.description(
                                                  'Description to describe the purpose of the code',
                                                ),
                                              ),
                                            }),
                                            v.description(
                                              'Other application frequencies that are not available in the standard code list',
                                            ),
                                          ),
                                        ),
                                        OtherCalculationFrequency: v.optional(
                                          v.pipe(
                                            v.strictObject({
                                              Code: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^\w{0,4}$/),
                                                    v.minCodePoints(0),
                                                    v.maxCodePoints(4),
                                                  ),
                                                  v.description(
                                                    'The four letter Mnemonic used within an XML file to identify a code',
                                                  ),
                                                ),
                                              ),
                                              Name: v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.minCodePoints(1),
                                                  v.maxCodePoints(70),
                                                ),
                                                v.description('Long name associated with the code'),
                                              ),
                                              Description: v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.minCodePoints(1),
                                                  v.maxCodePoints(350),
                                                ),
                                                v.description(
                                                  'Description to describe the purpose of the code',
                                                ),
                                              ),
                                            }),
                                            v.description(
                                              'Other calculation frequency which is not available in the standard code set.',
                                            ),
                                          ),
                                        ),
                                        OverdraftFeeChargeCap: v.optional(
                                          v.pipe(
                                            v.strictObject({
                                              FeeType: v.pipe(
                                                v.pipe(
                                                  v.array(
                                                    v.pipe(
                                                      v.picklist([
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
                                                      ]),
                                                      v.description('Overdraft fee type'),
                                                    ),
                                                  ),
                                                  v.minLength(1),
                                                ),
                                                v.description(
                                                  'Fee/charge type which is being capped',
                                                ),
                                              ),
                                              OverdraftControlIndicator: v.optional(
                                                v.pipe(
                                                  v.boolean(),
                                                  v.description(
                                                    'Specifies for the overdraft control feature/benefit',
                                                  ),
                                                ),
                                              ),
                                              MinMaxType: v.pipe(
                                                v.picklist(['Minimum', 'Maximum']),
                                                v.description(
                                                  'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                                                ),
                                              ),
                                              FeeCapOccurrence: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.number(),
                                                    v.minValue(-3.4028234663852886e38),
                                                    v.maxValue(3.4028234663852886e38),
                                                  ),
                                                  v.description(
                                                    'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                                                  ),
                                                ),
                                              ),
                                              FeeCapAmount: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                                                  ),
                                                  v.description(
                                                    'Cap amount charged for a fee/charge',
                                                  ),
                                                ),
                                              ),
                                              CappingPeriod: v.optional(
                                                v.pipe(
                                                  v.picklist([
                                                    'AcademicTerm',
                                                    'Day',
                                                    'Half Year',
                                                    'Month',
                                                    'Quarter',
                                                    'Week',
                                                    'Year',
                                                  ]),
                                                  v.description(
                                                    'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                                  ),
                                                ),
                                              ),
                                              Notes: v.optional(
                                                v.pipe(
                                                  v.array(
                                                    v.pipe(
                                                      v.pipe(
                                                        v.string(),
                                                        v.minCodePoints(1),
                                                        v.maxCodePoints(2000),
                                                      ),
                                                      v.description('maxLength 2000 text'),
                                                    ),
                                                  ),
                                                  v.description(
                                                    'Notes related to Overdraft fee charge cap',
                                                  ),
                                                ),
                                              ),
                                              OtherFeeType: v.optional(
                                                v.pipe(
                                                  v.array(
                                                    v.pipe(
                                                      v.object({
                                                        Code: v.optional(
                                                          v.pipe(
                                                            v.pipe(
                                                              v.string(),
                                                              v.regex(/^\w{0,4}$/),
                                                              v.minCodePoints(0),
                                                              v.maxCodePoints(4),
                                                            ),
                                                            v.description(
                                                              'The four letter Mnemonic used within an XML file to identify a code',
                                                            ),
                                                          ),
                                                        ),
                                                        Name: v.pipe(
                                                          v.pipe(
                                                            v.string(),
                                                            v.minCodePoints(1),
                                                            v.maxCodePoints(70),
                                                          ),
                                                          v.description(
                                                            'Long name associated with the code',
                                                          ),
                                                        ),
                                                        Description: v.pipe(
                                                          v.pipe(
                                                            v.string(),
                                                            v.minCodePoints(1),
                                                            v.maxCodePoints(350),
                                                          ),
                                                          v.description(
                                                            'Description to describe the purpose of the code',
                                                          ),
                                                        ),
                                                      }),
                                                      v.description(
                                                        'Other fee type code which is not available in the standard code set',
                                                      ),
                                                    ),
                                                  ),
                                                  v.description(
                                                    'Other fee type code which is not available in the standard code set',
                                                  ),
                                                ),
                                              ),
                                            }),
                                            v.description(
                                              'Details about any caps (maximum charges) that apply to a particular fee/charge',
                                            ),
                                          ),
                                        ),
                                      }),
                                      v.description('Details about the fees/charges'),
                                    ),
                                  ),
                                  v.minLength(1),
                                ),
                                v.description('Details about the fees/charges'),
                              ),
                            }),
                            v.description('Overdraft fees and charges details'),
                          ),
                        ),
                        v.description('Overdraft fees and charges details'),
                      ),
                    ),
                  }),
                  v.description('Tier band set details'),
                ),
              ),
              v.minLength(1),
            ),
            v.description('Tier band set details'),
          ),
        }),
        v.description('Details about Overdraft rates, fees & charges'),
      ),
      OtherFeesCharges: v.pipe(
        v.strictObject({
          FeeChargeDetail: v.pipe(
            v.pipe(
              v.array(
                v.pipe(
                  v.object({
                    FeeCategory: v.pipe(
                      v.picklist(['Other', 'Servicing']),
                      v.description('Categorisation of fees and charges into standard categories.'),
                    ),
                    FeeType: v.pipe(
                      v.picklist([
                        'ServiceCAccountFee',
                        'ServiceCAccountFeeMonthly',
                        'ServiceCOther',
                        'Other',
                      ]),
                      v.description('Fee/Charge Type'),
                    ),
                    FeeAmount: v.optional(
                      v.pipe(
                        v.pipe(v.string(), v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)),
                        v.description(
                          'Fee Amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                        ),
                      ),
                    ),
                    FeeRate: v.optional(
                      v.pipe(
                        v.pipe(v.string(), v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)),
                        v.description(
                          'Rate charged for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
                        ),
                      ),
                    ),
                    FeeRateType: v.optional(
                      v.pipe(
                        v.picklist(['LinkedBaseRate', 'Gross', 'Net', 'Other']),
                        v.description(
                          'Rate type for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
                        ),
                      ),
                    ),
                    ApplicationFrequency: v.pipe(
                      v.picklist([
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
                      ]),
                      v.description('How frequently the fee/charge is applied to the account'),
                    ),
                    CalculationFrequency: v.optional(
                      v.pipe(
                        v.picklist([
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
                        ]),
                        v.description('How frequently the fee/charge is calculated'),
                      ),
                    ),
                    Notes: v.optional(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
                            v.description('maxLength 2000 text'),
                          ),
                        ),
                        v.description(
                          'Optional additional notes to supplement the fee/charge details.',
                        ),
                      ),
                    ),
                    OtherFeeCategoryType: v.optional(
                      v.strictObject({
                        Code: v.optional(
                          v.pipe(
                            v.pipe(
                              v.string(),
                              v.regex(/^\w{0,4}$/),
                              v.minCodePoints(0),
                              v.maxCodePoints(4),
                            ),
                            v.description(
                              'The four letter Mnemonic used within an XML file to identify a code',
                            ),
                          ),
                        ),
                        Name: v.pipe(
                          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
                          v.description('Long name associated with the code'),
                        ),
                        Description: v.pipe(
                          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                          v.description('Description to describe the purpose of the code'),
                        ),
                      }),
                    ),
                    OtherFeeType: v.optional(
                      v.pipe(
                        v.strictObject({
                          Code: v.optional(
                            v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(/^\w{0,4}$/),
                                v.minCodePoints(0),
                                v.maxCodePoints(4),
                              ),
                              v.description(
                                'The four letter Mnemonic used within an XML file to identify a code',
                              ),
                            ),
                          ),
                          FeeCategory: v.pipe(
                            v.picklist(['Other', 'Servicing']),
                            v.description(
                              'Categorisation of fees and charges into standard categories.',
                            ),
                          ),
                          Name: v.pipe(
                            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
                            v.description('Long name associated with the code'),
                          ),
                          Description: v.pipe(
                            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                            v.description('Description to describe the purpose of the code'),
                          ),
                        }),
                        v.description(
                          'Other Fee/charge type which is not available in the standard code set',
                        ),
                      ),
                    ),
                    OtherFeeRateType: v.optional(
                      v.pipe(
                        v.strictObject({
                          Code: v.optional(
                            v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(/^\w{0,4}$/),
                                v.minCodePoints(0),
                                v.maxCodePoints(4),
                              ),
                              v.description(
                                'The four letter Mnemonic used within an XML file to identify a code',
                              ),
                            ),
                          ),
                          Name: v.pipe(
                            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
                            v.description('Long name associated with the code'),
                          ),
                          Description: v.pipe(
                            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                            v.description('Description to describe the purpose of the code'),
                          ),
                        }),
                        v.description(
                          'Other fee rate type which is not available in the standard code set',
                        ),
                      ),
                    ),
                    OtherApplicationFrequency: v.optional(
                      v.pipe(
                        v.strictObject({
                          Code: v.optional(
                            v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(/^\w{0,4}$/),
                                v.minCodePoints(0),
                                v.maxCodePoints(4),
                              ),
                              v.description(
                                'The four letter Mnemonic used within an XML file to identify a code',
                              ),
                            ),
                          ),
                          Name: v.pipe(
                            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
                            v.description('Long name associated with the code'),
                          ),
                          Description: v.pipe(
                            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                            v.description('Description to describe the purpose of the code'),
                          ),
                        }),
                        v.description(
                          'Other application frequencies not covered in the standard code list',
                        ),
                      ),
                    ),
                    OtherCalculationFrequency: v.optional(
                      v.pipe(
                        v.strictObject({
                          Code: v.optional(
                            v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(/^\w{0,4}$/),
                                v.minCodePoints(0),
                                v.maxCodePoints(4),
                              ),
                              v.description(
                                'The four letter Mnemonic used within an XML file to identify a code',
                              ),
                            ),
                          ),
                          Name: v.pipe(
                            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
                            v.description('Long name associated with the code'),
                          ),
                          Description: v.pipe(
                            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                            v.description('Description to describe the purpose of the code'),
                          ),
                        }),
                        v.description(
                          'Other calculation frequency which is not available in standard code set.',
                        ),
                      ),
                    ),
                    FeeChargeCap: v.optional(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.object({
                              FeeType: v.pipe(
                                v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.picklist([
                                        'ServiceCAccountFee',
                                        'ServiceCAccountFeeMonthly',
                                        'ServiceCOther',
                                        'Other',
                                      ]),
                                      v.description('Fee/charge type which is being capped'),
                                    ),
                                  ),
                                  v.minLength(1),
                                ),
                                v.description('Fee/charge type which is being capped'),
                              ),
                              MinMaxType: v.pipe(
                                v.picklist(['Minimum', 'Maximum']),
                                v.description(
                                  'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                                ),
                              ),
                              FeeCapOccurrence: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.number(),
                                    v.minValue(-3.4028234663852886e38),
                                    v.maxValue(3.4028234663852886e38),
                                  ),
                                  v.description(
                                    'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                                  ),
                                ),
                              ),
                              FeeCapAmount: v.optional(
                                v.pipe(
                                  v.pipe(v.string(), v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)),
                                  v.description(
                                    'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                                  ),
                                ),
                              ),
                              CappingPeriod: v.optional(
                                v.pipe(
                                  v.picklist([
                                    'AcademicTerm',
                                    'Day',
                                    'Half Year',
                                    'Month',
                                    'Quarter',
                                    'Week',
                                    'Year',
                                  ]),
                                  v.description(
                                    'Period e.g. day, week, month etc. for which the fee/charge is capped',
                                  ),
                                ),
                              ),
                              Notes: v.optional(
                                v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
                                      v.description('maxLength 2000 text'),
                                    ),
                                  ),
                                  v.description(
                                    'Free text for adding  extra details for fee charge cap',
                                  ),
                                ),
                              ),
                              OtherFeeType: v.optional(
                                v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.object({
                                        Code: v.optional(
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.regex(/^\w{0,4}$/),
                                              v.minCodePoints(0),
                                              v.maxCodePoints(4),
                                            ),
                                            v.description(
                                              'The four letter Mnemonic used within an XML file to identify a code',
                                            ),
                                          ),
                                        ),
                                        Name: v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.minCodePoints(1),
                                            v.maxCodePoints(70),
                                          ),
                                          v.description('Long name associated with the code'),
                                        ),
                                        Description: v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.minCodePoints(1),
                                            v.maxCodePoints(350),
                                          ),
                                          v.description(
                                            'Description to describe the purpose of the code',
                                          ),
                                        ),
                                      }),
                                      v.description(
                                        'Other fee type code which is not available in the standard code set',
                                      ),
                                    ),
                                  ),
                                  v.description(
                                    'Other fee type code which is not available in the standard code set',
                                  ),
                                ),
                              ),
                            }),
                            v.description(
                              'Details about any caps (maximum charges) that apply to a particular fee/charge',
                            ),
                          ),
                        ),
                        v.description(
                          'Details about any caps (maximum charges) that apply to a particular fee/charge',
                        ),
                      ),
                    ),
                    FeeApplicableRange: v.optional(
                      v.pipe(
                        v.partial(
                          v.strictObject({
                            MinimumAmount: v.pipe(
                              v.pipe(v.string(), v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)),
                              v.description(
                                'Minimum Amount on which fee/charge is applicable (where it is expressed as an amount)',
                              ),
                            ),
                            MaximumAmount: v.pipe(
                              v.pipe(v.string(), v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)),
                              v.description(
                                'Maximum Amount on which fee is applicable (where it is expressed as an amount)',
                              ),
                            ),
                            MinimumRate: v.pipe(
                              v.pipe(v.string(), v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)),
                              v.description(
                                'Minimum rate on which fee/charge is applicable(where it is expressed as a rate)',
                              ),
                            ),
                            MaximumRate: v.pipe(
                              v.pipe(v.string(), v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)),
                              v.description(
                                'Maximum rate on which fee/charge is applicable(where it is expressed as a rate)',
                              ),
                            ),
                          }),
                        ),
                        v.description('Range or amounts or rates for which the fee/charge applies'),
                      ),
                    ),
                  }),
                  v.description('Other fees/charges details'),
                ),
              ),
              v.minLength(1),
            ),
            v.description('Other fees/charges details'),
          ),
          FeeChargeCap: v.optional(
            v.pipe(
              v.array(
                v.pipe(
                  v.object({
                    FeeType: v.pipe(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.picklist([
                              'ServiceCAccountFee',
                              'ServiceCAccountFeeMonthly',
                              'ServiceCOther',
                              'Other',
                            ]),
                            v.description('Fee/charge type which is being capped'),
                          ),
                        ),
                        v.minLength(1),
                      ),
                      v.description('Fee/charge type which is being capped'),
                    ),
                    MinMaxType: v.pipe(
                      v.picklist(['Minimum', 'Maximum']),
                      v.description(
                        'Indicates that this is the minimum/ maximum fee/charge that can be applied by the financial institution',
                      ),
                    ),
                    FeeCapOccurrence: v.optional(
                      v.pipe(
                        v.pipe(
                          v.number(),
                          v.minValue(-3.4028234663852886e38),
                          v.maxValue(3.4028234663852886e38),
                        ),
                        v.description(
                          'fee/charges are captured dependent on the number of occurrences rather than capped at a particular amount',
                        ),
                      ),
                    ),
                    FeeCapAmount: v.optional(
                      v.pipe(
                        v.pipe(v.string(), v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)),
                        v.description(
                          'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
                        ),
                      ),
                    ),
                    CappingPeriod: v.optional(
                      v.pipe(
                        v.picklist([
                          'AcademicTerm',
                          'Day',
                          'Half Year',
                          'Month',
                          'Quarter',
                          'Week',
                          'Year',
                        ]),
                        v.description(
                          'Period e.g. day, week, month etc. for which the fee/charge is capped',
                        ),
                      ),
                    ),
                    Notes: v.optional(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
                            v.description('maxLength 2000 text'),
                          ),
                        ),
                        v.description('Free text for adding  extra details for fee charge cap'),
                      ),
                    ),
                    OtherFeeType: v.optional(
                      v.pipe(
                        v.array(
                          v.pipe(
                            v.object({
                              Code: v.optional(
                                v.pipe(
                                  v.pipe(
                                    v.string(),
                                    v.regex(/^\w{0,4}$/),
                                    v.minCodePoints(0),
                                    v.maxCodePoints(4),
                                  ),
                                  v.description(
                                    'The four letter Mnemonic used within an XML file to identify a code',
                                  ),
                                ),
                              ),
                              Name: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
                                v.description('Long name associated with the code'),
                              ),
                              Description: v.pipe(
                                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                                v.description('Description to describe the purpose of the code'),
                              ),
                            }),
                            v.description(
                              'Other fee type code which is not available in the standard code set',
                            ),
                          ),
                        ),
                        v.description(
                          'Other fee type code which is not available in the standard code set',
                        ),
                      ),
                    ),
                  }),
                  v.description(
                    'Details about any caps (maximum charges) that apply to a particular fee/charge',
                  ),
                ),
              ),
              v.description(
                'Details about any caps (maximum charges) that apply to a particular fee/charge',
              ),
            ),
          ),
        }),
        v.description(
          'Contains details of fees and charges which are not associated with either borrowing or features/benefits',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'OBPCAData1' }),
)

export type OBPCAData1 = v.InferOutput<typeof OBPCAData1Schema>

export const PartyIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
    v.description(
      'A unique and immutable identifier used to identify the customer resource. This identifier has no meaning to the account owner.',
    ),
    v.metadata({ examples: ['PXSIF023'] }),
  ),
  v.metadata({ ref: 'PartyId' }),
)

export type PartyId = v.InferOutput<typeof PartyIdSchema>

export const PartyNumberSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
    v.description('Number assigned by an agent to identify its customer.'),
    v.metadata({ examples: ['20202002'] }),
  ),
  v.metadata({ ref: 'PartyNumber' }),
)

export type PartyNumber = v.InferOutput<typeof PartyNumberSchema>

export const PhoneNumber0Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/\+[0-9]{1,3}-[0-9()+\-]{1,30}/)),
    v.description(
      'Collection of information that identifies a phone number, as defined by telecom services.',
    ),
    v.metadata({ examples: ['+44-2079460000'] }),
  ),
  v.metadata({ ref: 'PhoneNumber_0' }),
)

export type PhoneNumber0 = v.InferOutput<typeof PhoneNumber0Schema>

export const PhoneNumber1Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/\+[0-9]{1,3}-[0-9()+\-]{1,30}/)),
    v.description(
      'Collection of information that identifies a mobile phone number, as defined by telecom services.',
    ),
    v.metadata({ examples: ['+44-7700900000'] }),
  ),
  v.metadata({ ref: 'PhoneNumber_1' }),
)

export type PhoneNumber1 = v.InferOutput<typeof PhoneNumber1Schema>

export const OBPartyRelationships1Schema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        Account: v.pipe(
          v.object({
            Related: v.pipe(
              v.pipe(v.string(), v.url()),
              v.description('Absolute URI to the related resource.'),
              v.metadata({
                examples: ['https://api.alphabank.com/open-banking/v4.0/aisp/accounts/89019'],
              }),
            ),
            Id: v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
              v.description(
                'Unique identification as assigned by the ASPSP to uniquely identify the related resource.',
              ),
              v.metadata({ examples: ['89019'] }),
            ),
          }),
          v.description('Relationship to the Account resource.'),
        ),
      }),
    ),
    v.description("The Party's relationships with other resources."),
  ),
  v.metadata({ ref: 'OBPartyRelationships1' }),
)

export type OBPartyRelationships1 = v.InferOutput<typeof OBPartyRelationships1Schema>

export const OBParty2Schema = v.pipe(
  v.strictObject({
    PartyId: PartyIdSchema,
    PartyNumber: v.optional(PartyNumberSchema),
    PartyType: v.optional(OBInternalPartyType1CodeSchema),
    Name: v.optional(Name3Schema),
    FullLegalName: v.optional(FullLegalNameSchema),
    LegalStructure: v.optional(OBInternalLegalStructureType1CodeSchema),
    LEI: v.optional(LEISchema),
    BeneficialOwnership: v.optional(
      v.pipe(
        v.boolean(),
        v.description("A flag to indicate a party's beneficial ownership of the related account"),
      ),
    ),
    AccountRole: v.optional(OBInternalAccountRole1CodeSchema),
    EmailAddress: v.optional(EmailAddressSchema),
    Phone: v.optional(PhoneNumber0Schema),
    Mobile: v.optional(PhoneNumber1Schema),
    Relationships: v.optional(OBPartyRelationships1Schema),
    Address: v.optional(v.array(OBPostalAddress7Schema)),
  }),
  v.metadata({ ref: 'OBParty2' }),
)

export type OBParty2 = v.InferOutput<typeof OBParty2Schema>

export const OBRate10Schema = v.pipe(
  v.pipe(
    v.number(),
    v.description(
      'Rate charged for Statement Fee (where it is charged in terms of a rate rather than an amount)',
    ),
    v.metadata({ examples: [0.05] }),
  ),
  v.metadata({ ref: 'OBRate1_0' }),
)

export type OBRate10 = v.InferOutput<typeof OBRate10Schema>

export const OBRate11Schema = v.pipe(
  v.pipe(
    v.number(),
    v.description(
      'Rate for Statement Interest (where it is applicable in terms of a rate rather than an amount)',
    ),
    v.metadata({ examples: [0.05] }),
  ),
  v.metadata({ ref: 'OBRate1_1' }),
)

export type OBRate11 = v.InferOutput<typeof OBRate11Schema>

export const OBReadAccount6Schema = v.pipe(
  v.strictObject({
    Data: v.partial(v.object({ Account: v.array(OBAccount6Schema) })),
    Links: v.optional(LinksSchema),
    Meta: v.optional(MetaSchema),
  }),
  v.metadata({ ref: 'OBReadAccount6' }),
)

export type OBReadAccount6 = v.InferOutput<typeof OBReadAccount6Schema>

export const OBReadBalance1Schema = v.pipe(
  v.strictObject({
    Data: v.object({
      Balance: v.pipe(
        v.array(
          v.pipe(
            v.object({
              AccountId: AccountIdSchema,
              CreditDebitIndicator: OBCreditDebitCode2Schema,
              Type: OBBalanceType1CodeSchema,
              DateTime: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'Indicates the date (and time) of the balance. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                ),
              ),
              Amount: v.pipe(
                v.object({
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCode1Schema,
                  SubType: v.pipe(
                    v.optional(v.picklist(['BCUR', 'LCUR']), 'BCUR'),
                    v.description(
                      'Balance sub type, in a coded form. Default if not specified is BCUR of the account',
                    ),
                  ),
                }),
                v.description('Amount of money of the cash balance.'),
              ),
              CreditLine: v.optional(
                v.array(
                  v.pipe(
                    v.object({
                      Included: v.pipe(
                        v.boolean(),
                        v.description(
                          'Indicates whether or not the credit line is included in the balance of the account.\nUsage: If not present, credit line is not included in the balance amount of the account.',
                        ),
                      ),
                      Type: v.optional(
                        v.pipe(
                          v.picklist([
                            'Available',
                            'Credit',
                            'Emergency',
                            'Pre-Agreed',
                            'Temporary',
                          ]),
                          v.description(
                            'Limit type, in a coded form. <br /> For a full list of enumeration values refer to `OBInternalLimitType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
                          ),
                        ),
                      ),
                      Amount: v.optional(
                        v.pipe(
                          v.object({
                            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                            Currency: ActiveOrHistoricCurrencyCode1Schema,
                          }),
                          v.description('Amount of money of the credit line.'),
                        ),
                      ),
                    }),
                    v.description('Set of elements used to provide details on the credit line.'),
                  ),
                ),
              ),
              LocalAmount: v.optional(
                v.pipe(
                  v.object({
                    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                    Currency: ActiveOrHistoricCurrencyCode1Schema,
                    SubType: v.pipe(
                      v.optional(v.picklist(['BCUR', 'LCUR']), 'LCUR'),
                      v.description(
                        'Balance sub type, in a coded form. Default if not specified is LCUR of the account',
                      ),
                    ),
                  }),
                  v.description(
                    'Optional component providing the equivalent of Amount in local currency. Default is Local Currency (LCUR) if not specified',
                  ),
                ),
              ),
            }),
            v.description('Set of elements used to define the balance details.'),
          ),
        ),
        v.minLength(1),
      ),
      TotalValue: v.optional(
        v.pipe(
          v.object({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCode1Schema,
          }),
          v.description('Combined sum of all Amounts in the accounts base currency'),
        ),
      ),
    }),
    Links: v.optional(LinksSchema),
    Meta: v.optional(MetaSchema),
  }),
  v.metadata({ ref: 'OBReadBalance1' }),
)

export type OBReadBalance1 = v.InferOutput<typeof OBReadBalance1Schema>

export const OBReadBeneficiary5Schema = v.pipe(
  v.object({
    Data: v.partial(v.object({ Beneficiary: v.array(OBBeneficiary5Schema) })),
    Links: v.optional(LinksSchema),
    Meta: v.optional(MetaSchema),
  }),
  v.metadata({ ref: 'OBReadBeneficiary5' }),
)

export type OBReadBeneficiary5 = v.InferOutput<typeof OBReadBeneficiary5Schema>

export const OBRisk2Schema = v.pipe(
  v.pipe(
    v.partial(v.strictObject({})),
    v.description(
      'The Risk section is sent by the initiating party to the ASPSP. <br />\nIt is used to specify additional details for risk scoring for Account Info.',
    ),
  ),
  v.metadata({ ref: 'OBRisk2' }),
)

export type OBRisk2 = v.InferOutput<typeof OBRisk2Schema>

export const OBReadConsent1Schema = v.pipe(
  v.object({
    Data: v.object({
      Permissions: v.pipe(
        v.array(
          v.pipe(
            v.picklist([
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
            ]),
            v.description(
              'Specifies the Open Banking account access data types. <br /> This is a list of the data clusters being consented by the PSU, and requested for authorisation with the ASPSP. <br /> For a full list of enumeration values refer to `OBInternalPermissions1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_internal_CodeSets)',
            ),
          ),
        ),
        v.minLength(1),
      ),
      ExpirationDateTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Specified date and time the permissions will expire.\nIf this is not populated, the permissions will be open ended. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          ),
        ),
      ),
      TransactionFromDateTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Specified start date and time for the transaction query period.\nIf this is not populated, the start date will be open ended, and data will be returned from the earliest available transaction. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          ),
        ),
      ),
      TransactionToDateTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Specified end date and time for the transaction query period.\nIf this is not populated, the end date will be open ended, and data will be returned to the latest available transaction. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          ),
        ),
      ),
    }),
    Risk: OBRisk2Schema,
  }),
  v.metadata({ ref: 'OBReadConsent1' }),
)

export type OBReadConsent1 = v.InferOutput<typeof OBReadConsent1Schema>

export const OBInternalConsentStatus1CodeSchema = v.pipe(
  v.pipe(
    v.picklist(['AWAU', 'RJCT', 'AUTH', 'CANC', 'EXPD']),
    v.description('Specifies the status of consent resource in code form.'),
  ),
  v.metadata({ ref: 'OBInternalConsentStatus1Code' }),
)

export type OBInternalConsentStatus1Code = v.InferOutput<typeof OBInternalConsentStatus1CodeSchema>

export const OBStatusReasonSchema = v.pipe(
  v.partial(
    v.object({
      StatusReasonCode: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4)),
        v.description(
          'Specifies the status reason in a code form. \n For a full description see `OBExternalStatusReason1Code` [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
        ),
        v.metadata({ examples: ['U004'] }),
      ),
      StatusReasonDescription: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
        v.description('Description supporting the StatusReasonCode.'),
        v.metadata({ examples: ['Permissions field is missing'] }),
      ),
      Path: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
        v.description(
          'Recommended but optional reference to JSON path if relevant to the StatusReasonCode.',
        ),
        v.metadata({ examples: ['Data.Permissions'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'OBStatusReason' }),
)

export type OBStatusReason = v.InferOutput<typeof OBStatusReasonSchema>

export const OBReadConsentResponse1Schema = v.pipe(
  v.strictObject({
    Data: v.object({
      ConsentId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description(
          'Unique identification as assigned to identify the account access consent resource.',
        ),
      ),
      CreationDateTime: CreationDateTimeSchema,
      Status: OBInternalConsentStatus1CodeSchema,
      StatusReason: v.optional(
        v.pipe(v.array(OBStatusReasonSchema), v.description('Specifies the status reason.')),
      ),
      StatusUpdateDateTime: StatusUpdateDateTimeSchema,
      Permissions: v.pipe(
        v.array(
          v.pipe(
            v.picklist([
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
            ]),
            v.description(
              'Specifies the Open Banking account access data types. <br /> This is a list of the data clusters being consented by the PSU, and requested for authorisation with the ASPSP. <br /> For a full list of enumeration values refer to `OBInternalPermissions1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_internal_CodeSets)',
            ),
          ),
        ),
        v.minLength(1),
      ),
      ExpirationDateTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Specified date and time the permissions will expire.\nIf this is not populated, the permissions will be open ended. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          ),
        ),
      ),
      TransactionFromDateTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Specified start date and time for the transaction query period.\nIf this is not populated, the start date will be open ended, and data will be returned from the earliest available transaction. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          ),
        ),
      ),
      TransactionToDateTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Specified end date and time for the transaction query period.\nIf this is not populated, the end date will be open ended, and data will be returned to the latest available transaction. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          ),
        ),
      ),
    }),
    Risk: OBRisk2Schema,
    Links: v.optional(LinksSchema),
    Meta: v.optional(MetaSchema),
  }),
  v.metadata({ ref: 'OBReadConsentResponse1' }),
)

export type OBReadConsentResponse1 = v.InferOutput<typeof OBReadConsentResponse1Schema>

export const StatementIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
    v.description(
      'Unique identifier for the statement resource within a servicing institution. This identifier is both unique and immutable.',
    ),
    v.metadata({ examples: ['8sfhke-sifhkeuf-97813'] }),
  ),
  v.metadata({ ref: 'StatementId' }),
)

export type StatementId = v.InferOutput<typeof StatementIdSchema>

export const StatementReferenceSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
    v.description(
      'Unique reference for the statement. This reference may be optionally populated if available.',
    ),
    v.metadata({ examples: ['002'] }),
  ),
  v.metadata({ ref: 'StatementReference' }),
)

export type StatementReference = v.InferOutput<typeof StatementReferenceSchema>

export const StartDateTimeSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'Date and time at which the statement period starts. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    v.metadata({ examples: ['2017-07-12T00:00:00+00:00'] }),
  ),
  v.metadata({ ref: 'StartDateTime' }),
)

export type StartDateTime = v.InferOutput<typeof StartDateTimeSchema>

export const RateSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/), v.maxCodePoints(40)),
    v.description('Rate associated with the statement rate type.'),
    v.metadata({ examples: ['0.224'] }),
  ),
  v.metadata({ ref: 'Rate' }),
)

export type Rate = v.InferOutput<typeof RateSchema>

export const ValueSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
    v.description('Value associated with the statement value type.'),
  ),
  v.metadata({ ref: 'Value' }),
)

export type Value = v.InferOutput<typeof ValueSchema>

export const OBStatement2Schema = v.pipe(
  v.pipe(
    v.strictObject({
      AccountId: AccountIdSchema,
      StatementId: v.optional(StatementIdSchema),
      StatementReference: v.optional(StatementReferenceSchema),
      Type: OBInternalStatementType1CodeSchema,
      StartDateTime: StartDateTimeSchema,
      EndDateTime: EndDateTimeSchema,
      CreationDateTime: CreationDateTimeSchema,
      StatementDescription: v.optional(
        v.array(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
            v.description('Other descriptions that may be available for the statement resource.'),
            v.metadata({ examples: ['August 2017 Statement'] }),
          ),
        ),
      ),
      StatementBenefit: v.optional(
        v.array(
          v.pipe(
            v.object({
              Type: OBInternalStatementBenefitType1CodeSchema,
              Amount: OBActiveOrHistoricCurrencyAndAmount5Schema,
            }),
            v.description(
              'Set of elements used to provide details of a benefit or reward amount for the statement resource.',
            ),
          ),
        ),
      ),
      StatementFee: v.optional(
        v.array(
          v.pipe(
            v.object({
              Description: v.optional(Description1Schema),
              CreditDebitIndicator: OBCreditDebitCode0Schema,
              Type: OBInternalStatementFeeType1CodeSchema,
              Rate: v.optional(OBRate10Schema),
              RateType: v.optional(OBInternalStatementFeeRateType1CodeSchema),
              Frequency: v.optional(OBInternalStatementFeeFrequency1CodeSchema),
              Amount: OBActiveOrHistoricCurrencyAndAmount6Schema,
            }),
            v.description(
              'Set of elements used to provide details of a fee for the statement resource.',
            ),
          ),
        ),
      ),
      StatementInterest: v.optional(
        v.array(
          v.pipe(
            v.object({
              Description: v.optional(Description2Schema),
              CreditDebitIndicator: OBCreditDebitCode0Schema,
              Type: OBInternalStatementInterestType1CodeSchema,
              Rate: v.optional(OBRate11Schema),
              RateType: v.optional(OBInternalStatementInterestRateType1CodeSchema),
              Frequency: v.optional(OBInternalStatementInterestFrequency1CodeSchema),
              Amount: OBActiveOrHistoricCurrencyAndAmount7Schema,
            }),
            v.description(
              'Set of elements used to provide details of a generic interest amount related to the statement resource.',
            ),
          ),
        ),
      ),
      StatementAmount: v.optional(
        v.array(
          v.pipe(
            v.object({
              CreditDebitIndicator: OBCreditDebitCode0Schema,
              Type: OBInternalStatementAmountType1CodeSchema,
              Amount: v.pipe(
                v.object({
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCode1Schema,
                  SubType: v.pipe(
                    v.optional(v.picklist(['BCUR', 'LCUR']), 'BCUR'),
                    v.description(
                      'The amount in the domestic or base accounting currency. Default is Base Currency (BCUR) if not specified',
                    ),
                  ),
                }),
                v.description('Amount of money of the cash balance.'),
              ),
              LocalAmount: v.optional(
                v.pipe(
                  v.object({
                    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                    Currency: ActiveOrHistoricCurrencyCode1Schema,
                    SubType: v.pipe(
                      v.optional(v.picklist(['BCUR', 'LCUR']), 'LCUR'),
                      v.description(
                        'The amount in the local market currency for which the asset is held. Default is Local Currency (LCUR) if not specified',
                      ),
                    ),
                  }),
                  v.description(
                    'Optional component providing the equivalent of Amount in local currency.',
                  ),
                ),
              ),
            }),
            v.description(
              'Set of elements used to provide details of a generic amount for the statement resource.',
            ),
          ),
        ),
      ),
      StatementDateTime: v.optional(
        v.array(
          v.pipe(
            v.object({
              DateTime: DateTimeSchema,
              Type: OBInternalStatementDateTimeType1CodeSchema,
            }),
            v.description(
              'Set of elements used to provide details of a generic date time for the statement resource.',
            ),
          ),
        ),
      ),
      StatementRate: v.optional(
        v.array(
          v.pipe(
            v.object({ Rate: RateSchema, Type: OBInternalStatementRateType1CodeSchema }),
            v.description(
              'Set of elements used to provide details of a generic rate related to the statement resource.',
            ),
          ),
        ),
      ),
      StatementValue: v.optional(
        v.array(
          v.pipe(
            v.object({ Value: ValueSchema, Type: OBInternalStatementValueType1CodeSchema }),
            v.description(
              'Set of elements used to provide details of a generic number value related to the statement resource.',
            ),
          ),
        ),
      ),
      TotalValue: v.optional(
        v.pipe(
          v.object({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCode1Schema,
          }),
          v.description('Combined sum of all Amounts in the accounts base currency'),
        ),
      ),
    }),
    v.description('Provides further details on a statement resource.'),
  ),
  v.metadata({ ref: 'OBStatement2' }),
)

export type OBStatement2 = v.InferOutput<typeof OBStatement2Schema>

export const OBReadDataStatement2Schema = v.pipe(
  v.partial(v.strictObject({ Statement: v.array(OBStatement2Schema) })),
  v.metadata({ ref: 'OBReadDataStatement2' }),
)

export type OBReadDataStatement2 = v.InferOutput<typeof OBReadDataStatement2Schema>

export const TransactionIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(210)),
    v.description(
      'Unique identifier for the transaction within a servicing institution. This identifier is both unique and immutable.',
    ),
  ),
  v.metadata({ ref: 'TransactionId' }),
)

export type TransactionId = v.InferOutput<typeof TransactionIdSchema>

export const TransactionReferenceSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(210)),
    v.description(
      'Unique reference for the transaction. This reference is optionally populated, and may as an example be the FPID in the Faster Payments context.',
    ),
  ),
  v.metadata({ ref: 'TransactionReference' }),
)

export type TransactionReference = v.InferOutput<typeof TransactionReferenceSchema>

export const ValueDateTimeSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'Date and time at which assets become available to the account owner in case of a credit entry, or cease to be available to the account owner in case of a debit transaction entry.\nUsage: If transaction entry status is pending and value date is present, then the value date refers to an expected/requested value date.\nFor transaction entries subject to availability/float and for which availability information is provided, the value date must not be used. In this case the availability component identifies the number of availability days. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
  ),
  v.metadata({ ref: 'ValueDateTime' }),
)

export type ValueDateTime = v.InferOutput<typeof ValueDateTimeSchema>

export const TransactionInformationSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
    v.description(
      'Further details of the transaction. \nThis is the transaction narrative, which is unstructured text.',
    ),
  ),
  v.metadata({ ref: 'TransactionInformation' }),
)

export type TransactionInformation = v.InferOutput<typeof TransactionInformationSchema>

export const ProprietaryBankTransactionCodeStructure1Schema = v.pipe(
  v.pipe(
    v.strictObject({
      Code: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
        v.description('Proprietary bank transaction code to identify the underlying transaction.'),
      ),
      Issuer: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description('Identification of the issuer of the proprietary bank transaction code.'),
        ),
      ),
    }),
    v.description('Set of elements to fully identify a proprietary bank transaction code.'),
  ),
  v.metadata({ ref: 'ProprietaryBankTransactionCodeStructure1' }),
)

export type ProprietaryBankTransactionCodeStructure1 = v.InferOutput<
  typeof ProprietaryBankTransactionCodeStructure1Schema
>

export const OBExtendedProprietaryBankTransactionCodeSchema = v.pipe(
  v.pipe(
    v.object({
      Code: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
        v.description('Proprietary bank transaction code to identify the underlying transaction.'),
      ),
      Issuer: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description('Identification of the issuer of the proprietary bank transaction code.'),
        ),
      ),
      Description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
          v.description('Description of the code and its usage on the ASPSP channel'),
        ),
      ),
    }),
    v.description(
      'Additional proprietary bank transaction codes used by the ASPSP for the underlying transaction',
    ),
  ),
  v.metadata({ ref: 'OBExtendedProprietaryBankTransactionCode' }),
)

export type OBExtendedProprietaryBankTransactionCode = v.InferOutput<
  typeof OBExtendedProprietaryBankTransactionCodeSchema
>

export const OBTransactionCashBalanceSchema = v.pipe(
  v.pipe(
    v.strictObject({
      CreditDebitIndicator: OBCreditDebitCode2Schema,
      Type: OBBalanceType1CodeSchema,
      Amount: v.pipe(
        v.object({
          Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
          Currency: ActiveOrHistoricCurrencyCode1Schema,
        }),
        v.description(
          'Amount of money of the cash balance after a transaction entry is applied to the account..',
        ),
      ),
    }),
    v.description(
      'Set of elements used to define the balance as a numerical representation of the net increases and decreases in an account after a transaction entry is applied to the account.',
    ),
  ),
  v.metadata({ ref: 'OBTransactionCashBalance' }),
)

export type OBTransactionCashBalance = v.InferOutput<typeof OBTransactionCashBalanceSchema>

export const OBTransactionCardInstrument1Schema = v.pipe(
  v.pipe(
    v.strictObject({
      CardSchemeName: v.pipe(
        v.picklist(['AmericanExpress', 'Diners', 'Discover', 'MasterCard', 'VISA']),
        v.description(
          'Name of the card scheme. <br />\nFor a full list of enumeration values refer to `OBInternalCardSchemeType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
        ),
      ),
      AuthorisationType: v.optional(
        v.pipe(
          v.picklist(['ConsumerDevice', 'Contactless', 'None', 'PIN']),
          v.description(
            'The card authorisation type. <br />\nFor a full list of enumeration values refer to `OBInternalCardAuthorisationType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
          ),
        ),
      ),
      Name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
          v.description('Name of the cardholder using the card instrument.'),
        ),
      ),
      Identification: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(34)),
          v.description(
            'Identification assigned by an institution to identify the card instrument used in the transaction. This identification is known by the account owner, and may be masked.',
          ),
        ),
      ),
    }),
    v.description(
      'Set of elements to describe the card instrument used in the transaction. <br />\nFor a full list of enumeration values refer to `OBInternalCardSchemeType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
    ),
  ),
  v.metadata({ ref: 'OBTransactionCardInstrument1' }),
)

export type OBTransactionCardInstrument1 = v.InferOutput<typeof OBTransactionCardInstrument1Schema>

export const OBTransaction6Schema = v.pipe(
  v.pipe(
    v.strictObject({
      AccountId: AccountIdSchema,
      TransactionId: v.optional(TransactionIdSchema),
      TransactionReference: v.optional(TransactionReferenceSchema),
      StatementReference: v.optional(v.array(StatementReferenceSchema)),
      CreditDebitIndicator: OBCreditDebitCode1Schema,
      Status: ExternalEntryStatus1CodeSchema,
      TransactionMutability: v.optional(OBInternalTransactionMutability1CodeSchema),
      BookingDateTime: BookingDateTimeSchema,
      ValueDateTime: v.optional(ValueDateTimeSchema),
      TransactionInformation: v.optional(TransactionInformationSchema),
      AddressLine: v.optional(AddressLineSchema),
      Amount: OBActiveOrHistoricCurrencyAndAmount9Schema,
      ChargeAmount: v.optional(OBActiveOrHistoricCurrencyAndAmount10Schema),
      CurrencyExchange: v.optional(OBCurrencyExchange5Schema),
      BankTransactionCode: v.optional(OBBankTransactionCodeStructure1Schema),
      ProprietaryBankTransactionCode: v.optional(ProprietaryBankTransactionCodeStructure1Schema),
      ExtendedProprietaryBankTransactionCodes: v.optional(
        v.array(OBExtendedProprietaryBankTransactionCodeSchema),
      ),
      Balance: v.optional(OBTransactionCashBalanceSchema),
      MerchantDetails: v.optional(OBMerchantDetails1Schema),
      CreditorAgent: v.optional(OBBranchAndFinancialInstitutionIdentification61Schema),
      CreditorAccount: v.optional(OBCashAccount60Schema),
      DebtorAgent: v.optional(OBBranchAndFinancialInstitutionIdentification62Schema),
      DebtorAccount: v.optional(OBCashAccount61Schema),
      CardInstrument: v.optional(OBTransactionCardInstrument1Schema),
      SupplementaryData: v.optional(OBSupplementaryData1Schema),
      CategoryPurposeCode: v.optional(ExternalCategoryPurpose1CodeSchema),
      PaymentPurposeCode: v.optional(OBExternalPurpose1CodeSchema),
      UltimateCreditor: v.optional(OBUltimateCreditor1Schema),
      UltimateDebtor: v.optional(OBUltimateDebtor1Schema),
      IntermediaryAgent1: v.optional(OBIntermediaryAgentSchema),
      IntermediaryAgent2: v.optional(OBIntermediaryAgentSchema),
      IntermediaryAgent3: v.optional(OBIntermediaryAgentSchema),
    }),
    v.description('Provides further details on an entry in the report.'),
  ),
  v.metadata({ ref: 'OBTransaction6' }),
)

export type OBTransaction6 = v.InferOutput<typeof OBTransaction6Schema>

export const OBReadDataTransaction6Schema = v.pipe(
  v.partial(v.strictObject({ Transaction: v.array(OBTransaction6Schema) })),
  v.metadata({ ref: 'OBReadDataTransaction6' }),
)

export type OBReadDataTransaction6 = v.InferOutput<typeof OBReadDataTransaction6Schema>

export const PreviousPaymentDateTimeSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'Date of most recent direct debit collection. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
  ),
  v.metadata({ ref: 'PreviousPaymentDateTime' }),
)

export type PreviousPaymentDateTime = v.InferOutput<typeof PreviousPaymentDateTimeSchema>

export const OBReadDirectDebit2Schema = v.pipe(
  v.strictObject({
    Data: v.partial(
      v.object({
        DirectDebit: v.array(
          v.pipe(
            v.object({
              AccountId: AccountIdSchema,
              DirectDebitId: v.optional(DirectDebitIdSchema),
              DirectDebitStatusCode: v.optional(ExternalMandateStatus1CodeSchema),
              MandateRelatedInformation: v.optional(OBMandateRelatedInformation1Schema),
              Name: Name2Schema,
              PreviousPaymentDateTime: v.optional(PreviousPaymentDateTimeSchema),
              PreviousPaymentAmount: v.optional(OBActiveOrHistoricCurrencyAndAmount0Schema),
            }),
            v.description('Account to or from which a cash entry is made.'),
          ),
        ),
      }),
    ),
    Links: v.optional(LinksSchema),
    Meta: v.optional(MetaSchema),
  }),
  v.metadata({ ref: 'OBReadDirectDebit2' }),
)

export type OBReadDirectDebit2 = v.InferOutput<typeof OBReadDirectDebit2Schema>

export const OBReadOffer1Schema = v.pipe(
  v.strictObject({
    Data: v.partial(
      v.object({
        Offer: v.array(
          v.object({
            AccountId: AccountIdSchema,
            OfferId: v.optional(
              v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
                v.description(
                  'A unique and immutable identifier used to identify the offer resource. This identifier has no meaning to the account owner.',
                ),
                v.metadata({ examples: ['Offer1'] }),
              ),
            ),
            OfferType: v.optional(
              v.pipe(
                v.picklist([
                  'BalanceTransfer',
                  'LimitIncrease',
                  'MoneyTransfer',
                  'Other',
                  'PromotionalRate',
                ]),
                v.description(
                  'Offer type, in a coded form. For a full list of values refer to `OBExternalOfferType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
                ),
                v.metadata({ examples: ['LimitIncrease'] }),
              ),
            ),
            Description: v.optional(
              v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
                v.description('Further details of the offer.'),
                v.metadata({ examples: ['Credit limit increase for the account up to £10000.00'] }),
              ),
            ),
            StartDateTime: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'Date and time at which the offer starts. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                ),
                v.metadata({ examples: ['2024-05-29T00:00:00Z'] }),
              ),
            ),
            EndDateTime: v.optional(
              v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'Date and time at which the offer ends. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                ),
                v.metadata({ examples: ['2024-06-29T00:00:00Z'] }),
              ),
            ),
            Rate: v.optional(
              v.pipe(
                v.pipe(v.string(), v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)),
                v.description('Rate associated with the offer type.'),
                v.metadata({ examples: ['100.00'] }),
              ),
            ),
            Value: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Value associated with the offer type.'),
                v.metadata({ examples: [10] }),
              ),
            ),
            Term: v.optional(
              v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
                v.description('Further details of the term of the offer.'),
                v.metadata({
                  examples: ['Starting first of the month and ending at the end of year'],
                }),
              ),
            ),
            URL: v.optional(
              v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
                v.description(
                  'URL (Uniform Resource Locator) where documentation on the offer can be found',
                ),
                v.metadata({ examples: ['http://modelbank.com/offer/offer1'] }),
              ),
            ),
            Amount: v.optional(
              v.pipe(
                v.object({
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCode1Schema,
                }),
                v.description('Amount of money associated with the offer type.'),
              ),
            ),
            Fee: v.optional(
              v.pipe(
                v.object({
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCode1Schema,
                }),
                v.description('Fee associated with the offer type.'),
              ),
            ),
          }),
        ),
      }),
    ),
    Links: v.optional(LinksSchema),
    Meta: v.optional(MetaSchema),
  }),
  v.metadata({ ref: 'OBReadOffer1' }),
)

export type OBReadOffer1 = v.InferOutput<typeof OBReadOffer1Schema>

export const OBReadParty2Schema = v.pipe(
  v.strictObject({
    Data: v.partial(v.object({ Party: OBParty2Schema })),
    Links: v.optional(LinksSchema),
    Meta: v.optional(MetaSchema),
  }),
  v.metadata({ ref: 'OBReadParty2' }),
)

export type OBReadParty2 = v.InferOutput<typeof OBReadParty2Schema>

export const OBReadParty3Schema = v.pipe(
  v.strictObject({
    Data: v.partial(v.object({ Party: v.array(OBParty2Schema) })),
    Links: v.optional(LinksSchema),
    Meta: v.optional(MetaSchema),
  }),
  v.metadata({ ref: 'OBReadParty3' }),
)

export type OBReadParty3 = v.InferOutput<typeof OBReadParty3Schema>

export const OBCodeMnemonicSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^\w{0,4}$/)),
    v.description('The four letter Mnemonic used within an XML file to identify a code'),
  ),
  v.metadata({ ref: 'OB_CodeMnemonic' }),
)

export type OBCodeMnemonic = v.InferOutput<typeof OBCodeMnemonicSchema>

export const OBOtherCodeType10Schema = v.pipe(
  v.strictObject({
    Code: v.optional(OBCodeMnemonicSchema),
    Name: Name4Schema,
    Description: Description3Schema,
  }),
  v.metadata({ ref: 'OB_OtherCodeType1_0' }),
)

export type OBOtherCodeType10 = v.InferOutput<typeof OBOtherCodeType10Schema>

export const OBInterestCalculationMethod1CodeSchema = v.pipe(
  v.pipe(v.picklist(['ITCO', 'ITOT', 'ITSI']), v.description('Methods of calculating interest')),
  v.metadata({ ref: 'OB_InterestCalculationMethod1Code' }),
)

export type OBInterestCalculationMethod1Code = v.InferOutput<
  typeof OBInterestCalculationMethod1CodeSchema
>

export const OBInterestFixedVariableType1CodeSchema = v.pipe(
  v.pipe(v.picklist(['INFI', 'INVA']), v.description('Type of interest rate, Fixed or Variable')),
  v.metadata({ ref: 'OB_InterestFixedVariableType1Code' }),
)

export type OBInterestFixedVariableType1Code = v.InferOutput<
  typeof OBInterestFixedVariableType1CodeSchema
>

export const OBOtherCodeType11Schema = v.pipe(
  v.pipe(
    v.strictObject({
      Code: v.optional(OBCodeMnemonicSchema),
      Name: Name4Schema,
      Description: Description3Schema,
    }),
    v.description('Other application frequencies that are not available in the standard code list'),
  ),
  v.metadata({ ref: 'OB_OtherCodeType1_1' }),
)

export type OBOtherCodeType11 = v.InferOutput<typeof OBOtherCodeType11Schema>

export const OBOtherCodeType12Schema = v.pipe(
  v.pipe(
    v.strictObject({
      Code: v.optional(OBCodeMnemonicSchema),
      Name: Name4Schema,
      Description: Description3Schema,
    }),
    v.description('Other calculation frequency which is not available in the standard code set.'),
  ),
  v.metadata({ ref: 'OB_OtherCodeType1_2' }),
)

export type OBOtherCodeType12 = v.InferOutput<typeof OBOtherCodeType12Schema>

export const OBMinMaxType1CodeSchema = v.pipe(
  v.pipe(v.picklist(['FMMN', 'FMMX']), v.description('Min Max type')),
  v.metadata({ ref: 'OB_MinMaxType1Code' }),
)

export type OBMinMaxType1Code = v.InferOutput<typeof OBMinMaxType1CodeSchema>

export const OBAmount10Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)),
    v.description('Cap amount charged for a fee/charge'),
  ),
  v.metadata({ ref: 'OB_Amount1_0' }),
)

export type OBAmount10 = v.InferOutput<typeof OBAmount10Schema>

export const OBPeriod1CodeSchema = v.pipe(
  v.pipe(
    v.picklist(['PACT', 'PDAY', 'PHYR', 'PMTH', 'PQTR', 'PWEK', 'PYER']),
    v.description('Period e.g. day, week, month etc. for which the fee/charge is capped'),
  ),
  v.metadata({ ref: 'OB_Period1Code' }),
)

export type OBPeriod1Code = v.InferOutput<typeof OBPeriod1CodeSchema>

export const OBOverdraftFeeType1CodeSchema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('Overdraft fee type'),
  ),
  v.metadata({ ref: 'OB_OverdraftFeeType1Code' }),
)

export type OBOverdraftFeeType1Code = v.InferOutput<typeof OBOverdraftFeeType1CodeSchema>

export const OBAmount11Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)),
    v.description(
      'Every additional tranche of an overdraft balance to which an overdraft fee is applied',
    ),
  ),
  v.metadata({ ref: 'OB_Amount1_1' }),
)

export type OBAmount11 = v.InferOutput<typeof OBAmount11Schema>

export const OBAmount12Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)),
    v.description(
      'Amount charged for an overdraft fee/charge (where it is charged in terms of an amount rather than a rate)',
    ),
  ),
  v.metadata({ ref: 'OB_Amount1_2' }),
)

export type OBAmount12 = v.InferOutput<typeof OBAmount12Schema>

export const OBRate102Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)),
    v.description(
      'Rate charged for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
    ),
  ),
  v.metadata({ ref: 'OB_Rate1_0' }),
)

export type OBRate102 = v.InferOutput<typeof OBRate102Schema>

export const OBInterestRateType1Code0Schema = v.pipe(
  v.pipe(
    v.picklist(['INBB', 'INFR', 'INGR', 'INLR', 'INNE', 'INOT']),
    v.description(
      'Rate type for overdraft fee/charge (where it is charged in terms of a rate rather than an amount)',
    ),
  ),
  v.metadata({ ref: 'OB_InterestRateType1Code_0' }),
)

export type OBInterestRateType1Code0 = v.InferOutput<typeof OBInterestRateType1Code0Schema>

export const OBFeeFrequency1Code0Schema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('Frequency at which the overdraft charge is applied to the account'),
  ),
  v.metadata({ ref: 'OB_FeeFrequency1Code_0' }),
)

export type OBFeeFrequency1Code0 = v.InferOutput<typeof OBFeeFrequency1Code0Schema>

export const OBFeeFrequency1Code1Schema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('How often is the overdraft fee/charge calculated for the account.'),
  ),
  v.metadata({ ref: 'OB_FeeFrequency1Code_1' }),
)

export type OBFeeFrequency1Code1 = v.InferOutput<typeof OBFeeFrequency1Code1Schema>

export const OBOtherCodeType13Schema = v.pipe(
  v.pipe(
    v.strictObject({
      Code: v.optional(OBCodeMnemonicSchema),
      Name: Name4Schema,
      Description: Description3Schema,
    }),
    v.description('Other Fee type which is not available in the standard code set'),
  ),
  v.metadata({ ref: 'OB_OtherCodeType1_3' }),
)

export type OBOtherCodeType13 = v.InferOutput<typeof OBOtherCodeType13Schema>

export const OBOtherCodeType14Schema = v.pipe(
  v.pipe(
    v.strictObject({
      Code: v.optional(OBCodeMnemonicSchema),
      Name: Name4Schema,
      Description: Description3Schema,
    }),
    v.description('Other fee rate type code which is not available in the standard code set'),
  ),
  v.metadata({ ref: 'OB_OtherCodeType1_4' }),
)

export type OBOtherCodeType14 = v.InferOutput<typeof OBOtherCodeType14Schema>

export const OBFeeType1CodeSchema = v.pipe(
  v.pipe(
    v.picklist(['FEPF', 'FTOT', 'FYAF', 'FYAM', 'FYAQ', 'FYCP', 'FYDB', 'FYMI', 'FYXX']),
    v.description('Fee/Charge Type'),
  ),
  v.metadata({ ref: 'OB_FeeType1Code' }),
)

export type OBFeeType1Code = v.InferOutput<typeof OBFeeType1CodeSchema>

export const OBAmount13Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)),
    v.description(
      'Fee Amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
    ),
  ),
  v.metadata({ ref: 'OB_Amount1_3' }),
)

export type OBAmount13 = v.InferOutput<typeof OBAmount13Schema>

export const OBRate112Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/)),
    v.description(
      'Rate charged for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
    ),
  ),
  v.metadata({ ref: 'OB_Rate1_1' }),
)

export type OBRate112 = v.InferOutput<typeof OBRate112Schema>

export const OBInterestRateType1Code1Schema = v.pipe(
  v.pipe(
    v.picklist(['INBB', 'INFR', 'INGR', 'INLR', 'INNE', 'INOT']),
    v.description(
      'Rate type for Fee/Charge (where it is charged in terms of a rate rather than an amount)',
    ),
  ),
  v.metadata({ ref: 'OB_InterestRateType1Code_1' }),
)

export type OBInterestRateType1Code1 = v.InferOutput<typeof OBInterestRateType1Code1Schema>

export const OBFeeFrequency1Code2Schema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('How frequently the fee/charge is applied to the account'),
  ),
  v.metadata({ ref: 'OB_FeeFrequency1Code_2' }),
)

export type OBFeeFrequency1Code2 = v.InferOutput<typeof OBFeeFrequency1Code2Schema>

export const OBFeeFrequency1Code3Schema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('How frequently the fee/charge is calculated'),
  ),
  v.metadata({ ref: 'OB_FeeFrequency1Code_3' }),
)

export type OBFeeFrequency1Code3 = v.InferOutput<typeof OBFeeFrequency1Code3Schema>

export const OBFeeCategory1CodeSchema = v.pipe(
  v.pipe(
    v.picklist(['FCOT', 'FCRE', 'FCSV']),
    v.description('Categorisation of fees and charges into standard categories.'),
  ),
  v.metadata({ ref: 'OB_FeeCategory1Code' }),
)

export type OBFeeCategory1Code = v.InferOutput<typeof OBFeeCategory1CodeSchema>

export const OBOtherFeeChargeDetailTypeSchema = v.pipe(
  v.pipe(
    v.strictObject({
      Code: v.optional(OBCodeMnemonicSchema),
      FeeCategory: OBFeeCategory1CodeSchema,
      Name: Name4Schema,
      Description: Description3Schema,
    }),
    v.description('Other Fee/charge type which is not available in the standard code set'),
  ),
  v.metadata({ ref: 'OB_OtherFeeChargeDetailType' }),
)

export type OBOtherFeeChargeDetailType = v.InferOutput<typeof OBOtherFeeChargeDetailTypeSchema>

export const OBOtherCodeType15Schema = v.pipe(
  v.pipe(
    v.strictObject({
      Code: v.optional(OBCodeMnemonicSchema),
      Name: Name4Schema,
      Description: Description3Schema,
    }),
    v.description('Other fee rate type which is not in the standard rate type list'),
  ),
  v.metadata({ ref: 'OB_OtherCodeType1_5' }),
)

export type OBOtherCodeType15 = v.InferOutput<typeof OBOtherCodeType15Schema>

export const OBOtherCodeType16Schema = v.pipe(
  v.pipe(
    v.strictObject({
      Code: v.optional(OBCodeMnemonicSchema),
      Name: Name4Schema,
      Description: Description3Schema,
    }),
    v.description('Other application frequencies not covered in the standard code list'),
  ),
  v.metadata({ ref: 'OB_OtherCodeType1_6' }),
)

export type OBOtherCodeType16 = v.InferOutput<typeof OBOtherCodeType16Schema>

export const OBOtherCodeType17Schema = v.pipe(
  v.pipe(
    v.strictObject({
      Code: v.optional(OBCodeMnemonicSchema),
      Name: Name4Schema,
      Description: Description3Schema,
    }),
    v.description('Other calculation frequency which is not available in standard code set.'),
  ),
  v.metadata({ ref: 'OB_OtherCodeType1_7' }),
)

export type OBOtherCodeType17 = v.InferOutput<typeof OBOtherCodeType17Schema>

export const OBAmount14Schema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)),
    v.description(
      'Cap amount charged for a fee/charge (where it is charged in terms of an amount rather than a rate)',
    ),
  ),
  v.metadata({ ref: 'OB_Amount1_4' }),
)

export type OBAmount14 = v.InferOutput<typeof OBAmount14Schema>

export const OBFeeFrequency1Code4Schema = v.pipe(
  v.pipe(
    v.picklist([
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
    ]),
    v.description('Period e.g. day, week, month etc. for which the fee/charge is capped'),
  ),
  v.metadata({ ref: 'OB_FeeFrequency1Code_4' }),
)

export type OBFeeFrequency1Code4 = v.InferOutput<typeof OBFeeFrequency1Code4Schema>

export const OBOtherCodeType18Schema = v.pipe(
  v.pipe(
    v.strictObject({
      Code: v.optional(OBCodeMnemonicSchema),
      Name: Name4Schema,
      Description: Description3Schema,
    }),
    v.description('Other fee rate type which is not available in the standard code set'),
  ),
  v.metadata({ ref: 'OB_OtherCodeType1_8' }),
)

export type OBOtherCodeType18 = v.InferOutput<typeof OBOtherCodeType18Schema>

export const OBReadProduct2Schema = v.pipe(
  v.pipe(
    v.strictObject({
      Data: v.pipe(
        v.partial(
          v.object({
            Product: v.array(
              v.pipe(
                v.object({
                  ProductName: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                      v.description(
                        'The name of the Product used for marketing purposes from a customer perspective. I.e. what the customer would recognise.',
                      ),
                      v.metadata({ examples: ['321 Product'] }),
                    ),
                  ),
                  ProductId: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
                      v.description(
                        'Identifier within the parent organisation for the product. Must be unique in the organisation',
                      ),
                      v.metadata({ examples: ['51B'] }),
                    ),
                  ),
                  AccountId: AccountIdSchema,
                  SecondaryProductId: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
                      v.description(
                        'Any secondary Identification which supports Product Identifier to uniquely identify the current account banking products.',
                      ),
                      v.metadata({ examples: ['CA78'] }),
                    ),
                  ),
                  ProductType: v.pipe(
                    v.picklist([
                      'BusinessCurrentAccount',
                      'CommercialCreditCard',
                      'Other',
                      'PersonalCurrentAccount',
                      'SMELoan',
                    ]),
                    v.description(
                      'Descriptive code for the product category.  For a full list refer to `OBInternalProductType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)<br /><br /> If ProductType - "Other" is chosen, the object OtherProductType must be populated with name, and description.',
                    ),
                    v.metadata({ examples: ['PersonalCurrentAccount'] }),
                  ),
                  MarketingStateId: v.optional(
                    v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
                      v.description(
                        'Unique and unambiguous identification of a Product Marketing State.',
                      ),
                      v.metadata({ examples: ['22878123'] }),
                    ),
                  ),
                  OtherProductType: v.optional(
                    v.pipe(
                      v.object({
                        Name: v.pipe(
                          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                          v.description('Name of "Other" product type.'),
                          v.metadata({ examples: ['e-Wallet'] }),
                        ),
                        Description: v.pipe(
                          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                          v.description('Description of "Other" product type'),
                          v.metadata({ examples: ['Virtual wallet'] }),
                        ),
                        ProductDetails: v.optional(
                          v.partial(
                            v.object({
                              Segment: v.array(
                                v.pipe(
                                  v.picklist([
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
                                  ]),
                                  v.description(
                                    'Market segmentation is a marketing term referring to the aggregating of prospective buyers into groups, or segments, that have common needs and respond similarly to a marketing action. Market segmentation enables companies to target different categories of consumers who perceive the full value of certain products and services differently from one another.\nRead more: Market Segmentation http://www.investopedia.com/terms/m/marketsegmentation.asp#ixzz4gfEEalTd ',
                                  ),
                                ),
                              ),
                              FeeFreeLength: v.pipe(
                                v.pipe(v.number(), v.integer()),
                                v.description('The length/duration of the fee free period'),
                              ),
                              FeeFreeLengthPeriod: v.pipe(
                                v.picklist([
                                  'PACT',
                                  'PDAY',
                                  'PHYR',
                                  'PMTH',
                                  'PQTR',
                                  'PWEK',
                                  'PYER',
                                ]),
                                v.description(
                                  'The unit of period (days, weeks, months etc.) of the promotional length',
                                ),
                              ),
                              MonthlyMaximumCharge: v.pipe(
                                v.pipe(v.string(), v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/)),
                                v.description(
                                  'The maximum relevant charges that could accrue as defined fully in Part 7 of the CMA order',
                                ),
                              ),
                              Notes: v.array(
                                v.pipe(
                                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
                                  v.description(
                                    'Optional additional notes to supplement the Core product details',
                                  ),
                                ),
                              ),
                              OtherSegment: OBOtherCodeType10Schema,
                            }),
                          ),
                        ),
                        CreditInterest: v.optional(
                          v.pipe(
                            v.object({
                              TierBandSet: v.pipe(
                                v.array(
                                  v.pipe(
                                    v.object({
                                      TierBandMethod: v.pipe(
                                        v.picklist(['INBA', 'INTI', 'INWH']),
                                        v.description(
                                          "The methodology of how credit interest is paid/applied. It can be:-\n1. Banded\nInterest rates are banded. i.e. Increasing rate on whole balance as balance increases.\n2. Tiered\nInterest rates are tiered. i.e. increasing rate for each tier as balance increases, but interest paid on tier fixed for that tier and not on whole balance.\n3. Whole\nThe same interest rate is applied irrespective of the product holder's account balance",
                                        ),
                                      ),
                                      CalculationMethod: v.optional(
                                        OBInterestCalculationMethod1CodeSchema,
                                      ),
                                      Destination: v.pipe(
                                        v.picklist(['INOT', 'INPA', 'INSC']),
                                        v.description(
                                          'Describes whether accrued interest is payable only to the BCA or to another bank account',
                                        ),
                                      ),
                                      Notes: v.optional(
                                        v.array(
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.minCodePoints(1),
                                              v.maxCodePoints(2000),
                                            ),
                                            v.description(
                                              'Optional additional notes to supplement the Tier Band Set details',
                                            ),
                                          ),
                                        ),
                                      ),
                                      OtherCalculationMethod: v.optional(OBOtherCodeType10Schema),
                                      OtherDestination: v.optional(OBOtherCodeType10Schema),
                                      TierBand: v.pipe(
                                        v.array(
                                          v.pipe(
                                            v.object({
                                              Identification: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.minCodePoints(1),
                                                    v.maxCodePoints(35),
                                                  ),
                                                  v.description(
                                                    'Unique and unambiguous identification of a  Tier Band for the Product.',
                                                  ),
                                                ),
                                              ),
                                              TierValueMinimum: v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                                                ),
                                                v.description(
                                                  'Minimum deposit value for which the credit interest tier applies.',
                                                ),
                                              ),
                                              TierValueMaximum: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                                                  ),
                                                  v.description(
                                                    'Maximum deposit value for which the credit interest tier applies.',
                                                  ),
                                                ),
                                              ),
                                              CalculationFrequency: v.optional(
                                                v.pipe(
                                                  v.picklist([
                                                    'FQAT',
                                                    'FQDY',
                                                    'FQHY',
                                                    'FQMY',
                                                    'FQOT',
                                                    'FQQY',
                                                    'FQSD',
                                                    'FQWY',
                                                    'FQYY',
                                                  ]),
                                                  v.description(
                                                    'How often is credit interest calculated for the account.',
                                                  ),
                                                ),
                                              ),
                                              ApplicationFrequency: v.pipe(
                                                v.picklist([
                                                  'FQAT',
                                                  'FQDY',
                                                  'FQHY',
                                                  'FQMY',
                                                  'FQOT',
                                                  'FQQY',
                                                  'FQSD',
                                                  'FQWY',
                                                  'FQYY',
                                                ]),
                                                v.description(
                                                  "How often is interest applied to the Product for this tier/band i.e. how often the financial institution pays accumulated interest to the customer's account.",
                                                ),
                                              ),
                                              DepositInterestAppliedCoverage: v.optional(
                                                v.pipe(
                                                  v.picklist(['INBA', 'INTI', 'INWH']),
                                                  v.description(
                                                    'Amount on which Interest applied.',
                                                  ),
                                                ),
                                              ),
                                              FixedVariableInterestRateType:
                                                OBInterestFixedVariableType1CodeSchema,
                                              AER: v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/),
                                                ),
                                                v.description(
                                                  'The annual equivalent rate (AER) is interest that is calculated under the assumption that any interest paid is combined with the original balance and the next interest payment will be based on the slightly higher account balance. Overall, this means that interest can be compounded several times in a year depending on the number of times that interest payments are made. \nRead more: Annual Equivalent Rate (AER) http://www.investopedia.com/terms/a/aer.asp#ixzz4gfR7IO1A',
                                                ),
                                              ),
                                              BankInterestRateType: v.optional(
                                                v.pipe(
                                                  v.picklist([
                                                    'INBB',
                                                    'INFR',
                                                    'INGR',
                                                    'INLR',
                                                    'INNE',
                                                    'INOT',
                                                  ]),
                                                  v.description(
                                                    "Interest rate types, other than AER, which financial institutions may use to describe the annual interest rate payable to the account holder's account.",
                                                  ),
                                                ),
                                              ),
                                              BankInterestRate: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/),
                                                  ),
                                                  v.description('Bank Interest for the product'),
                                                ),
                                              ),
                                              Notes: v.optional(
                                                v.array(
                                                  v.pipe(
                                                    v.pipe(
                                                      v.string(),
                                                      v.minCodePoints(1),
                                                      v.maxCodePoints(2000),
                                                    ),
                                                    v.description(
                                                      'Optional additional notes to supplement the Tier Band details',
                                                    ),
                                                  ),
                                                ),
                                              ),
                                              OtherBankInterestType: v.optional(
                                                v.pipe(
                                                  v.object({
                                                    Code: v.optional(OBCodeMnemonicSchema),
                                                    Name: Name4Schema,
                                                    Description: Description3Schema,
                                                  }),
                                                  v.description(
                                                    'Other interest rate types which are not available in the standard code list',
                                                  ),
                                                ),
                                              ),
                                              OtherApplicationFrequency:
                                                v.optional(OBOtherCodeType11Schema),
                                              OtherCalculationFrequency:
                                                v.optional(OBOtherCodeType12Schema),
                                            }),
                                            v.description('Tier Band Details'),
                                          ),
                                        ),
                                        v.minLength(1),
                                      ),
                                    }),
                                    v.description(
                                      'The group of tiers or bands for which credit interest can be applied.',
                                    ),
                                  ),
                                ),
                                v.minLength(1),
                              ),
                            }),
                            v.description(
                              'Details about the interest that may be payable to the Account holders',
                            ),
                          ),
                        ),
                        Overdraft: v.optional(
                          v.pipe(
                            v.object({
                              Notes: v.optional(
                                v.array(
                                  v.pipe(
                                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
                                    v.description('Associated Notes about the overdraft rates'),
                                  ),
                                ),
                              ),
                              OverdraftTierBandSet: v.pipe(
                                v.array(
                                  v.pipe(
                                    v.object({
                                      TierBandMethod: v.pipe(
                                        v.picklist(['INBA', 'INTI', 'INWH']),
                                        v.description(
                                          "The methodology of how overdraft is charged. It can be:\n'Whole'  Where the same charge/rate is applied to the entirety of the overdraft balance (where charges are applicable). \n'Tiered' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount tiers defined by the lending financial organisation\n'Banded' Where different charges/rates are applied dependent on overdraft maximum and minimum balance amount bands defined by a government organisation.",
                                        ),
                                      ),
                                      OverdraftType: v.optional(
                                        v.pipe(
                                          v.picklist(['OVCO', 'OVOD', 'OVOT']),
                                          v.description(
                                            "An overdraft can either be 'committed' which means that the facility cannot be withdrawn without reasonable notification before it's agreed end date, or 'on demand' which means that the financial institution can demand repayment at any point in time.",
                                          ),
                                        ),
                                      ),
                                      Identification: v.optional(
                                        v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.minCodePoints(1),
                                            v.maxCodePoints(35),
                                          ),
                                          v.description(
                                            'Unique and unambiguous identification of a  Tier Band for a overdraft product.',
                                          ),
                                        ),
                                      ),
                                      AuthorisedIndicator: v.optional(
                                        v.pipe(
                                          v.boolean(),
                                          v.description(
                                            'Indicates if the Overdraft is authorised (Y) or unauthorised (N)',
                                          ),
                                        ),
                                      ),
                                      BufferAmount: v.optional(
                                        v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                                          ),
                                          v.description(
                                            'When a customer exceeds their credit limit, a financial institution will not charge the customer unauthorised overdraft charges if they do not exceed by more than the buffer amount. Note: Authorised overdraft charges may still apply.',
                                          ),
                                        ),
                                      ),
                                      Notes: v.optional(
                                        v.array(
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.minCodePoints(1),
                                              v.maxCodePoints(2000),
                                            ),
                                            v.description(
                                              'Optional additional notes to supplement the overdraft Tier Band Set details',
                                            ),
                                          ),
                                        ),
                                      ),
                                      OverdraftTierBand: v.pipe(
                                        v.array(
                                          v.pipe(
                                            v.object({
                                              Identification: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.minCodePoints(1),
                                                    v.maxCodePoints(35),
                                                  ),
                                                  v.description(
                                                    'Unique and unambiguous identification of a  Tier Band for a overdraft.',
                                                  ),
                                                ),
                                              ),
                                              TierValueMin: v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                                                ),
                                                v.description(
                                                  'Minimum value of Overdraft Tier/Band',
                                                ),
                                              ),
                                              TierValueMax: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                                                  ),
                                                  v.description(
                                                    'Maximum value of Overdraft Tier/Band',
                                                  ),
                                                ),
                                              ),
                                              EAR: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/),
                                                  ),
                                                  v.description(
                                                    'EAR means Effective Annual Rate and/or Equivalent Annual Rate (frequently\nused interchangeably), being the actual annual interest rate of an Overdraft.',
                                                  ),
                                                ),
                                              ),
                                              AgreementLengthMin: v.optional(
                                                v.pipe(
                                                  v.pipe(v.number(), v.integer()),
                                                  v.description(
                                                    'Specifies the minimum length of a band for a fixed overdraft agreement',
                                                  ),
                                                ),
                                              ),
                                              AgreementLengthMax: v.optional(
                                                v.pipe(
                                                  v.pipe(v.number(), v.integer()),
                                                  v.description(
                                                    'Specifies the maximum length of a band for a fixed overdraft agreement',
                                                  ),
                                                ),
                                              ),
                                              AgreementPeriod: v.optional(
                                                v.pipe(
                                                  v.picklist([
                                                    'PACT',
                                                    'PDAY',
                                                    'PHYR',
                                                    'PMTH',
                                                    'PQTR',
                                                    'PWEK',
                                                    'PYER',
                                                  ]),
                                                  v.description(
                                                    'Specifies the period of a fixed length overdraft agreement',
                                                  ),
                                                ),
                                              ),
                                              OverdraftInterestChargingCoverage: v.optional(
                                                v.pipe(
                                                  v.picklist(['INBA', 'INTI', 'INWH']),
                                                  v.description(
                                                    'Refers to which interest rate is applied when interests are tiered. For example, if an overdraft balance is  2k and the interest tiers are:- 0- 500 0.1%, 500-1000 0.2%, 1000-10000 0.5%, then the applicable interest rate could either be 0.5% of the entire balance (since the account balance sits in the top interest tier) or (0.1%*500)+(0.2%*500)+(0.5%*1000). In the 1st situation, we say the interest is applied to the  Whole  of the account balance,  and in the 2nd that it is  Tiered .',
                                                  ),
                                                ),
                                              ),
                                              BankGuaranteedIndicator: v.optional(
                                                v.pipe(
                                                  v.boolean(),
                                                  v.description(
                                                    'Indicates whether the advertised overdraft rate is guaranteed to be offered to a borrower by the bank e.g. if it s part of a government scheme, or whether the rate may vary dependent on the applicant s circumstances.',
                                                  ),
                                                ),
                                              ),
                                              Notes: v.optional(
                                                v.array(
                                                  v.pipe(
                                                    v.pipe(
                                                      v.string(),
                                                      v.minCodePoints(1),
                                                      v.maxCodePoints(2000),
                                                    ),
                                                    v.description(
                                                      'Optional additional notes to supplement the Tier/band details',
                                                    ),
                                                  ),
                                                ),
                                              ),
                                              OverdraftFeesCharges: v.optional(
                                                v.array(
                                                  v.pipe(
                                                    v.object({
                                                      OverdraftFeeChargeCap: v.optional(
                                                        v.array(
                                                          v.pipe(
                                                            v.object({
                                                              FeeType: v.pipe(
                                                                v.array(
                                                                  v.pipe(
                                                                    v.picklist([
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
                                                                    ]),
                                                                    v.description(
                                                                      'Fee/charge type which is being capped',
                                                                    ),
                                                                  ),
                                                                ),
                                                                v.minLength(1),
                                                              ),
                                                              MinMaxType: OBMinMaxType1CodeSchema,
                                                              FeeCapOccurrence:
                                                                v.optional(Number0Schema),
                                                              FeeCapAmount:
                                                                v.optional(OBAmount10Schema),
                                                              CappingPeriod:
                                                                v.optional(OBPeriod1CodeSchema),
                                                              Notes: v.optional(
                                                                v.array(
                                                                  v.pipe(
                                                                    v.pipe(
                                                                      v.string(),
                                                                      v.minCodePoints(1),
                                                                      v.maxCodePoints(2000),
                                                                    ),
                                                                    v.description(
                                                                      'Notes related to Overdraft fee charge cap',
                                                                    ),
                                                                  ),
                                                                ),
                                                              ),
                                                              OtherFeeType: v.optional(
                                                                v.array(
                                                                  v.pipe(
                                                                    v.object({
                                                                      Code: v.optional(
                                                                        OBCodeMnemonicSchema,
                                                                      ),
                                                                      Name: Name4Schema,
                                                                      Description:
                                                                        Description3Schema,
                                                                    }),
                                                                    v.description(
                                                                      'Other fee type code which is not available in the standard code set',
                                                                    ),
                                                                  ),
                                                                ),
                                                              ),
                                                            }),
                                                            v.description(
                                                              'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                                            ),
                                                          ),
                                                        ),
                                                      ),
                                                      OverdraftFeeChargeDetail: v.pipe(
                                                        v.array(
                                                          v.pipe(
                                                            v.object({
                                                              FeeType:
                                                                OBOverdraftFeeType1CodeSchema,
                                                              NegotiableIndicator: v.optional(
                                                                v.pipe(
                                                                  v.boolean(),
                                                                  v.description(
                                                                    'Indicates whether fee and charges are negotiable',
                                                                  ),
                                                                ),
                                                              ),
                                                              OverdraftControlIndicator: v.optional(
                                                                v.pipe(
                                                                  v.boolean(),
                                                                  v.description(
                                                                    "Indicates if the fee/charge is already covered by an 'Overdraft Control' fee or not.",
                                                                  ),
                                                                ),
                                                              ),
                                                              IncrementalBorrowingAmount:
                                                                v.optional(OBAmount11Schema),
                                                              FeeAmount:
                                                                v.optional(OBAmount12Schema),
                                                              FeeRate: v.optional(OBRate102Schema),
                                                              FeeRateType: v.optional(
                                                                OBInterestRateType1Code0Schema,
                                                              ),
                                                              ApplicationFrequency:
                                                                OBFeeFrequency1Code0Schema,
                                                              CalculationFrequency: v.optional(
                                                                OBFeeFrequency1Code1Schema,
                                                              ),
                                                              Notes: v.optional(
                                                                v.array(
                                                                  v.pipe(
                                                                    v.pipe(
                                                                      v.string(),
                                                                      v.minCodePoints(1),
                                                                      v.maxCodePoints(2000),
                                                                    ),
                                                                    v.description(
                                                                      'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                                                    ),
                                                                  ),
                                                                ),
                                                              ),
                                                              OverdraftFeeChargeCap: v.optional(
                                                                v.array(
                                                                  v.pipe(
                                                                    v.object({
                                                                      FeeType: v.pipe(
                                                                        v.array(
                                                                          v.pipe(
                                                                            v.picklist([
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
                                                                            ]),
                                                                            v.description(
                                                                              'Fee/charge type which is being capped',
                                                                            ),
                                                                          ),
                                                                        ),
                                                                        v.minLength(1),
                                                                      ),
                                                                      MinMaxType:
                                                                        OBMinMaxType1CodeSchema,
                                                                      FeeCapOccurrence:
                                                                        v.optional(Number0Schema),
                                                                      FeeCapAmount:
                                                                        v.optional(
                                                                          OBAmount10Schema,
                                                                        ),
                                                                      CappingPeriod:
                                                                        v.optional(
                                                                          OBPeriod1CodeSchema,
                                                                        ),
                                                                      Notes: v.optional(
                                                                        v.array(
                                                                          v.pipe(
                                                                            v.pipe(
                                                                              v.string(),
                                                                              v.minCodePoints(1),
                                                                              v.maxCodePoints(2000),
                                                                            ),
                                                                            v.description(
                                                                              'Notes related to Overdraft fee charge cap',
                                                                            ),
                                                                          ),
                                                                        ),
                                                                      ),
                                                                      OtherFeeType: v.optional(
                                                                        v.array(
                                                                          v.pipe(
                                                                            v.object({
                                                                              Code: v.optional(
                                                                                OBCodeMnemonicSchema,
                                                                              ),
                                                                              Name: Name4Schema,
                                                                              Description:
                                                                                Description3Schema,
                                                                            }),
                                                                            v.description(
                                                                              'Other fee type code which is not available in the standard code set',
                                                                            ),
                                                                          ),
                                                                        ),
                                                                      ),
                                                                    }),
                                                                    v.description(
                                                                      'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                                                    ),
                                                                  ),
                                                                ),
                                                              ),
                                                              OtherFeeType:
                                                                v.optional(OBOtherCodeType13Schema),
                                                              OtherFeeRateType:
                                                                v.optional(OBOtherCodeType14Schema),
                                                              OtherApplicationFrequency:
                                                                v.optional(OBOtherCodeType11Schema),
                                                              OtherCalculationFrequency:
                                                                v.optional(OBOtherCodeType12Schema),
                                                            }),
                                                            v.description(
                                                              'Details about the fees/charges',
                                                            ),
                                                          ),
                                                        ),
                                                        v.minLength(1),
                                                      ),
                                                    }),
                                                    v.description('Overdraft fees and charges'),
                                                  ),
                                                ),
                                              ),
                                            }),
                                            v.description(
                                              'Provides overdraft details for a specific tier or band',
                                            ),
                                          ),
                                        ),
                                        v.minLength(1),
                                      ),
                                      OverdraftFeesCharges: v.optional(
                                        v.array(
                                          v.pipe(
                                            v.object({
                                              OverdraftFeeChargeCap: v.optional(
                                                v.array(
                                                  v.pipe(
                                                    v.object({
                                                      FeeType: v.pipe(
                                                        v.array(
                                                          v.pipe(
                                                            v.picklist([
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
                                                            ]),
                                                            v.description(
                                                              'Fee/charge type which is being capped',
                                                            ),
                                                          ),
                                                        ),
                                                        v.minLength(1),
                                                      ),
                                                      MinMaxType: OBMinMaxType1CodeSchema,
                                                      FeeCapOccurrence: v.optional(Number0Schema),
                                                      FeeCapAmount: v.optional(OBAmount10Schema),
                                                      CappingPeriod:
                                                        v.optional(OBPeriod1CodeSchema),
                                                      Notes: v.optional(
                                                        v.array(
                                                          v.pipe(
                                                            v.pipe(
                                                              v.string(),
                                                              v.minCodePoints(1),
                                                              v.maxCodePoints(2000),
                                                            ),
                                                            v.description(
                                                              'Notes related to Overdraft fee charge cap',
                                                            ),
                                                          ),
                                                        ),
                                                      ),
                                                      OtherFeeType: v.optional(
                                                        v.array(
                                                          v.pipe(
                                                            v.object({
                                                              Code: v.optional(
                                                                OBCodeMnemonicSchema,
                                                              ),
                                                              Name: Name4Schema,
                                                              Description: Description3Schema,
                                                            }),
                                                            v.description(
                                                              'Other fee type code which is not available in the standard code set',
                                                            ),
                                                          ),
                                                        ),
                                                      ),
                                                    }),
                                                    v.description(
                                                      'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                                    ),
                                                  ),
                                                ),
                                              ),
                                              OverdraftFeeChargeDetail: v.pipe(
                                                v.array(
                                                  v.pipe(
                                                    v.object({
                                                      FeeType: OBOverdraftFeeType1CodeSchema,
                                                      NegotiableIndicator: v.optional(
                                                        v.pipe(
                                                          v.boolean(),
                                                          v.description(
                                                            'Indicates whether fee and charges are negotiable',
                                                          ),
                                                        ),
                                                      ),
                                                      OverdraftControlIndicator: v.optional(
                                                        v.pipe(
                                                          v.boolean(),
                                                          v.description(
                                                            "Indicates if the fee/charge is already covered by an 'Overdraft Control' fee or not.",
                                                          ),
                                                        ),
                                                      ),
                                                      IncrementalBorrowingAmount:
                                                        v.optional(OBAmount11Schema),
                                                      FeeAmount: v.optional(OBAmount12Schema),
                                                      FeeRate: v.optional(OBRate102Schema),
                                                      FeeRateType: v.optional(
                                                        OBInterestRateType1Code0Schema,
                                                      ),
                                                      ApplicationFrequency:
                                                        OBFeeFrequency1Code0Schema,
                                                      CalculationFrequency: v.optional(
                                                        OBFeeFrequency1Code1Schema,
                                                      ),
                                                      Notes: v.optional(
                                                        v.array(
                                                          v.pipe(
                                                            v.pipe(
                                                              v.string(),
                                                              v.minCodePoints(1),
                                                              v.maxCodePoints(2000),
                                                            ),
                                                            v.description(
                                                              'Free text for capturing any other info related to Overdraft Fees Charge Details',
                                                            ),
                                                          ),
                                                        ),
                                                      ),
                                                      OverdraftFeeChargeCap: v.optional(
                                                        v.array(
                                                          v.pipe(
                                                            v.object({
                                                              FeeType: v.pipe(
                                                                v.array(
                                                                  v.pipe(
                                                                    v.picklist([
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
                                                                    ]),
                                                                    v.description(
                                                                      'Fee/charge type which is being capped',
                                                                    ),
                                                                  ),
                                                                ),
                                                                v.minLength(1),
                                                              ),
                                                              MinMaxType: OBMinMaxType1CodeSchema,
                                                              FeeCapOccurrence:
                                                                v.optional(Number0Schema),
                                                              FeeCapAmount:
                                                                v.optional(OBAmount10Schema),
                                                              CappingPeriod:
                                                                v.optional(OBPeriod1CodeSchema),
                                                              Notes: v.optional(
                                                                v.array(
                                                                  v.pipe(
                                                                    v.pipe(
                                                                      v.string(),
                                                                      v.minCodePoints(1),
                                                                      v.maxCodePoints(2000),
                                                                    ),
                                                                    v.description(
                                                                      'Notes related to Overdraft fee charge cap',
                                                                    ),
                                                                  ),
                                                                ),
                                                              ),
                                                              OtherFeeType: v.optional(
                                                                v.array(
                                                                  v.pipe(
                                                                    v.object({
                                                                      Code: v.optional(
                                                                        OBCodeMnemonicSchema,
                                                                      ),
                                                                      Name: Name4Schema,
                                                                      Description:
                                                                        Description3Schema,
                                                                    }),
                                                                    v.description(
                                                                      'Other fee type code which is not available in the standard code set',
                                                                    ),
                                                                  ),
                                                                ),
                                                              ),
                                                            }),
                                                            v.description(
                                                              'Details about any caps (maximum charges) that apply to a particular fee/charge. Capping can either be based on an amount (in gbp), an amount (in items) or a rate.',
                                                            ),
                                                          ),
                                                        ),
                                                      ),
                                                      OtherFeeType:
                                                        v.optional(OBOtherCodeType13Schema),
                                                      OtherFeeRateType:
                                                        v.optional(OBOtherCodeType14Schema),
                                                      OtherApplicationFrequency:
                                                        v.optional(OBOtherCodeType11Schema),
                                                      OtherCalculationFrequency:
                                                        v.optional(OBOtherCodeType12Schema),
                                                    }),
                                                    v.description('Details about the fees/charges'),
                                                  ),
                                                ),
                                                v.minLength(1),
                                              ),
                                            }),
                                            v.description('Overdraft fees and charges details'),
                                          ),
                                        ),
                                      ),
                                    }),
                                    v.description('Tier band set details'),
                                  ),
                                ),
                                v.minLength(1),
                              ),
                            }),
                            v.description('Borrowing details'),
                          ),
                        ),
                        LoanInterest: v.optional(
                          v.pipe(
                            v.object({
                              Notes: v.optional(
                                v.array(
                                  v.pipe(
                                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
                                    v.description(
                                      'Optional additional notes to supplement the LoanInterest',
                                    ),
                                  ),
                                ),
                              ),
                              LoanInterestTierBandSet: v.pipe(
                                v.array(
                                  v.pipe(
                                    v.object({
                                      TierBandMethod: v.pipe(
                                        v.picklist(['INBA', 'INTI', 'INWH']),
                                        v.description(
                                          'The methodology of how credit interest is charged. It can be:-\n1. Banded\nInterest rates are banded. i.e. Increasing rate on whole balance as balance increases.\n2. Tiered\nInterest rates are tiered. i.e. increasing rate for each tier as balance increases, but interest paid on tier fixed for that tier and not on whole balance.\n3. Whole\nThe same interest rate is applied irrespective of the SME Loan balance',
                                        ),
                                      ),
                                      Identification: v.optional(
                                        v.pipe(
                                          v.pipe(
                                            v.string(),
                                            v.minCodePoints(1),
                                            v.maxCodePoints(35),
                                          ),
                                          v.description(
                                            'Loan interest tierbandset identification. Used by  loan providers for internal use purpose.',
                                          ),
                                        ),
                                      ),
                                      CalculationMethod: OBInterestCalculationMethod1CodeSchema,
                                      Notes: v.optional(
                                        v.array(
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.minCodePoints(1),
                                              v.maxCodePoints(2000),
                                            ),
                                            v.description(
                                              'Optional additional notes to supplement the Tier Band Set details',
                                            ),
                                          ),
                                        ),
                                      ),
                                      OtherCalculationMethod: v.optional(OBOtherCodeType10Schema),
                                      LoanInterestTierBand: v.pipe(
                                        v.array(
                                          v.pipe(
                                            v.object({
                                              Identification: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.minCodePoints(1),
                                                    v.maxCodePoints(35),
                                                  ),
                                                  v.description(
                                                    'Unique and unambiguous identification of a  Tier Band for a SME Loan.',
                                                  ),
                                                ),
                                              ),
                                              TierValueMinimum: v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                                                ),
                                                v.description(
                                                  'Minimum loan value for which the loan interest tier applies.',
                                                ),
                                              ),
                                              TierValueMaximum: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                                                  ),
                                                  v.description(
                                                    'Maximum loan value for which the loan interest tier applies.',
                                                  ),
                                                ),
                                              ),
                                              TierValueMinTerm: v.pipe(
                                                v.pipe(v.number(), v.integer()),
                                                v.description(
                                                  'Minimum loan term for which the loan interest tier applies.',
                                                ),
                                              ),
                                              MinTermPeriod: v.pipe(
                                                v.picklist([
                                                  'PACT',
                                                  'PDAY',
                                                  'PHYR',
                                                  'PMTH',
                                                  'PQTR',
                                                  'PWEK',
                                                  'PYER',
                                                ]),
                                                v.description(
                                                  'The unit of period (days, weeks, months etc.) of the Minimum Term',
                                                ),
                                              ),
                                              TierValueMaxTerm: v.optional(
                                                v.pipe(
                                                  v.pipe(v.number(), v.integer()),
                                                  v.description(
                                                    'Maximum loan term for which the loan interest tier applies.',
                                                  ),
                                                ),
                                              ),
                                              MaxTermPeriod: v.optional(
                                                v.pipe(
                                                  v.picklist([
                                                    'PACT',
                                                    'PDAY',
                                                    'PHYR',
                                                    'PMTH',
                                                    'PQTR',
                                                    'PWEK',
                                                    'PYER',
                                                  ]),
                                                  v.description(
                                                    'The unit of period (days, weeks, months etc.) of the Maximum Term',
                                                  ),
                                                ),
                                              ),
                                              FixedVariableInterestRateType:
                                                OBInterestFixedVariableType1CodeSchema,
                                              RepAPR: v.pipe(
                                                v.pipe(
                                                  v.string(),
                                                  v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/),
                                                ),
                                                v.description(
                                                  'The annual equivalent rate (AER) is interest that is calculated under the assumption that any interest paid is combined with the original balance and the next interest payment will be based on the slightly higher account balance. Overall, this means that interest can be compounded several times in a year depending on the number of times that interest payments are made. \nFor SME Loan, this APR is the representative APR which includes any account fees.',
                                                ),
                                              ),
                                              LoanProviderInterestRateType: v.optional(
                                                v.pipe(
                                                  v.picklist([
                                                    'INBB',
                                                    'INFR',
                                                    'INGR',
                                                    'INLR',
                                                    'INNE',
                                                    'INOT',
                                                  ]),
                                                  v.description(
                                                    'Interest rate types, other than APR, which financial institutions may use to describe the annual interest rate payable for the SME Loan.',
                                                  ),
                                                ),
                                              ),
                                              LoanProviderInterestRate: v.optional(
                                                v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/),
                                                  ),
                                                  v.description(
                                                    'Loan provider Interest for the SME Loan product',
                                                  ),
                                                ),
                                              ),
                                              Notes: v.optional(
                                                v.array(
                                                  v.pipe(
                                                    v.pipe(
                                                      v.string(),
                                                      v.minCodePoints(1),
                                                      v.maxCodePoints(2000),
                                                    ),
                                                    v.description(
                                                      'Optional additional notes to supplement the Tier Band details',
                                                    ),
                                                  ),
                                                ),
                                              ),
                                              OtherLoanProviderInterestRateType: v.optional(
                                                v.pipe(
                                                  v.object({
                                                    Code: v.optional(OBCodeMnemonicSchema),
                                                    Name: Name4Schema,
                                                    Description: Description3Schema,
                                                  }),
                                                  v.description(
                                                    'Other loan interest rate types which are not available in the standard code list',
                                                  ),
                                                ),
                                              ),
                                              LoanInterestFeesCharges: v.optional(
                                                v.array(
                                                  v.pipe(
                                                    v.object({
                                                      LoanInterestFeeChargeDetail: v.pipe(
                                                        v.array(
                                                          v.pipe(
                                                            v.object({
                                                              FeeType: OBFeeType1CodeSchema,
                                                              NegotiableIndicator: v.optional(
                                                                v.pipe(
                                                                  v.boolean(),
                                                                  v.description(
                                                                    'Fee/charge which is usually negotiable rather than a fixed amount',
                                                                  ),
                                                                ),
                                                              ),
                                                              FeeAmount:
                                                                v.optional(OBAmount13Schema),
                                                              FeeRate: v.optional(OBRate112Schema),
                                                              FeeRateType: v.optional(
                                                                OBInterestRateType1Code1Schema,
                                                              ),
                                                              ApplicationFrequency:
                                                                OBFeeFrequency1Code2Schema,
                                                              CalculationFrequency:
                                                                OBFeeFrequency1Code3Schema,
                                                              Notes: v.optional(
                                                                v.array(
                                                                  v.pipe(
                                                                    v.pipe(
                                                                      v.string(),
                                                                      v.minCodePoints(1),
                                                                      v.maxCodePoints(2000),
                                                                    ),
                                                                    v.description(
                                                                      'Optional additional notes to supplement the fee/charge details.',
                                                                    ),
                                                                  ),
                                                                ),
                                                              ),
                                                              OtherFeeType: v.optional(
                                                                OBOtherFeeChargeDetailTypeSchema,
                                                              ),
                                                              OtherFeeRateType:
                                                                v.optional(OBOtherCodeType15Schema),
                                                              OtherApplicationFrequency:
                                                                v.optional(OBOtherCodeType16Schema),
                                                              OtherCalculationFrequency:
                                                                v.optional(OBOtherCodeType17Schema),
                                                            }),
                                                            v.description(
                                                              'Other fees/charges details',
                                                            ),
                                                          ),
                                                        ),
                                                        v.minLength(1),
                                                      ),
                                                      LoanInterestFeeChargeCap: v.optional(
                                                        v.array(
                                                          v.pipe(
                                                            v.object({
                                                              FeeType: v.pipe(
                                                                v.array(
                                                                  v.pipe(
                                                                    v.picklist([
                                                                      'FEPF',
                                                                      'FTOT',
                                                                      'FYAF',
                                                                      'FYAM',
                                                                      'FYAQ',
                                                                      'FYCP',
                                                                      'FYDB',
                                                                      'FYMI',
                                                                      'FYXX',
                                                                    ]),
                                                                    v.description(
                                                                      'Fee/charge type which is being capped',
                                                                    ),
                                                                  ),
                                                                ),
                                                                v.minLength(1),
                                                              ),
                                                              MinMaxType: OBMinMaxType1CodeSchema,
                                                              FeeCapOccurrence:
                                                                v.optional(Number1Schema),
                                                              FeeCapAmount:
                                                                v.optional(OBAmount14Schema),
                                                              CappingPeriod: v.optional(
                                                                OBFeeFrequency1Code4Schema,
                                                              ),
                                                              Notes: v.optional(
                                                                v.array(
                                                                  v.pipe(
                                                                    v.pipe(
                                                                      v.string(),
                                                                      v.minCodePoints(1),
                                                                      v.maxCodePoints(2000),
                                                                    ),
                                                                    v.description(
                                                                      'Free text for adding  extra details for fee charge cap',
                                                                    ),
                                                                  ),
                                                                ),
                                                              ),
                                                              OtherFeeType: v.optional(
                                                                v.array(
                                                                  v.pipe(
                                                                    v.object({
                                                                      Code: v.optional(
                                                                        OBCodeMnemonicSchema,
                                                                      ),
                                                                      Name: Name4Schema,
                                                                      Description:
                                                                        Description3Schema,
                                                                    }),
                                                                    v.description(
                                                                      'Other fee type code which is not available in the standard code set',
                                                                    ),
                                                                  ),
                                                                ),
                                                              ),
                                                            }),
                                                            v.description(
                                                              'Details about any caps (minimum/maximum charges) that apply to a particular fee/charge',
                                                            ),
                                                          ),
                                                        ),
                                                      ),
                                                    }),
                                                    v.description(
                                                      'Contains details of fees and charges which are not associated with either LoanRepayment or features/benefits',
                                                    ),
                                                  ),
                                                ),
                                              ),
                                            }),
                                            v.description('Tier Band Details'),
                                          ),
                                        ),
                                        v.minLength(1),
                                      ),
                                      LoanInterestFeesCharges: v.optional(
                                        v.array(
                                          v.pipe(
                                            v.object({
                                              LoanInterestFeeChargeDetail: v.pipe(
                                                v.array(
                                                  v.pipe(
                                                    v.object({
                                                      FeeType: OBFeeType1CodeSchema,
                                                      NegotiableIndicator: v.optional(
                                                        v.pipe(
                                                          v.boolean(),
                                                          v.description(
                                                            'Fee/charge which is usually negotiable rather than a fixed amount',
                                                          ),
                                                        ),
                                                      ),
                                                      FeeAmount: v.optional(OBAmount13Schema),
                                                      FeeRate: v.optional(OBRate112Schema),
                                                      FeeRateType: v.optional(
                                                        OBInterestRateType1Code1Schema,
                                                      ),
                                                      ApplicationFrequency:
                                                        OBFeeFrequency1Code2Schema,
                                                      CalculationFrequency:
                                                        OBFeeFrequency1Code3Schema,
                                                      Notes: v.optional(
                                                        v.array(
                                                          v.pipe(
                                                            v.pipe(
                                                              v.string(),
                                                              v.minCodePoints(1),
                                                              v.maxCodePoints(2000),
                                                            ),
                                                            v.description(
                                                              'Optional additional notes to supplement the fee/charge details.',
                                                            ),
                                                          ),
                                                        ),
                                                      ),
                                                      OtherFeeType: v.optional(
                                                        OBOtherFeeChargeDetailTypeSchema,
                                                      ),
                                                      OtherFeeRateType:
                                                        v.optional(OBOtherCodeType15Schema),
                                                      OtherApplicationFrequency:
                                                        v.optional(OBOtherCodeType16Schema),
                                                      OtherCalculationFrequency:
                                                        v.optional(OBOtherCodeType17Schema),
                                                    }),
                                                    v.description('Other fees/charges details'),
                                                  ),
                                                ),
                                                v.minLength(1),
                                              ),
                                              LoanInterestFeeChargeCap: v.optional(
                                                v.array(
                                                  v.pipe(
                                                    v.object({
                                                      FeeType: v.pipe(
                                                        v.array(
                                                          v.pipe(
                                                            v.picklist([
                                                              'FEPF',
                                                              'FTOT',
                                                              'FYAF',
                                                              'FYAM',
                                                              'FYAQ',
                                                              'FYCP',
                                                              'FYDB',
                                                              'FYMI',
                                                              'FYXX',
                                                            ]),
                                                            v.description(
                                                              'Fee/charge type which is being capped',
                                                            ),
                                                          ),
                                                        ),
                                                        v.minLength(1),
                                                      ),
                                                      MinMaxType: OBMinMaxType1CodeSchema,
                                                      FeeCapOccurrence: v.optional(Number1Schema),
                                                      FeeCapAmount: v.optional(OBAmount14Schema),
                                                      CappingPeriod: v.optional(
                                                        OBFeeFrequency1Code4Schema,
                                                      ),
                                                      Notes: v.optional(
                                                        v.array(
                                                          v.pipe(
                                                            v.pipe(
                                                              v.string(),
                                                              v.minCodePoints(1),
                                                              v.maxCodePoints(2000),
                                                            ),
                                                            v.description(
                                                              'Free text for adding  extra details for fee charge cap',
                                                            ),
                                                          ),
                                                        ),
                                                      ),
                                                      OtherFeeType: v.optional(
                                                        v.array(
                                                          v.pipe(
                                                            v.object({
                                                              Code: v.optional(
                                                                OBCodeMnemonicSchema,
                                                              ),
                                                              Name: Name4Schema,
                                                              Description: Description3Schema,
                                                            }),
                                                            v.description(
                                                              'Other fee type code which is not available in the standard code set',
                                                            ),
                                                          ),
                                                        ),
                                                      ),
                                                    }),
                                                    v.description(
                                                      'Details about any caps (minimum/maximum charges) that apply to a particular fee/charge',
                                                    ),
                                                  ),
                                                ),
                                              ),
                                            }),
                                            v.description(
                                              'Contains details of fees and charges which are not associated with either LoanRepayment or features/benefits',
                                            ),
                                          ),
                                        ),
                                      ),
                                    }),
                                    v.description(
                                      'The group of tiers or bands for which debit interest can be applied.',
                                    ),
                                  ),
                                ),
                                v.minLength(1),
                              ),
                            }),
                            v.description(
                              'Details about the interest that may be payable to the SME Loan holders',
                            ),
                          ),
                        ),
                        Repayment: v.optional(
                          v.pipe(
                            v.partial(
                              v.object({
                                RepaymentType: v.pipe(
                                  v.picklist([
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
                                  ]),
                                  v.description('Repayment type'),
                                ),
                                RepaymentFrequency: v.pipe(
                                  v.picklist([
                                    'SMDA',
                                    'SMFL',
                                    'SMFO',
                                    'SMHY',
                                    'SMMO',
                                    'SMOT',
                                    'SMQU',
                                    'SMWE',
                                    'SMYE',
                                  ]),
                                  v.description('Repayment frequency'),
                                ),
                                AmountType: v.pipe(
                                  v.picklist([
                                    'RABD',
                                    'RABL',
                                    'RACI',
                                    'RAFC',
                                    'RAIO',
                                    'RALT',
                                    'USOT',
                                  ]),
                                  v.description(
                                    'The repayment is for paying just the interest only or both interest and capital or bullet amount or balance to date etc',
                                  ),
                                ),
                                Notes: v.array(
                                  v.pipe(
                                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2000)),
                                    v.description(
                                      'Optional additional notes to supplement the Repayment',
                                    ),
                                  ),
                                ),
                                OtherRepaymentType: v.pipe(
                                  v.object({
                                    Code: v.optional(OBCodeMnemonicSchema),
                                    Name: Name4Schema,
                                    Description: Description3Schema,
                                  }),
                                  v.description(
                                    'Other repayment type which is not in the standard code list',
                                  ),
                                ),
                                OtherRepaymentFrequency: v.pipe(
                                  v.object({
                                    Code: v.optional(OBCodeMnemonicSchema),
                                    Name: Name4Schema,
                                    Description: Description3Schema,
                                  }),
                                  v.description(
                                    'Other repayment frequency which is not in the standard code list',
                                  ),
                                ),
                                OtherAmountType: v.pipe(
                                  v.object({
                                    Code: v.optional(OBCodeMnemonicSchema),
                                    Name: Name4Schema,
                                    Description: Description3Schema,
                                  }),
                                  v.description(
                                    'Other amount type which is not in the standard code list',
                                  ),
                                ),
                                RepaymentFeeCharges: v.pipe(
                                  v.object({
                                    RepaymentFeeChargeDetail: v.pipe(
                                      v.array(
                                        v.pipe(
                                          v.object({
                                            FeeType: OBFeeType1CodeSchema,
                                            NegotiableIndicator: v.optional(
                                              v.pipe(
                                                v.boolean(),
                                                v.description(
                                                  'Fee/charge which is usually negotiable rather than a fixed amount',
                                                ),
                                              ),
                                            ),
                                            FeeAmount: v.optional(OBAmount13Schema),
                                            FeeRate: v.optional(OBRate112Schema),
                                            FeeRateType: v.optional(OBInterestRateType1Code1Schema),
                                            ApplicationFrequency: OBFeeFrequency1Code2Schema,
                                            CalculationFrequency: OBFeeFrequency1Code3Schema,
                                            Notes: v.optional(
                                              v.array(
                                                v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.minCodePoints(1),
                                                    v.maxCodePoints(2000),
                                                  ),
                                                  v.description(
                                                    'Optional additional notes to supplement the fee/charge details.',
                                                  ),
                                                ),
                                              ),
                                            ),
                                            OtherFeeType: v.optional(
                                              OBOtherFeeChargeDetailTypeSchema,
                                            ),
                                            OtherFeeRateType: v.optional(OBOtherCodeType18Schema),
                                            OtherApplicationFrequency:
                                              v.optional(OBOtherCodeType16Schema),
                                            OtherCalculationFrequency:
                                              v.optional(OBOtherCodeType17Schema),
                                          }),
                                          v.description(
                                            'Details about specific fees/charges that are applied for repayment',
                                          ),
                                        ),
                                      ),
                                      v.minLength(1),
                                    ),
                                    RepaymentFeeChargeCap: v.optional(
                                      v.array(
                                        v.pipe(
                                          v.object({
                                            FeeType: v.pipe(
                                              v.array(
                                                v.pipe(
                                                  v.picklist([
                                                    'FEPF',
                                                    'FTOT',
                                                    'FYAF',
                                                    'FYAM',
                                                    'FYAQ',
                                                    'FYCP',
                                                    'FYDB',
                                                    'FYMI',
                                                    'FYXX',
                                                  ]),
                                                  v.description(
                                                    'Fee/charge type which is being capped',
                                                  ),
                                                ),
                                              ),
                                              v.minLength(1),
                                            ),
                                            MinMaxType: OBMinMaxType1CodeSchema,
                                            FeeCapOccurrence: v.optional(Number1Schema),
                                            FeeCapAmount: v.optional(OBAmount14Schema),
                                            CappingPeriod: v.optional(OBPeriod1CodeSchema),
                                            Notes: v.optional(
                                              v.array(
                                                v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.minCodePoints(1),
                                                    v.maxCodePoints(2000),
                                                  ),
                                                  v.description(
                                                    'Free text for adding  extra details for fee charge cap',
                                                  ),
                                                ),
                                              ),
                                            ),
                                            OtherFeeType: v.optional(
                                              v.array(
                                                v.pipe(
                                                  v.object({
                                                    Code: v.optional(OBCodeMnemonicSchema),
                                                    Name: Name4Schema,
                                                    Description: Description3Schema,
                                                  }),
                                                  v.description(
                                                    'Other fee type code which is not available in the standard code set',
                                                  ),
                                                ),
                                              ),
                                            ),
                                          }),
                                          v.description(
                                            'RepaymentFeeChargeCap sets daily, weekly, monthly, yearly limits on the fees that are charged',
                                          ),
                                        ),
                                      ),
                                    ),
                                  }),
                                  v.description(
                                    'Applicable fee/charges for repayment such as prepayment, full early repayment or non repayment.',
                                  ),
                                ),
                                RepaymentHoliday: v.array(
                                  v.pipe(
                                    v.partial(
                                      v.object({
                                        MaxHolidayLength: v.pipe(
                                          v.pipe(v.number(), v.integer()),
                                          v.description(
                                            'The maximum length/duration of a Repayment Holiday',
                                          ),
                                        ),
                                        MaxHolidayPeriod: v.pipe(
                                          v.picklist([
                                            'PACT',
                                            'PDAY',
                                            'PHYR',
                                            'PMTH',
                                            'PQTR',
                                            'PWEK',
                                            'PYER',
                                          ]),
                                          v.description(
                                            'The unit of period (days, weeks, months etc.) of the repayment holiday',
                                          ),
                                        ),
                                        Notes: v.array(
                                          v.pipe(
                                            v.pipe(
                                              v.string(),
                                              v.minCodePoints(1),
                                              v.maxCodePoints(2000),
                                            ),
                                            v.description(
                                              'Free text for adding details for repayment holiday',
                                            ),
                                          ),
                                        ),
                                      }),
                                    ),
                                    v.description('Details of capital repayment holiday if any'),
                                  ),
                                ),
                              }),
                            ),
                            v.description('Repayment details of the Loan product'),
                          ),
                        ),
                        OtherFeesCharges: v.optional(
                          v.array(
                            v.pipe(
                              v.object({
                                TariffType: v.optional(
                                  v.pipe(
                                    v.picklist(['TTEL', 'TTMX', 'TTOT']),
                                    v.description('TariffType which defines the fee and charges.'),
                                  ),
                                ),
                                TariffName: v.optional(
                                  v.pipe(
                                    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
                                    v.description('Name of the tariff'),
                                  ),
                                ),
                                OtherTariffType: v.optional(
                                  v.pipe(
                                    v.object({
                                      Code: v.optional(OBCodeMnemonicSchema),
                                      Name: Name4Schema,
                                      Description: Description3Schema,
                                    }),
                                    v.description(
                                      'Other tariff type which is not in the standard list.',
                                    ),
                                  ),
                                ),
                                FeeChargeDetail: v.pipe(
                                  v.array(
                                    v.pipe(
                                      v.object({
                                        FeeCategory: OBFeeCategory1CodeSchema,
                                        FeeType: OBFeeType1CodeSchema,
                                        NegotiableIndicator: v.optional(
                                          v.pipe(
                                            v.boolean(),
                                            v.description(
                                              'Fee/charge which is usually negotiable rather than a fixed amount',
                                            ),
                                          ),
                                        ),
                                        FeeAmount: v.optional(OBAmount13Schema),
                                        FeeRate: v.optional(OBRate112Schema),
                                        FeeRateType: v.optional(OBInterestRateType1Code1Schema),
                                        ApplicationFrequency: OBFeeFrequency1Code2Schema,
                                        CalculationFrequency: v.optional(
                                          OBFeeFrequency1Code3Schema,
                                        ),
                                        Notes: v.optional(
                                          v.array(
                                            v.pipe(
                                              v.pipe(
                                                v.string(),
                                                v.minCodePoints(1),
                                                v.maxCodePoints(2000),
                                              ),
                                              v.description(
                                                'Optional additional notes to supplement the fee/charge details.',
                                              ),
                                            ),
                                          ),
                                        ),
                                        FeeChargeCap: v.optional(
                                          v.array(
                                            v.pipe(
                                              v.object({
                                                FeeType: v.pipe(
                                                  v.array(
                                                    v.pipe(
                                                      v.picklist([
                                                        'FEPF',
                                                        'FTOT',
                                                        'FYAF',
                                                        'FYAM',
                                                        'FYAQ',
                                                        'FYCP',
                                                        'FYDB',
                                                        'FYMI',
                                                        'FYXX',
                                                      ]),
                                                      v.description(
                                                        'Fee/charge type which is being capped',
                                                      ),
                                                    ),
                                                  ),
                                                  v.minLength(1),
                                                ),
                                                MinMaxType: OBMinMaxType1CodeSchema,
                                                FeeCapOccurrence: v.optional(Number1Schema),
                                                FeeCapAmount: v.optional(OBAmount14Schema),
                                                CappingPeriod: v.optional(OBPeriod1CodeSchema),
                                                Notes: v.optional(
                                                  v.array(
                                                    v.pipe(
                                                      v.pipe(
                                                        v.string(),
                                                        v.minCodePoints(1),
                                                        v.maxCodePoints(2000),
                                                      ),
                                                      v.description(
                                                        'Free text for adding  extra details for fee charge cap',
                                                      ),
                                                    ),
                                                  ),
                                                ),
                                                OtherFeeType: v.optional(
                                                  v.array(
                                                    v.pipe(
                                                      v.object({
                                                        Code: v.optional(OBCodeMnemonicSchema),
                                                        Name: Name4Schema,
                                                        Description: Description3Schema,
                                                      }),
                                                      v.description(
                                                        'Other fee type code which is not available in the standard code set',
                                                      ),
                                                    ),
                                                  ),
                                                ),
                                              }),
                                              v.description(
                                                'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
                                              ),
                                            ),
                                          ),
                                        ),
                                        OtherFeeCategoryType: v.optional(OBOtherCodeType10Schema),
                                        OtherFeeType: v.optional(OBOtherFeeChargeDetailTypeSchema),
                                        OtherFeeRateType: v.optional(OBOtherCodeType18Schema),
                                        OtherApplicationFrequency:
                                          v.optional(OBOtherCodeType16Schema),
                                        OtherCalculationFrequency:
                                          v.optional(OBOtherCodeType17Schema),
                                        FeeApplicableRange: v.optional(
                                          v.pipe(
                                            v.partial(
                                              v.object({
                                                MinimumAmount: v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                                                  ),
                                                  v.description(
                                                    'Minimum Amount on which fee/charge is applicable (where it is expressed as an amount)',
                                                  ),
                                                ),
                                                MaximumAmount: v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^(-?\d{1,14}){1}(\.\d{1,4}){0,1}$/),
                                                  ),
                                                  v.description(
                                                    'Maximum Amount on which fee is applicable (where it is expressed as an amount)',
                                                  ),
                                                ),
                                                MinimumRate: v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/),
                                                  ),
                                                  v.description(
                                                    'Minimum rate on which fee/charge is applicable(where it is expressed as a rate)',
                                                  ),
                                                ),
                                                MaximumRate: v.pipe(
                                                  v.pipe(
                                                    v.string(),
                                                    v.regex(/^(-?\d{1,3}){1}(\.\d{1,4}){0,1}$/),
                                                  ),
                                                  v.description(
                                                    'Maximum rate on which fee/charge is applicable(where it is expressed as a rate)',
                                                  ),
                                                ),
                                              }),
                                            ),
                                            v.description(
                                              'Range or amounts or rates for which the fee/charge applies',
                                            ),
                                          ),
                                        ),
                                      }),
                                      v.description('Other fees/charges details'),
                                    ),
                                  ),
                                  v.minLength(1),
                                ),
                                FeeChargeCap: v.optional(
                                  v.array(
                                    v.pipe(
                                      v.object({
                                        FeeType: v.pipe(
                                          v.array(
                                            v.pipe(
                                              v.picklist([
                                                'FEPF',
                                                'FTOT',
                                                'FYAF',
                                                'FYAM',
                                                'FYAQ',
                                                'FYCP',
                                                'FYDB',
                                                'FYMI',
                                                'FYXX',
                                              ]),
                                              v.description(
                                                'Fee/charge type which is being capped',
                                              ),
                                            ),
                                          ),
                                          v.minLength(1),
                                        ),
                                        MinMaxType: OBMinMaxType1CodeSchema,
                                        FeeCapOccurrence: v.optional(Number1Schema),
                                        FeeCapAmount: v.optional(OBAmount14Schema),
                                        CappingPeriod: v.optional(OBPeriod1CodeSchema),
                                        Notes: v.optional(
                                          v.array(
                                            v.pipe(
                                              v.pipe(
                                                v.string(),
                                                v.minCodePoints(1),
                                                v.maxCodePoints(2000),
                                              ),
                                              v.description(
                                                'Free text for adding  extra details for fee charge cap',
                                              ),
                                            ),
                                          ),
                                        ),
                                        OtherFeeType: v.optional(
                                          v.array(
                                            v.pipe(
                                              v.object({
                                                Code: v.optional(OBCodeMnemonicSchema),
                                                Name: Name4Schema,
                                                Description: Description3Schema,
                                              }),
                                              v.description(
                                                'Other fee type code which is not available in the standard code set',
                                              ),
                                            ),
                                          ),
                                        ),
                                      }),
                                      v.description(
                                        'Details about any caps (maximum charges) that apply to a particular or group of fee/charge',
                                      ),
                                    ),
                                  ),
                                ),
                              }),
                              v.description(
                                'Contains details of fees and charges which are not associated with either Overdraft or features/benefits',
                              ),
                            ),
                          ),
                        ),
                        SupplementaryData: v.optional(OBSupplementaryData1Schema),
                      }),
                      v.description(
                        'This field provides extension to the ProductType enumeration. If ProductType - "Other" is chosen, this field must be populated with name, and description for ASPSP specific product type.',
                      ),
                    ),
                  ),
                  BCA: v.optional(OBBCAData1Schema),
                  PCA: v.optional(OBPCAData1Schema),
                }),
                v.description('Product details associated with the Account'),
              ),
            ),
          }),
        ),
        v.description('Aligning with the read write specs structure.'),
      ),
      Links: v.optional(LinksSchema),
      Meta: v.optional(MetaSchema),
    }),
    v.description('Product details of Other Product which is not available in the standard list'),
  ),
  v.metadata({ ref: 'OBReadProduct2' }),
)

export type OBReadProduct2 = v.InferOutput<typeof OBReadProduct2Schema>

export const ScheduledPaymentIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
    v.description(
      'A unique and immutable identifier used to identify the scheduled payment resource. This identifier has no meaning to the account owner.',
    ),
    v.metadata({ examples: ['SP03'] }),
  ),
  v.metadata({ ref: 'ScheduledPaymentId' }),
)

export type ScheduledPaymentId = v.InferOutput<typeof ScheduledPaymentIdSchema>

export const ScheduledPaymentDateTimeSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description(
      'The date on which the scheduled payment will be made. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    v.metadata({ examples: ['2017-07-12T00:00:00+00:00'] }),
  ),
  v.metadata({ ref: 'ScheduledPaymentDateTime' }),
)

export type ScheduledPaymentDateTime = v.InferOutput<typeof ScheduledPaymentDateTimeSchema>

export const OBScheduledPayment3Schema = v.pipe(
  v.strictObject({
    AccountId: AccountIdSchema,
    ScheduledPaymentId: v.optional(ScheduledPaymentIdSchema),
    ScheduledPaymentDateTime: ScheduledPaymentDateTimeSchema,
    ScheduledType: OBInternalScheduleType1CodeSchema,
    Reference: v.optional(ReferenceSchema),
    DebtorReference: v.optional(DebtorReferenceSchema),
    InstructedAmount: OBActiveOrHistoricCurrencyAndAmount1Schema,
    CreditorAgent: v.optional(OBBranchAndFinancialInstitutionIdentification51Schema),
    CreditorAccount: v.optional(OBCashAccount51Schema),
  }),
  v.metadata({ ref: 'OBScheduledPayment3' }),
)

export type OBScheduledPayment3 = v.InferOutput<typeof OBScheduledPayment3Schema>

export const OBReadScheduledPayment3Schema = v.pipe(
  v.strictObject({
    Data: v.partial(v.object({ ScheduledPayment: v.array(OBScheduledPayment3Schema) })),
    Links: v.optional(LinksSchema),
    Meta: v.optional(MetaSchema),
  }),
  v.metadata({ ref: 'OBReadScheduledPayment3' }),
)

export type OBReadScheduledPayment3 = v.InferOutput<typeof OBReadScheduledPayment3Schema>

export const StandingOrderIdSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
    v.description(
      'A unique and immutable identifier used to identify the standing order resource. This identifier has no meaning to the account owner.',
    ),
    v.metadata({ examples: ['Ben5'] }),
  ),
  v.metadata({ ref: 'StandingOrderId' }),
)

export type StandingOrderId = v.InferOutput<typeof StandingOrderIdSchema>

export const OBStandingOrder6Schema = v.pipe(
  v.strictObject({
    AccountId: AccountIdSchema,
    StandingOrderId: v.optional(StandingOrderIdSchema),
    NextPaymentDateTime: v.optional(NextPaymentDateTimeSchema),
    LastPaymentDateTime: v.optional(LastPaymentDateTimeSchema),
    NumberOfPayments: v.optional(NumberOfPaymentsSchema),
    StandingOrderStatusCode: v.optional(ExternalMandateStatus1CodeSchema),
    FirstPaymentAmount: v.optional(OBActiveOrHistoricCurrencyAndAmount2Schema),
    NextPaymentAmount: v.optional(OBActiveOrHistoricCurrencyAndAmount3Schema),
    LastPaymentAmount: v.optional(OBActiveOrHistoricCurrencyAndAmount11Schema),
    FinalPaymentAmount: v.optional(OBActiveOrHistoricCurrencyAndAmount4Schema),
    CreditorAgent: v.optional(OBBranchAndFinancialInstitutionIdentification51Schema),
    CreditorAccount: v.optional(OBCashAccount51Schema),
    SupplementaryData: v.optional(OBSupplementaryData1Schema),
    MandateRelatedInformation: v.optional(OBMandateRelatedInformation1Schema),
    RemittanceInformation: v.optional(OBRemittanceInformation2Schema),
  }),
  v.metadata({ ref: 'OBStandingOrder6' }),
)

export type OBStandingOrder6 = v.InferOutput<typeof OBStandingOrder6Schema>

export const OBReadStandingOrder6Schema = v.pipe(
  v.strictObject({
    Data: v.partial(v.object({ StandingOrder: v.array(OBStandingOrder6Schema) })),
    Links: v.optional(LinksSchema),
    Meta: v.optional(MetaSchema),
  }),
  v.metadata({ ref: 'OBReadStandingOrder6' }),
)

export type OBReadStandingOrder6 = v.InferOutput<typeof OBReadStandingOrder6Schema>

export const OBReadStatement2Schema = v.pipe(
  v.strictObject({
    Data: OBReadDataStatement2Schema,
    Links: v.optional(LinksSchema),
    Meta: v.optional(MetaSchema),
  }),
  v.metadata({ ref: 'OBReadStatement2' }),
)

export type OBReadStatement2 = v.InferOutput<typeof OBReadStatement2Schema>

export const OBReadTransaction6Schema = v.pipe(
  v.strictObject({
    Data: OBReadDataTransaction6Schema,
    Links: v.optional(LinksSchema),
    Meta: v.optional(MetaSchema),
  }),
  v.metadata({ ref: 'OBReadTransaction6' }),
)

export type OBReadTransaction6 = v.InferOutput<typeof OBReadTransaction6Schema>

export const OBScheduledPayment3BasicSchema = v.pipe(
  v.strictObject({
    AccountId: AccountIdSchema,
    ScheduledPaymentId: v.optional(ScheduledPaymentIdSchema),
    ScheduledPaymentDateTime: ScheduledPaymentDateTimeSchema,
    ScheduledType: OBInternalScheduleType1CodeSchema,
    Reference: v.optional(ReferenceSchema),
    DebtorReference: v.optional(DebtorReferenceSchema),
    InstructedAmount: OBActiveOrHistoricCurrencyAndAmount1Schema,
  }),
  v.metadata({ ref: 'OBScheduledPayment3Basic' }),
)

export type OBScheduledPayment3Basic = v.InferOutput<typeof OBScheduledPayment3BasicSchema>

export const OBScheduledPayment3DetailSchema = v.pipe(
  v.strictObject({
    AccountId: AccountIdSchema,
    ScheduledPaymentId: v.optional(ScheduledPaymentIdSchema),
    ScheduledPaymentDateTime: ScheduledPaymentDateTimeSchema,
    ScheduledType: OBInternalScheduleType1CodeSchema,
    Reference: v.optional(ReferenceSchema),
    DebtorReference: v.optional(DebtorReferenceSchema),
    InstructedAmount: OBActiveOrHistoricCurrencyAndAmount1Schema,
    CreditorAgent: v.optional(OBBranchAndFinancialInstitutionIdentification51Schema),
    CreditorAccount: OBCashAccount51Schema,
  }),
  v.metadata({ ref: 'OBScheduledPayment3Detail' }),
)

export type OBScheduledPayment3Detail = v.InferOutput<typeof OBScheduledPayment3DetailSchema>

export const OBStandingOrder6BasicSchema = v.pipe(
  v.strictObject({
    AccountId: AccountIdSchema,
    StandingOrderId: v.optional(StandingOrderIdSchema),
    NextPaymentDateTime: v.optional(NextPaymentDateTimeSchema),
    LastPaymentDateTime: v.optional(LastPaymentDateTimeSchema),
    NumberOfPayments: v.optional(NumberOfPaymentsSchema),
    StandingOrderStatusCode: v.optional(ExternalMandateStatus1CodeSchema),
    FirstPaymentAmount: v.optional(OBActiveOrHistoricCurrencyAndAmount2Schema),
    NextPaymentAmount: v.optional(OBActiveOrHistoricCurrencyAndAmount3Schema),
    LastPaymentAmount: v.optional(OBActiveOrHistoricCurrencyAndAmount11Schema),
    FinalPaymentAmount: v.optional(OBActiveOrHistoricCurrencyAndAmount4Schema),
    SupplementaryData: v.optional(OBSupplementaryData1Schema),
    MandateRelatedInformation: v.optional(OBMandateRelatedInformation1Schema),
    RemittanceInformation: v.optional(OBRemittanceInformation2Schema),
  }),
  v.metadata({ ref: 'OBStandingOrder6Basic' }),
)

export type OBStandingOrder6Basic = v.InferOutput<typeof OBStandingOrder6BasicSchema>

export const OBStandingOrder6DetailSchema = v.pipe(
  v.strictObject({
    AccountId: AccountIdSchema,
    StandingOrderId: v.optional(StandingOrderIdSchema),
    NextPaymentDateTime: v.optional(NextPaymentDateTimeSchema),
    LastPaymentDateTime: v.optional(LastPaymentDateTimeSchema),
    NumberOfPayments: v.optional(NumberOfPaymentsSchema),
    StandingOrderStatusCode: v.optional(ExternalMandateStatus1CodeSchema),
    FirstPaymentAmount: v.optional(OBActiveOrHistoricCurrencyAndAmount2Schema),
    NextPaymentAmount: v.optional(OBActiveOrHistoricCurrencyAndAmount3Schema),
    LastPaymentAmount: v.optional(OBActiveOrHistoricCurrencyAndAmount11Schema),
    FinalPaymentAmount: v.optional(OBActiveOrHistoricCurrencyAndAmount4Schema),
    CreditorAgent: v.optional(OBBranchAndFinancialInstitutionIdentification51Schema),
    CreditorAccount: OBCashAccount51Schema,
    SupplementaryData: v.optional(OBSupplementaryData1Schema),
    MandateRelatedInformation: v.optional(OBMandateRelatedInformation1Schema),
    RemittanceInformation: v.optional(OBRemittanceInformation2Schema),
  }),
  v.metadata({ ref: 'OBStandingOrder6Detail' }),
)

export type OBStandingOrder6Detail = v.InferOutput<typeof OBStandingOrder6DetailSchema>

export const OBStatement2BasicSchema = v.pipe(
  v.pipe(
    v.strictObject({
      AccountId: AccountIdSchema,
      StatementId: v.optional(StatementIdSchema),
      StatementReference: v.optional(StatementReferenceSchema),
      Type: OBInternalStatementType1CodeSchema,
      StartDateTime: StartDateTimeSchema,
      EndDateTime: EndDateTimeSchema,
      CreationDateTime: CreationDateTimeSchema,
      StatementDescription: v.optional(
        v.array(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
            v.description('Other descriptions that may be available for the statement resource.'),
          ),
        ),
      ),
      StatementBenefit: v.optional(
        v.array(
          v.pipe(
            v.object({
              Type: OBInternalStatementBenefitType1CodeSchema,
              Amount: OBActiveOrHistoricCurrencyAndAmount5Schema,
            }),
            v.description(
              'Set of elements used to provide details of a benefit or reward amount for the statement resource.',
            ),
          ),
        ),
      ),
      StatementFee: v.optional(
        v.array(
          v.pipe(
            v.object({
              Description: v.optional(Description1Schema),
              CreditDebitIndicator: OBCreditDebitCode0Schema,
              Type: OBInternalStatementFeeType1CodeSchema,
              Rate: v.optional(OBRate10Schema),
              RateType: v.optional(OBInternalStatementFeeRateType1CodeSchema),
              Frequency: v.optional(OBInternalStatementFeeFrequency1CodeSchema),
              Amount: OBActiveOrHistoricCurrencyAndAmount6Schema,
            }),
            v.description(
              'Set of elements used to provide details of a fee for the statement resource.',
            ),
          ),
        ),
      ),
      StatementInterest: v.optional(
        v.array(
          v.pipe(
            v.object({
              Description: v.optional(Description2Schema),
              CreditDebitIndicator: OBCreditDebitCode0Schema,
              Type: OBInternalStatementInterestType1CodeSchema,
              Rate: v.optional(OBRate11Schema),
              RateType: v.optional(OBInternalStatementInterestRateType1CodeSchema),
              Frequency: v.optional(OBInternalStatementInterestFrequency1CodeSchema),
              Amount: OBActiveOrHistoricCurrencyAndAmount7Schema,
            }),
            v.description(
              'Set of elements used to provide details of a generic interest amount related to the statement resource.',
            ),
          ),
        ),
      ),
      StatementDateTime: v.optional(
        v.array(
          v.pipe(
            v.object({
              DateTime: DateTimeSchema,
              Type: OBInternalStatementDateTimeType1CodeSchema,
            }),
            v.description(
              'Set of elements used to provide details of a generic date time for the statement resource.',
            ),
          ),
        ),
      ),
      StatementRate: v.optional(
        v.array(
          v.pipe(
            v.object({ Rate: RateSchema, Type: OBInternalStatementRateType1CodeSchema }),
            v.description(
              'Set of elements used to provide details of a generic rate related to the statement resource.',
            ),
          ),
        ),
      ),
      StatementValue: v.optional(
        v.array(
          v.pipe(
            v.object({ Value: ValueSchema, Type: OBInternalStatementValueType1CodeSchema }),
            v.description(
              'Set of elements used to provide details of a generic number value related to the statement resource.',
            ),
          ),
        ),
      ),
      TotalValue: v.optional(
        v.pipe(
          v.object({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCode1Schema,
          }),
          v.description('Combined sum of all Amounts in the accounts base currency'),
        ),
      ),
    }),
    v.description('Provides further details on a statement resource.'),
  ),
  v.metadata({ ref: 'OBStatement2Basic' }),
)

export type OBStatement2Basic = v.InferOutput<typeof OBStatement2BasicSchema>

export const OBStatement2DetailSchema = v.pipe(
  v.pipe(
    v.strictObject({
      AccountId: AccountIdSchema,
      StatementId: v.optional(StatementIdSchema),
      StatementReference: v.optional(StatementReferenceSchema),
      Type: OBInternalStatementType1CodeSchema,
      StartDateTime: StartDateTimeSchema,
      EndDateTime: EndDateTimeSchema,
      CreationDateTime: CreationDateTimeSchema,
      StatementDescription: v.optional(
        v.array(
          v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
            v.description('Other descriptions that may be available for the statement resource.'),
          ),
        ),
      ),
      StatementBenefit: v.optional(
        v.array(
          v.pipe(
            v.object({
              Type: OBInternalStatementBenefitType1CodeSchema,
              Amount: OBActiveOrHistoricCurrencyAndAmount5Schema,
            }),
            v.description(
              'Set of elements used to provide details of a benefit or reward amount for the statement resource.',
            ),
          ),
        ),
      ),
      StatementFee: v.optional(
        v.array(
          v.pipe(
            v.object({
              Description: v.optional(Description1Schema),
              CreditDebitIndicator: OBCreditDebitCode0Schema,
              Type: OBInternalStatementFeeType1CodeSchema,
              Rate: v.optional(OBRate10Schema),
              RateType: v.optional(OBInternalStatementFeeRateType1CodeSchema),
              Frequency: v.optional(OBInternalStatementFeeFrequency1CodeSchema),
              Amount: OBActiveOrHistoricCurrencyAndAmount6Schema,
            }),
            v.description(
              'Set of elements used to provide details of a fee for the statement resource.',
            ),
          ),
        ),
      ),
      StatementInterest: v.optional(
        v.array(
          v.pipe(
            v.object({
              Description: v.optional(Description2Schema),
              CreditDebitIndicator: OBCreditDebitCode0Schema,
              Type: OBInternalStatementInterestType1CodeSchema,
              Rate: v.optional(OBRate11Schema),
              RateType: v.optional(OBInternalStatementInterestRateType1CodeSchema),
              Frequency: v.optional(OBInternalStatementInterestFrequency1CodeSchema),
              Amount: OBActiveOrHistoricCurrencyAndAmount7Schema,
            }),
            v.description(
              'Set of elements used to provide details of a generic interest amount related to the statement resource.',
            ),
          ),
        ),
      ),
      StatementAmount: v.optional(
        v.array(
          v.pipe(
            v.object({
              CreditDebitIndicator: OBCreditDebitCode0Schema,
              Type: OBInternalStatementAmountType1CodeSchema,
              Amount: OBActiveOrHistoricCurrencyAndAmount8Schema,
              LocalAmount: v.optional(
                v.pipe(
                  v.object({
                    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                    Currency: ActiveOrHistoricCurrencyCode1Schema,
                    SubType: v.pipe(
                      v.optional(v.picklist(['BCUR', 'LCUR']), 'LCUR'),
                      v.description(
                        'The amount in the local market currency for which the asset is held. Default is Local Currency (LCUR) if not specified',
                      ),
                    ),
                  }),
                  v.description(
                    'Optional component providing the equivalent of Amount in local currency.',
                  ),
                ),
              ),
            }),
            v.description(
              'Set of elements used to provide details of a generic amount for the statement resource.',
            ),
          ),
        ),
      ),
      StatementDateTime: v.optional(
        v.array(
          v.pipe(
            v.object({
              DateTime: DateTimeSchema,
              Type: OBInternalStatementDateTimeType1CodeSchema,
            }),
            v.description(
              'Set of elements used to provide details of a generic date time for the statement resource.',
            ),
          ),
        ),
      ),
      StatementRate: v.optional(
        v.array(
          v.pipe(
            v.object({ Rate: RateSchema, Type: OBInternalStatementRateType1CodeSchema }),
            v.description(
              'Set of elements used to provide details of a generic rate related to the statement resource.',
            ),
          ),
        ),
      ),
      StatementValue: v.optional(
        v.array(
          v.pipe(
            v.object({ Value: ValueSchema, Type: OBInternalStatementValueType1CodeSchema }),
            v.description(
              'Set of elements used to provide details of a generic number value related to the statement resource.',
            ),
          ),
        ),
      ),
      TotalValue: v.optional(
        v.pipe(
          v.object({
            Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
            Currency: ActiveOrHistoricCurrencyCode1Schema,
          }),
          v.description('Combined sum of all Amounts in the accounts base currency'),
        ),
      ),
    }),
    v.description('Provides further details on a statement resource.'),
  ),
  v.metadata({ ref: 'OBStatement2Detail' }),
)

export type OBStatement2Detail = v.InferOutput<typeof OBStatement2DetailSchema>

export const OBTransaction6BasicSchema = v.pipe(
  v.pipe(
    v.strictObject({
      AccountId: AccountIdSchema,
      TransactionId: v.optional(TransactionIdSchema),
      TransactionReference: v.optional(TransactionReferenceSchema),
      StatementReference: v.optional(v.array(StatementReferenceSchema)),
      CreditDebitIndicator: OBCreditDebitCode1Schema,
      Status: ExternalEntryStatus1CodeSchema,
      TransactionMutability: v.optional(OBInternalTransactionMutability1CodeSchema),
      BookingDateTime: BookingDateTimeSchema,
      ValueDateTime: v.optional(ValueDateTimeSchema),
      AddressLine: v.optional(AddressLineSchema),
      Amount: OBActiveOrHistoricCurrencyAndAmount9Schema,
      ChargeAmount: v.optional(OBActiveOrHistoricCurrencyAndAmount10Schema),
      CurrencyExchange: v.optional(OBCurrencyExchange5Schema),
      BankTransactionCode: v.optional(OBBankTransactionCodeStructure1Schema),
      ProprietaryBankTransactionCode: v.optional(ProprietaryBankTransactionCodeStructure1Schema),
      ExtendedProprietaryBankTransactionCodes: v.optional(
        v.array(OBExtendedProprietaryBankTransactionCodeSchema),
      ),
      CardInstrument: v.optional(OBTransactionCardInstrument1Schema),
      SupplementaryData: v.optional(OBSupplementaryData1Schema),
      CategoryPurposeCode: v.optional(ExternalCategoryPurpose1CodeSchema),
      PaymentPurposeCode: v.optional(OBExternalPurpose1CodeSchema),
    }),
    v.description('Provides further details on an entry in the report.'),
  ),
  v.metadata({ ref: 'OBTransaction6Basic' }),
)

export type OBTransaction6Basic = v.InferOutput<typeof OBTransaction6BasicSchema>

export const OBTransaction6DetailSchema = v.pipe(
  v.pipe(
    v.strictObject({
      AccountId: AccountIdSchema,
      TransactionId: v.optional(TransactionIdSchema),
      TransactionReference: v.optional(TransactionReferenceSchema),
      StatementReference: v.optional(v.array(StatementReferenceSchema)),
      CreditDebitIndicator: OBCreditDebitCode1Schema,
      Status: ExternalEntryStatus1CodeSchema,
      TransactionMutability: v.optional(OBInternalTransactionMutability1CodeSchema),
      BookingDateTime: BookingDateTimeSchema,
      ValueDateTime: v.optional(ValueDateTimeSchema),
      TransactionInformation: v.optional(TransactionInformationSchema),
      AddressLine: v.optional(AddressLineSchema),
      Amount: OBActiveOrHistoricCurrencyAndAmount9Schema,
      ChargeAmount: v.optional(OBActiveOrHistoricCurrencyAndAmount10Schema),
      CurrencyExchange: v.optional(OBCurrencyExchange5Schema),
      BankTransactionCode: v.optional(OBBankTransactionCodeStructure1Schema),
      ProprietaryBankTransactionCode: v.optional(ProprietaryBankTransactionCodeStructure1Schema),
      ExtendedProprietaryBankTransactionCodes: v.optional(
        v.array(OBExtendedProprietaryBankTransactionCodeSchema),
      ),
      Balance: v.optional(OBTransactionCashBalanceSchema),
      MerchantDetails: v.optional(OBMerchantDetails1Schema),
      CreditorAgent: v.optional(OBBranchAndFinancialInstitutionIdentification61Schema),
      CreditorAccount: v.optional(OBCashAccount60Schema),
      DebtorAgent: v.optional(OBBranchAndFinancialInstitutionIdentification62Schema),
      DebtorAccount: v.optional(OBCashAccount61Schema),
      CardInstrument: v.optional(OBTransactionCardInstrument1Schema),
      SupplementaryData: v.optional(OBSupplementaryData1Schema),
      CategoryPurposeCode: v.optional(ExternalCategoryPurpose1CodeSchema),
      PaymentPurposeCode: v.optional(OBExternalPurpose1CodeSchema),
      UltimateCreditor: v.optional(OBUltimateCreditor1Schema),
      UltimateDebtor: v.optional(OBUltimateDebtor1Schema),
    }),
    v.description('Provides further details on an entry in the report.'),
  ),
  v.metadata({ ref: 'OBTransaction6Detail' }),
)

export type OBTransaction6Detail = v.InferOutput<typeof OBTransaction6DetailSchema>

export const TimeSchema = v.pipe(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
      ),
    ),
    v.description(
      'Time at which assets become available to the account owner in case of a credit entry, or cease to be available to the account owner in case of a debit transaction entry.\nUsage: If transaction entry status is pending and value date is present, then the value date refers to an expected/requested value date.\nFor transaction entries subject to availability/float and for which availability information is provided, the value date must not be used. In this case the availability component identifies the number of availability days. All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\nT10:43:07+00:00',
    ),
  ),
  v.metadata({ ref: 'Time' }),
)

export type Time = v.InferOutput<typeof TimeSchema>

export const ModelSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
    }),
  ),
  v.metadata({ ref: 'Model' }),
)

export type Model = v.InferOutput<typeof ModelSchema>

export const FromBookingDateTimeParamParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ examples: ['2026-01-01T00:00:00'] }),
  ),
)
export const ToBookingDateTimeParamParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ examples: ['2026-12-31T23:59:59'] }),
  ),
)
export const FromStatementDateTimeParamParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ examples: ['2026-01-01T00:00:00'] }),
  ),
)
export const ToStatementDateTimeParamParamsSchema = resolver(
  v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.metadata({ examples: ['2026-12-31T23:59:59'] }),
  ),
)
export const ConsentIdParamsSchema = resolver(v.string())
export const AccountIdParamsSchema = resolver(v.string())
export const StatementIdParamsSchema = resolver(v.string())
export const AuthorizationParamsSchema = resolver(v.string())
export const XCustomerUserAgentParamsSchema = resolver(v.string())
export const XFapiCustomerIpAddressParamsSchema = resolver(v.string())
export const XFapiAuthDateParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
    ),
  ),
)
export const XFapiInteractionIdParamsSchema = resolver(v.string())
export const XIdempotencyKeyParamsSchema = resolver(
  v.pipe(v.string(), v.regex(/^(?!\s)(.*)(\S)$/), v.maxCodePoints(40)),
)
export const XJwsSignatureParamsSchema = resolver(v.string())
export const XClientIdParamsSchema = resolver(v.string())

export const RateLimitPolicyHeaderSchema = resolver(v.string())
export const RateLimitHeaderSchema = resolver(v.string())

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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
    },
  },
}
export const _403ErrorResponse = {
  description: 'Forbidden',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(v.string()),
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
      schema: resolver(v.string()),
    },
  },
}
export const _405ErrorResponse = {
  description: 'Method Not Allowed',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(v.string()),
    },
  },
}
export const _406ErrorResponse = {
  description: 'Not Acceptable',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(v.string()),
    },
  },
}
export const _415ErrorResponse = {
  description: 'Unsupported Media Type',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(v.string()),
    },
  },
}
export const _429ErrorResponse = {
  description: 'Too Many Requests',
  headers: {
    'Retry-After': {
      description: 'Number in seconds to wait',
      schema: resolver(v.pipe(v.number(), v.integer())),
    },
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(v.string()),
    },
  },
}
export const _500ErrorResponse = {
  description: 'Internal Server Error',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: resolver(v.string()),
    },
  },
  content: {
    'application/json; charset=utf-8': { schema: resolver(OBErrorResponse1Schema) },
    'application/json': { schema: resolver(OBErrorResponse1Schema) },
    'application/jose+jwe': { schema: resolver(OBErrorResponse1Schema) },
  },
}
