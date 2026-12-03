import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const OBInternalAccountIdentification4CodeSchema = v.pipe(
  v.string(),
  v.description(
    'Name of the identification scheme, in a coded form as published in an external list. For a full list of values refer to `OBInternalAccountIdentification4Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  ),
)

export type OBInternalAccountIdentification4Code = v.InferOutput<
  typeof OBInternalAccountIdentification4CodeSchema
>

export const Identification0Schema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
  v.description(
    'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
  ),
)

export type Identification0 = v.InferOutput<typeof Identification0Schema>

export const SecondaryIdentificationSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(34)),
  v.description(
    'This is secondary identification of the account, as assigned by the account servicing institution. \nThis can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination).',
  ),
)

export type SecondaryIdentification = v.InferOutput<typeof SecondaryIdentificationSchema>

export const OBDomesticRefundAccount1Schema = v.pipe(
  v.strictObject({
    Account: v.pipe(
      v.strictObject({
        SchemeName: OBInternalAccountIdentification4CodeSchema,
        Identification: Identification0Schema,
        Name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
          v.description(
            'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        ),
        SecondaryIdentification: v.optional(SecondaryIdentificationSchema),
      }),
      v.description('Provides the details to identify an account.'),
    ),
  }),
  v.description(
    'Unambiguous identification of the refund account to which a refund will be made as a result of the transaction.',
  ),
)

export type OBDomesticRefundAccount1 = v.InferOutput<typeof OBDomesticRefundAccount1Schema>

export const LEISchema = v.pipe(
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
)

export type LEI = v.InferOutput<typeof LEISchema>

export const OBAddressType2CodeSchema = v.pipe(
  v.picklist(['BIZZ', 'DLVY', 'MLTO', 'PBOX', 'ADDR', 'HOME', 'CORR', 'STAT']),
  v.description(
    'Identifies the nature of the postal address. For a full set of codes see `OBAddressType2Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets).',
  ),
)

export type OBAddressType2Code = v.InferOutput<typeof OBAddressType2CodeSchema>

export const DepartmentSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
  v.description('Identification of a division of a large organisation or building.'),
)

export type Department = v.InferOutput<typeof DepartmentSchema>

export const SubDepartmentSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
  v.description('Identification of a sub-division of a large organisation or building.'),
)

export type SubDepartment = v.InferOutput<typeof SubDepartmentSchema>

export const StreetNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
  v.description('Name of a street or thoroughfare.'),
)

export type StreetName = v.InferOutput<typeof StreetNameSchema>

export const BuildingNumberSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
  v.description('Number that identifies the position of a building on a street.'),
)

export type BuildingNumber = v.InferOutput<typeof BuildingNumberSchema>

export const BuildingNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
  v.description('Name of a referenced building.'),
)

export type BuildingName = v.InferOutput<typeof BuildingNameSchema>

export const FloorSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
  v.description('Number that identifies the level within a building'),
)

export type Floor = v.InferOutput<typeof FloorSchema>

export const UnitNumberSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
  v.description('Number that identifies the unit of a specific address .'),
)

export type UnitNumber = v.InferOutput<typeof UnitNumberSchema>

export const RoomSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
  v.description('Information that locates and identifies a room to form part of an address'),
)

export type Room = v.InferOutput<typeof RoomSchema>

export const PostBoxSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
  v.description(
    'Information that locates and identifies a box in a post office assigned to a person or organization, where letters for them are kept until called for.',
  ),
)

export type PostBox = v.InferOutput<typeof PostBoxSchema>

export const TownNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
  v.description('Name of a built-up area, with defined boundaries, and a local government.'),
)

export type TownName = v.InferOutput<typeof TownNameSchema>

export const DistrictNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
  v.description(
    'Number that of the regional area, known as a district, which forms part of an address',
  ),
)

export type DistrictName = v.InferOutput<typeof DistrictNameSchema>

export const CareOfSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
  v.description(
    "The 'care of' address is used whenever sending mail to a person or organisation who does not actually live or work at the address. They will receive the mail for the individual.",
  ),
)

export type CareOf = v.InferOutput<typeof CareOfSchema>

export const PostCodeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16)),
  v.description(
    'Identifier consisting of a group of letters and/or numbers that is added to a postal address to assist the sorting of mail.',
  ),
)

export type PostCode = v.InferOutput<typeof PostCodeSchema>

export const CountrySubDivisionSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
  v.description('Identifies a subdivision of a country such as state, region, county.'),
)

export type CountrySubDivision = v.InferOutput<typeof CountrySubDivisionSchema>

export const CountryCodeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Z]{2,2}$/)),
  v.description('Nation with its own government.'),
)

export type CountryCode = v.InferOutput<typeof CountryCodeSchema>

export const OBPostalAddress7Schema = v.pipe(
  v.partial(
    v.strictObject({
      AddressType: OBAddressType2CodeSchema,
      Department: DepartmentSchema,
      SubDepartment: SubDepartmentSchema,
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
      CountrySubDivision: CountrySubDivisionSchema,
      Country: CountryCodeSchema,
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
)

export type OBPostalAddress7 = v.InferOutput<typeof OBPostalAddress7Schema>

export const OBUltimateCreditor1Schema = v.pipe(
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
)

export type OBUltimateCreditor1 = v.InferOutput<typeof OBUltimateCreditor1Schema>

export const OBUltimateDebtor1Schema = v.pipe(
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
)

export type OBUltimateDebtor1 = v.InferOutput<typeof OBUltimateDebtor1Schema>

export const OBInternalFinancialInstitutionIdentification4CodeSchema = v.pipe(
  v.string(),
  v.description(
    'Name of the identification scheme, in a coded form as published in an external list.',
  ),
)

export type OBInternalFinancialInstitutionIdentification4Code = v.InferOutput<
  typeof OBInternalFinancialInstitutionIdentification4CodeSchema
>

export const Identification1Schema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
  v.description('Unique and unambiguous identification of the servicing institution.'),
)

export type Identification1 = v.InferOutput<typeof Identification1Schema>

export const Name1Schema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
  v.description(
    'Name by which an agent is known and which is usually used to identify that agent.',
  ),
)

export type Name1 = v.InferOutput<typeof Name1Schema>

export const OBBranchAndFinancialInstitutionIdentification60Schema = v.pipe(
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
    'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account. This is the servicer of the beneficiary account.',
  ),
)

export type OBBranchAndFinancialInstitutionIdentification60 = v.InferOutput<
  typeof OBBranchAndFinancialInstitutionIdentification60Schema
>

export const ExternalProxyAccountType1CodeSchema = v.pipe(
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
    'Specifies the external proxy account type code, as published in the proxy account type external code set.<br /> For a full list of values see `ExternalProxyAccountType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  ),
)

