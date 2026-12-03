import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ActiveOrHistoricCurrencyCodeSchema = type('string')
  .and(/^[A-Z]{3,3}$/)
  .describe(
    'A code allocated to a currency by a Maintenance Agency under an international identification scheme, as described in the latest edition of the international standard ISO 4217 "Codes for the representation of currencies and funds".',
  )
  .configure({ ref: 'ActiveOrHistoricCurrencyCode' })

export type ActiveOrHistoricCurrencyCode = typeof ActiveOrHistoricCurrencyCodeSchema.infer

export const BuildingNumberSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
  .describe('Number that identifies the position of a building on a street.')
  .configure({ ref: 'BuildingNumber' })

export type BuildingNumber = typeof BuildingNumberSchema.infer

export const CountryCodeSchema = type('string')
  .and(/^[A-Z]{2,2}$/)
  .describe('Nation with its own government.')
  .configure({ ref: 'CountryCode' })

export type CountryCode = typeof CountryCodeSchema.infer

export const CountrySubDivisionSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe('Identifies a subdivision of a country such as state, region, county.')
  .configure({ ref: 'CountrySubDivision' })

export type CountrySubDivision = typeof CountrySubDivisionSchema.infer

export const DepartmentSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
  .describe('Identification of a division of a large organisation or building.')
  .configure({ ref: 'Department' })

export type Department = typeof DepartmentSchema.infer

export const FileSchema = type({ '+': 'reject' }).configure({ ref: 'File' })

export type File = typeof FileSchema.infer

export const ISODateTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)
  .describe(
    'All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
  )
  .configure({ ref: 'ISODateTime' })

export type ISODateTime = typeof ISODateTimeSchema.infer

export const Identification0Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
  .describe(
    'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
  )
  .configure({ ref: 'Identification_0' })

export type Identification0 = typeof Identification0Schema.infer

export const Identification1Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe(
    'Unique and unambiguous identification of a financial institution or a branch of a financial institution.',
  )
  .configure({ ref: 'Identification_1' })

export type Identification1 = typeof Identification1Schema.infer

export const LinksSchema = type({
  'First?': 'string.url',
  'Last?': 'string.url',
  'Next?': 'string.url',
  'Prev?': 'string.url',
  Self: 'string.url',
  '+': 'reject',
})
  .describe('Links relevant to the payload')
  .configure({ ref: 'Links' })

export type Links = typeof LinksSchema.infer

export const MetaSchema = type({
  'FirstAvailableDateTime?': ISODateTimeSchema,
  'LastAvailableDateTime?': ISODateTimeSchema,
  'TotalPages?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  '+': 'reject',
})
  .describe('Meta Data relevant to the payload')
  .configure({ ref: 'Meta' })

export type Meta = typeof MetaSchema.infer

export const NameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
  .describe('Name by which an agent is known and which is usually used to identify that agent.')
  .configure({ ref: 'Name' })

export type Name = typeof NameSchema.infer

export const OBActiveCurrencyAndAmountSimpleTypeSchema = type('string')
  .and(/^\d{1,13}$|^\d{1,13}\.\d{1,5}$/)
  .describe(
    'A number of monetary units specified in an active currency where the unit of currency is explicit and compliant with ISO 4217.',
  )
  .configure({ ref: 'OBActiveCurrencyAndAmount_SimpleType' })

export type OBActiveCurrencyAndAmountSimpleType =
  typeof OBActiveCurrencyAndAmountSimpleTypeSchema.infer

export const OBActiveOrHistoricCurrencyAndAmountSchema = type({
  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
  Currency: ActiveOrHistoricCurrencyCodeSchema,
  '+': 'reject',
})
  .describe('Amount of money associated with the charge type.')
  .configure({ ref: 'OBActiveOrHistoricCurrencyAndAmount' })

export type OBActiveOrHistoricCurrencyAndAmount =
  typeof OBActiveOrHistoricCurrencyAndAmountSchema.infer

export const OBAddressTypeCodeSchema = type(
  "'Business' | 'Correspondence' | 'DeliveryTo' | 'MailTo' | 'POBox' | 'Postal' | 'Residential' | 'Statement'",
)
  .describe('Identifies the nature of the postal address.')
  .configure({ ref: 'OBAddressTypeCode' })

export type OBAddressTypeCode = typeof OBAddressTypeCodeSchema.infer

export const OBExternalAccountIdentification4CodeSchema = type('string')
  .describe('Name of the identification scheme, in a coded form as published in an external list.')
  .configure({ ref: 'OBExternalAccountIdentification4Code' })

export type OBExternalAccountIdentification4Code =
  typeof OBExternalAccountIdentification4CodeSchema.infer

export const OBCashAccountCreditor3Schema = type({
  Identification: type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe(
      'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
    ),
  Name: type('string').describe(
    'Name of the account, as assigned by the account servicing institution.  Usage The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.',
  ),
  SchemeName: OBExternalAccountIdentification4CodeSchema,
  'SecondaryIdentification?': type('string')
    .narrow((data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'))
    .describe(
      'Secondary identification of the account, as assigned by the account servicing institution. This can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination).',
    ),
}).configure({ ref: 'OBCashAccountCreditor3' })

export type OBCashAccountCreditor3 = typeof OBCashAccountCreditor3Schema.infer

export const OBCashAccountDebtor4Schema = type({
  'Identification?': type('string').describe(
    '^ Identification assigned by an institution to identify an account. This identification is known by the account owner. | Max256Text',
  ),
  'Name?': type('string').describe(
    '^ Name of the account, as assigned by the account servicing institution.  Usage The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.',
  ),
  'SchemeName?': type('string').describe(
    '^ Name of the identification scheme, in a coded form as published in an external list. | Namespaced Enumeration OBExternalAccountIdentification4Code',
  ),
  'SecondaryIdentification?': type('string').describe(
    '^ This is secondary identification of the account, as assigned by the account servicing institution.  This can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination) | Max34Text',
  ),
})
  .describe(
    '^ Only incuded in the response if `Data. ReadRefundAccount` is set to `Yes` in the consent.',
  )
  .configure({ ref: 'OBCashAccountDebtor4' })

export type OBCashAccountDebtor4 = typeof OBCashAccountDebtor4Schema.infer

export const OBChargeBearerType1CodeSchema = type(
  "'BorneByCreditor' | 'BorneByDebtor' | 'FollowingServiceLevel' | 'Shared'",
)
  .describe(
    'Specifies which party/parties will bear the charges associated with the processing of the payment transaction.',
  )
  .configure({ ref: 'OBChargeBearerType1Code' })

export type OBChargeBearerType1Code = typeof OBChargeBearerType1CodeSchema.infer

export const OBError1Schema = type({
  ErrorCode: type('string').describe('Low level textual error code, e.g., UK.OBIE.Field.Missing'),
  Message: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      "A description of the error that occurred. e.g., 'A mandatory field isn't supplied' or 'RequestedExecutionDateTime must be in future'\nOBIE doesn't standardise this field",
    ),
  'Path?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      'Recommended but optional reference to the JSON Path of the field with error, e.g., Data.Initiation.InstructedAmount.Currency',
    ),
  'Url?': type('string').describe(
    'URL to help remediate the problem, or provide more information, or to API Reference, or help etc',
  ),
  '+': 'reject',
})
  .narrow((data) => Object.keys(data).length >= 1)
  .configure({ ref: 'OBError1' })

export type OBError1 = typeof OBError1Schema.infer

export const OBErrorResponse1Schema = type({
  Code: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
    .describe('High level textual error code, to help categorize the errors.'),
  Errors: type(type(OBError1Schema).array()).and(type('unknown[] >= 1')),
  'Id?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
    .describe(
      'A unique reference for the error instance, for audit purposes, in case of unknown/unclassified errors.',
    ),
  Message: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe(
      "Brief Error message, e.g., 'There is something wrong with the request parameters provided'",
    ),
  '+': 'reject',
})
  .describe(
    'An array of detail error codes, and messages, and URLs to documentation to help remediation.',
  )
  .configure({ ref: 'OBErrorResponse1' })

export type OBErrorResponse1 = typeof OBErrorResponse1Schema.infer

export const OBExternalFinancialInstitutionIdentification4CodeSchema = type('string')
  .describe('Name of the identification scheme, in a coded form as published in an external list.')
  .configure({ ref: 'OBExternalFinancialInstitutionIdentification4Code' })

export type OBExternalFinancialInstitutionIdentification4Code =
  typeof OBExternalFinancialInstitutionIdentification4CodeSchema.infer

export const OBExternalLocalInstrument1CodeSchema = type('string')
  .describe(
    'User community specific instrument.\nUsage: This element is used to specify a local instrument, local clearing option and/or further qualify the service or service level.',
  )
  .configure({ ref: 'OBExternalLocalInstrument1Code' })

export type OBExternalLocalInstrument1Code = typeof OBExternalLocalInstrument1CodeSchema.infer

export const OBExternalPaymentChargeType1CodeSchema = type('string')
  .describe('Charge type, in a coded form.')
  .configure({ ref: 'OBExternalPaymentChargeType1Code' })

export type OBExternalPaymentChargeType1Code = typeof OBExternalPaymentChargeType1CodeSchema.infer

export const PostCodeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 16 || ctx.mustBe('at most 16 characters'))
  .describe(
    'Identifier consisting of a group of letters and/or numbers that is added to a postal address to assist the sorting of mail.',
  )
  .configure({ ref: 'PostCode' })

export type PostCode = typeof PostCodeSchema.infer

export const StreetNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
  .describe('Name of a street or thoroughfare.')
  .configure({ ref: 'StreetName' })

export type StreetName = typeof StreetNameSchema.infer

export const SubDepartmentSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
  .describe('Identification of a sub-division of a large organisation or building.')
  .configure({ ref: 'SubDepartment' })

export type SubDepartment = typeof SubDepartmentSchema.infer

export const TownNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
  .describe('Name of a built-up area, with defined boundaries, and a local government.')
  .configure({ ref: 'TownName' })

export type TownName = typeof TownNameSchema.infer

export const OBPostalAddress6Schema = type({
  'AddressLine?': type(
    type(
      type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
        .describe(
          'Information that locates and identifies a specific address, as defined by postal services, presented in free format text.',
        ),
    ).array(),
  ).and(type('0 <= unknown[] <= 7')),
  'AddressType?': OBAddressTypeCodeSchema,
  'BuildingNumber?': BuildingNumberSchema,
  'Country?': CountryCodeSchema,
  'CountrySubDivision?': CountrySubDivisionSchema,
  'Department?': DepartmentSchema,
  'PostCode?': PostCodeSchema,
  'StreetName?': StreetNameSchema,
  'SubDepartment?': SubDepartmentSchema,
  'TownName?': TownNameSchema,
  '+': 'reject',
})
  .describe(
    'Information that locates and identifies a specific address, as defined by postal services.',
  )
  .configure({ ref: 'OBPostalAddress6' })

export type OBPostalAddress6 = typeof OBPostalAddress6Schema.infer

export const OBRisk1Schema = type({
  'DeliveryAddress?': type({
    'AddressLine?': type(
      type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
          .describe(
            'Information that locates and identifies a specific address, as defined by postal services, that is presented in free format text.',
          ),
      ).array(),
    ).and(type('0 <= unknown[] <= 2')),
    'BuildingNumber?': BuildingNumberSchema,
    Country: type('string')
      .and(/^[A-Z]{2,2}$/)
      .describe('Nation with its own government, occupying a particular territory.'),
    'CountrySubDivision?': CountrySubDivisionSchema,
    'PostCode?': PostCodeSchema,
    'StreetName?': StreetNameSchema,
    TownName: TownNameSchema,
    '+': 'reject',
  }).describe(
    'Information that locates and identifies a specific address, as defined by postal services or in free format text.',
  ),
  'MerchantCategoryCode?': type('string')
    .narrow((data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'))
    .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
    .describe(
      'Category code conform to ISO 18245, related to the type of services or goods the merchant provides for the transaction.',
    ),
  'MerchantCustomerIdentification?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 70 || ctx.mustBe('at most 70 characters'))
    .describe('The unique customer identifier of the PSU with the merchant.'),
  'PaymentContextCode?': type(
    "'BillPayment' | 'EcommerceGoods' | 'EcommerceServices' | 'Other' | 'PartyToParty'",
  ).describe('Specifies the payment context'),
  '+': 'reject',
})
  .describe(
    'The Risk section is sent by the initiating party to the ASPSP. It is used to specify additional details for risk scoring for Payments.',
  )
  .configure({ ref: 'OBRisk1' })

export type OBRisk1 = typeof OBRisk1Schema.infer

export const OBSCASupportData1Schema = type({
  'AppliedAuthenticationApproach?': type("'CA' | 'SCA'").describe(
    'Specifies a character string with a maximum length of 40 characters.\nUsage: This field indicates whether the PSU was subject to SCA performed by the TPP',
  ),
  'ReferencePaymentOrderId?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
    .describe(
      'If the payment is recurring, then this field is populated with the transaction identifier of the previous payment occurrence so that the ASPSP can verify that the PISP, amount and the payee are the same as the previous occurrence. The value here refers to the payment id e.g. DomesticPaymentId  ',
    ),
  'RequestedSCAExemptionType?': type(
    "'BillPayment' | 'ContactlessTravel' | 'EcommerceGoods' | 'EcommerceServices' | 'Kiosk' | 'Parking' | 'PartyToParty'",
  ).describe('This field allows a PISP to request specific SCA Exemption for a Payment Initiation'),
})
  .describe('Supporting Data provided by TPP, when requesting SCA Exemption.')
  .configure({ ref: 'OBSCASupportData1' })

export type OBSCASupportData1 = typeof OBSCASupportData1Schema.infer

export const OBSupplementaryData1Schema = type({ '+': 'delete' })
  .describe(
    'Additional information that can not be captured in the structured fields and/or any other specific block.',
  )
  .configure({ ref: 'OBSupplementaryData1' })

export type OBSupplementaryData1 = typeof OBSupplementaryData1Schema.infer

export const SecondaryIdentificationSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 34 || ctx.mustBe('at most 34 characters'))
  .describe(
    'This is secondary identification of the account, as assigned by the account servicing institution. \nThis can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination).',
  )
  .configure({ ref: 'SecondaryIdentification' })