export type ExternalProxyAccountType1Code = v.InferOutput<
  typeof ExternalProxyAccountType1CodeSchema
>

export const OBProxy1Schema = v.pipe(
  v.object({
    Identification: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
      v.description(
        'Identification used to indicate the account identification under another specified name.',
      ),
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
)

export type OBProxy1 = v.InferOutput<typeof OBProxy1Schema>

export const OBExternalStatusReason1CodeSchema = v.pipe(
  v.pipe(v.string(), v.codePoints(4)),
  v.description(
    'Low level textual error code, for all enum values see `OBExternalStatusReason1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  ),
  v.metadata({ examples: ['U001'] }),
)

export type OBExternalStatusReason1Code = v.InferOutput<typeof OBExternalStatusReason1CodeSchema>

export const OBError1Schema = v.pipe(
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
)

export type OBError1 = v.InferOutput<typeof OBError1Schema>

export const OBErrorResponse1Schema = v.pipe(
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
          'Deprecated <br>High level textual error code, to help categorise the errors.',
        ),
        v.metadata({ examples: ['400 BadRequest'] }),
      ),
    ),
    Message: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
        v.description('Deprecated <br>Brief Error message'),
        v.metadata({ examples: ['There is something wrong with the request parameters provided'] }),
      ),
    ),
    Errors: v.pipe(v.array(OBError1Schema), v.minLength(1)),
  }),
  v.description(
    'An array of detail error codes, and messages, and URLs to documentation to help remediation.',
  ),
)

export type OBErrorResponse1 = v.InferOutput<typeof OBErrorResponse1Schema>

export const OBInternalConsentStatus1CodeSchema = v.pipe(
  v.picklist(['AWAU', 'RJCT', 'AUTH', 'CANC', 'EXPD']),
  v.description(
    'Specifies the status of consent resource in code form. Only AWAU and RJCT can be returned on initial submission. For a full list of values see `OBInternalConsentStatus1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  ),
)

export type OBInternalConsentStatus1Code = v.InferOutput<typeof OBInternalConsentStatus1CodeSchema>

export const OBStatusReasonSchema = v.partial(
  v.object({
    StatusReasonCode: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4)),
      v.description(
        'Specifies the status reason in a code form. \nFor a full list of values refer to `OBExternalStatusReason1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
      ),
      v.metadata({ examples: ['ERIN'] }),
    ),
    StatusReasonDescription: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
      v.description('Description supporting the StatusReasonCode.'),
    ),
    Path: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
      v.description(
        'Recommended but optional reference to the JSON Path of the field with error, e.g., Data.Initiation.InstructedAmount.Currency',
      ),
    ),
  }),
)

export type OBStatusReason = v.InferOutput<typeof OBStatusReasonSchema>

export const OBActiveCurrencyAndAmountSimpleTypeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^\d{1,13}$|^\d{1,13}\.\d{1,5}$/)),
  v.description(
    'A number of monetary units specified in an active currency where the unit of currency is explicit and compliant with ISO 4217.',
  ),
)

export type OBActiveCurrencyAndAmountSimpleType = v.InferOutput<
  typeof OBActiveCurrencyAndAmountSimpleTypeSchema
>

export const ActiveOrHistoricCurrencyCodeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Z]{3,3}$/), v.codePoints(3)),
  v.description(
    'A code allocated to a currency by a Maintenance Agency under an international identification scheme, as described in the latest edition of the international standard ISO 4217 "Codes for the representation of currencies and funds".',
  ),
)

export type ActiveOrHistoricCurrencyCode = v.InferOutput<typeof ActiveOrHistoricCurrencyCodeSchema>

export const OBActiveOrHistoricCurrencyAndAmountSchema = v.object({
  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
  Currency: ActiveOrHistoricCurrencyCodeSchema,
})

export type OBActiveOrHistoricCurrencyAndAmount = v.InferOutput<
  typeof OBActiveOrHistoricCurrencyAndAmountSchema
>

export const OBVRPConsentTypeSchema = v.string()

export type OBVRPConsentType = v.InferOutput<typeof OBVRPConsentTypeSchema>

export const OBVRPAuthenticationMethodsSchema = v.string()

export type OBVRPAuthenticationMethods = v.InferOutput<typeof OBVRPAuthenticationMethodsSchema>

export const OBVRPInteractionTypesSchema = v.pipe(
  v.picklist(['InSession', 'OffSession']),
  v.description(
    'Indicates interaction type, currently if customer is present or not present. If not provided the default is `OffSession` (customer is not present) when the individual VRP payment is made. ',
  ),
)

export type OBVRPInteractionTypes = v.InferOutput<typeof OBVRPInteractionTypesSchema>

export const OBDomesticVRPControlParametersSchema = v.object({
  ValidFromDateTime: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('^ Start date time for which the consent remains valid.'),
    ),
  ),
  ValidToDateTime: v.optional(
    v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('^ End date time for which the consent remains valid.'),
    ),
  ),
  MaximumIndividualAmount: OBActiveOrHistoricCurrencyAndAmountSchema,
  PeriodicLimits: v.pipe(
    v.array(
      v.object({
        PeriodType: v.pipe(
          v.picklist(['Day', 'Week', 'Fortnight', 'Month', 'Half-year', 'Year']),
          v.description('^ Period type for this period limit'),
        ),
        PeriodAlignment: v.pipe(
          v.picklist(['Consent', 'Calendar']),
          v.description(
            'Specifies whether the period starts on the date of consent creation or lines up with a calendar. As the ISO calendar does not support or provide any guidance on when a fortnight should start, when specifying a `PeriodType` of `Fortnight` the `PeriodAlignment` must be `Consent`.',
          ),
        ),
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
      }),
    ),
    v.minLength(1),
  ),
  VRPType: v.pipe(
    v.pipe(v.array(OBVRPConsentTypeSchema), v.minLength(1)),
    v.description(
      '^ The types of payments that can be made under this VRP consent. This can be used to indicate whether this includes sweeping payments or other ecommerce payments.',
    ),
  ),
  PSUAuthenticationMethods: v.pipe(
    v.pipe(v.array(OBVRPAuthenticationMethodsSchema), v.minLength(1)),
    v.description('^ Indicates that the PSU authentication methods supported.'),
  ),
  PSUInteractionTypes: v.optional(
    v.pipe(
      v.array(OBVRPInteractionTypesSchema),
      v.description(
        'Indicates interaction type, currently if customer is present or not present. If not provided the default is `OffSession` (the customer is not present) when the individual VRP payment is made.',
      ),
    ),
  ),
  SupplementaryData: v.optional(
    v.pipe(
      v.object({}),
      v.description(
        '^ Additional information that cannot be captured in the structured fields and/or any other specific block',
      ),
    ),
  ),
})

export type OBDomesticVRPControlParameters = v.InferOutput<
  typeof OBDomesticVRPControlParametersSchema
>

export const OBCashAccountDebtorWithNameSchema = v.object({
  SchemeName: OBInternalAccountIdentification4CodeSchema,
  Identification: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
    v.description(
      '^ Identification assigned by an institution to identify an account. This identification is known by the account owner.',
    ),
  ),
  Name: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(350)),
      v.description(
        '^ Name of the account, as assigned by the account servicing institution.  Usage The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.',
      ),
    ),
  ),
  SecondaryIdentification: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(34)),
      v.description(
        '^ This is secondary identification of the account, as assigned by the account servicing institution.  This can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination)',
      ),
    ),
  ),
  Proxy: v.optional(OBProxy1Schema),
})

export type OBCashAccountDebtorWithName = v.InferOutput<typeof OBCashAccountDebtorWithNameSchema>

export const OBCashAccountCreditor3Schema = v.object({
  SchemeName: OBInternalAccountIdentification4CodeSchema,
  Identification: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
    v.description(
      'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
    ),
  ),
  Name: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
    v.description(
      'Name of the account, as assigned by the account servicing institution.\nUsage: the account name is the name or names of the account owner(s) represented at an account level.\nThe account name is not the product name or the nickname of the account.',
    ),
  ),
  SecondaryIdentification: v.optional(
    v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(34)),
      v.description(
        'This is secondary identification of the account, as assigned by the account servicing institution.\nThis can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination)',
      ),
    ),
  ),
  Proxy: v.optional(OBProxy1Schema),
})

export type OBCashAccountCreditor3 = v.InferOutput<typeof OBCashAccountCreditor3Schema>

export const ExternalDocumentType1CodeSchema = v.pipe(
  v.picklist([
    'CINV',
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
    'SPRR',
    'TISH',
    'USAR',
    'AROI',
    'BOLD',
    'CMCN',
    'SOAC',
    'TSUT',
    'VCHR',
  ]),
  v.description(
    'Specifies the document type as published in an external document type code list. For a full list of values refer to `ExternalDocumentType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  ),
)

export type ExternalDocumentType1Code = v.InferOutput<typeof ExternalDocumentType1CodeSchema>

export const ISODateTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.description(
    'All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
  ),
)

export type ISODateTime = v.InferOutput<typeof ISODateTimeSchema>

export const OBReferredDocumentInformationSchema = v.partial(
  v.object({
    Code: ExternalDocumentType1CodeSchema,
    Issuer: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
      v.description('Identification of the issuer of the reference document type.'),
    ),
    Number: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
      v.description('Identification of the type specified for the referred document line.'),
    ),
    RelatedDate: v.pipe(
      ISODateTimeSchema,
      v.description('Date associated with the referred document line.'),
    ),
    LineDetails: v.pipe(
      v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048))),
      v.description('Set of elements used to provide the content of the referred document line.'),
    ),
  }),
)

export type OBReferredDocumentInformation = v.InferOutput<
  typeof OBReferredDocumentInformationSchema
>

export const ExternalCreditorReferenceType1CodeSchema = v.pipe(
  v.picklist(['DISP', 'FXDR', 'PUOR', 'RPIN', 'RADM', 'SCOR']),
  v.description(
    'Specifies the amount type, as published in an external referred amount code set. For a full list of values refer to `ExternalCreditorReferenceType1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  ),
)

export type ExternalCreditorReferenceType1Code = v.InferOutput<
  typeof ExternalCreditorReferenceType1CodeSchema
>

export const OBRemittanceInformationStructuredSchema = v.partial(
  v.object({
    ReferredDocumentInformation: v.pipe(
      v.array(OBReferredDocumentInformationSchema),
      v.description('Provides the identification and the content of the referred document.'),
    ),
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
    Invoicer: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(256)),
      v.description(
        'Identification of the organisation issuing the invoice, when it is different from the creditor or ultimate creditor',
      ),
    ),
    Invoicee: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(256)),
      v.description(
        'Identification of the party to whom an invoice is issued, when it is different from the debtor or ultimate debtor.',
      ),
    ),
    TaxRemittance: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
    AdditionalRemittanceInformation: v.pipe(
      v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140))),
      v.maxLength(3),
    ),
  }),
)

export type OBRemittanceInformationStructured = v.InferOutput<
  typeof OBRemittanceInformationStructuredSchema
>

export const OBRemittanceInformation2Schema = v.pipe(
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
)

export type OBRemittanceInformation2 = v.InferOutput<typeof OBRemittanceInformation2Schema>

export const OBRegulatoryAuthority2Schema = v.pipe(
  v.partial(
    v.object({
      Name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
        v.description('Name of the entity requiring the regulatory reporting information.'),
      ),
      CountryCode: v.pipe(
        CountryCodeSchema,
        v.description('Country of the entity that requires the regulatory reporting information.'),
      ),
    }),
  ),
  v.description('Entity requiring the regulatory reporting information. '),
)

export type OBRegulatoryAuthority2 = v.InferOutput<typeof OBRegulatoryAuthority2Schema>

export const OBStructuredRegulatoryReporting3Schema = v.pipe(
  v.partial(
    v.object({
      Type: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
        v.description(
          'Specifies the type of the information supplied in the regulatory reporting details',
        ),
      ),
      Date: v.pipe(
        ISODateTimeSchema,
        v.description('Date related to the specified type of regulatory reporting details.'),
      ),
      Country: v.pipe(
        CountryCodeSchema,
        v.description('Country related to the specified type of regulatory reporting details.'),
      ),
      Amount: v.pipe(
        OBActiveOrHistoricCurrencyAndAmountSchema,
        v.description('Amount of money to be reported for regulatory and statutory requirements.'),
      ),
      Information: v.pipe(
        v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35))),
        v.description(
          'Additional details that cater for specific domestic regulatory requirements. ',
        ),
      ),
    }),
  ),
  v.description('Set of elements used to provide details on the regulatory reporting information.'),
)

export type OBStructuredRegulatoryReporting3 = v.InferOutput<
  typeof OBStructuredRegulatoryReporting3Schema
>

export const OBRegulatoryReporting1Schema = v.pipe(
  v.partial(
    v.object({
      DebitCreditReportingIndicator: v.pipe(
        v.picklist(['CRED', 'DEBT', 'BOTH']),
        v.description(
          'Identifies whether the regulatory reporting information applies to the debit side, to the credit side or to both debit and credit sides of the transaction. For a full list of values refer to `OBExternalRegulatoryReportingType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
        ),
      ),
      Authority: OBRegulatoryAuthority2Schema,
      Details: v.pipe(
        v.array(OBStructuredRegulatoryReporting3Schema),
        v.description(
          'Set of elements used to provide details on the regulatory reporting information.',
        ),
      ),
    }),
  ),
  v.description('Information needed due to regulatory and statutory requirements'),
)