export type SecondaryIdentification = typeof SecondaryIdentificationSchema.infer

export const OBWriteDomestic2Schema = type({
  Data: type({
    ConsentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    Initiation: type({
      CreditorAccount: type({
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
      ),
      'CreditorPostalAddress?': OBPostalAddress6Schema,
      'DebtorAccount?': type({
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
      ),
      EndToEndIdentification: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
        ),
      InstructedAmount: type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe(
        'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
      ),
      InstructionIdentification: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
        ),
      'LocalInstrument?': OBExternalLocalInstrument1CodeSchema,
      'RemittanceInformation?': type({
        'Reference?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
          .describe(
            "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
          ),
        'Unstructured?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
          .describe(
            "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
          ),
        '+': 'reject',
      }).describe(
        "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
      ),
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single domestic payment.',
    ),
    '+': 'reject',
  }),
  Risk: OBRisk1Schema,
  '+': 'reject',
}).configure({ ref: 'OBWriteDomestic2' })

export type OBWriteDomestic2 = typeof OBWriteDomestic2Schema.infer

export const OBWriteDomesticConsent4Schema = type({
  Data: type({
    'Authorisation?': type({
      AuthorisationType: type("'Any' | 'Single'").describe('Type of authorisation flow requested.'),
      'CompletionDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      '+': 'reject',
    }).describe('The authorisation type request from the TPP.'),
    Initiation: type({
      CreditorAccount: type({
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
      ),
      'CreditorPostalAddress?': OBPostalAddress6Schema,
      'DebtorAccount?': type({
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
      ),
      EndToEndIdentification: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
        ),
      InstructedAmount: type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe(
        'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
      ),
      InstructionIdentification: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
        ),
      'LocalInstrument?': OBExternalLocalInstrument1CodeSchema,
      'RemittanceInformation?': type({
        'Reference?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
          .describe(
            "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
          ),
        'Unstructured?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
          .describe(
            "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
          ),
        '+': 'reject',
      }).describe(
        "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
      ),
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single domestic payment.',
    ),
    'ReadRefundAccount?': type("'No' | 'Yes'").describe(
      'Specifies to share the refund account details with PISP',
    ),
    'SCASupportData?': OBSCASupportData1Schema,
    '+': 'reject',
  }),
  Risk: OBRisk1Schema,
  '+': 'reject',
}).configure({ ref: 'OBWriteDomesticConsent4' })

export type OBWriteDomesticConsent4 = typeof OBWriteDomesticConsent4Schema.infer

export const OBWriteDomesticConsentResponse5Schema = type({
  Data: type({
    'Authorisation?': type({
      AuthorisationType: type("'Any' | 'Single'").describe('Type of authorisation flow requested.'),
      'CompletionDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      '+': 'reject',
    }).describe('The authorisation type request from the TPP.'),
    'Charges?': type(
      type({
        Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
        ChargeBearer: OBChargeBearerType1CodeSchema,
        Type: OBExternalPaymentChargeType1CodeSchema,
        '+': 'reject',
      }).describe(
        'Set of elements used to provide details of a charge for the payment initiation.',
      ),
    ).array(),
    ConsentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    CreationDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'CutOffDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Specified cut-off date and time for the payment consent.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'Debtor?': OBCashAccountDebtor4Schema,
    'ExpectedExecutionDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Expected execution date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'ExpectedSettlementDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Expected settlement date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    Initiation: type({
      CreditorAccount: type({
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
      ),
      'CreditorPostalAddress?': OBPostalAddress6Schema,
      'DebtorAccount?': type({
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
      ),
      EndToEndIdentification: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
        ),
      InstructedAmount: type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe(
        'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
      ),
      InstructionIdentification: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
        ),
      'LocalInstrument?': OBExternalLocalInstrument1CodeSchema,
      'RemittanceInformation?': type({
        'Reference?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
          .describe(
            "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
          ),
        'Unstructured?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
          .describe(
            "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
          ),
        '+': 'reject',
      }).describe(
        "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
      ),
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single domestic payment.',
    ),
    'ReadRefundAccount?': type("'No' | 'Yes'").describe(
      'Specifies to share the refund account details with PISP',
    ),
    'SCASupportData?': OBSCASupportData1Schema,
    Status: type("'Authorised' | 'AwaitingAuthorisation' | 'Consumed' | 'Rejected'").describe(
      'Specifies the status of consent resource in code form.',
    ),
    StatusUpdateDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    '+': 'reject',
  }),
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  Risk: OBRisk1Schema,
  '+': 'reject',
}).configure({ ref: 'OBWriteDomesticConsentResponse5' })

export type OBWriteDomesticConsentResponse5 = typeof OBWriteDomesticConsentResponse5Schema.infer

export const OBWriteDomesticResponse5Schema = type({
  Data: type({
    'Charges?': type(
      type({
        Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
        ChargeBearer: OBChargeBearerType1CodeSchema,
        Type: OBExternalPaymentChargeType1CodeSchema,
        '+': 'reject',
      }).describe(
        'Set of elements used to provide details of a charge for the payment initiation.',
      ),
    ).array(),
    ConsentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    CreationDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the message was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'Debtor?': OBCashAccountDebtor4Schema,
    DomesticPaymentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the domestic payment resource.',
      ),
    'ExpectedExecutionDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Expected execution date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'ExpectedSettlementDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Expected settlement date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    Initiation: type({
      CreditorAccount: type({
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
      ),
      'CreditorPostalAddress?': OBPostalAddress6Schema,
      'DebtorAccount?': type({
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
      ),
      EndToEndIdentification: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
        ),
      InstructedAmount: type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe(
        'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
      ),
      InstructionIdentification: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
        ),
      'LocalInstrument?': OBExternalLocalInstrument1CodeSchema,
      'RemittanceInformation?': type({
        'Reference?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
          .describe(
            "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
          ),
        'Unstructured?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
          .describe(
            "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
          ),
        '+': 'reject',
      }).describe(
        "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
      ),
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single domestic payment.',
    ),
    'MultiAuthorisation?': type({
      'ExpirationDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      'LastUpdateDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Last date and time at the authorisation flow was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      'NumberReceived?': type('number.integer').describe('Number of authorisations received.'),
      'NumberRequired?': type('number.integer').describe(
        'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
      ),
      Status: type("'Authorised' | 'AwaitingFurtherAuthorisation' | 'Rejected'").describe(
        'Specifies the status of the authorisation flow in code form.',
      ),
      '+': 'reject',
    }).describe('The multiple authorisation flow response from the ASPSP.'),
    'Refund?': type({
      Account: type({
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe('Provides the details to identify an account.'),
      '+': 'reject',
    }).describe(
      'Unambiguous identification of the refund account to which a refund will be made as a result of the transaction.',
    ),
    Status: type(
      "'AcceptedCreditSettlementCompleted' | 'AcceptedSettlementCompleted' | 'AcceptedSettlementInProcess' | 'AcceptedWithoutPosting' | 'Pending' | 'Rejected'",
    ).describe('Specifies the status of the payment information group.'),
    StatusUpdateDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    '+': 'reject',
  }),
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
}).configure({ ref: 'OBWriteDomesticResponse5' })

export type OBWriteDomesticResponse5 = typeof OBWriteDomesticResponse5Schema.infer

export const OBWriteDomesticScheduled2Schema = type({
  Data: type({
    ConsentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    Initiation: type({
      CreditorAccount: type({
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
      ),
      'CreditorPostalAddress?': OBPostalAddress6Schema,
      'DebtorAccount?': type({
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
      ),
      'EndToEndIdentification?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
        ),
      InstructedAmount: type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe(
        'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
      ),
      InstructionIdentification: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
        ),
      'LocalInstrument?': OBExternalLocalInstrument1CodeSchema,
      'RemittanceInformation?': type({
        'Reference?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
          .describe(
            "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
          ),
        'Unstructured?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
          .describe(
            "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
          ),
        '+': 'reject',
      }).describe(
        "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
      ),
      RequestedExecutionDateTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
      ),
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled domestic payment.',
    ),
    '+': 'reject',
  }),
  Risk: OBRisk1Schema,
  '+': 'reject',
}).configure({ ref: 'OBWriteDomesticScheduled2' })

export type OBWriteDomesticScheduled2 = typeof OBWriteDomesticScheduled2Schema.infer

export const OBWriteDomesticScheduledConsent4Schema = type({
  Data: type({
    'Authorisation?': type({
      AuthorisationType: type("'Any' | 'Single'").describe('Type of authorisation flow requested.'),
      'CompletionDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      '+': 'reject',
    }).describe('The authorisation type request from the TPP.'),
    Initiation: type({
      CreditorAccount: type({
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
      ),
      'CreditorPostalAddress?': OBPostalAddress6Schema,
      'DebtorAccount?': type({
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
      ),
      'EndToEndIdentification?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
        ),
      InstructedAmount: type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe(
        'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
      ),
      InstructionIdentification: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
        ),
      'LocalInstrument?': OBExternalLocalInstrument1CodeSchema,
      'RemittanceInformation?': type({
        'Reference?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
          .describe(
            "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
          ),
        'Unstructured?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
          .describe(
            "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
          ),
        '+': 'reject',
      }).describe(
        "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
      ),
      RequestedExecutionDateTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
      ),
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled domestic payment.',
    ),
    Permission: type("'Create'").describe('Specifies the Open Banking service request types.'),
    'ReadRefundAccount?': type("'No' | 'Yes'").describe(
      'Specifies to share the refund account details with PISP',
    ),
    'SCASupportData?': OBSCASupportData1Schema,
    '+': 'reject',
  }),
  Risk: OBRisk1Schema,
  '+': 'reject',
}).configure({ ref: 'OBWriteDomesticScheduledConsent4' })

export type OBWriteDomesticScheduledConsent4 = typeof OBWriteDomesticScheduledConsent4Schema.infer

export const OBWriteDomesticScheduledConsentResponse5Schema = type({
  Data: type({
    'Authorisation?': type({
      AuthorisationType: type("'Any' | 'Single'").describe('Type of authorisation flow requested.'),
      'CompletionDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      '+': 'reject',
    }).describe('The authorisation type request from the TPP.'),
    'Charges?': type(
      type({
        Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
        ChargeBearer: OBChargeBearerType1CodeSchema,
        Type: OBExternalPaymentChargeType1CodeSchema,
        '+': 'reject',
      }).describe(
        'Set of elements used to provide details of a charge for the payment initiation.',
      ),
    ).array(),
    ConsentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    CreationDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'CutOffDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Specified cut-off date and time for the payment consent.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'Debtor?': OBCashAccountDebtor4Schema,
    'ExpectedExecutionDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Expected execution date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'ExpectedSettlementDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Expected settlement date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    Initiation: type({
      CreditorAccount: type({
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
      ),
      'CreditorPostalAddress?': OBPostalAddress6Schema,
      'DebtorAccount?': type({
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
      ),
      'EndToEndIdentification?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
        ),
      InstructedAmount: type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe(
        'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
      ),
      InstructionIdentification: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
        ),
      'LocalInstrument?': OBExternalLocalInstrument1CodeSchema,
      'RemittanceInformation?': type({
        'Reference?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
          .describe(
            "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
          ),
        'Unstructured?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
          .describe(
            "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
          ),
        '+': 'reject',
      }).describe(
        "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
      ),
      RequestedExecutionDateTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
      ),
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled domestic payment.',
    ),
    Permission: type("'Create'").describe('Specifies the Open Banking service request types.'),
    'ReadRefundAccount?': type("'No' | 'Yes'").describe(
      'Specifies to share the refund account details with PISP',
    ),
    'SCASupportData?': OBSCASupportData1Schema,
    Status: type("'Authorised' | 'AwaitingAuthorisation' | 'Consumed' | 'Rejected'").describe(
      'Specifies the status of consent resource in code form.',
    ),
    StatusUpdateDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the consent resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    '+': 'reject',
  }),
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  Risk: OBRisk1Schema,
  '+': 'reject',
}).configure({ ref: 'OBWriteDomesticScheduledConsentResponse5' })

export type OBWriteDomesticScheduledConsentResponse5 =
  typeof OBWriteDomesticScheduledConsentResponse5Schema.infer

export const OBWriteDomesticScheduledResponse5Schema = type({
  Data: type({
    'Charges?': type(
      type({
        Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
        ChargeBearer: OBChargeBearerType1CodeSchema,
        Type: OBExternalPaymentChargeType1CodeSchema,
        '+': 'reject',
      }).describe(
        'Set of elements used to provide details of a charge for the payment initiation.',
      ),
    ).array(),
    ConsentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    CreationDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the message was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'Debtor?': OBCashAccountDebtor4Schema,
    DomesticScheduledPaymentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the domestic schedule payment resource.',
      ),
    'ExpectedExecutionDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Expected execution date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'ExpectedSettlementDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Expected settlement date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    Initiation: type({
      CreditorAccount: type({
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
      ),
      'CreditorPostalAddress?': OBPostalAddress6Schema,
      'DebtorAccount?': type({
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
      ),
      'EndToEndIdentification?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
        ),
      InstructedAmount: type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe(
        'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
      ),
      InstructionIdentification: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
        ),
      'LocalInstrument?': OBExternalLocalInstrument1CodeSchema,
      'RemittanceInformation?': type({
        'Reference?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
          .describe(
            "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
          ),
        'Unstructured?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
          .describe(
            "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
          ),
        '+': 'reject',
      }).describe(
        "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
      ),
      RequestedExecutionDateTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
      ),
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled domestic payment.',
    ),
    'MultiAuthorisation?': type({
      'ExpirationDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      'LastUpdateDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Last date and time at the authorisation flow was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      'NumberReceived?': type('number.integer').describe('Number of authorisations received.'),
      'NumberRequired?': type('number.integer').describe(
        'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
      ),
      Status: type("'Authorised' | 'AwaitingFurtherAuthorisation' | 'Rejected'").describe(
        'Specifies the status of the authorisation flow in code form.',
      ),
      '+': 'reject',
    }).describe('The multiple authorisation flow response from the ASPSP.'),
    'Refund?': type({
      Account: type({
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe('Provides the details to identify an account.'),
      '+': 'reject',
    }).describe(
      'Unambiguous identification of the refund account to which a refund will be made as a result of the transaction.',
    ),
    Status: type(
      "'Cancelled' | 'InitiationCompleted' | 'InitiationFailed' | 'InitiationPending'",
    ).describe('Specifies the status of the payment order resource.'),
    StatusUpdateDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    '+': 'reject',
  }),
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
}).configure({ ref: 'OBWriteDomesticScheduledResponse5' })

export type OBWriteDomesticScheduledResponse5 = typeof OBWriteDomesticScheduledResponse5Schema.infer

export const OBWriteDomesticStandingOrder3Schema = type({
  Data: type({
    ConsentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    Initiation: type({
      CreditorAccount: type({
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe(
        'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
      ),
      'DebtorAccount?': type({
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe('Provides the details to identify the debtor account.'),
      'FinalPaymentAmount?': type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe('The amount of the final Standing Order'),
      'FinalPaymentDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      FirstPaymentAmount: type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe('The amount of the first Standing Order'),
      FirstPaymentDateTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      Frequency: type('string')
        .and(
          /^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$/,
        )
        .describe(
          'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED). \nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
        ),
      'NumberOfPayments?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
        ),
      'RecurringPaymentAmount?': type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe('The amount of the recurring Standing Order'),
      'RecurringPaymentDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The date on which the first recurring payment for a Standing Order schedule will be made. \nUsage: This must be populated only if the first recurring date is different to the first payment date.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      'Reference?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
        ),
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a domestic standing order.',
    ),
    '+': 'reject',
  }),
  Risk: OBRisk1Schema,
  '+': 'reject',
}).configure({ ref: 'OBWriteDomesticStandingOrder3' })

export type OBWriteDomesticStandingOrder3 = typeof OBWriteDomesticStandingOrder3Schema.infer

export const OBWriteDomesticStandingOrderConsent5Schema = type({
  Data: type({
    'Authorisation?': type({
      AuthorisationType: type("'Any' | 'Single'").describe('Type of authorisation flow requested.'),
      'CompletionDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      '+': 'reject',
    }).describe('The authorisation type request from the TPP.'),
    Initiation: type({
      CreditorAccount: type({
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe(
        'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
      ),
      'DebtorAccount?': type({
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe('Provides the details to identify the debtor account.'),
      'FinalPaymentAmount?': type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe('The amount of the final Standing Order'),
      'FinalPaymentDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      FirstPaymentAmount: type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe('The amount of the first Standing Order'),
      FirstPaymentDateTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      Frequency: type('string')
        .and(
          /^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$/,
        )
        .describe(
          'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED). \nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
        ),
      'NumberOfPayments?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
        ),
      'RecurringPaymentAmount?': type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe('The amount of the recurring Standing Order'),
      'RecurringPaymentDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The date on which the first recurring payment for a Standing Order schedule will be made. \nUsage: This must be populated only if the first recurring date is different to the first payment date.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      'Reference?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
        ),
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a domestic standing order.',
    ),
    Permission: type("'Create'").describe('Specifies the Open Banking service request types.'),
    'ReadRefundAccount?': type("'No' | 'Yes'").describe(
      'Specifies to share the refund account details with PISP',
    ),
    'SCASupportData?': OBSCASupportData1Schema,
    '+': 'reject',
  }),
  Risk: OBRisk1Schema,
  '+': 'reject',
}).configure({ ref: 'OBWriteDomesticStandingOrderConsent5' })

export type OBWriteDomesticStandingOrderConsent5 =
  typeof OBWriteDomesticStandingOrderConsent5Schema.infer

export const OBWriteDomesticStandingOrderConsentResponse6Schema = type({
  Data: type({
    'Authorisation?': type({
      AuthorisationType: type("'Any' | 'Single'").describe('Type of authorisation flow requested.'),
      'CompletionDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      '+': 'reject',
    }).describe('The authorisation type request from the TPP.'),
    'Charges?': type(
      type({
        Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
        ChargeBearer: OBChargeBearerType1CodeSchema,
        Type: OBExternalPaymentChargeType1CodeSchema,
        '+': 'reject',
      }).describe(
        'Set of elements used to provide details of a charge for the payment initiation.',
      ),
    ).array(),
    ConsentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    CreationDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'CutOffDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Specified cut-off date and time for the payment consent.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'Debtor?': OBCashAccountDebtor4Schema,
    Initiation: type({
      CreditorAccount: type({
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe(
        'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
      ),
      'DebtorAccount?': type({
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
      ),
      'FinalPaymentAmount?': type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe('The amount of the final Standing Order'),
      'FinalPaymentDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      FirstPaymentAmount: type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe('The amount of the first Standing Order'),
      FirstPaymentDateTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      Frequency: type('string')
        .and(
          /^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$/,
        )
        .describe(
          'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED). \nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
        ),
      'NumberOfPayments?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
        ),
      'RecurringPaymentAmount?': type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe('The amount of the recurring Standing Order'),
      'RecurringPaymentDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The date on which the first recurring payment for a Standing Order schedule will be made. \nUsage: This must be populated only if the first recurring date is different to the first payment date.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      'Reference?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
        ),
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a domestic standing order.',
    ),
    Permission: type("'Create'").describe('Specifies the Open Banking service request types.'),
    'ReadRefundAccount?': type("'No' | 'Yes'").describe(
      'Specifies to share the refund account details with PISP',
    ),
    'SCASupportData?': OBSCASupportData1Schema,
    Status: type("'Authorised' | 'AwaitingAuthorisation' | 'Consumed' | 'Rejected'").describe(
      'Specifies the status of consent resource in code form.',
    ),
    StatusUpdateDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    '+': 'reject',
  }),
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  Risk: OBRisk1Schema,
  '+': 'reject',
}).configure({ ref: 'OBWriteDomesticStandingOrderConsentResponse6' })

export type OBWriteDomesticStandingOrderConsentResponse6 =
  typeof OBWriteDomesticStandingOrderConsentResponse6Schema.infer

export const OBWriteDomesticStandingOrderResponse6Schema = type({
  Data: type({
    'Charges?': type(
      type({
        Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
        ChargeBearer: OBChargeBearerType1CodeSchema,
        Type: OBExternalPaymentChargeType1CodeSchema,
        '+': 'reject',
      }).describe(
        'Set of elements used to provide details of a charge for the payment initiation.',
      ),
    ).array(),
    ConsentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    CreationDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'Debtor?': OBCashAccountDebtor4Schema,
    DomesticStandingOrderId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the domestic standing order resource.',
      ),
    Initiation: type({
      CreditorAccount: type({
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe(
        'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
      ),
      'DebtorAccount?': type({
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
      ),
      'FinalPaymentAmount?': type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe('The amount of the final Standing Order'),
      'FinalPaymentDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      FirstPaymentAmount: type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe('The amount of the first Standing Order'),
      FirstPaymentDateTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      Frequency: type('string')
        .and(
          /^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$/,
        )
        .describe(
          'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED). \nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
        ),
      'NumberOfPayments?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
        ),
      'RecurringPaymentAmount?': type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe('The amount of the recurring Standing Order'),
      'RecurringPaymentDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The date on which the first recurring payment for a Standing Order schedule will be made. \nUsage: This must be populated only if the first recurring date is different to the first payment date.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      'Reference?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
        ),
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a domestic standing order.',
    ),
    'MultiAuthorisation?': type({
      'ExpirationDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      'LastUpdateDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Last date and time at the authorisation flow was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      'NumberReceived?': type('number.integer').describe('Number of authorisations received.'),
      'NumberRequired?': type('number.integer').describe(
        'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
      ),
      Status: type("'Authorised' | 'AwaitingFurtherAuthorisation' | 'Rejected'").describe(
        'Specifies the status of the authorisation flow in code form.',
      ),
      '+': 'reject',
    }).describe('The multiple authorisation flow response from the ASPSP.'),
    'Refund?': type({
      Account: type({
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe('Provides the details to identify an account.'),
      '+': 'reject',
    }).describe(
      'Unambiguous identification of the refund account to which a refund will be made as a result of the transaction.',
    ),
    Status: type(
      "'Cancelled' | 'InitiationCompleted' | 'InitiationFailed' | 'InitiationPending'",
    ).describe('Specifies the status of the payment order resource.'),
    StatusUpdateDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    '+': 'reject',
  }),
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
}).configure({ ref: 'OBWriteDomesticStandingOrderResponse6' })

export type OBWriteDomesticStandingOrderResponse6 =
  typeof OBWriteDomesticStandingOrderResponse6Schema.infer

export const OBWriteFile2Schema = type({
  Data: type({
    ConsentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    Initiation: type({
      'ControlSum?': type('number').describe(
        'Total of all individual amounts included in the group, irrespective of currencies.',
      ),
      'DebtorAccount?': type({
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
      ),
      FileHash: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 44 || ctx.mustBe('at most 44 characters'))
        .describe('A base64 encoding of a SHA256 hash of the file to be uploaded.'),
      'FileReference?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
        .describe('Reference for the file.'),
      FileType: type('string').describe('Specifies the payment file type.'),
      'LocalInstrument?': OBExternalLocalInstrument1CodeSchema,
      'NumberOfTransactions?': type('string')
        .and(/[0-9]{1,15}/)
        .describe('Number of individual transactions contained in the payment information group.'),
      'RemittanceInformation?': type({
        'Reference?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
          .describe(
            "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
          ),
        'Unstructured?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
          .describe(
            "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
          ),
        '+': 'reject',
      }).describe(
        "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
      ),
      'RequestedExecutionDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
      ),
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds using a payment file.',
    ),
    '+': 'reject',
  }),
  '+': 'reject',
}).configure({ ref: 'OBWriteFile2' })

export type OBWriteFile2 = typeof OBWriteFile2Schema.infer

export const OBWriteFileConsent3Schema = type({
  Data: type({
    'Authorisation?': type({
      AuthorisationType: type("'Any' | 'Single'").describe('Type of authorisation flow requested.'),
      'CompletionDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      '+': 'reject',
    }).describe('The authorisation type request from the TPP.'),
    Initiation: type({
      'ControlSum?': type('number').describe(
        'Total of all individual amounts included in the group, irrespective of currencies.',
      ),
      'DebtorAccount?': type({
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
      ),
      FileHash: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 44 || ctx.mustBe('at most 44 characters'))
        .describe('A base64 encoding of a SHA256 hash of the file to be uploaded.'),
      'FileReference?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
        .describe('Reference for the file.'),
      FileType: type('string').describe('Specifies the payment file type.'),
      'LocalInstrument?': OBExternalLocalInstrument1CodeSchema,
      'NumberOfTransactions?': type('string')
        .and(/[0-9]{1,15}/)
        .describe('Number of individual transactions contained in the payment information group.'),
      'RemittanceInformation?': type({
        'Reference?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
          .describe(
            "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
          ),
        'Unstructured?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
          .describe(
            "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
          ),
        '+': 'reject',
      }).describe(
        "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
      ),
      'RequestedExecutionDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
      ),
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds using a payment file.',
    ),
    'SCASupportData?': OBSCASupportData1Schema,
    '+': 'reject',
  }),
  '+': 'reject',
}).configure({ ref: 'OBWriteFileConsent3' })

export type OBWriteFileConsent3 = typeof OBWriteFileConsent3Schema.infer

export const OBWriteFileConsentResponse4Schema = type({
  Data: type({
    'Authorisation?': type({
      AuthorisationType: type("'Any' | 'Single'").describe('Type of authorisation flow requested.'),
      'CompletionDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      '+': 'reject',
    }).describe('The authorisation type request from the TPP.'),
    'Charges?': type(
      type({
        Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
        ChargeBearer: OBChargeBearerType1CodeSchema,
        Type: OBExternalPaymentChargeType1CodeSchema,
        '+': 'reject',
      }).describe(
        'Set of elements used to provide details of a charge for the payment initiation.',
      ),
    ).array(),
    ConsentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    CreationDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'CutOffDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Specified cut-off date and time for the payment consent.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'Debtor?': OBCashAccountDebtor4Schema,
    Initiation: type({
      'ControlSum?': type('number').describe(
        'Total of all individual amounts included in the group, irrespective of currencies.',
      ),
      'DebtorAccount?': type({
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
      ),
      FileHash: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 44 || ctx.mustBe('at most 44 characters'))
        .describe('A base64 encoding of a SHA256 hash of the file to be uploaded.'),
      'FileReference?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
        .describe('Reference for the file.'),
      FileType: type('string').describe('Specifies the payment file type.'),
      'LocalInstrument?': OBExternalLocalInstrument1CodeSchema,
      'NumberOfTransactions?': type('string')
        .and(/[0-9]{1,15}/)
        .describe('Number of individual transactions contained in the payment information group.'),
      'RemittanceInformation?': type({
        'Reference?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
          .describe(
            "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
          ),
        'Unstructured?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
          .describe(
            "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
          ),
        '+': 'reject',
      }).describe(
        "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
      ),
      'RequestedExecutionDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
      ),
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds using a payment file.',
    ),
    'SCASupportData?': OBSCASupportData1Schema,
    Status: type(
      "'Authorised' | 'AwaitingAuthorisation' | 'AwaitingUpload' | 'Consumed' | 'Rejected'",
    ).describe('Specifies the status of consent resource in code form.'),
    StatusUpdateDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the consent resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    '+': 'reject',
  }),
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
}).configure({ ref: 'OBWriteFileConsentResponse4' })

export type OBWriteFileConsentResponse4 = typeof OBWriteFileConsentResponse4Schema.infer

export const OBWriteFileResponse3Schema = type({
  Data: type({
    'Charges?': type(
      type({
        Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
        ChargeBearer: OBChargeBearerType1CodeSchema,
        Type: OBExternalPaymentChargeType1CodeSchema,
        '+': 'reject',
      }).describe(
        'Set of elements used to provide details of a charge for the payment initiation.',
      ),
    ).array(),
    ConsentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    CreationDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the message was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'Debtor?': OBCashAccountDebtor4Schema,
    FilePaymentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the file payment resource.',
      ),
    Initiation: type({
      'ControlSum?': type('number').describe(
        'Total of all individual amounts included in the group, irrespective of currencies.',
      ),
      'DebtorAccount?': type({
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
      ),
      FileHash: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 44 || ctx.mustBe('at most 44 characters'))
        .describe('A base64 encoding of a SHA256 hash of the file to be uploaded.'),
      'FileReference?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
        .describe('Reference for the file.'),
      FileType: type('string').describe('Specifies the payment file type.'),
      'LocalInstrument?': OBExternalLocalInstrument1CodeSchema,
      'NumberOfTransactions?': type('string')
        .and(/[0-9]{1,15}/)
        .describe('Number of individual transactions contained in the payment information group.'),
      'RemittanceInformation?': type({
        'Reference?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
          .describe(
            "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
          ),
        'Unstructured?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
          .describe(
            "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
          ),
        '+': 'reject',
      }).describe(
        "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
      ),
      'RequestedExecutionDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
      ),
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds using a payment file.',
    ),
    'MultiAuthorisation?': type({
      'ExpirationDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      'LastUpdateDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Last date and time at the authorisation flow was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      'NumberReceived?': type('number.integer').describe('Number of authorisations received.'),
      'NumberRequired?': type('number.integer').describe(
        'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
      ),
      Status: type("'Authorised' | 'AwaitingFurtherAuthorisation' | 'Rejected'").describe(
        'Specifies the status of the authorisation flow in code form.',
      ),
      '+': 'reject',
    }).describe('The multiple authorisation flow response from the ASPSP.'),
    Status: type("'InitiationCompleted' | 'InitiationFailed' | 'InitiationPending'").describe(
      'Specifies the status of the payment order resource.',
    ),
    StatusUpdateDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    '+': 'reject',
  }),
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
}).configure({ ref: 'OBWriteFileResponse3' })

export type OBWriteFileResponse3 = typeof OBWriteFileResponse3Schema.infer

export const OBWriteFundsConfirmationResponse1Schema = type({
  Data: type({
    'FundsAvailableResult?': type({
      FundsAvailable: type('boolean').describe(
        'Flag to indicate the availability of funds given the Amount in the consent request.',
      ),
      FundsAvailableDateTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Date and time at which the funds availability check was generated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      '+': 'reject',
    }).describe('Result of a funds availability check.'),
    'SupplementaryData?': OBSupplementaryData1Schema,
    '+': 'reject',
  }),
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
}).configure({ ref: 'OBWriteFundsConfirmationResponse1' })

export type OBWriteFundsConfirmationResponse1 = typeof OBWriteFundsConfirmationResponse1Schema.infer

export const OBWriteInternational3Schema = type({
  Data: type({
    ConsentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    Initiation: type({
      'ChargeBearer?': OBChargeBearerType1CodeSchema,
      'Creditor?': type({
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
          .describe(
            'Name by which a party is known and which is usually used to identify that party.',
          ),
        'PostalAddress?': OBPostalAddress6Schema,
        '+': 'reject',
      }).describe('Party to which an amount of money is due.'),
      CreditorAccount: type({
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
      ),
      'CreditorAgent?': type({
        'Identification?': Identification1Schema,
        'Name?': NameSchema,
        'PostalAddress?': OBPostalAddress6Schema,
        'SchemeName?': OBExternalFinancialInstitutionIdentification4CodeSchema,
        '+': 'reject',
      }).describe('Financial institution servicing an account for the creditor.'),
      CurrencyOfTransfer: type('string')
        .and(/^[A-Z]{3,3}$/)
        .describe(
          "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
        ),
      'DebtorAccount?': type({
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
      ),
      'DestinationCountryCode?': type('string')
        .and(/[A-Z]{2,2}/)
        .describe(
          'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
        ),
      EndToEndIdentification: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
        ),
      'ExchangeRateInformation?': type({
        'ContractIdentification?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
          ),
        'ExchangeRate?': type('number').describe(
          'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
        ),
        RateType: type("'Actual' | 'Agreed' | 'Indicative'").describe(
          'Specifies the type used to complete the currency exchange.',
        ),
        UnitCurrency: type('string')
          .and(/^[A-Z]{3,3}$/)
          .describe(
            'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
          ),
        '+': 'reject',
      }).describe('Provides details on the currency exchange rate and contract.'),
      'ExtendedPurpose?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
        .describe(
          'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
        ),
      InstructedAmount: type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe(
        'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
      ),
      InstructionIdentification: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
        ),
      'InstructionPriority?': type("'Normal' | 'Urgent'").describe(
        'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
      ),
      'LocalInstrument?': OBExternalLocalInstrument1CodeSchema,
      'Purpose?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
        .describe(
          'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
        ),
      'RemittanceInformation?': type({
        'Reference?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
          .describe(
            "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
          ),
        'Unstructured?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
          .describe(
            "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
          ),
        '+': 'reject',
      }).describe(
        "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
      ),
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single international payment.',
    ),
    '+': 'reject',
  }),
  Risk: OBRisk1Schema,
  '+': 'reject',
}).configure({ ref: 'OBWriteInternational3' })

export type OBWriteInternational3 = typeof OBWriteInternational3Schema.infer

export const OBWriteInternationalConsent5Schema = type({
  Data: type({
    'Authorisation?': type({
      AuthorisationType: type("'Any' | 'Single'").describe('Type of authorisation flow requested.'),
      'CompletionDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      '+': 'reject',
    }).describe('The authorisation type request from the TPP.'),
    Initiation: type({
      'ChargeBearer?': OBChargeBearerType1CodeSchema,
      'Creditor?': type({
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
          .describe(
            'Name by which a party is known and which is usually used to identify that party.',
          ),
        'PostalAddress?': OBPostalAddress6Schema,
        '+': 'reject',
      }).describe('Party to which an amount of money is due.'),
      CreditorAccount: type({
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
      ),
      'CreditorAgent?': type({
        'Identification?': Identification1Schema,
        'Name?': NameSchema,
        'PostalAddress?': OBPostalAddress6Schema,
        'SchemeName?': OBExternalFinancialInstitutionIdentification4CodeSchema,
        '+': 'reject',
      }).describe('Financial institution servicing an account for the creditor.'),
      CurrencyOfTransfer: type('string')
        .and(/^[A-Z]{3,3}$/)
        .describe(
          "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
        ),
      'DebtorAccount?': type({
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
      ),
      'DestinationCountryCode?': type('string')
        .and(/[A-Z]{2,2}/)
        .describe(
          'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
        ),
      EndToEndIdentification: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
        ),
      'ExchangeRateInformation?': type({
        'ContractIdentification?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
          ),
        'ExchangeRate?': type('number').describe(
          'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
        ),
        RateType: type("'Actual' | 'Agreed' | 'Indicative'").describe(
          'Specifies the type used to complete the currency exchange.',
        ),
        UnitCurrency: type('string')
          .and(/^[A-Z]{3,3}$/)
          .describe(
            'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
          ),
        '+': 'reject',
      }).describe('Provides details on the currency exchange rate and contract.'),
      'ExtendedPurpose?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
        .describe(
          'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
        ),
      InstructedAmount: type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe(
        'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
      ),
      InstructionIdentification: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
        ),
      'InstructionPriority?': type("'Normal' | 'Urgent'").describe(
        'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
      ),
      'LocalInstrument?': OBExternalLocalInstrument1CodeSchema,
      'Purpose?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
        .describe(
          'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
        ),
      'RemittanceInformation?': type({
        'Reference?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
          .describe(
            "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
          ),
        'Unstructured?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
          .describe(
            "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
          ),
        '+': 'reject',
      }).describe(
        "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
      ),
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single international payment.',
    ),
    'ReadRefundAccount?': type("'No' | 'Yes'").describe(
      'Specifies to share the refund account details with PISP',
    ),
    'SCASupportData?': OBSCASupportData1Schema,
    '+': 'reject',
  }),
  Risk: OBRisk1Schema,
  '+': 'reject',
}).configure({ ref: 'OBWriteInternationalConsent5' })

export type OBWriteInternationalConsent5 = typeof OBWriteInternationalConsent5Schema.infer

export const OBWriteInternationalConsentResponse6Schema = type({
  Data: type({
    'Authorisation?': type({
      AuthorisationType: type("'Any' | 'Single'").describe('Type of authorisation flow requested.'),
      'CompletionDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      '+': 'reject',
    }).describe('The authorisation type request from the TPP.'),
    'Charges?': type(
      type({
        Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
        ChargeBearer: OBChargeBearerType1CodeSchema,
        Type: OBExternalPaymentChargeType1CodeSchema,
        '+': 'reject',
      }).describe(
        'Set of elements used to provide details of a charge for the payment initiation.',
      ),
    ).array(),
    ConsentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    CreationDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'CutOffDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Specified cut-off date and time for the payment consent.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'Debtor?': OBCashAccountDebtor4Schema,
    'ExchangeRateInformation?': type({
      'ContractIdentification?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
        ),
      ExchangeRate: type('number').describe(
        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
      ),
      'ExpirationDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Specified date and time the exchange rate agreement will expire.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      RateType: type("'Actual' | 'Agreed' | 'Indicative'").describe(
        'Specifies the type used to complete the currency exchange.',
      ),
      UnitCurrency: type('string')
        .and(/^[A-Z]{3,3}$/)
        .describe(
          'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
        ),
      '+': 'reject',
    }).describe(
      'Further detailed information on the exchange rate that has been used in the payment transaction.',
    ),
    'ExpectedExecutionDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Expected execution date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'ExpectedSettlementDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Expected settlement date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    Initiation: type({
      'ChargeBearer?': OBChargeBearerType1CodeSchema,
      'Creditor?': type({
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
          .describe(
            'Name by which a party is known and which is usually used to identify that party.',
          ),
        'PostalAddress?': OBPostalAddress6Schema,
        '+': 'reject',
      }).describe('Party to which an amount of money is due.'),
      CreditorAccount: type({
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
      ),
      'CreditorAgent?': type({
        'Identification?': Identification1Schema,
        'Name?': NameSchema,
        'PostalAddress?': OBPostalAddress6Schema,
        'SchemeName?': OBExternalFinancialInstitutionIdentification4CodeSchema,
        '+': 'reject',
      }).describe('Financial institution servicing an account for the creditor.'),
      CurrencyOfTransfer: type('string')
        .and(/^[A-Z]{3,3}$/)
        .describe(
          "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
        ),
      'DebtorAccount?': type({
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
      ),
      'DestinationCountryCode?': type('string')
        .and(/[A-Z]{2,2}/)
        .describe(
          'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
        ),
      EndToEndIdentification: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
        ),
      'ExchangeRateInformation?': type({
        'ContractIdentification?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
          ),
        'ExchangeRate?': type('number').describe(
          'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
        ),
        RateType: type("'Actual' | 'Agreed' | 'Indicative'").describe(
          'Specifies the type used to complete the currency exchange.',
        ),
        UnitCurrency: type('string')
          .and(/^[A-Z]{3,3}$/)
          .describe(
            'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
          ),
        '+': 'reject',
      }).describe('Provides details on the currency exchange rate and contract.'),
      'ExtendedPurpose?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
        .describe(
          'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
        ),
      InstructedAmount: type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe(
        'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
      ),
      InstructionIdentification: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
        ),
      'InstructionPriority?': type("'Normal' | 'Urgent'").describe(
        'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
      ),
      'LocalInstrument?': OBExternalLocalInstrument1CodeSchema,
      'Purpose?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
        .describe(
          'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
        ),
      'RemittanceInformation?': type({
        'Reference?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
          .describe(
            "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
          ),
        'Unstructured?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
          .describe(
            "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
          ),
        '+': 'reject',
      }).describe(
        "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
      ),
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single international payment.',
    ),
    'ReadRefundAccount?': type("'No' | 'Yes'").describe(
      'Specifies to share the refund account details with PISP',
    ),
    'SCASupportData?': OBSCASupportData1Schema,
    Status: type("'Authorised' | 'AwaitingAuthorisation' | 'Consumed' | 'Rejected'").describe(
      'Specifies the status of consent resource in code form.',
    ),
    StatusUpdateDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    '+': 'reject',
  }),
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  Risk: OBRisk1Schema,
  '+': 'reject',
}).configure({ ref: 'OBWriteInternationalConsentResponse6' })

export type OBWriteInternationalConsentResponse6 =
  typeof OBWriteInternationalConsentResponse6Schema.infer

export const OBWriteInternationalResponse5Schema = type({
  Data: type({
    'Charges?': type(
      type({
        Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
        ChargeBearer: OBChargeBearerType1CodeSchema,
        Type: OBExternalPaymentChargeType1CodeSchema,
        '+': 'reject',
      }).describe(
        'Set of elements used to provide details of a charge for the payment initiation.',
      ),
    ).array(),
    ConsentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    CreationDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the message was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'Debtor?': OBCashAccountDebtor4Schema,
    'ExchangeRateInformation?': type({
      'ContractIdentification?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
        ),
      ExchangeRate: type('number').describe(
        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
      ),
      'ExpirationDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Specified date and time the exchange rate agreement will expire.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      RateType: type("'Actual' | 'Agreed' | 'Indicative'").describe(
        'Specifies the type used to complete the currency exchange.',
      ),
      UnitCurrency: type('string')
        .and(/^[A-Z]{3,3}$/)
        .describe(
          'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
        ),
      '+': 'reject',
    }).describe(
      'Further detailed information on the exchange rate that has been used in the payment transaction.',
    ),
    'ExpectedExecutionDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Expected execution date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'ExpectedSettlementDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Expected settlement date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    Initiation: type({
      'ChargeBearer?': OBChargeBearerType1CodeSchema,
      'Creditor?': type({
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
          .describe(
            'Name by which a party is known and which is usually used to identify that party.',
          ),
        'PostalAddress?': OBPostalAddress6Schema,
        '+': 'reject',
      }).describe('Party to which an amount of money is due.'),
      CreditorAccount: type({
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
      ),
      'CreditorAgent?': type({
        'Identification?': Identification1Schema,
        'Name?': NameSchema,
        'PostalAddress?': OBPostalAddress6Schema,
        'SchemeName?': OBExternalFinancialInstitutionIdentification4CodeSchema,
        '+': 'reject',
      }).describe('Financial institution servicing an account for the creditor.'),
      CurrencyOfTransfer: type('string')
        .and(/^[A-Z]{3,3}$/)
        .describe(
          "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
        ),
      'DebtorAccount?': type({
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
      ),
      'DestinationCountryCode?': type('string')
        .and(/[A-Z]{2,2}/)
        .describe(
          'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
        ),
      EndToEndIdentification: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
        ),
      'ExchangeRateInformation?': type({
        'ContractIdentification?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
          ),
        'ExchangeRate?': type('number').describe(
          'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
        ),
        RateType: type("'Actual' | 'Agreed' | 'Indicative'").describe(
          'Specifies the type used to complete the currency exchange.',
        ),
        UnitCurrency: type('string')
          .and(/^[A-Z]{3,3}$/)
          .describe(
            'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
          ),
        '+': 'reject',
      }).describe('Provides details on the currency exchange rate and contract.'),
      'ExtendedPurpose?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
        .describe(
          'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
        ),
      InstructedAmount: type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe(
        'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
      ),
      InstructionIdentification: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
        ),
      'InstructionPriority?': type("'Normal' | 'Urgent'").describe(
        'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
      ),
      'LocalInstrument?': OBExternalLocalInstrument1CodeSchema,
      'Purpose?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
        .describe(
          'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
        ),
      'RemittanceInformation?': type({
        'Reference?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
          .describe(
            "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
          ),
        'Unstructured?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
          .describe(
            "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
          ),
        '+': 'reject',
      }).describe(
        "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
      ),
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single international payment.',
    ),
    InternationalPaymentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the international payment resource.',
      ),
    'MultiAuthorisation?': type({
      'ExpirationDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      'LastUpdateDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Last date and time at the authorisation flow was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      'NumberReceived?': type('number.integer').describe('Number of authorisations received.'),
      'NumberRequired?': type('number.integer').describe(
        'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
      ),
      Status: type("'Authorised' | 'AwaitingFurtherAuthorisation' | 'Rejected'").describe(
        'Specifies the status of the authorisation flow in code form.',
      ),
      '+': 'reject',
    }).describe('The multiple authorisation flow response from the ASPSP.'),
    'Refund?': type({
      Account: type({
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe('Provides the details to identify an account.'),
      'Agent?': type({
        'Identification?': Identification1Schema,
        'Name?': NameSchema,
        'PostalAddress?': OBPostalAddress6Schema,
        'SchemeName?': OBExternalFinancialInstitutionIdentification4CodeSchema,
        '+': 'reject',
      }).describe(
        'Set of elements used to uniquely and unambiguously identify a financial institution or a branch of a financial institution.',
      ),
      'Creditor?': type({
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
          .describe(
            'Name by which a party is known and which is usually used to identify that party.',
          ),
        'PostalAddress?': OBPostalAddress6Schema,
        '+': 'reject',
      }).describe('Set of elements used to identify a person or an organisation.'),
      '+': 'reject',
    }),
    Status: type(
      "'AcceptedCreditSettlementCompleted' | 'AcceptedSettlementCompleted' | 'AcceptedSettlementInProcess' | 'AcceptedWithoutPosting' | 'Pending' | 'Rejected'",
    ).describe('Specifies the status of the payment information group.'),
    StatusUpdateDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    '+': 'reject',
  }),
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
}).configure({ ref: 'OBWriteInternationalResponse5' })

export type OBWriteInternationalResponse5 = typeof OBWriteInternationalResponse5Schema.infer

export const OBWriteInternationalScheduled3Schema = type({
  Data: type({
    ConsentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    Initiation: type({
      'ChargeBearer?': OBChargeBearerType1CodeSchema,
      'Creditor?': type({
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
          .describe(
            'Name by which a party is known and which is usually used to identify that party.',
          ),
        'PostalAddress?': OBPostalAddress6Schema,
        '+': 'reject',
      }).describe('Party to which an amount of money is due.'),
      CreditorAccount: type({
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
      ),
      'CreditorAgent?': type({
        'Identification?': Identification1Schema,
        'Name?': NameSchema,
        'PostalAddress?': OBPostalAddress6Schema,
        'SchemeName?': OBExternalFinancialInstitutionIdentification4CodeSchema,
        '+': 'reject',
      }).describe('Financial institution servicing an account for the creditor.'),
      CurrencyOfTransfer: type('string')
        .and(/^[A-Z]{3,3}$/)
        .describe(
          "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
        ),
      'DebtorAccount?': type({
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
      ),
      'DestinationCountryCode?': type('string')
        .and(/[A-Z]{2,2}/)
        .describe(
          'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
        ),
      'EndToEndIdentification?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
        ),
      'ExchangeRateInformation?': type({
        'ContractIdentification?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
          ),
        'ExchangeRate?': type('number').describe(
          'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
        ),
        RateType: type("'Actual' | 'Agreed' | 'Indicative'").describe(
          'Specifies the type used to complete the currency exchange.',
        ),
        UnitCurrency: type('string')
          .and(/^[A-Z]{3,3}$/)
          .describe(
            'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
          ),
        '+': 'reject',
      }).describe('Provides details on the currency exchange rate and contract.'),
      'ExtendedPurpose?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
        .describe(
          'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
        ),
      InstructedAmount: type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe(
        'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
      ),
      InstructionIdentification: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
        ),
      'InstructionPriority?': type("'Normal' | 'Urgent'").describe(
        'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
      ),
      'LocalInstrument?': OBExternalLocalInstrument1CodeSchema,
      'Purpose?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
        .describe(
          'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
        ),
      'RemittanceInformation?': type({
        'Reference?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
          .describe(
            "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
          ),
        'Unstructured?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
          .describe(
            "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
          ),
        '+': 'reject',
      }).describe(
        "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
      ),
      RequestedExecutionDateTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
      ),
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled international payment.',
    ),
    '+': 'reject',
  }),
  Risk: OBRisk1Schema,
  '+': 'reject',
}).configure({ ref: 'OBWriteInternationalScheduled3' })

export type OBWriteInternationalScheduled3 = typeof OBWriteInternationalScheduled3Schema.infer

export const OBWriteInternationalScheduledConsent5Schema = type({
  Data: type({
    'Authorisation?': type({
      AuthorisationType: type("'Any' | 'Single'").describe('Type of authorisation flow requested.'),
      'CompletionDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      '+': 'reject',
    }).describe('The authorisation type request from the TPP.'),
    Initiation: type({
      'ChargeBearer?': OBChargeBearerType1CodeSchema,
      'Creditor?': type({
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
          .describe(
            'Name by which a party is known and which is usually used to identify that party.',
          ),
        'PostalAddress?': OBPostalAddress6Schema,
        '+': 'reject',
      }).describe('Party to which an amount of money is due.'),
      CreditorAccount: type({
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
      ),
      'CreditorAgent?': type({
        'Identification?': Identification1Schema,
        'Name?': NameSchema,
        'PostalAddress?': OBPostalAddress6Schema,
        'SchemeName?': OBExternalFinancialInstitutionIdentification4CodeSchema,
        '+': 'reject',
      }).describe('Financial institution servicing an account for the creditor.'),
      CurrencyOfTransfer: type('string')
        .and(/^[A-Z]{3,3}$/)
        .describe(
          "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
        ),
      'DebtorAccount?': type({
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
      ),
      'DestinationCountryCode?': type('string')
        .and(/[A-Z]{2,2}/)
        .describe(
          'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
        ),
      'EndToEndIdentification?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
        ),
      'ExchangeRateInformation?': type({
        'ContractIdentification?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
          ),
        'ExchangeRate?': type('number').describe(
          'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
        ),
        RateType: type("'Actual' | 'Agreed' | 'Indicative'").describe(
          'Specifies the type used to complete the currency exchange.',
        ),
        UnitCurrency: type('string')
          .and(/^[A-Z]{3,3}$/)
          .describe(
            'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
          ),
        '+': 'reject',
      }).describe('Provides details on the currency exchange rate and contract.'),
      'ExtendedPurpose?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
        .describe(
          'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
        ),
      InstructedAmount: type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe(
        'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
      ),
      InstructionIdentification: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
        ),
      'InstructionPriority?': type("'Normal' | 'Urgent'").describe(
        'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
      ),
      'LocalInstrument?': OBExternalLocalInstrument1CodeSchema,
      'Purpose?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
        .describe(
          'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
        ),
      'RemittanceInformation?': type({
        'Reference?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
          .describe(
            "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
          ),
        'Unstructured?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
          .describe(
            "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
          ),
        '+': 'reject',
      }).describe(
        "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
      ),
      RequestedExecutionDateTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
      ),
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled international payment.',
    ),
    Permission: type("'Create'").describe('Specifies the Open Banking service request types.'),
    'ReadRefundAccount?': type("'No' | 'Yes'").describe(
      'Specifies to share the refund account details with PISP',
    ),
    'SCASupportData?': OBSCASupportData1Schema,
    '+': 'reject',
  }),
  Risk: OBRisk1Schema,
  '+': 'reject',
}).configure({ ref: 'OBWriteInternationalScheduledConsent5' })

export type OBWriteInternationalScheduledConsent5 =
  typeof OBWriteInternationalScheduledConsent5Schema.infer

export const OBWriteInternationalScheduledConsentResponse6Schema = type({
  Data: type({
    'Authorisation?': type({
      AuthorisationType: type("'Any' | 'Single'").describe('Type of authorisation flow requested.'),
      'CompletionDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      '+': 'reject',
    }).describe('The authorisation type request from the TPP.'),
    'Charges?': type(
      type({
        Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
        ChargeBearer: OBChargeBearerType1CodeSchema,
        Type: OBExternalPaymentChargeType1CodeSchema,
        '+': 'reject',
      }).describe(
        'Set of elements used to provide details of a charge for the payment initiation.',
      ),
    ).array(),
    ConsentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    CreationDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'CutOffDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Specified cut-off date and time for the payment consent.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'Debtor?': OBCashAccountDebtor4Schema,
    'ExchangeRateInformation?': type({
      'ContractIdentification?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
        ),
      ExchangeRate: type('number').describe(
        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
      ),
      'ExpirationDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Specified date and time the exchange rate agreement will expire.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      RateType: type("'Actual' | 'Agreed' | 'Indicative'").describe(
        'Specifies the type used to complete the currency exchange.',
      ),
      UnitCurrency: type('string')
        .and(/^[A-Z]{3,3}$/)
        .describe(
          'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
        ),
      '+': 'reject',
    }).describe(
      'Further detailed information on the exchange rate that has been used in the payment transaction.',
    ),
    'ExpectedExecutionDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Expected execution date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'ExpectedSettlementDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Expected settlement date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    Initiation: type({
      'ChargeBearer?': OBChargeBearerType1CodeSchema,
      'Creditor?': type({
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'Name by which a party is known and which is usually used to identify that party.',
          ),
        'PostalAddress?': OBPostalAddress6Schema,
        '+': 'reject',
      }).describe('Party to which an amount of money is due.'),
      CreditorAccount: type({
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
      ),
      'CreditorAgent?': type({
        'Identification?': Identification1Schema,
        'Name?': NameSchema,
        'PostalAddress?': OBPostalAddress6Schema,
        'SchemeName?': OBExternalFinancialInstitutionIdentification4CodeSchema,
        '+': 'reject',
      }).describe('Financial institution servicing an account for the creditor.'),
      CurrencyOfTransfer: type('string')
        .and(/^[A-Z]{3,3}$/)
        .describe(
          "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
        ),
      'DebtorAccount?': type({
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
      ),
      'DestinationCountryCode?': type('string')
        .and(/[A-Z]{2,2}/)
        .describe(
          'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
        ),
      'EndToEndIdentification?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
        ),
      'ExchangeRateInformation?': type({
        'ContractIdentification?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
          ),
        'ExchangeRate?': type('number').describe(
          'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
        ),
        RateType: type("'Actual' | 'Agreed' | 'Indicative'").describe(
          'Specifies the type used to complete the currency exchange.',
        ),
        UnitCurrency: type('string')
          .and(/^[A-Z]{3,3}$/)
          .describe(
            'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
          ),
        '+': 'reject',
      }).describe('Provides details on the currency exchange rate and contract.'),
      'ExtendedPurpose?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
        .describe(
          'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
        ),
      InstructedAmount: type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe(
        'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
      ),
      InstructionIdentification: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
        ),
      'InstructionPriority?': type("'Normal' | 'Urgent'").describe(
        'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
      ),
      'LocalInstrument?': OBExternalLocalInstrument1CodeSchema,
      'Purpose?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
        .describe(
          'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
        ),
      'RemittanceInformation?': type({
        'Reference?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
          .describe(
            "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
          ),
        'Unstructured?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
          .describe(
            "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
          ),
        '+': 'reject',
      }).describe(
        "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
      ),
      RequestedExecutionDateTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
      ),
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled international payment.',
    ),
    Permission: type("'Create'").describe('Specifies the Open Banking service request types.'),
    'ReadRefundAccount?': type("'No' | 'Yes'").describe(
      'Specifies to share the refund account details with PISP',
    ),
    'SCASupportData?': OBSCASupportData1Schema,
    Status: type("'Authorised' | 'AwaitingAuthorisation' | 'Consumed' | 'Rejected'").describe(
      'Specifies the status of consent resource in code form.',
    ),
    StatusUpdateDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    '+': 'reject',
  }),
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  Risk: OBRisk1Schema,
  '+': 'reject',
}).configure({ ref: 'OBWriteInternationalScheduledConsentResponse6' })

export type OBWriteInternationalScheduledConsentResponse6 =
  typeof OBWriteInternationalScheduledConsentResponse6Schema.infer

export const OBWriteInternationalScheduledResponse6Schema = type({
  Data: type({
    'Charges?': type(
      type({
        Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
        ChargeBearer: OBChargeBearerType1CodeSchema,
        Type: OBExternalPaymentChargeType1CodeSchema,
        '+': 'reject',
      }).describe(
        'Set of elements used to provide details of a charge for the payment initiation.',
      ),
    ).array(),
    ConsentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    CreationDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the message was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'Debtor?': OBCashAccountDebtor4Schema,
    'ExchangeRateInformation?': type({
      'ContractIdentification?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
        ),
      ExchangeRate: type('number').describe(
        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
      ),
      'ExpirationDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Specified date and time the exchange rate agreement will expire.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      RateType: type("'Actual' | 'Agreed' | 'Indicative'").describe(
        'Specifies the type used to complete the currency exchange.',
      ),
      UnitCurrency: type('string')
        .and(/^[A-Z]{3,3}$/)
        .describe(
          'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
        ),
      '+': 'reject',
    }).describe(
      'Further detailed information on the exchange rate that has been used in the payment transaction.',
    ),
    'ExpectedExecutionDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Expected execution date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'ExpectedSettlementDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Expected settlement date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    Initiation: type({
      'ChargeBearer?': OBChargeBearerType1CodeSchema,
      'Creditor?': type({
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
          .describe(
            'Name by which a party is known and which is usually used to identify that party.',
          ),
        'PostalAddress?': OBPostalAddress6Schema,
        '+': 'reject',
      }).describe('Party to which an amount of money is due.'),
      CreditorAccount: type({
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
      ),
      'CreditorAgent?': type({
        'Identification?': Identification1Schema,
        'Name?': NameSchema,
        'PostalAddress?': OBPostalAddress6Schema,
        'SchemeName?': OBExternalFinancialInstitutionIdentification4CodeSchema,
        '+': 'reject',
      }).describe('Financial institution servicing an account for the creditor.'),
      CurrencyOfTransfer: type('string')
        .and(/^[A-Z]{3,3}$/)
        .describe(
          "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
        ),
      'DebtorAccount?': type({
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
      ),
      'DestinationCountryCode?': type('string')
        .and(/[A-Z]{2,2}/)
        .describe(
          'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
        ),
      'EndToEndIdentification?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
        ),
      'ExchangeRateInformation?': type({
        'ContractIdentification?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
          .describe(
            'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
          ),
        'ExchangeRate?': type('number').describe(
          'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
        ),
        RateType: type("'Actual' | 'Agreed' | 'Indicative'").describe(
          'Specifies the type used to complete the currency exchange.',
        ),
        UnitCurrency: type('string')
          .and(/^[A-Z]{3,3}$/)
          .describe(
            'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
          ),
        '+': 'reject',
      }).describe('Provides details on the currency exchange rate and contract.'),
      'ExtendedPurpose?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
        .describe(
          'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
        ),
      InstructedAmount: type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe(
        'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
      ),
      InstructionIdentification: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
        ),
      'InstructionPriority?': type("'Normal' | 'Urgent'").describe(
        'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
      ),
      'LocalInstrument?': OBExternalLocalInstrument1CodeSchema,
      'Purpose?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
        .describe(
          'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
        ),
      'RemittanceInformation?': type({
        'Reference?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
          .describe(
            "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
          ),
        'Unstructured?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
          .describe(
            "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
          ),
        '+': 'reject',
      }).describe(
        "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
      ),
      RequestedExecutionDateTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
      ),
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled international payment.',
    ),
    InternationalScheduledPaymentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the international scheduled payment resource.',
      ),
    'MultiAuthorisation?': type({
      'ExpirationDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      'LastUpdateDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Last date and time at the authorisation flow was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      'NumberReceived?': type('number.integer').describe('Number of authorisations received.'),
      'NumberRequired?': type('number.integer').describe(
        'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
      ),
      Status: type("'Authorised' | 'AwaitingFurtherAuthorisation' | 'Rejected'").describe(
        'Specifies the status of the authorisation flow in code form.',
      ),
      '+': 'reject',
    }).describe('The multiple authorisation flow response from the ASPSP.'),
    'Refund?': type({
      Account: type({
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe('Provides the details to identify an account.'),
      'Agent?': type({
        'Identification?': Identification1Schema,
        'Name?': NameSchema,
        'PostalAddress?': OBPostalAddress6Schema,
        'SchemeName?': OBExternalFinancialInstitutionIdentification4CodeSchema,
        '+': 'reject',
      }).describe(
        'Set of elements used to uniquely and unambiguously identify a financial institution or a branch of a financial institution.',
      ),
      'Creditor?': type({
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
          .describe(
            'Name by which a party is known and which is usually used to identify that party.',
          ),
        'PostalAddress?': OBPostalAddress6Schema,
        '+': 'reject',
      }).describe('Set of elements used to identify a person or an organisation.'),
      '+': 'reject',
    }),
    Status: type(
      "'Cancelled' | 'InitiationCompleted' | 'InitiationFailed' | 'InitiationPending'",
    ).describe('Specifies the status of the payment order resource.'),
    StatusUpdateDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    '+': 'reject',
  }),
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
}).configure({ ref: 'OBWriteInternationalScheduledResponse6' })

export type OBWriteInternationalScheduledResponse6 =
  typeof OBWriteInternationalScheduledResponse6Schema.infer

export const OBWriteInternationalStandingOrder4Schema = type({
  Data: type({
    ConsentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    Initiation: type({
      'ChargeBearer?': OBChargeBearerType1CodeSchema,
      'Creditor?': type({
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'Name by which a party is known and which is usually used to identify that party.',
          ),
        'PostalAddress?': OBPostalAddress6Schema,
        '+': 'reject',
      }).describe('Party to which an amount of money is due.'),
      CreditorAccount: type({
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe('Provides the details to identify the beneficiary account.'),
      'CreditorAgent?': type({
        'Identification?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
          .describe('Unique and unambiguous identification of the servicing institution.'),
        'Name?': NameSchema,
        'PostalAddress?': OBPostalAddress6Schema,
        'SchemeName?': OBExternalFinancialInstitutionIdentification4CodeSchema,
        '+': 'reject',
      }).describe(
        'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
      ),
      CurrencyOfTransfer: type('string')
        .and(/^[A-Z]{3,3}$/)
        .describe(
          "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
        ),
      'DebtorAccount?': type({
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe('Provides the details to identify the debtor account.'),
      'DestinationCountryCode?': type('string')
        .and(/[A-Z]{2,2}/)
        .describe(
          'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
        ),
      'ExtendedPurpose?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
        .describe(
          'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
        ),
      'FinalPaymentDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      FirstPaymentDateTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      Frequency: type('string')
        .and(
          /^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$/,
        )
        .describe(
          'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED). \nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
        ),
      InstructedAmount: type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe(
        'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
      ),
      'NumberOfPayments?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
        ),
      'Purpose?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
        .describe(
          'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
        ),
      'Reference?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
        ),
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for an international standing order.',
    ),
    '+': 'reject',
  }),
  Risk: OBRisk1Schema,
  '+': 'reject',
}).configure({ ref: 'OBWriteInternationalStandingOrder4' })

export type OBWriteInternationalStandingOrder4 =
  typeof OBWriteInternationalStandingOrder4Schema.infer

export const OBWriteInternationalStandingOrderConsent6Schema = type({
  Data: type({
    'Authorisation?': type({
      AuthorisationType: type("'Any' | 'Single'").describe('Type of authorisation flow requested.'),
      'CompletionDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      '+': 'reject',
    }).describe('The authorisation type request from the TPP.'),
    Initiation: type({
      'ChargeBearer?': OBChargeBearerType1CodeSchema,
      'Creditor?': type({
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'Name by which a party is known and which is usually used to identify that party.',
          ),
        'PostalAddress?': OBPostalAddress6Schema,
        '+': 'reject',
      }).describe('Party to which an amount of money is due.'),
      CreditorAccount: type({
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe('Provides the details to identify the beneficiary account.'),
      'CreditorAgent?': type({
        'Identification?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
          .describe('Unique and unambiguous identification of the servicing institution.'),
        'Name?': NameSchema,
        'PostalAddress?': OBPostalAddress6Schema,
        'SchemeName?': OBExternalFinancialInstitutionIdentification4CodeSchema,
        '+': 'reject',
      }).describe(
        'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
      ),
      CurrencyOfTransfer: type('string')
        .and(/^[A-Z]{3,3}$/)
        .describe(
          "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
        ),
      'DebtorAccount?': type({
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe('Provides the details to identify the debtor account.'),
      'DestinationCountryCode?': type('string')
        .and(/[A-Z]{2,2}/)
        .describe(
          'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
        ),
      'ExtendedPurpose?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
        .describe(
          'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
        ),
      'FinalPaymentDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      FirstPaymentDateTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      Frequency: type('string')
        .and(
          /^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$/,
        )
        .describe(
          'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED). \nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
        ),
      InstructedAmount: type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe(
        'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
      ),
      'NumberOfPayments?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
        ),
      'Purpose?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
        .describe(
          'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
        ),
      'Reference?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
        ),
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for an international standing order.',
    ),
    Permission: type("'Create'").describe('Specifies the Open Banking service request types.'),
    'ReadRefundAccount?': type("'No' | 'Yes'").describe(
      'Specifies to share the refund account details with PISP',
    ),
    'SCASupportData?': OBSCASupportData1Schema,
    '+': 'reject',
  }),
  Risk: OBRisk1Schema,
  '+': 'reject',
}).configure({ ref: 'OBWriteInternationalStandingOrderConsent6' })

export type OBWriteInternationalStandingOrderConsent6 =
  typeof OBWriteInternationalStandingOrderConsent6Schema.infer

export const OBWriteInternationalStandingOrderConsentResponse7Schema = type({
  Data: type({
    'Authorisation?': type({
      AuthorisationType: type("'Any' | 'Single'").describe('Type of authorisation flow requested.'),
      'CompletionDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      '+': 'reject',
    }).describe('The authorisation type request from the TPP.'),
    'Charges?': type(
      type({
        Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
        ChargeBearer: OBChargeBearerType1CodeSchema,
        Type: OBExternalPaymentChargeType1CodeSchema,
        '+': 'reject',
      }).describe(
        'Set of elements used to provide details of a charge for the payment initiation.',
      ),
    ).array(),
    ConsentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    CreationDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'CutOffDateTime?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Specified cut-off date and time for the payment consent.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'Debtor?': OBCashAccountDebtor4Schema,
    Initiation: type({
      'ChargeBearer?': OBChargeBearerType1CodeSchema,
      'Creditor?': type({
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'Name by which a party is known and which is usually used to identify that party.',
          ),
        'PostalAddress?': OBPostalAddress6Schema,
        '+': 'reject',
      }).describe('Party to which an amount of money is due.'),
      CreditorAccount: type({
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe('Provides the details to identify the beneficiary account.'),
      'CreditorAgent?': type({
        'Identification?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
          .describe('Unique and unambiguous identification of the servicing institution.'),
        'Name?': NameSchema,
        'PostalAddress?': OBPostalAddress6Schema,
        'SchemeName?': OBExternalFinancialInstitutionIdentification4CodeSchema,
        '+': 'reject',
      }).describe(
        'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
      ),
      CurrencyOfTransfer: type('string')
        .and(/^[A-Z]{3,3}$/)
        .describe(
          "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
        ),
      'DebtorAccount?': type({
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
      ),
      'DestinationCountryCode?': type('string')
        .and(/[A-Z]{2,2}/)
        .describe(
          'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
        ),
      'ExtendedPurpose?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
        .describe(
          'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
        ),
      'FinalPaymentDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      FirstPaymentDateTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      Frequency: type('string')
        .and(
          /^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$/,
        )
        .describe(
          'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED). \nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
        ),
      InstructedAmount: type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe(
        'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
      ),
      'NumberOfPayments?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
        ),
      'Purpose?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
        .describe(
          'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
        ),
      'Reference?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
        ),
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for an international standing order.',
    ),
    Permission: type("'Create'").describe('Specifies the Open Banking service request types.'),
    'ReadRefundAccount?': type("'No' | 'Yes'").describe(
      'Specifies to share the refund account details with PISP',
    ),
    'SCASupportData?': OBSCASupportData1Schema,
    Status: type("'Authorised' | 'AwaitingAuthorisation' | 'Consumed' | 'Rejected'").describe(
      'Specifies the status of resource in code form.',
    ),
    StatusUpdateDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    '+': 'reject',
  }),
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  Risk: OBRisk1Schema,
  '+': 'reject',
}).configure({ ref: 'OBWriteInternationalStandingOrderConsentResponse7' })

export type OBWriteInternationalStandingOrderConsentResponse7 =
  typeof OBWriteInternationalStandingOrderConsentResponse7Schema.infer

export const OBWriteInternationalStandingOrderResponse7Schema = type({
  Data: type({
    'Charges?': type(
      type({
        Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
        ChargeBearer: OBChargeBearerType1CodeSchema,
        Type: OBExternalPaymentChargeType1CodeSchema,
        '+': 'reject',
      }).describe(
        'Set of elements used to provide details of a charge for the payment initiation.',
      ),
    ).array(),
    ConsentId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
      ),
    CreationDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    'Debtor?': OBCashAccountDebtor4Schema,
    Initiation: type({
      'ChargeBearer?': OBChargeBearerType1CodeSchema,
      'Creditor?': type({
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'Name by which a party is known and which is usually used to identify that party.',
          ),
        'PostalAddress?': OBPostalAddress6Schema,
        '+': 'reject',
      }).describe('Party to which an amount of money is due.'),
      CreditorAccount: type({
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe('Provides the details to identify the beneficiary account.'),
      'CreditorAgent?': type({
        'Identification?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
          .describe('Unique and unambiguous identification of the servicing institution.'),
        'Name?': NameSchema,
        'PostalAddress?': OBPostalAddress6Schema,
        'SchemeName?': OBExternalFinancialInstitutionIdentification4CodeSchema,
        '+': 'reject',
      }).describe(
        'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
      ),
      CurrencyOfTransfer: type('string')
        .and(/^[A-Z]{3,3}$/)
        .describe(
          "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
        ),
      'DebtorAccount?': type({
        Identification: Identification0Schema,
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe(
        'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
      ),
      'DestinationCountryCode?': type('string')
        .and(/[A-Z]{2,2}/)
        .describe(
          'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
        ),
      'ExtendedPurpose?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
        .describe(
          'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
        ),
      'FinalPaymentDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      FirstPaymentDateTime: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      Frequency: type('string')
        .and(
          /^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$/,
        )
        .describe(
          'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED). \nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
        ),
      InstructedAmount: type({
        Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
        Currency: ActiveOrHistoricCurrencyCodeSchema,
        '+': 'reject',
      }).describe(
        'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
      ),
      'NumberOfPayments?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
        ),
      'Purpose?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'))
        .describe(
          'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
        ),
      'Reference?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 35 || ctx.mustBe('at most 35 characters'))
        .describe(
          "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
        ),
      'SupplementaryData?': OBSupplementaryData1Schema,
      '+': 'reject',
    }).describe(
      'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for an international standing order.',
    ),
    InternationalStandingOrderId: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
      .describe(
        'OB: Unique identification as assigned by the ASPSP to uniquely identify the international standing order resource.',
      ),
    'MultiAuthorisation?': type({
      'ExpirationDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      'LastUpdateDateTime?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Last date and time at the authorisation flow was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
      ),
      'NumberReceived?': type('number.integer').describe('Number of authorisations received.'),
      'NumberRequired?': type('number.integer').describe(
        'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
      ),
      Status: type("'Authorised' | 'AwaitingFurtherAuthorisation' | 'Rejected'").describe(
        'Specifies the status of the authorisation flow in code form.',
      ),
      '+': 'reject',
    }).describe('The multiple authorisation flow response from the ASPSP.'),
    'Refund?': type({
      Account: type({
        Identification: Identification0Schema,
        Name: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
          ),
        SchemeName: OBExternalAccountIdentification4CodeSchema,
        'SecondaryIdentification?': SecondaryIdentificationSchema,
        '+': 'reject',
      }).describe('Provides the details to identify an account.'),
      'Agent?': type({
        'Identification?': Identification1Schema,
        'Name?': NameSchema,
        'PostalAddress?': OBPostalAddress6Schema,
        'SchemeName?': OBExternalFinancialInstitutionIdentification4CodeSchema,
        '+': 'reject',
      }).describe(
        'Set of elements used to uniquely and unambiguously identify a financial institution or a branch of a financial institution.',
      ),
      'Creditor?': type({
        'Name?': type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 350 || ctx.mustBe('at most 350 characters'))
          .describe(
            'Name by which a party is known and which is usually used to identify that party.',
          ),
        'PostalAddress?': OBPostalAddress6Schema,
        '+': 'reject',
      }).describe('Set of elements used to identify a person or an organisation.'),
      '+': 'reject',
    }),
    Status: type(
      "'Cancelled' | 'InitiationCompleted' | 'InitiationFailed' | 'InitiationPending'",
    ).describe('Specifies the status of resource in code form.'),
    StatusUpdateDateTime: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe(
      'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
    ),
    '+': 'reject',
  }),
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
}).configure({ ref: 'OBWriteInternationalStandingOrderResponse7' })

export type OBWriteInternationalStandingOrderResponse7 =
  typeof OBWriteInternationalStandingOrderResponse7Schema.infer

export const OBWritePaymentDetailsResponse1Schema = type({
  Data: type({
    'PaymentStatus?': type(
      type({
        PaymentTransactionId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 210 || ctx.mustBe('at most 210 characters'))
          .describe(
            'Unique identifier for the transaction within an servicing institution. This identifier is both unique and immutable.',
          ),
        Status: type
          .enumerated(
            'Accepted',
            'AcceptedCancellationRequest',
            'AcceptedCreditSettlementCompleted',
            'AcceptedCustomerProfile',
            'AcceptedFundsChecked',
            'AcceptedSettlementCompleted',
            'AcceptedSettlementInProcess',
            'AcceptedTechnicalValidation',
            'AcceptedWithChange',
            'AcceptedWithoutPosting',
            'Cancelled',
            'NoCancellationProcess',
            'PartiallyAcceptedCancellationRequest',
            'PartiallyAcceptedTechnicalCorrect',
            'PaymentCancelled',
            'Pending',
            'PendingCancellationRequest',
            'Received',
            'Rejected',
            'RejectedCancellationRequest',
          )
          .describe('Status of a transfe, as assigned by the transaction administrator.'),
        'StatusDetail?': type({
          'LocalInstrument?': OBExternalLocalInstrument1CodeSchema,
          Status: type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
            .describe('Status of a transfer, as assigned by the transaction administrator.'),
          'StatusReason?': type(
            "'Cancelled' | 'PendingFailingSettlement' | 'PendingSettlement' | 'Proprietary' | 'ProprietaryRejection' | 'Suspended' | 'Unmatched'",
          ).describe('Reason Code provided for the status of a transfer.'),
          'StatusReasonDescription?': type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
            .describe('Reason provided for the status of a transfer.'),
          '+': 'reject',
        }).describe('Payment status details as per underlying Payment Rail.'),
        StatusUpdateDateTime: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'Date and time at which the status was assigned to the transfer.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        ),
        '+': 'reject',
      }).describe('Payment status details.'),
    ).array(),
    '+': 'reject',
  }),
  'Links?': LinksSchema,
  'Meta?': MetaSchema,
  '+': 'reject',
}).configure({ ref: 'OBWritePaymentDetailsResponse1' })

export type OBWritePaymentDetailsResponse1 = typeof OBWritePaymentDetailsResponse1Schema.infer

export const AuthorizationParamsSchema = resolver(type('string'))
export const ConsentIdParamsSchema = resolver(type('string'))
export const DomesticPaymentIdParamsSchema = resolver(type('string'))
export const DomesticScheduledPaymentIdParamsSchema = resolver(type('string'))
export const DomesticStandingOrderIdParamsSchema = resolver(type('string'))
export const FilePaymentIdParamsSchema = resolver(type('string'))
export const InternationalPaymentIdParamsSchema = resolver(type('string'))
export const InternationalScheduledPaymentIdParamsSchema = resolver(type('string'))
export const InternationalStandingOrderPaymentIdParamsSchema = resolver(type('string'))
export const XCustomerUserAgentParamsSchema = resolver(type('string'))
export const XFapiAuthDateParamsSchema = resolver(
  type('string').and(
    /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \d{4} \d{2}:\d{2}:\d{2} (GMT|UTC)$/,
  ),
)
export const XFapiCustomerIpAddressParamsSchema = resolver(type('string'))
export const XFapiInteractionIdParamsSchema = resolver(type('string'))
export const XIdempotencyKeyParamsSchema = resolver(
  type('string')
    .and(/^(?!\s)(.*)(\S)$/)
    .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters')),
)
export const XJwsSignatureParamsSchema = resolver(type('string'))

export const PSUOAuth2SecuritySecurityScheme = {
  description:
    'OAuth flow, it is required when the PSU needs to perform SCA with the ASPSP when a TPP wants to access an ASPSP resource owned by the PSU',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://authserver.example/authorization',
      scopes: { payments: 'Generic payment scope' },
      tokenUrl: 'https://authserver.example/token',
    },
  },
  type: 'oauth2',
}
export const TPPOAuth2SecuritySecurityScheme = {
  description: 'TPP client credential authorisation flow with the ASPSP',
  flows: {
    clientCredentials: {
      scopes: { payments: 'Generic payment scope' },
      tokenUrl: 'https://authserver.example/token',
    },
  },
  type: 'oauth2',
}

export const _200DomesticPaymentConsentsConsentIdFundsConfirmationReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBWriteFundsConfirmationResponse1Schema) },
    'application/json': { schema: resolver(OBWriteFundsConfirmationResponse1Schema) },
    'application/json; charset=utf-8': {
      schema: resolver(OBWriteFundsConfirmationResponse1Schema),
    },
  },
  description: 'Domestic Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(type('string')),
    },
  },
}
export const _200DomesticPaymentConsentsConsentIdReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBWriteDomesticConsentResponse5Schema) },
    'application/json': { schema: resolver(OBWriteDomesticConsentResponse5Schema) },
    'application/json; charset=utf-8': { schema: resolver(OBWriteDomesticConsentResponse5Schema) },
  },
  description: 'Domestic Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(type('string')),
    },
  },
}
export const _200DomesticPaymentsDomesticPaymentIdPaymentDetailsReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBWritePaymentDetailsResponse1Schema) },
    'application/json': { schema: resolver(OBWritePaymentDetailsResponse1Schema) },
    'application/json; charset=utf-8': { schema: resolver(OBWritePaymentDetailsResponse1Schema) },
  },
  description: 'Payment Details Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(type('string')),
    },
  },
}
export const _200DomesticPaymentsDomesticPaymentIdReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBWriteDomesticResponse5Schema) },
    'application/json': { schema: resolver(OBWriteDomesticResponse5Schema) },
    'application/json; charset=utf-8': { schema: resolver(OBWriteDomesticResponse5Schema) },
  },
  description: 'Domestic Payments Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(type('string')),
    },
  },
}
export const _200DomesticScheduledPaymentConsentsConsentIdReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBWriteDomesticScheduledConsentResponse5Schema) },
    'application/json': { schema: resolver(OBWriteDomesticScheduledConsentResponse5Schema) },
    'application/json; charset=utf-8': {
      schema: resolver(OBWriteDomesticScheduledConsentResponse5Schema),
    },
  },
  description: 'Domestic Scheduled Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(type('string')),
    },
  },
}
export const _200DomesticScheduledPaymentsDomesticScheduledPaymentIdPaymentDetailsReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBWritePaymentDetailsResponse1Schema) },
    'application/json': { schema: resolver(OBWritePaymentDetailsResponse1Schema) },
    'application/json; charset=utf-8': { schema: resolver(OBWritePaymentDetailsResponse1Schema) },
  },
  description: 'Payment Details Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(type('string')),
    },
  },
}
export const _200DomesticScheduledPaymentsDomesticScheduledPaymentIdReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBWriteDomesticScheduledResponse5Schema) },
    'application/json': { schema: resolver(OBWriteDomesticScheduledResponse5Schema) },
    'application/json; charset=utf-8': {
      schema: resolver(OBWriteDomesticScheduledResponse5Schema),
    },
  },
  description: 'Domestic Scheduled Payments Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(type('string')),
    },
  },
}
export const _200DomesticStandingOrderConsentsConsentIdReadResponse = {
  content: {
    'application/jose+jwe': {
      schema: resolver(OBWriteDomesticStandingOrderConsentResponse6Schema),
    },
    'application/json': { schema: resolver(OBWriteDomesticStandingOrderConsentResponse6Schema) },
    'application/json; charset=utf-8': {
      schema: resolver(OBWriteDomesticStandingOrderConsentResponse6Schema),
    },
  },
  description: 'Domestic Standing Order Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(type('string')),
    },
  },
}
export const _200DomesticStandingOrdersDomesticStandingOrderIdPaymentDetailsReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBWritePaymentDetailsResponse1Schema) },
    'application/json': { schema: resolver(OBWritePaymentDetailsResponse1Schema) },
    'application/json; charset=utf-8': { schema: resolver(OBWritePaymentDetailsResponse1Schema) },
  },
  description: 'Payment Details Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(type('string')),
    },
  },
}
export const _200DomesticStandingOrdersDomesticStandingOrderIdReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBWriteDomesticStandingOrderResponse6Schema) },
    'application/json': { schema: resolver(OBWriteDomesticStandingOrderResponse6Schema) },
    'application/json; charset=utf-8': {
      schema: resolver(OBWriteDomesticStandingOrderResponse6Schema),
    },
  },
  description: 'Domestic Standing Orders Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(type('string')),
    },
  },
}
export const _200FilePaymentConsentsConsentIdFileCreatedResponse = {
  description: 'File Payment Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(type('string')),
    },
  },
}
export const _200FilePaymentConsentsConsentIdFileReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(FileSchema) },
    'application/json': { schema: resolver(FileSchema) },
    'application/json; charset=utf-8': { schema: resolver(FileSchema) },
  },
  description: 'File Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(type('string')),
    },
  },
}
export const _200FilePaymentConsentsConsentIdReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBWriteFileConsentResponse4Schema) },
    'application/json': { schema: resolver(OBWriteFileConsentResponse4Schema) },
    'application/json; charset=utf-8': { schema: resolver(OBWriteFileConsentResponse4Schema) },
  },
  description: 'File Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(type('string')),
    },
  },
}
export const _200FilePaymentsFilePaymentIdPaymentDetailsReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBWritePaymentDetailsResponse1Schema) },
    'application/json': { schema: resolver(OBWritePaymentDetailsResponse1Schema) },
    'application/json; charset=utf-8': { schema: resolver(OBWritePaymentDetailsResponse1Schema) },
  },
  description: 'Payment Details Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(type('string')),
    },
  },
}
export const _200FilePaymentsFilePaymentIdReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBWriteFileResponse3Schema) },
    'application/json': { schema: resolver(OBWriteFileResponse3Schema) },
    'application/json; charset=utf-8': { schema: resolver(OBWriteFileResponse3Schema) },
  },
  description: 'File Payments Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(type('string')),
    },
  },
}
export const _200FilePaymentsFilePaymentIdReportFileReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(FileSchema) },
    'application/json': { schema: resolver(FileSchema) },
    'application/json; charset=utf-8': { schema: resolver(FileSchema) },
  },
  description: 'File Payments Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(type('string')),
    },
  },
}
export const _200InternationalPaymentConsentsConsentIdFundsConfirmationReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBWriteFundsConfirmationResponse1Schema) },
    'application/json': { schema: resolver(OBWriteFundsConfirmationResponse1Schema) },
    'application/json; charset=utf-8': {
      schema: resolver(OBWriteFundsConfirmationResponse1Schema),
    },
  },
  description: 'International Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(type('string')),
    },
  },
}
export const _200InternationalPaymentConsentsConsentIdReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBWriteInternationalConsentResponse6Schema) },
    'application/json': { schema: resolver(OBWriteInternationalConsentResponse6Schema) },
    'application/json; charset=utf-8': {
      schema: resolver(OBWriteInternationalConsentResponse6Schema),
    },
  },
  description: 'International Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(type('string')),
    },
  },
}
export const _200InternationalPaymentsInternationalPaymentIdPaymentDetailsReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBWritePaymentDetailsResponse1Schema) },
    'application/json': { schema: resolver(OBWritePaymentDetailsResponse1Schema) },
    'application/json; charset=utf-8': { schema: resolver(OBWritePaymentDetailsResponse1Schema) },
  },
  description: 'Payment Details Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(type('string')),
    },
  },
}
export const _200InternationalPaymentsInternationalPaymentIdReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBWriteInternationalResponse5Schema) },
    'application/json': { schema: resolver(OBWriteInternationalResponse5Schema) },
    'application/json; charset=utf-8': { schema: resolver(OBWriteInternationalResponse5Schema) },
  },
  description: 'International Payments Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(type('string')),
    },
  },
}
export const _200InternationalScheduledPaymentConsentsConsentIdFundsConfirmationReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBWriteFundsConfirmationResponse1Schema) },
    'application/json': { schema: resolver(OBWriteFundsConfirmationResponse1Schema) },
    'application/json; charset=utf-8': {
      schema: resolver(OBWriteFundsConfirmationResponse1Schema),
    },
  },
  description: 'International Scheduled Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(type('string')),
    },
  },
}
export const _200InternationalScheduledPaymentConsentsConsentIdReadResponse = {
  content: {
    'application/jose+jwe': {
      schema: resolver(OBWriteInternationalScheduledConsentResponse6Schema),
    },
    'application/json': { schema: resolver(OBWriteInternationalScheduledConsentResponse6Schema) },
    'application/json; charset=utf-8': {
      schema: resolver(OBWriteInternationalScheduledConsentResponse6Schema),
    },
  },
  description: 'International Scheduled Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(type('string')),
    },
  },
}
export const _200InternationalScheduledPaymentsInternationalScheduledPaymentIdPaymentDetailsReadResponse =
  {
    content: {
      'application/jose+jwe': { schema: resolver(OBWritePaymentDetailsResponse1Schema) },
      'application/json': { schema: resolver(OBWritePaymentDetailsResponse1Schema) },
      'application/json; charset=utf-8': { schema: resolver(OBWritePaymentDetailsResponse1Schema) },
    },
    description: 'Payment Details Read',
    headers: {
      'x-fapi-interaction-id': {
        description: 'An RFC4122 UID used as a correlation id.',
        schema: resolver(type('string')),
      },
      'x-jws-signature': {
        description: 'Header containing a detached JWS signature of the body of the payload.\n',
        schema: resolver(type('string')),
      },
    },
  }