export type OBRegulatoryReporting1 = v.InferOutput<typeof OBRegulatoryReporting1Schema>

export const OBDomesticVRPInitiationSchema = v.partial(
  v.object({
    DebtorAccount: OBCashAccountDebtorWithNameSchema,
    CreditorAccount: OBCashAccountCreditor3Schema,
    CreditorPostalAddress: OBPostalAddress7Schema,
    UltimateCreditor: OBUltimateCreditor1Schema,
    UltimateDebtor: OBUltimateDebtor1Schema,
    RemittanceInformation: OBRemittanceInformation2Schema,
    RegulatoryReporting: v.pipe(v.array(OBRegulatoryReporting1Schema), v.maxLength(10)),
  }),
)

export type OBDomesticVRPInitiation = v.InferOutput<typeof OBDomesticVRPInitiationSchema>

export const OBExternalPurpose1CodeSchema = v.pipe(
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
    'For a full set of values refer to `ExternalPurpose1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  ),
)

export type OBExternalPurpose1Code = v.InferOutput<typeof OBExternalPurpose1CodeSchema>

export const ExternalCategoryPurpose1CodeSchema = v.pipe(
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
    'Enumeration of codes that outlines the type of purpose behind a transaction, payment or risk. For a full list of values refer to `ExternalCategoryPurpose1Code` in *ISO_External_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  ),
)

export type ExternalCategoryPurpose1Code = v.InferOutput<typeof ExternalCategoryPurpose1CodeSchema>

export const OBInternalExtendedAccountType1CodeSchema = v.pipe(
  v.picklist([
    'Business',
    'BusinessSavingsAccount',
    'Charity',
    'Collection',
    'Corporate',
    'Ewallet',
    'Government',
    'Investment',
    'ISA',
    'JointPersonal',
    'Pension',
    'Personal',
    'PersonalSavingsAccount',
    'Premier',
    'Wealth',
  ]),
  v.description(
    'Specifies the extended type of account if known. For a full set of values refer to `OBInternalExtendedAccountType1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  ),
)

export type OBInternalExtendedAccountType1Code = v.InferOutput<
  typeof OBInternalExtendedAccountType1CodeSchema
>

export const OBRisk1Schema = v.pipe(
  v.partial(
    v.strictObject({
      PaymentContextCode: v.pipe(
        v.picklist([
          'BillingGoodsAndServicesInAdvance',
          'BillingGoodsAndServicesInArrears',
          'EcommerceMerchantInitiatedPayment',
          'FaceToFacePointOfSale',
          'TransferToSelf',
          'TransferToThirdParty',
          'BillPayment',
          'EcommerceGoods',
          'EcommerceServices',
          'PartyToParty',
          'PispPayee',
          'Other',
        ]),
        v.description(
          'Specifies the payment context, for a full list of values refer to `OBInternalPaymentContext1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)<br>\nThe following values are deprecated and can only be used to make a payment on an existing v3 consent which used one of the deprecated values and has been migrated to v4. They <u>**must not**</u> be used in a new consent. They may optionally be returned for a historical payment/consent migrated to v4:<br>\n* BillPayment - @deprecated\n* EcommerceGoods - @deprecated\n* EcommerceServices - @deprecated\n* PartyToParty - @deprecated\n* PispPayee - @deprecated\n* Other - @deprecated\n',
        ),
      ),
      MerchantCategoryCode: v.pipe(
        v.pipe(v.string(), v.minCodePoints(3), v.maxCodePoints(4)),
        v.description(
          'Category code conform to ISO 18245, related to the type of services or goods the merchant provides for the transaction.',
        ),
      ),
      MerchantCustomerIdentification: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(70)),
        v.description('The unique customer identifier of the PSU with the merchant.'),
      ),
      ContractPresentIndicator: v.pipe(
        v.boolean(),
        v.description('Indicates if Payee has a contractual relationship with the PISP.'),
      ),
      BeneficiaryPrepopulatedIndicator: v.pipe(
        v.boolean(),
        v.description(
          'Indicates if PISP has immutably prepopulated payment details in for the PSU.',
        ),
      ),
      PaymentPurposeCode: OBExternalPurpose1CodeSchema,
      CategoryPurposeCode: ExternalCategoryPurpose1CodeSchema,
      BeneficiaryAccountType: OBInternalExtendedAccountType1CodeSchema,
      DeliveryAddress: OBPostalAddress7Schema,
    }),
  ),
  v.description(
    'The Risk section is sent by the initiating party to the ASPSP.\nIt is used to specify additional details for risk scoring for Payments.',
  ),
)

export type OBRisk1 = v.InferOutput<typeof OBRisk1Schema>

export const LinksSchema = v.pipe(
  v.object({
    Self: v.pipe(v.string(), v.url()),
    First: v.optional(v.pipe(v.string(), v.url())),
    Prev: v.optional(v.pipe(v.string(), v.url())),
    Next: v.optional(v.pipe(v.string(), v.url())),
    Last: v.optional(v.pipe(v.string(), v.url())),
  }),
  v.description('Links relevant to the payload'),
)

export type Links = v.InferOutput<typeof LinksSchema>

export const MetaSchema = v.pipe(
  v.object({}),
  v.description('Meta Data relevant to the payload. At present no fields are used for VRP.'),
)

export type Meta = v.InferOutput<typeof MetaSchema>

export const OBDomesticVRPConsentResponseSchema = v.object({
  Data: v.object({
    ReadRefundAccount: v.optional(
      v.pipe(
        v.picklist(['Yes', 'No']),
        v.description(
          'Indicates whether information about RefundAccount should be included in the payment response.\n',
        ),
      ),
    ),
    ConsentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description(
        'Unique identification as assigned by the ASPSP to uniquely identify the consent resource.\n',
      ),
    ),
    CreationDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date and time at which the resource was created.\n'),
    ),
    Status: OBInternalConsentStatus1CodeSchema,
    StatusReason: v.optional(v.array(OBStatusReasonSchema)),
    StatusUpdateDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date and time at which the resource status was updated.\n'),
    ),
    ControlParameters: OBDomesticVRPControlParametersSchema,
    Initiation: OBDomesticVRPInitiationSchema,
    DebtorAccount: v.optional(
      v.intersect([
        OBCashAccountDebtorWithNameSchema,
        v.pipe(
          v.any(),
          v.description(
            'The DebtorAccount details as specified by the PSU when account selection happens at the ASPSP. *Note:* The details must be provided in the consent response (OBDomesticVRPConsentResponse) by the ASPSP to enable the PISP to associate it with future VRP payments that are made using the VRP Consent.',
          ),
        ),
      ]),
    ),
  }),
  Risk: OBRisk1Schema,
  Links: v.optional(LinksSchema),
  Meta: v.optional(MetaSchema),
})

export type OBDomesticVRPConsentResponse = v.InferOutput<typeof OBDomesticVRPConsentResponseSchema>

export const OBDomesticVRPConsentRequestSchema = v.object({
  Data: v.object({
    ReadRefundAccount: v.optional(
      v.pipe(
        v.picklist(['Yes', 'No']),
        v.description(
          'Indicates whether the `RefundAccount` object should be included in the response\n',
        ),
      ),
    ),
    ControlParameters: OBDomesticVRPControlParametersSchema,
    Initiation: OBDomesticVRPInitiationSchema,
  }),
  Risk: OBRisk1Schema,
})

export type OBDomesticVRPConsentRequest = v.InferOutput<typeof OBDomesticVRPConsentRequestSchema>

export const OBBranchAndFinancialInstitutionIdentification6Schema = v.partial(
  v.object({
    SchemeName: OBInternalFinancialInstitutionIdentification4CodeSchema,
    Identification: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
      v.description(
        '^ Unique and unambiguous identification of a financial institution or a branch of a financial institution.',
      ),
    ),
    Name: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
      v.description(
        '^ Name by which an agent is known and which is usually used to identify that agent.',
      ),
    ),
    LEI: LEISchema,
    PostalAddress: OBPostalAddress7Schema,
  }),
)

export type OBBranchAndFinancialInstitutionIdentification6 = v.InferOutput<
  typeof OBBranchAndFinancialInstitutionIdentification6Schema
>

export const OBInternalLocalInstrument1CodeSchema = v.pipe(
  v.string(),
  v.description(
    'User community specific instrument.\nUsage: This element is used to specify a local instrument, local clearing option and/or further qualify the service or service level.\nFor a full list of values refer to `OBInternalLocalInstrument1Code` in *OB_Internal_CodeSet* [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
  ),
)

export type OBInternalLocalInstrument1Code = v.InferOutput<
  typeof OBInternalLocalInstrument1CodeSchema
>

export const OBDomesticVRPInstructionSchema = v.object({
  InstructionIdentification: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
    v.description(
      'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction.\nIt can be included in several messages related to the instruction.',
    ),
  ),
  EndToEndIdentification: v.pipe(
    v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
    v.description(
      'Unique identification assigned by the initiating party to unambiguously identify the transaction.\nThis identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction.\nIt can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field',
    ),
  ),
  RemittanceInformation: v.optional(OBRemittanceInformation2Schema),
  LocalInstrument: v.optional(OBInternalLocalInstrument1CodeSchema),
  InstructedAmount: OBActiveOrHistoricCurrencyAndAmountSchema,
  CreditorPostalAddress: v.optional(OBPostalAddress7Schema),
  CreditorAccount: OBCashAccountCreditor3Schema,
  UltimateCreditor: v.optional(OBUltimateCreditor1Schema),
  SupplementaryData: v.optional(
    v.pipe(
      v.object({}),
      v.description(
        'Additional information that cannot be captured in the structured fields and/or any other specific block.\n',
      ),
    ),
  ),
})

export type OBDomesticVRPInstruction = v.InferOutput<typeof OBDomesticVRPInstructionSchema>

export const OBDomesticVRPRequestSchema = v.object({
  Data: v.object({
    ConsentId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
      v.description('Identifier for the Domestic VRP Consent that this payment is made under.'),
    ),
    PSUAuthenticationMethod: v.intersect([
      OBVRPAuthenticationMethodsSchema,
      v.pipe(
        v.any(),
        v.description('The authentication method that was used to authenticate the PSU.'),
      ),
    ]),
    PSUInteractionType: v.optional(
      v.intersect([
        OBVRPInteractionTypesSchema,
        v.pipe(
          v.any(),
          v.description(
            'Indicates interaction type, currently if customer is present or not present. If not provided the default is `OffSession` (customer is not present) when the individual VRP payment is made.',
          ),
        ),
      ]),
    ),
    VRPType: OBVRPConsentTypeSchema,
    Initiation: OBDomesticVRPInitiationSchema,
    Instruction: OBDomesticVRPInstructionSchema,
  }),
  Risk: OBRisk1Schema,
})

export type OBDomesticVRPRequest = v.InferOutput<typeof OBDomesticVRPRequestSchema>

export const ExternalPaymentTransactionStatus5CodeSchema = v.pipe(
  v.picklist([
    'RCVD',
    'PDNG',
    'ACTC',
    'ACCP',
    'ACFC',
    'ACSP',
    'ACWC',
    'ACSC',
    'BLCK',
    'ACCC',
    'ACWP',
    'RJCT',
  ]),
  v.description(
    'Specifies the status of the payment information group. \n\nFor a full list of values refer to `ExternalPaymentTransactionStatus5Code` in *OB_Internal_CodeSet* \n[here](https://github.com/OpenBankingUK/External_Internal_CodeSets).\n',
  ),
)

export type ExternalPaymentTransactionStatus5Code = v.InferOutput<
  typeof ExternalPaymentTransactionStatus5CodeSchema
>

export const OBInternalChargeBearerType1CodeSchema = v.pipe(
  v.picklist(['BorneByCreditor', 'BorneByDebtor', 'FollowingServiceLevel', 'Shared']),
  v.description(
    'Specifies which party/parties will bear the charges associated with the processing of the payment transaction.',
  ),
)

export type OBInternalChargeBearerType1Code = v.InferOutput<
  typeof OBInternalChargeBearerType1CodeSchema
>

export const OBInternalPaymentChargeType1CodeSchema = v.picklist([
  'UK.OBIE.CHAPSOut',
  'UK.OBIE.BalanceTransferOut',
  'UK.OBIE.MoneyTransferOut',
])

export type OBInternalPaymentChargeType1Code = v.InferOutput<
  typeof OBInternalPaymentChargeType1CodeSchema
>