export const _200InternationalScheduledPaymentsInternationalScheduledPaymentIdReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBWriteInternationalScheduledResponse6Schema) },
    'application/json': { schema: resolver(OBWriteInternationalScheduledResponse6Schema) },
    'application/json; charset=utf-8': {
      schema: resolver(OBWriteInternationalScheduledResponse6Schema),
    },
  },
  description: 'International Scheduled Payments Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(type('string')),
    },
  },
}
export const _200InternationalStandingOrderConsentsConsentIdReadResponse = {
  content: {
    'application/jose+jwe': {
      schema: resolver(OBWriteInternationalStandingOrderConsentResponse7Schema),
    },
    'application/json': {
      schema: resolver(OBWriteInternationalStandingOrderConsentResponse7Schema),
    },
    'application/json; charset=utf-8': {
      schema: resolver(OBWriteInternationalStandingOrderConsentResponse7Schema),
    },
  },
  description: 'International Standing Order Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(type('string')),
    },
  },
}
export const _200InternationalStandingOrdersInternationalStandingOrderPaymentIdPaymentDetailsReadResponse =
  {
    content: {
      'application/jose+jwe': { schema: resolver(OBWritePaymentDetailsResponse1Schema) },
      'application/json': { schema: resolver(OBWritePaymentDetailsResponse1Schema) },
      'application/json; charset=utf-8': { schema: resolver(OBWritePaymentDetailsResponse1Schema) },
    },
    description: 'Payment Details Read',
    headers: {
      'x-fapi-interaction-id': {
        description: 'An RFC4122 UID used as a correlation id.',
        schema: resolver(type('string')),
      },
      'x-jws-signature': {
        description: 'Header containing a detached JWS signature of the body of the payload.\n',
        schema: resolver(type('string')),
      },
    },
  }