export const OBDomesticVRPResponseSchema = v.object({
  Data: v.pipe(
    v.object({
      DomesticVRPId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
        v.description(
          'Unique identification as assigned by the ASPSP to uniquely identify the domestic payment resource.\n',
        ),
      ),
      ConsentId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description('Identifier for the Domestic VRP Consent that this payment is made under.\n'),
      ),
      CreationDateTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date and time at which the resource was created.\n'),
      ),
      Status: ExternalPaymentTransactionStatus5CodeSchema,
      StatusReason: v.optional(v.array(OBStatusReasonSchema)),
      StatusUpdateDateTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date and time at which the resource status was updated.\n'),
      ),
      ExpectedExecutionDateTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Expected execution date and time for the payment resource.\n'),
        ),
      ),
      ExpectedSettlementDateTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Expected settlement date and time for the payment resource.\n'),
        ),
      ),
      Refund: v.optional(OBDomesticRefundAccount1Schema),
      Charges: v.optional(
        v.array(
          v.pipe(
            v.object({
              ChargeBearer: OBInternalChargeBearerType1CodeSchema,
              Type: OBInternalPaymentChargeType1CodeSchema,
              Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
            }),
            v.description(
              'Set of elements used to provide details of a charge for the payment initiation.',
            ),
          ),
        ),
      ),
      Initiation: OBDomesticVRPInitiationSchema,
      Instruction: OBDomesticVRPInstructionSchema,
      DebtorAccount: v.optional(OBCashAccountDebtorWithNameSchema),
    }),
    v.description(
      '`Data.Refund` only included in the response if `Data.ReadRefundAccount` is set to `Yes` in the consent.\n',
    ),
  ),
  Risk: OBRisk1Schema,
  Links: v.optional(LinksSchema),
  Meta: v.optional(MetaSchema),
})

export type OBDomesticVRPResponse = v.InferOutput<typeof OBDomesticVRPResponseSchema>

export const ExternalPaymentTransactionStatus1CodeSchema = v.pipe(
  v.picklist([
    'CANC',
    'RCVD',
    'ACTC',
    'PATC',
    'PDNG',
    'RJCT',
    'INFA',
    'INCO',
    'ACCP',
    'ACFC',
    'ACSP',
    'ACWC',
    'ACSC',
    'BLCK',
    'ACCC',
    'ACWP',
  ]),
  v.description(
    'The current status of the payment resource.\n\nFor a full list of values see `ExternalPaymentTransactionStatus1Code` in *OB_Internal_CodeSet* \n[here](https://github.com/OpenBankingUK/External_Internal_CodeSets)\n',
  ),
)

export type ExternalPaymentTransactionStatus1Code = v.InferOutput<
  typeof ExternalPaymentTransactionStatus1CodeSchema
>

export const OBDomesticVRPDetailsSchema = v.object({
  Data: v.partial(
    v.object({
      PaymentStatus: v.array(
        v.object({
          PaymentTransactionId: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(210)),
            v.description(
              'Unique identifier for the transaction within a servicing institution. This identifier is both unique and immutable.',
            ),
          ),
          Status: ExternalPaymentTransactionStatus1CodeSchema,
          StatusUpdateDateTime: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Date and time at which the status was assigned to the transfer.\n'),
          ),
          StatusDetail: v.optional(
            v.object({
              LocalInstrument: v.optional(OBInternalLocalInstrument1CodeSchema),
              Status: ExternalPaymentTransactionStatus1CodeSchema,
              StatusReason: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Reason Code provided for the status of a transfer.'),
                ),
              ),
              StatusReasonDescription: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
                  v.description('Reason provided for the status of a transfer.'),
                ),
              ),
            }),
          ),
        }),
      ),
    }),
  ),
})

export type OBDomesticVRPDetails = v.InferOutput<typeof OBDomesticVRPDetailsSchema>

export const OBVRPFundsConfirmationRequestSchema = v.pipe(
  v.object({
    Data: v.object({
      ConsentId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description(
          'Unique identification as assigned by the ASPSP to uniquely identify the funds confirmation consent resource.',
        ),
      ),
      Reference: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique reference, as assigned by the PISP, to unambiguously refer to the request related to the payment transaction. This must be the same value as the `Reference` field in the consent.',
          ),
        ),
      ),
      InstructedAmount: OBActiveOrHistoricCurrencyAndAmountSchema,
    }),
  }),
  v.description(
    'The OBVRPFundsConfirmationRequest object must be used to request funds availability for a specific amount in the Debtor Account included in the VRP consents.',
  ),
)

export type OBVRPFundsConfirmationRequest = v.InferOutput<
  typeof OBVRPFundsConfirmationRequestSchema
>

export const OBPAFundsAvailableResult1Schema = v.pipe(
  v.object({
    FundsAvailableDateTime: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Date and time at which the funds availability check was generated.'),
    ),
    FundsAvailable: v.pipe(
      v.picklist(['Available', 'NotAvailable']),
      v.description(
        'Availability result, clearly indicating the availability of funds given the Amount in the request.',
      ),
    ),
  }),
  v.description(
    'Availability result, clearly indicating the availability of funds given the Amount in the request.',
  ),
)

export type OBPAFundsAvailableResult1 = v.InferOutput<typeof OBPAFundsAvailableResult1Schema>

export const OBVRPFundsConfirmationResponseSchema = v.pipe(
  v.object({
    Data: v.object({
      FundsConfirmationId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40)),
        v.description(
          'Unique identification as assigned by the ASPSP to uniquely identify the funds confirmation resource.',
        ),
      ),
      ConsentId: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
        v.description(
          'Unique identification as assigned by the ASPSP to uniquely identify the funds confirmation consent resource.',
        ),
      ),
      CreationDateTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Date and time at which the resource was created.'),
      ),
      Reference: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(35)),
          v.description(
            'Unique reference, as assigned by the PISP, to unambiguously refer to the request related to the payment transaction.',
          ),
        ),
      ),
      FundsAvailableResult: OBPAFundsAvailableResult1Schema,
      InstructedAmount: OBActiveOrHistoricCurrencyAndAmountSchema,
    }),
  }),
  v.description(
    'The confirmation of funds response contains the result of a funds availability check.',
  ),
)

export type OBVRPFundsConfirmationResponse = v.InferOutput<
  typeof OBVRPFundsConfirmationResponseSchema
>

export const OBCharge2Schema = v.pipe(
  v.looseObject({ ChargeBearer: OBInternalChargeBearerType1CodeSchema }),
  v.check((input) => ['Type', 'Amount'].every((key) => key in input)),
)

export type OBCharge2 = v.InferOutput<typeof OBCharge2Schema>

export const OBExternalStatus2CodeSchema = v.picklist(['AUTH', 'AWAU', 'RJCT'])

export type OBExternalStatus2Code = v.InferOutput<typeof OBExternalStatus2CodeSchema>

export const OBExternalCreditorReferenceType1CodeSchema = v.pipe(
  v.picklist(['DISP', 'FXDR', 'PUOR', 'RPIN', 'RADM', 'SCOR']),
  v.description(
    'Specifies the type of creditor reference as published in an external creditor reference type code set.\r\nExternal code sets can be downloaded from www.iso20022.org.\n*`DISP`-Document is a dispatch advice.\n*`FXDR`-Document is a pre-agreed or pre-arranged foreign exchange transaction to which the payment transaction refers.\n*`PUOR`-Document is a purchase order.\n*`RPIN`-Document is a linked payment instruction to which the current payment instruction is related, for example, in a cover scenario.\n*`RADM`-Document is a remittance advice sent separately from the current transaction.\n*`SCOR`-Document is a structured communication reference provided by the creditor to identify the referred transaction.',
  ),
)

export type OBExternalCreditorReferenceType1Code = v.InferOutput<
  typeof OBExternalCreditorReferenceType1CodeSchema
>

export const OBVRPRemittanceInformationSchema = v.pipe(
  v.partial(
    v.object({
      Code: ExternalDocumentType1CodeSchema,
      Issuer: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
      Number: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(140)),
      RelatedDate: ISODateTimeSchema,
      LineDetails: v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))),
    }),
  ),
  v.description(
    "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
  ),
)

export type OBVRPRemittanceInformation = v.InferOutput<typeof OBVRPRemittanceInformationSchema>

export const OBExternalAccountType1CodeSchema = v.pipe(
  v.picklist(['Business', 'Personal']),
  v.description('Specifies the type of account (personal or business).'),
)

export type OBExternalAccountType1Code = v.InferOutput<typeof OBExternalAccountType1CodeSchema>

export const OBPaymentStatusReasonSchema = v.partial(
  v.object({
    StatusReasonCode: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4)),
      v.description(
        'Specifies the status reason in a code form \n For more information and enum values see `OBExternalStatusReason1Code [here](https://github.com/OpenBankingUK/External_Internal_CodeSets)',
      ),
      v.metadata({ examples: ['ERIN'] }),
    ),
    StatusReasonDescription: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
      v.description('Description supporting the StatusReasonCode.'),
    ),
  }),
)

export type OBPaymentStatusReason = v.InferOutput<typeof OBPaymentStatusReasonSchema>

export const OBAddressTypeCodeSchema = v.pipe(
  v.picklist([
    'Business',
    'Correspondence',
    'DeliveryTo',
    'MailTo',
    'POBox',
    'Postal',
    'Residential',
    'Statement',
  ]),
  v.description('Identifies the nature of the postal address.'),
)

export type OBAddressTypeCode = v.InferOutput<typeof OBAddressTypeCodeSchema>

export const OBVRPStatusReasonCodeSchema = v.pipe(
  v.string(),
  v.description(
    'Reason Code provided for the status of a VRP. To be documented in the Developer Portal.\n',
  ),
)

export type OBVRPStatusReasonCode = v.InferOutput<typeof OBVRPStatusReasonCodeSchema>

export const ConsentIdParamsSchema = v.string()
export const DomesticVRPIdParamsSchema = v.string()
export const AuthorizationParamsSchema = v.string()
export const XCustomerUserAgentParamsSchema = v.string()
export const XFapiCustomerIpAddressParamsSchema = v.string()
export const XFapiAuthDateParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
  ),
)
export const XFapiInteractionIdParamsSchema = v.string()
export const XIdempotencyKeyParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?!\s)(.*)(\S)$/),
  v.maxCodePoints(40),
)
export const XJwsSignatureParamsSchema = v.string()
export const PayloadVersionParamsSchema = v.pipe(v.string(), v.metadata({ examples: ['3.1.11'] }))
export const XClientIdParamsSchema = v.string()

export const RateLimitPolicyHeaderSchema = v.string()
export const RateLimitHeaderSchema = v.string()

export const TPPOAuth2SecuritySecurityScheme = {
  type: 'oauth2',
  description: 'TPP client credential authorisation flow with the ASPSP',
  flows: {
    clientCredentials: {
      tokenUrl: 'https://authserver.example/token',
      scopes: { payments: 'Generic payment scope' },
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
      scopes: { payments: 'Generic payment scope' },
    },
  },
}

export const _204VRPConsentsConsentIdDeletedResponse = {
  description: 'VRP Consent Deleted',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: v.string(),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
}
export const _400ErrorResponse = {
  description: 'Bad request',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.',
      required: true,
      schema: v.string(),
    },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBErrorResponse1Schema },
    'application/json': { schema: OBErrorResponse1Schema },
    'application/jose+jwe': { schema: OBErrorResponse1Schema },
  },
}
export const _401ErrorResponse = {
  description: 'Unauthorized',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: v.string(),
    },
  },
}
export const _403ErrorResponse = {
  description: 'Forbidden',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.',
      required: true,
      schema: v.string(),
    },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBErrorResponse1Schema },
    'application/json': { schema: OBErrorResponse1Schema },
    'application/jose+jwe': { schema: OBErrorResponse1Schema },
  },
}
export const _404ErrorResponse = {
  description: 'Not found',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: v.string(),
    },
  },
}
export const _405ErrorResponse = {
  description: 'Method Not Allowed',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: v.string(),
    },
  },
}
export const _406ErrorResponse = {
  description: 'Not Acceptable',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: v.string(),
    },
  },
}
export const _409ErrorResponse = {
  description: 'Conflict',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.',
      required: true,
      schema: v.string(),
    },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBErrorResponse1Schema },
    'application/json': { schema: OBErrorResponse1Schema },
    'application/jose+jwe': { schema: OBErrorResponse1Schema },
  },
}
export const _415ErrorResponse = {
  description: 'Unsupported Media Type',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: v.string(),
    },
  },
}
export const _422ErrorResponse = {
  description: 'Duplicate Idempotency key',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.',
      required: true,
      schema: v.string(),
    },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBErrorResponse1Schema },
    'application/json': { schema: OBErrorResponse1Schema },
    'application/jose+jwe': { schema: OBErrorResponse1Schema },
  },
}
export const _429ErrorResponse = {
  description: 'Too Many Requests',
  headers: {
    'Retry-After': {
      description: 'Number in seconds to wait',
      schema: v.pipe(v.number(), v.integer()),
    },
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: v.string(),
    },
  },
}
export const InternalErrorResponse = {
  description: 'Internal Server Error',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.',
      required: true,
      schema: v.string(),
    },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBErrorResponse1Schema },
    'application/json': { schema: OBErrorResponse1Schema },
    'application/jose+jwe': { schema: OBErrorResponse1Schema },
  },
}
export const _20XOBDomesticVRPConsentResponseResponse = {
  description: 'Default response',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.',
      required: true,
      schema: v.string(),
    },
    'payload-version': {
      description:
        'Optional header to aid migration across API versions.  Indicates the version of JSON schema being sent/received',
      schema: v.pipe(v.string(), v.metadata({ examples: ['3.1.11'] })),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBDomesticVRPConsentResponseSchema },
    'application/json': { schema: OBDomesticVRPConsentResponseSchema },
    'application/jose+jwe': { schema: OBDomesticVRPConsentResponseSchema },
  },
}
export const _201OBDomesticVRPFundsConfirmationResponseResponse = {
  description: 'Default response',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.',
      required: true,
      schema: v.string(),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBVRPFundsConfirmationResponseSchema },
    'application/json': { schema: OBVRPFundsConfirmationResponseSchema },
    'application/jose+jwe': { schema: OBVRPFundsConfirmationResponseSchema },
  },
}
export const _20XOBDomesticVRPResponseResponse = {
  description: 'Default response',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.',
      required: true,
      schema: v.string(),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBDomesticVRPResponseSchema },
    'application/json': { schema: OBDomesticVRPResponseSchema },
    'application/jose+jwe': { schema: OBDomesticVRPResponseSchema },
  },
}
export const _20XOBDomesticVRPRequestDetailResponseResponse = {
  description: 'Default response',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      required: true,
      schema: v.string(),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.',
      required: true,
      schema: v.string(),
    },
    'RateLimit-Policy': { $ref: '#/components/headers/RateLimit-Policy' },
    RateLimit: { $ref: '#/components/headers/RateLimit' },
  },
  content: {
    'application/json; charset=utf-8': { schema: OBDomesticVRPDetailsSchema },
    'application/json': { schema: OBDomesticVRPDetailsSchema },
    'application/jose+jwe': { schema: OBDomesticVRPDetailsSchema },
  },
}