export const _200InternationalStandingOrdersInternationalStandingOrderPaymentIdReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBWriteInternationalStandingOrderResponse7Schema) },
    'application/json': { schema: resolver(OBWriteInternationalStandingOrderResponse7Schema) },
    'application/json; charset=utf-8': {
      schema: resolver(OBWriteInternationalStandingOrderResponse7Schema),
    },
  },
  description: 'International Standing Orders Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(type('string')),
    },
  },
}
export const _201DomesticPaymentConsentsCreatedResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBWriteDomesticConsentResponse5Schema) },
    'application/json': { schema: resolver(OBWriteDomesticConsentResponse5Schema) },
    'application/json; charset=utf-8': { schema: resolver(OBWriteDomesticConsentResponse5Schema) },
  },
  description: 'Domestic Payment Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(type('string')),
    },
  },
}
export const _201DomesticPaymentsCreatedResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBWriteDomesticResponse5Schema) },
    'application/json': { schema: resolver(OBWriteDomesticResponse5Schema) },
    'application/json; charset=utf-8': { schema: resolver(OBWriteDomesticResponse5Schema) },
  },
  description: 'Domestic Payments Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(type('string')),
    },
  },
}
export const _201DomesticScheduledPaymentConsentsCreatedResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBWriteDomesticScheduledConsentResponse5Schema) },
    'application/json': { schema: resolver(OBWriteDomesticScheduledConsentResponse5Schema) },
    'application/json; charset=utf-8': {
      schema: resolver(OBWriteDomesticScheduledConsentResponse5Schema),
    },
  },
  description: 'Domestic Scheduled Payment Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(type('string')),
    },
  },
}
export const _201DomesticScheduledPaymentsCreatedResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBWriteDomesticScheduledResponse5Schema) },
    'application/json': { schema: resolver(OBWriteDomesticScheduledResponse5Schema) },
    'application/json; charset=utf-8': {
      schema: resolver(OBWriteDomesticScheduledResponse5Schema),
    },
  },
  description: 'Domestic Scheduled Payments Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(type('string')),
    },
  },
}
export const _201DomesticStandingOrderConsentsCreatedResponse = {
  content: {
    'application/jose+jwe': {
      schema: resolver(OBWriteDomesticStandingOrderConsentResponse6Schema),
    },
    'application/json': { schema: resolver(OBWriteDomesticStandingOrderConsentResponse6Schema) },
    'application/json; charset=utf-8': {
      schema: resolver(OBWriteDomesticStandingOrderConsentResponse6Schema),
    },
  },
  description: 'Domestic Standing Order Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(type('string')),
    },
  },
}
export const _201DomesticStandingOrdersCreatedResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBWriteDomesticStandingOrderResponse6Schema) },
    'application/json': { schema: resolver(OBWriteDomesticStandingOrderResponse6Schema) },
    'application/json; charset=utf-8': {
      schema: resolver(OBWriteDomesticStandingOrderResponse6Schema),
    },
  },
  description: 'Domestic Standing Orders Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(type('string')),
    },
  },
}
export const _201FilePaymentConsentsCreatedResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBWriteFileConsentResponse4Schema) },
    'application/json': { schema: resolver(OBWriteFileConsentResponse4Schema) },
    'application/json; charset=utf-8': { schema: resolver(OBWriteFileConsentResponse4Schema) },
  },
  description: 'File Payment Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(type('string')),
    },
  },
}
export const _201FilePaymentsCreatedResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBWriteFileResponse3Schema) },
    'application/json': { schema: resolver(OBWriteFileResponse3Schema) },
    'application/json; charset=utf-8': { schema: resolver(OBWriteFileResponse3Schema) },
  },
  description: 'File Payments Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(type('string')),
    },
  },
}
export const _201InternationalPaymentConsentsCreatedResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBWriteInternationalConsentResponse6Schema) },
    'application/json': { schema: resolver(OBWriteInternationalConsentResponse6Schema) },
    'application/json; charset=utf-8': {
      schema: resolver(OBWriteInternationalConsentResponse6Schema),
    },
  },
  description: 'International Payment Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(type('string')),
    },
  },
}
export const _201InternationalPaymentsCreatedResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBWriteInternationalResponse5Schema) },
    'application/json': { schema: resolver(OBWriteInternationalResponse5Schema) },
    'application/json; charset=utf-8': { schema: resolver(OBWriteInternationalResponse5Schema) },
  },
  description: 'International Payments Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(type('string')),
    },
  },
}
export const _201InternationalScheduledPaymentConsentsCreatedResponse = {
  content: {
    'application/jose+jwe': {
      schema: resolver(OBWriteInternationalScheduledConsentResponse6Schema),
    },
    'application/json': { schema: resolver(OBWriteInternationalScheduledConsentResponse6Schema) },
    'application/json; charset=utf-8': {
      schema: resolver(OBWriteInternationalScheduledConsentResponse6Schema),
    },
  },
  description: 'International Scheduled Payment Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(type('string')),
    },
  },
}
export const _201InternationalScheduledPaymentsCreatedResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBWriteInternationalScheduledResponse6Schema) },
    'application/json': { schema: resolver(OBWriteInternationalScheduledResponse6Schema) },
    'application/json; charset=utf-8': {
      schema: resolver(OBWriteInternationalScheduledResponse6Schema),
    },
  },
  description: 'International Scheduled Payments Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(type('string')),
    },
  },
}
export const _201InternationalStandingOrderConsentsCreatedResponse = {
  content: {
    'application/jose+jwe': {
      schema: resolver(OBWriteInternationalStandingOrderConsentResponse7Schema),
    },
    'application/json': {
      schema: resolver(OBWriteInternationalStandingOrderConsentResponse7Schema),
    },
    'application/json; charset=utf-8': {
      schema: resolver(OBWriteInternationalStandingOrderConsentResponse7Schema),
    },
  },
  description: 'International Standing Order Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(type('string')),
    },
  },
}
export const _201InternationalStandingOrdersCreatedResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBWriteInternationalStandingOrderResponse7Schema) },
    'application/json': { schema: resolver(OBWriteInternationalStandingOrderResponse7Schema) },
    'application/json; charset=utf-8': {
      schema: resolver(OBWriteInternationalStandingOrderResponse7Schema),
    },
  },
  description: 'International Standing Orders Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(type('string')),
    },
  },
}
export const _400ErrorResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBErrorResponse1Schema) },
    'application/json': { schema: resolver(OBErrorResponse1Schema) },
    'application/json; charset=utf-8': { schema: resolver(OBErrorResponse1Schema) },
  },
  description: 'Bad request',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(type('string')),
    },
  },
}
export const _401ErrorResponse = {
  description: 'Unauthorized',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(type('string')),
    },
  },
}
export const _403ErrorResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBErrorResponse1Schema) },
    'application/json': { schema: resolver(OBErrorResponse1Schema) },
    'application/json; charset=utf-8': { schema: resolver(OBErrorResponse1Schema) },
  },
  description: 'Forbidden',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(type('string')),
    },
  },
}
export const _404ErrorResponse = {
  description: 'Not found',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(type('string')),
    },
  },
}
export const _405ErrorResponse = {
  description: 'Method Not Allowed',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(type('string')),
    },
  },
}
export const _406ErrorResponse = {
  description: 'Not Acceptable',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(type('string')),
    },
  },
}
export const _415ErrorResponse = {
  description: 'Unsupported Media Type',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(type('string')),
    },
  },
}
export const _429ErrorResponse = {
  description: 'Too Many Requests',
  headers: {
    'Retry-After': {
      description: 'Number in seconds to wait',
      schema: resolver(type('number.integer')),
    },
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(type('string')),
    },
  },
}
export const _500ErrorResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(OBErrorResponse1Schema) },
    'application/json': { schema: resolver(OBErrorResponse1Schema) },
    'application/json; charset=utf-8': { schema: resolver(OBErrorResponse1Schema) },
  },
  description: 'Internal Server Error',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(type('string')),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(type('string')),
    },
  },
}