export const postDomesticVrpConsentsHandler = defineHandler({
  header: v.object({
    'x-fapi-auth-date': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        ),
      ),
    ),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    authorization: v.string(),
    'x-idempotency-key': v.pipe(v.string(), v.regex(/^(?!\s)(.*)(\S)$/), v.maxCodePoints(40)),
    'x-jws-signature': v.string(),
    'x-customer-user-agent': v.optional(v.string()),
    'x-client-id': v.optional(v.string()),
  }),
  json: OBDomesticVRPConsentRequestSchema,
  response: OBDomesticVRPConsentResponseSchema,
})

export const getDomesticVrpConsentsConsentIdHandler = defineHandler({
  param: v.object({ ConsentId: v.string() }),
  header: v.object({
    'x-fapi-auth-date': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        ),
      ),
    ),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    authorization: v.string(),
    'x-customer-user-agent': v.optional(v.string()),
    'x-client-id': v.optional(v.string()),
  }),
  response: OBDomesticVRPConsentResponseSchema,
})

export const putDomesticVrpConsentsConsentIdHandler = defineHandler({
  param: v.object({ ConsentId: v.string() }),
  header: v.object({
    'x-fapi-auth-date': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        ),
      ),
    ),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    authorization: v.string(),
    'x-idempotency-key': v.pipe(v.string(), v.regex(/^(?!\s)(.*)(\S)$/), v.maxCodePoints(40)),
    'x-jws-signature': v.string(),
    'x-customer-user-agent': v.optional(v.string()),
    'x-client-id': v.optional(v.string()),
  }),
  json: OBDomesticVRPConsentRequestSchema,
  response: OBDomesticVRPConsentResponseSchema,
})

export const deleteDomesticVrpConsentsConsentIdHandler = defineHandler({
  param: v.object({ ConsentId: v.string() }),
  header: v.object({
    'x-fapi-auth-date': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        ),
      ),
    ),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    authorization: v.string(),
    'x-customer-user-agent': v.optional(v.string()),
    'x-client-id': v.optional(v.string()),
  }),
})

export const patchDomesticVrpConsentsConsentIdHandler = defineHandler({
  param: v.object({ ConsentId: v.string() }),
  header: v.object({
    'x-fapi-auth-date': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        ),
      ),
    ),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    authorization: v.string(),
    'x-idempotency-key': v.pipe(v.string(), v.regex(/^(?!\s)(.*)(\S)$/), v.maxCodePoints(40)),
    'x-jws-signature': v.string(),
    'x-customer-user-agent': v.optional(v.string()),
    'x-client-id': v.optional(v.string()),
  }),
  json: v.array(
    v.strictObject({
      op: v.pipe(
        v.picklist(['add', 'remove', 'replace', 'move', 'copy', 'test']),
        v.description('The operation to perform'),
      ),
      path: v.pipe(
        v.string(),
        v.description(
          'The path to the element to operate on as per [RFC 6901](https://datatracker.ietf.org/doc/html/rfc6901)',
        ),
      ),
      from: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The path to move or copy from as per [RFC 6901](https://datatracker.ietf.org/doc/html/rfc6901)',
          ),
        ),
      ),
      value: v.optional(
        v.pipe(
          v.any(),
          v.description(
            'The value to add, replace, or test against. This may be a single string or an array of strings',
          ),
        ),
      ),
    }),
  ),
  response: OBDomesticVRPConsentResponseSchema,
})

export const postDomesticVrpConsentsConsentIdFundsConfirmationHandler = defineHandler({
  param: v.object({ ConsentId: v.string() }),
  header: v.object({
    'x-fapi-auth-date': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        ),
      ),
    ),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    authorization: v.string(),
    'x-jws-signature': v.string(),
    'x-customer-user-agent': v.optional(v.string()),
    'x-client-id': v.optional(v.string()),
  }),
  json: OBVRPFundsConfirmationRequestSchema,
  response: OBVRPFundsConfirmationResponseSchema,
})

export const postDomesticVrpsHandler = defineHandler({
  header: v.object({
    'x-fapi-auth-date': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        ),
      ),
    ),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    authorization: v.string(),
    'x-jws-signature': v.string(),
    'x-customer-user-agent': v.optional(v.string()),
    'x-idempotency-key': v.pipe(v.string(), v.regex(/^(?!\s)(.*)(\S)$/), v.maxCodePoints(40)),
    'payload-version': v.optional(v.pipe(v.string(), v.metadata({ examples: ['3.1.11'] }))),
    'x-client-id': v.optional(v.string()),
  }),
  json: OBDomesticVRPRequestSchema,
  response: OBDomesticVRPResponseSchema,
})

export const getDomesticVrpsDomesticVRPIdHandler = defineHandler({
  param: v.object({ DomesticVRPId: v.string() }),
  header: v.object({
    'x-fapi-auth-date': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        ),
      ),
    ),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    authorization: v.string(),
    'x-customer-user-agent': v.optional(v.string()),
    'x-client-id': v.optional(v.string()),
  }),
  response: OBDomesticVRPResponseSchema,
})

export const getDomesticVrpsDomesticVRPIdPaymentDetailsHandler = defineHandler({
  param: v.object({ DomesticVRPId: v.string() }),
  header: v.object({
    'x-fapi-auth-date': v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
        ),
      ),
    ),
    'x-fapi-customer-ip-address': v.optional(v.string()),
    'x-fapi-interaction-id': v.optional(v.string()),
    authorization: v.string(),
    'x-customer-user-agent': v.optional(v.string()),
    'x-client-id': v.optional(v.string()),
  }),
  response: OBDomesticVRPDetailsSchema,
})
