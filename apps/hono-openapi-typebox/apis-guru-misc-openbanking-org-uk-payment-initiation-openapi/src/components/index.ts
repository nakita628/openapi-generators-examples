import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const ActiveOrHistoricCurrencyCodeSchema = Type.String({
  ref: 'ActiveOrHistoricCurrencyCode',
  pattern: '^[A-Z]{3,3}$',
  description:
    'A code allocated to a currency by a Maintenance Agency under an international identification scheme, as described in the latest edition of the international standard ISO 4217 "Codes for the representation of currencies and funds".',
})

export type ActiveOrHistoricCurrencyCode = Static<typeof ActiveOrHistoricCurrencyCodeSchema>

export const BuildingNumberSchema = Type.String({
  ref: 'BuildingNumber',
  minLength: 1,
  maxLength: 16,
  description: 'Number that identifies the position of a building on a street.',
})

export type BuildingNumber = Static<typeof BuildingNumberSchema>

export const CountryCodeSchema = Type.String({
  ref: 'CountryCode',
  pattern: '^[A-Z]{2,2}$',
  description: 'Nation with its own government.',
})

export type CountryCode = Static<typeof CountryCodeSchema>

export const CountrySubDivisionSchema = Type.String({
  ref: 'CountrySubDivision',
  minLength: 1,
  maxLength: 35,
  description: 'Identifies a subdivision of a country such as state, region, county.',
})

export type CountrySubDivision = Static<typeof CountrySubDivisionSchema>

export const DepartmentSchema = Type.String({
  ref: 'Department',
  minLength: 1,
  maxLength: 70,
  description: 'Identification of a division of a large organisation or building.',
})

export type Department = Static<typeof DepartmentSchema>

export const FileSchema = Type.Object({}, { ref: 'File', additionalProperties: false })

export type File = Static<typeof FileSchema>

export const ISODateTimeSchema = Type.String({
  ref: 'ISODateTime',
  format: 'date-time',
  description:
    'All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
})

export type ISODateTime = Static<typeof ISODateTimeSchema>

export const Identification0Schema = Type.String({
  ref: 'Identification_0',
  minLength: 1,
  maxLength: 256,
  description:
    'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
})

export type Identification0 = Static<typeof Identification0Schema>

export const Identification1Schema = Type.String({
  ref: 'Identification_1',
  minLength: 1,
  maxLength: 35,
  description:
    'Unique and unambiguous identification of a financial institution or a branch of a financial institution.',
})

export type Identification1 = Static<typeof Identification1Schema>

export const LinksSchema = Type.Object(
  {
    First: Type.Optional(Type.String({ format: 'uri' })),
    Last: Type.Optional(Type.String({ format: 'uri' })),
    Next: Type.Optional(Type.String({ format: 'uri' })),
    Prev: Type.Optional(Type.String({ format: 'uri' })),
    Self: Type.String({ format: 'uri' }),
  },
  { ref: 'Links', additionalProperties: false, description: 'Links relevant to the payload' },
)

export type Links = Static<typeof LinksSchema>

export const MetaSchema = Type.Object(
  {
    FirstAvailableDateTime: Type.Optional(ISODateTimeSchema),
    LastAvailableDateTime: Type.Optional(ISODateTimeSchema),
    TotalPages: Type.Optional(Type.Integer()),
  },
  { ref: 'Meta', additionalProperties: false, description: 'Meta Data relevant to the payload' },
)

export type Meta = Static<typeof MetaSchema>

export const NameSchema = Type.String({
  ref: 'Name',
  minLength: 1,
  maxLength: 140,
  description: 'Name by which an agent is known and which is usually used to identify that agent.',
})

export type Name = Static<typeof NameSchema>

export const OBActiveCurrencyAndAmountSimpleTypeSchema = Type.String({
  ref: 'OBActiveCurrencyAndAmount_SimpleType',
  pattern: '^\\d{1,13}$|^\\d{1,13}\\.\\d{1,5}$',
  description:
    'A number of monetary units specified in an active currency where the unit of currency is explicit and compliant with ISO 4217.',
})

export type OBActiveCurrencyAndAmountSimpleType = Static<
  typeof OBActiveCurrencyAndAmountSimpleTypeSchema
>

export const OBActiveOrHistoricCurrencyAndAmountSchema = Type.Object(
  {
    Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
    Currency: ActiveOrHistoricCurrencyCodeSchema,
  },
  {
    ref: 'OBActiveOrHistoricCurrencyAndAmount',
    additionalProperties: false,
    description: 'Amount of money associated with the charge type.',
  },
)

export type OBActiveOrHistoricCurrencyAndAmount = Static<
  typeof OBActiveOrHistoricCurrencyAndAmountSchema
>

export const OBAddressTypeCodeSchema = Type.Union(
  [
    Type.Literal('Business'),
    Type.Literal('Correspondence'),
    Type.Literal('DeliveryTo'),
    Type.Literal('MailTo'),
    Type.Literal('POBox'),
    Type.Literal('Postal'),
    Type.Literal('Residential'),
    Type.Literal('Statement'),
  ],
  { ref: 'OBAddressTypeCode', description: 'Identifies the nature of the postal address.' },
)

export type OBAddressTypeCode = Static<typeof OBAddressTypeCodeSchema>

export const OBExternalAccountIdentification4CodeSchema = Type.String({
  ref: 'OBExternalAccountIdentification4Code',
  description:
    'Name of the identification scheme, in a coded form as published in an external list.',
})

export type OBExternalAccountIdentification4Code = Static<
  typeof OBExternalAccountIdentification4CodeSchema
>

export const OBCashAccountCreditor3Schema = Type.Object(
  {
    Identification: Type.String({
      maxLength: 256,
      description:
        'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
    }),
    Name: Type.String({
      description:
        'Name of the account, as assigned by the account servicing institution.  Usage The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.',
    }),
    SchemeName: OBExternalAccountIdentification4CodeSchema,
    SecondaryIdentification: Type.Optional(
      Type.String({
        maxLength: 34,
        description:
          'Secondary identification of the account, as assigned by the account servicing institution. This can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination).',
      }),
    ),
  },
  { ref: 'OBCashAccountCreditor3' },
)

export type OBCashAccountCreditor3 = Static<typeof OBCashAccountCreditor3Schema>

export const OBCashAccountDebtor4Schema = Type.Object(
  {
    Identification: Type.Optional(
      Type.String({
        description:
          '^ Identification assigned by an institution to identify an account. This identification is known by the account owner. | Max256Text',
      }),
    ),
    Name: Type.Optional(
      Type.String({
        description:
          '^ Name of the account, as assigned by the account servicing institution.  Usage The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.',
      }),
    ),
    SchemeName: Type.Optional(
      Type.String({
        description:
          '^ Name of the identification scheme, in a coded form as published in an external list. | Namespaced Enumeration OBExternalAccountIdentification4Code',
      }),
    ),
    SecondaryIdentification: Type.Optional(
      Type.String({
        description:
          '^ This is secondary identification of the account, as assigned by the account servicing institution.  This can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination) | Max34Text',
      }),
    ),
  },
  {
    ref: 'OBCashAccountDebtor4',
    description:
      '^ Only incuded in the response if `Data. ReadRefundAccount` is set to `Yes` in the consent.',
  },
)

export type OBCashAccountDebtor4 = Static<typeof OBCashAccountDebtor4Schema>

export const OBChargeBearerType1CodeSchema = Type.Union(
  [
    Type.Literal('BorneByCreditor'),
    Type.Literal('BorneByDebtor'),
    Type.Literal('FollowingServiceLevel'),
    Type.Literal('Shared'),
  ],
  {
    ref: 'OBChargeBearerType1Code',
    description:
      'Specifies which party/parties will bear the charges associated with the processing of the payment transaction.',
  },
)

export type OBChargeBearerType1Code = Static<typeof OBChargeBearerType1CodeSchema>

export const OBError1Schema = Type.Object(
  {
    ErrorCode: Type.String({
      description: 'Low level textual error code, e.g., UK.OBIE.Field.Missing',
    }),
    Message: Type.String({
      minLength: 1,
      maxLength: 500,
      description:
        "A description of the error that occurred. e.g., 'A mandatory field isn't supplied' or 'RequestedExecutionDateTime must be in future'\nOBIE doesn't standardise this field",
    }),
    Path: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 500,
        description:
          'Recommended but optional reference to the JSON Path of the field with error, e.g., Data.Initiation.InstructedAmount.Currency',
      }),
    ),
    Url: Type.Optional(
      Type.String({
        description:
          'URL to help remediate the problem, or provide more information, or to API Reference, or help etc',
      }),
    ),
  },
  { ref: 'OBError1', additionalProperties: false, minProperties: 1 },
)

export type OBError1 = Static<typeof OBError1Schema>

export const OBErrorResponse1Schema = Type.Object(
  {
    Code: Type.String({
      minLength: 1,
      maxLength: 40,
      description: 'High level textual error code, to help categorize the errors.',
    }),
    Errors: Type.Array(OBError1Schema, { minItems: 1 }),
    Id: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 40,
        description:
          'A unique reference for the error instance, for audit purposes, in case of unknown/unclassified errors.',
      }),
    ),
    Message: Type.String({
      minLength: 1,
      maxLength: 500,
      description:
        "Brief Error message, e.g., 'There is something wrong with the request parameters provided'",
    }),
  },
  {
    ref: 'OBErrorResponse1',
    additionalProperties: false,
    description:
      'An array of detail error codes, and messages, and URLs to documentation to help remediation.',
  },
)

export type OBErrorResponse1 = Static<typeof OBErrorResponse1Schema>

export const OBExternalFinancialInstitutionIdentification4CodeSchema = Type.String({
  ref: 'OBExternalFinancialInstitutionIdentification4Code',
  description:
    'Name of the identification scheme, in a coded form as published in an external list.',
})

export type OBExternalFinancialInstitutionIdentification4Code = Static<
  typeof OBExternalFinancialInstitutionIdentification4CodeSchema
>

export const OBExternalLocalInstrument1CodeSchema = Type.String({
  ref: 'OBExternalLocalInstrument1Code',
  description:
    'User community specific instrument.\nUsage: This element is used to specify a local instrument, local clearing option and/or further qualify the service or service level.',
})

export type OBExternalLocalInstrument1Code = Static<typeof OBExternalLocalInstrument1CodeSchema>

export const OBExternalPaymentChargeType1CodeSchema = Type.String({
  ref: 'OBExternalPaymentChargeType1Code',
  description: 'Charge type, in a coded form.',
})

export type OBExternalPaymentChargeType1Code = Static<typeof OBExternalPaymentChargeType1CodeSchema>

export const PostCodeSchema = Type.String({
  ref: 'PostCode',
  minLength: 1,
  maxLength: 16,
  description:
    'Identifier consisting of a group of letters and/or numbers that is added to a postal address to assist the sorting of mail.',
})

export type PostCode = Static<typeof PostCodeSchema>

export const StreetNameSchema = Type.String({
  ref: 'StreetName',
  minLength: 1,
  maxLength: 70,
  description: 'Name of a street or thoroughfare.',
})

export type StreetName = Static<typeof StreetNameSchema>

export const SubDepartmentSchema = Type.String({
  ref: 'SubDepartment',
  minLength: 1,
  maxLength: 70,
  description: 'Identification of a sub-division of a large organisation or building.',
})

export type SubDepartment = Static<typeof SubDepartmentSchema>

export const TownNameSchema = Type.String({
  ref: 'TownName',
  minLength: 1,
  maxLength: 35,
  description: 'Name of a built-up area, with defined boundaries, and a local government.',
})

export type TownName = Static<typeof TownNameSchema>

export const OBPostalAddress6Schema = Type.Object(
  {
    AddressLine: Type.Optional(
      Type.Array(
        Type.String({
          minLength: 1,
          maxLength: 70,
          description:
            'Information that locates and identifies a specific address, as defined by postal services, presented in free format text.',
        }),
        { minItems: 0, maxItems: 7 },
      ),
    ),
    AddressType: Type.Optional(OBAddressTypeCodeSchema),
    BuildingNumber: Type.Optional(BuildingNumberSchema),
    Country: Type.Optional(CountryCodeSchema),
    CountrySubDivision: Type.Optional(CountrySubDivisionSchema),
    Department: Type.Optional(DepartmentSchema),
    PostCode: Type.Optional(PostCodeSchema),
    StreetName: Type.Optional(StreetNameSchema),
    SubDepartment: Type.Optional(SubDepartmentSchema),
    TownName: Type.Optional(TownNameSchema),
  },
  {
    ref: 'OBPostalAddress6',
    additionalProperties: false,
    description:
      'Information that locates and identifies a specific address, as defined by postal services.',
  },
)

export type OBPostalAddress6 = Static<typeof OBPostalAddress6Schema>

export const OBRisk1Schema = Type.Object(
  {
    DeliveryAddress: Type.Optional(
      Type.Object(
        {
          AddressLine: Type.Optional(
            Type.Array(
              Type.String({
                minLength: 1,
                maxLength: 70,
                description:
                  'Information that locates and identifies a specific address, as defined by postal services, that is presented in free format text.',
              }),
              { minItems: 0, maxItems: 2 },
            ),
          ),
          BuildingNumber: Type.Optional(BuildingNumberSchema),
          Country: Type.String({
            pattern: '^[A-Z]{2,2}$',
            description: 'Nation with its own government, occupying a particular territory.',
          }),
          CountrySubDivision: Type.Optional(CountrySubDivisionSchema),
          PostCode: Type.Optional(PostCodeSchema),
          StreetName: Type.Optional(StreetNameSchema),
          TownName: TownNameSchema,
        },
        {
          additionalProperties: false,
          description:
            'Information that locates and identifies a specific address, as defined by postal services or in free format text.',
        },
      ),
    ),
    MerchantCategoryCode: Type.Optional(
      Type.String({
        minLength: 3,
        maxLength: 4,
        description:
          'Category code conform to ISO 18245, related to the type of services or goods the merchant provides for the transaction.',
      }),
    ),
    MerchantCustomerIdentification: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 70,
        description: 'The unique customer identifier of the PSU with the merchant.',
      }),
    ),
    PaymentContextCode: Type.Optional(
      Type.Union(
        [
          Type.Literal('BillPayment'),
          Type.Literal('EcommerceGoods'),
          Type.Literal('EcommerceServices'),
          Type.Literal('Other'),
          Type.Literal('PartyToParty'),
        ],
        { description: 'Specifies the payment context' },
      ),
    ),
  },
  {
    ref: 'OBRisk1',
    additionalProperties: false,
    description:
      'The Risk section is sent by the initiating party to the ASPSP. It is used to specify additional details for risk scoring for Payments.',
  },
)

export type OBRisk1 = Static<typeof OBRisk1Schema>

export const OBSCASupportData1Schema = Type.Object(
  {
    AppliedAuthenticationApproach: Type.Optional(
      Type.Union([Type.Literal('CA'), Type.Literal('SCA')], {
        description:
          'Specifies a character string with a maximum length of 40 characters.\nUsage: This field indicates whether the PSU was subject to SCA performed by the TPP',
      }),
    ),
    ReferencePaymentOrderId: Type.Optional(
      Type.String({
        minLength: 1,
        maxLength: 40,
        description:
          'If the payment is recurring, then this field is populated with the transaction identifier of the previous payment occurrence so that the ASPSP can verify that the PISP, amount and the payee are the same as the previous occurrence. The value here refers to the payment id e.g. DomesticPaymentId  ',
      }),
    ),
    RequestedSCAExemptionType: Type.Optional(
      Type.Union(
        [
          Type.Literal('BillPayment'),
          Type.Literal('ContactlessTravel'),
          Type.Literal('EcommerceGoods'),
          Type.Literal('EcommerceServices'),
          Type.Literal('Kiosk'),
          Type.Literal('Parking'),
          Type.Literal('PartyToParty'),
        ],
        {
          description:
            'This field allows a PISP to request specific SCA Exemption for a Payment Initiation',
        },
      ),
    ),
  },
  {
    ref: 'OBSCASupportData1',
    description: 'Supporting Data provided by TPP, when requesting SCA Exemption.',
  },
)

export type OBSCASupportData1 = Static<typeof OBSCASupportData1Schema>

export const OBSupplementaryData1Schema = Type.Object(
  {},
  {
    ref: 'OBSupplementaryData1',
    description:
      'Additional information that can not be captured in the structured fields and/or any other specific block.',
  },
)

export type OBSupplementaryData1 = Static<typeof OBSupplementaryData1Schema>

export const SecondaryIdentificationSchema = Type.String({
  ref: 'SecondaryIdentification',
  minLength: 1,
  maxLength: 34,
  description:
    'This is secondary identification of the account, as assigned by the account servicing institution. \nThis can be used by building societies to additionally identify accounts with a roll number (in addition to a sort code and account number combination).',
})

export type SecondaryIdentification = Static<typeof SecondaryIdentificationSchema>

export const OBWriteDomestic2Schema = Type.Object(
  {
    Data: Type.Object(
      {
        ConsentId: Type.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        Initiation: Type.Object(
          {
            CreditorAccount: Type.Object(
              {
                Identification: Identification0Schema,
                Name: Type.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            CreditorPostalAddress: Type.Optional(OBPostalAddress6Schema),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            EndToEndIdentification: Type.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
            InstructedAmount: Type.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              },
            ),
            InstructionIdentification: Type.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            LocalInstrument: Type.Optional(OBExternalLocalInstrument1CodeSchema),
            RemittanceInformation: Type.Optional(
              Type.Object(
                {
                  Reference: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 140,
                      description:
                        "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                    }),
                  ),
                },
                {
                  additionalProperties: false,
                  description:
                    "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
                },
              ),
            ),
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single domestic payment.',
          },
        ),
      },
      { additionalProperties: false },
    ),
    Risk: OBRisk1Schema,
  },
  { ref: 'OBWriteDomestic2', additionalProperties: false },
)

export type OBWriteDomestic2 = Static<typeof OBWriteDomestic2Schema>

export const OBWriteDomesticConsent4Schema = Type.Object(
  {
    Data: Type.Object(
      {
        Authorisation: Type.Optional(
          Type.Object(
            {
              AuthorisationType: Type.Union([Type.Literal('Any'), Type.Literal('Single')], {
                description: 'Type of authorisation flow requested.',
              }),
              CompletionDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            },
            {
              additionalProperties: false,
              description: 'The authorisation type request from the TPP.',
            },
          ),
        ),
        Initiation: Type.Object(
          {
            CreditorAccount: Type.Object(
              {
                Identification: Identification0Schema,
                Name: Type.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            CreditorPostalAddress: Type.Optional(OBPostalAddress6Schema),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            EndToEndIdentification: Type.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
            InstructedAmount: Type.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              },
            ),
            InstructionIdentification: Type.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            LocalInstrument: Type.Optional(OBExternalLocalInstrument1CodeSchema),
            RemittanceInformation: Type.Optional(
              Type.Object(
                {
                  Reference: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 140,
                      description:
                        "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                    }),
                  ),
                },
                {
                  additionalProperties: false,
                  description:
                    "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
                },
              ),
            ),
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single domestic payment.',
          },
        ),
        ReadRefundAccount: Type.Optional(
          Type.Union([Type.Literal('No'), Type.Literal('Yes')], {
            description: 'Specifies to share the refund account details with PISP',
          }),
        ),
        SCASupportData: Type.Optional(OBSCASupportData1Schema),
      },
      { additionalProperties: false },
    ),
    Risk: OBRisk1Schema,
  },
  { ref: 'OBWriteDomesticConsent4', additionalProperties: false },
)

export type OBWriteDomesticConsent4 = Static<typeof OBWriteDomesticConsent4Schema>

export const OBWriteDomesticConsentResponse5Schema = Type.Object(
  {
    Data: Type.Object(
      {
        Authorisation: Type.Optional(
          Type.Object(
            {
              AuthorisationType: Type.Union([Type.Literal('Any'), Type.Literal('Single')], {
                description: 'Type of authorisation flow requested.',
              }),
              CompletionDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            },
            {
              additionalProperties: false,
              description: 'The authorisation type request from the TPP.',
            },
          ),
        ),
        Charges: Type.Optional(
          Type.Array(
            Type.Object(
              {
                Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
                ChargeBearer: OBChargeBearerType1CodeSchema,
                Type: OBExternalPaymentChargeType1CodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              },
            ),
          ),
        ),
        ConsentId: Type.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        CutOffDateTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Specified cut-off date and time for the payment consent.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Debtor: Type.Optional(OBCashAccountDebtor4Schema),
        ExpectedExecutionDateTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Expected execution date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedSettlementDateTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Expected settlement date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Initiation: Type.Object(
          {
            CreditorAccount: Type.Object(
              {
                Identification: Identification0Schema,
                Name: Type.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            CreditorPostalAddress: Type.Optional(OBPostalAddress6Schema),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            EndToEndIdentification: Type.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
            InstructedAmount: Type.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              },
            ),
            InstructionIdentification: Type.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            LocalInstrument: Type.Optional(OBExternalLocalInstrument1CodeSchema),
            RemittanceInformation: Type.Optional(
              Type.Object(
                {
                  Reference: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 140,
                      description:
                        "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                    }),
                  ),
                },
                {
                  additionalProperties: false,
                  description:
                    "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
                },
              ),
            ),
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single domestic payment.',
          },
        ),
        ReadRefundAccount: Type.Optional(
          Type.Union([Type.Literal('No'), Type.Literal('Yes')], {
            description: 'Specifies to share the refund account details with PISP',
          }),
        ),
        SCASupportData: Type.Optional(OBSCASupportData1Schema),
        Status: Type.Union(
          [
            Type.Literal('Authorised'),
            Type.Literal('AwaitingAuthorisation'),
            Type.Literal('Consumed'),
            Type.Literal('Rejected'),
          ],
          { description: 'Specifies the status of consent resource in code form.' },
        ),
        StatusUpdateDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      },
      { additionalProperties: false },
    ),
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
    Risk: OBRisk1Schema,
  },
  { ref: 'OBWriteDomesticConsentResponse5', additionalProperties: false },
)

export type OBWriteDomesticConsentResponse5 = Static<typeof OBWriteDomesticConsentResponse5Schema>

export const OBWriteDomesticResponse5Schema = Type.Object(
  {
    Data: Type.Object(
      {
        Charges: Type.Optional(
          Type.Array(
            Type.Object(
              {
                Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
                ChargeBearer: OBChargeBearerType1CodeSchema,
                Type: OBExternalPaymentChargeType1CodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              },
            ),
          ),
        ),
        ConsentId: Type.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the message was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Debtor: Type.Optional(OBCashAccountDebtor4Schema),
        DomesticPaymentId: Type.String({
          minLength: 1,
          maxLength: 40,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the domestic payment resource.',
        }),
        ExpectedExecutionDateTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Expected execution date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedSettlementDateTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Expected settlement date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Initiation: Type.Object(
          {
            CreditorAccount: Type.Object(
              {
                Identification: Identification0Schema,
                Name: Type.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            CreditorPostalAddress: Type.Optional(OBPostalAddress6Schema),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            EndToEndIdentification: Type.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
            InstructedAmount: Type.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              },
            ),
            InstructionIdentification: Type.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            LocalInstrument: Type.Optional(OBExternalLocalInstrument1CodeSchema),
            RemittanceInformation: Type.Optional(
              Type.Object(
                {
                  Reference: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 140,
                      description:
                        "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                    }),
                  ),
                },
                {
                  additionalProperties: false,
                  description:
                    "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
                },
              ),
            ),
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single domestic payment.',
          },
        ),
        MultiAuthorisation: Type.Optional(
          Type.Object(
            {
              ExpirationDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              LastUpdateDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Last date and time at the authorisation flow was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              NumberReceived: Type.Optional(
                Type.Integer({ description: 'Number of authorisations received.' }),
              ),
              NumberRequired: Type.Optional(
                Type.Integer({
                  description:
                    'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
                }),
              ),
              Status: Type.Union(
                [
                  Type.Literal('Authorised'),
                  Type.Literal('AwaitingFurtherAuthorisation'),
                  Type.Literal('Rejected'),
                ],
                { description: 'Specifies the status of the authorisation flow in code form.' },
              ),
            },
            {
              additionalProperties: false,
              description: 'The multiple authorisation flow response from the ASPSP.',
            },
          ),
        ),
        Refund: Type.Optional(
          Type.Object(
            {
              Account: Type.Object(
                {
                  Identification: Identification0Schema,
                  Name: Type.String({
                    minLength: 1,
                    maxLength: 350,
                    description:
                      'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                  }),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description: 'Provides the details to identify an account.',
                },
              ),
            },
            {
              additionalProperties: false,
              description:
                'Unambiguous identification of the refund account to which a refund will be made as a result of the transaction.',
            },
          ),
        ),
        Status: Type.Union(
          [
            Type.Literal('AcceptedCreditSettlementCompleted'),
            Type.Literal('AcceptedSettlementCompleted'),
            Type.Literal('AcceptedSettlementInProcess'),
            Type.Literal('AcceptedWithoutPosting'),
            Type.Literal('Pending'),
            Type.Literal('Rejected'),
          ],
          { description: 'Specifies the status of the payment information group.' },
        ),
        StatusUpdateDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      },
      { additionalProperties: false },
    ),
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBWriteDomesticResponse5', additionalProperties: false },
)

export type OBWriteDomesticResponse5 = Static<typeof OBWriteDomesticResponse5Schema>

export const OBWriteDomesticScheduled2Schema = Type.Object(
  {
    Data: Type.Object(
      {
        ConsentId: Type.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        Initiation: Type.Object(
          {
            CreditorAccount: Type.Object(
              {
                Identification: Identification0Schema,
                Name: Type.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            CreditorPostalAddress: Type.Optional(OBPostalAddress6Schema),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            EndToEndIdentification: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 35,
                description:
                  'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
              }),
            ),
            InstructedAmount: Type.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              },
            ),
            InstructionIdentification: Type.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            LocalInstrument: Type.Optional(OBExternalLocalInstrument1CodeSchema),
            RemittanceInformation: Type.Optional(
              Type.Object(
                {
                  Reference: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 140,
                      description:
                        "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                    }),
                  ),
                },
                {
                  additionalProperties: false,
                  description:
                    "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
                },
              ),
            ),
            RequestedExecutionDateTime: Type.String({
              format: 'date-time',
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled domestic payment.',
          },
        ),
      },
      { additionalProperties: false },
    ),
    Risk: OBRisk1Schema,
  },
  { ref: 'OBWriteDomesticScheduled2', additionalProperties: false },
)

export type OBWriteDomesticScheduled2 = Static<typeof OBWriteDomesticScheduled2Schema>

export const OBWriteDomesticScheduledConsent4Schema = Type.Object(
  {
    Data: Type.Object(
      {
        Authorisation: Type.Optional(
          Type.Object(
            {
              AuthorisationType: Type.Union([Type.Literal('Any'), Type.Literal('Single')], {
                description: 'Type of authorisation flow requested.',
              }),
              CompletionDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            },
            {
              additionalProperties: false,
              description: 'The authorisation type request from the TPP.',
            },
          ),
        ),
        Initiation: Type.Object(
          {
            CreditorAccount: Type.Object(
              {
                Identification: Identification0Schema,
                Name: Type.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            CreditorPostalAddress: Type.Optional(OBPostalAddress6Schema),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            EndToEndIdentification: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 35,
                description:
                  'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
              }),
            ),
            InstructedAmount: Type.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              },
            ),
            InstructionIdentification: Type.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            LocalInstrument: Type.Optional(OBExternalLocalInstrument1CodeSchema),
            RemittanceInformation: Type.Optional(
              Type.Object(
                {
                  Reference: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 140,
                      description:
                        "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                    }),
                  ),
                },
                {
                  additionalProperties: false,
                  description:
                    "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
                },
              ),
            ),
            RequestedExecutionDateTime: Type.String({
              format: 'date-time',
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled domestic payment.',
          },
        ),
        Permission: Type.Literal('Create', {
          description: 'Specifies the Open Banking service request types.',
        }),
        ReadRefundAccount: Type.Optional(
          Type.Union([Type.Literal('No'), Type.Literal('Yes')], {
            description: 'Specifies to share the refund account details with PISP',
          }),
        ),
        SCASupportData: Type.Optional(OBSCASupportData1Schema),
      },
      { additionalProperties: false },
    ),
    Risk: OBRisk1Schema,
  },
  { ref: 'OBWriteDomesticScheduledConsent4', additionalProperties: false },
)

export type OBWriteDomesticScheduledConsent4 = Static<typeof OBWriteDomesticScheduledConsent4Schema>

export const OBWriteDomesticScheduledConsentResponse5Schema = Type.Object(
  {
    Data: Type.Object(
      {
        Authorisation: Type.Optional(
          Type.Object(
            {
              AuthorisationType: Type.Union([Type.Literal('Any'), Type.Literal('Single')], {
                description: 'Type of authorisation flow requested.',
              }),
              CompletionDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            },
            {
              additionalProperties: false,
              description: 'The authorisation type request from the TPP.',
            },
          ),
        ),
        Charges: Type.Optional(
          Type.Array(
            Type.Object(
              {
                Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
                ChargeBearer: OBChargeBearerType1CodeSchema,
                Type: OBExternalPaymentChargeType1CodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              },
            ),
          ),
        ),
        ConsentId: Type.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        CutOffDateTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Specified cut-off date and time for the payment consent.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Debtor: Type.Optional(OBCashAccountDebtor4Schema),
        ExpectedExecutionDateTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Expected execution date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedSettlementDateTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Expected settlement date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Initiation: Type.Object(
          {
            CreditorAccount: Type.Object(
              {
                Identification: Identification0Schema,
                Name: Type.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            CreditorPostalAddress: Type.Optional(OBPostalAddress6Schema),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            EndToEndIdentification: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 35,
                description:
                  'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
              }),
            ),
            InstructedAmount: Type.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              },
            ),
            InstructionIdentification: Type.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            LocalInstrument: Type.Optional(OBExternalLocalInstrument1CodeSchema),
            RemittanceInformation: Type.Optional(
              Type.Object(
                {
                  Reference: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 140,
                      description:
                        "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                    }),
                  ),
                },
                {
                  additionalProperties: false,
                  description:
                    "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
                },
              ),
            ),
            RequestedExecutionDateTime: Type.String({
              format: 'date-time',
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled domestic payment.',
          },
        ),
        Permission: Type.Literal('Create', {
          description: 'Specifies the Open Banking service request types.',
        }),
        ReadRefundAccount: Type.Optional(
          Type.Union([Type.Literal('No'), Type.Literal('Yes')], {
            description: 'Specifies to share the refund account details with PISP',
          }),
        ),
        SCASupportData: Type.Optional(OBSCASupportData1Schema),
        Status: Type.Union(
          [
            Type.Literal('Authorised'),
            Type.Literal('AwaitingAuthorisation'),
            Type.Literal('Consumed'),
            Type.Literal('Rejected'),
          ],
          { description: 'Specifies the status of consent resource in code form.' },
        ),
        StatusUpdateDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the consent resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      },
      { additionalProperties: false },
    ),
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
    Risk: OBRisk1Schema,
  },
  { ref: 'OBWriteDomesticScheduledConsentResponse5', additionalProperties: false },
)

export type OBWriteDomesticScheduledConsentResponse5 = Static<
  typeof OBWriteDomesticScheduledConsentResponse5Schema
>

export const OBWriteDomesticScheduledResponse5Schema = Type.Object(
  {
    Data: Type.Object(
      {
        Charges: Type.Optional(
          Type.Array(
            Type.Object(
              {
                Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
                ChargeBearer: OBChargeBearerType1CodeSchema,
                Type: OBExternalPaymentChargeType1CodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              },
            ),
          ),
        ),
        ConsentId: Type.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the message was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Debtor: Type.Optional(OBCashAccountDebtor4Schema),
        DomesticScheduledPaymentId: Type.String({
          minLength: 1,
          maxLength: 40,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the domestic schedule payment resource.',
        }),
        ExpectedExecutionDateTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Expected execution date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedSettlementDateTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Expected settlement date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Initiation: Type.Object(
          {
            CreditorAccount: Type.Object(
              {
                Identification: Identification0Schema,
                Name: Type.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            CreditorPostalAddress: Type.Optional(OBPostalAddress6Schema),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            EndToEndIdentification: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 35,
                description:
                  'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
              }),
            ),
            InstructedAmount: Type.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              },
            ),
            InstructionIdentification: Type.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            LocalInstrument: Type.Optional(OBExternalLocalInstrument1CodeSchema),
            RemittanceInformation: Type.Optional(
              Type.Object(
                {
                  Reference: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 140,
                      description:
                        "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                    }),
                  ),
                },
                {
                  additionalProperties: false,
                  description:
                    "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
                },
              ),
            ),
            RequestedExecutionDateTime: Type.String({
              format: 'date-time',
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled domestic payment.',
          },
        ),
        MultiAuthorisation: Type.Optional(
          Type.Object(
            {
              ExpirationDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              LastUpdateDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Last date and time at the authorisation flow was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              NumberReceived: Type.Optional(
                Type.Integer({ description: 'Number of authorisations received.' }),
              ),
              NumberRequired: Type.Optional(
                Type.Integer({
                  description:
                    'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
                }),
              ),
              Status: Type.Union(
                [
                  Type.Literal('Authorised'),
                  Type.Literal('AwaitingFurtherAuthorisation'),
                  Type.Literal('Rejected'),
                ],
                { description: 'Specifies the status of the authorisation flow in code form.' },
              ),
            },
            {
              additionalProperties: false,
              description: 'The multiple authorisation flow response from the ASPSP.',
            },
          ),
        ),
        Refund: Type.Optional(
          Type.Object(
            {
              Account: Type.Object(
                {
                  Identification: Identification0Schema,
                  Name: Type.String({
                    minLength: 1,
                    maxLength: 350,
                    description:
                      'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                  }),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description: 'Provides the details to identify an account.',
                },
              ),
            },
            {
              additionalProperties: false,
              description:
                'Unambiguous identification of the refund account to which a refund will be made as a result of the transaction.',
            },
          ),
        ),
        Status: Type.Union(
          [
            Type.Literal('Cancelled'),
            Type.Literal('InitiationCompleted'),
            Type.Literal('InitiationFailed'),
            Type.Literal('InitiationPending'),
          ],
          { description: 'Specifies the status of the payment order resource.' },
        ),
        StatusUpdateDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      },
      { additionalProperties: false },
    ),
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBWriteDomesticScheduledResponse5', additionalProperties: false },
)

export type OBWriteDomesticScheduledResponse5 = Static<
  typeof OBWriteDomesticScheduledResponse5Schema
>

export const OBWriteDomesticStandingOrder3Schema = Type.Object(
  {
    Data: Type.Object(
      {
        ConsentId: Type.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        Initiation: Type.Object(
          {
            CreditorAccount: Type.Object(
              {
                Identification: Identification0Schema,
                Name: Type.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
              },
              {
                additionalProperties: false,
                description:
                  'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
              },
            ),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description: 'Provides the details to identify the debtor account.',
                },
              ),
            ),
            FinalPaymentAmount: Type.Optional(
              Type.Object(
                {
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCodeSchema,
                },
                {
                  additionalProperties: false,
                  description: 'The amount of the final Standing Order',
                },
              ),
            ),
            FinalPaymentDateTime: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              }),
            ),
            FirstPaymentAmount: Type.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description: 'The amount of the first Standing Order',
              },
            ),
            FirstPaymentDateTime: Type.String({
              format: 'date-time',
              description:
                'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            }),
            Frequency: Type.String({
              pattern:
                '^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
              description:
                'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED). \nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
            }),
            NumberOfPayments: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 35,
                description:
                  'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
              }),
            ),
            RecurringPaymentAmount: Type.Optional(
              Type.Object(
                {
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCodeSchema,
                },
                {
                  additionalProperties: false,
                  description: 'The amount of the recurring Standing Order',
                },
              ),
            ),
            RecurringPaymentDateTime: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  'The date on which the first recurring payment for a Standing Order schedule will be made. \nUsage: This must be populated only if the first recurring date is different to the first payment date.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              }),
            ),
            Reference: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 35,
                description:
                  "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
              }),
            ),
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a domestic standing order.',
          },
        ),
      },
      { additionalProperties: false },
    ),
    Risk: OBRisk1Schema,
  },
  { ref: 'OBWriteDomesticStandingOrder3', additionalProperties: false },
)

export type OBWriteDomesticStandingOrder3 = Static<typeof OBWriteDomesticStandingOrder3Schema>

export const OBWriteDomesticStandingOrderConsent5Schema = Type.Object(
  {
    Data: Type.Object(
      {
        Authorisation: Type.Optional(
          Type.Object(
            {
              AuthorisationType: Type.Union([Type.Literal('Any'), Type.Literal('Single')], {
                description: 'Type of authorisation flow requested.',
              }),
              CompletionDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            },
            {
              additionalProperties: false,
              description: 'The authorisation type request from the TPP.',
            },
          ),
        ),
        Initiation: Type.Object(
          {
            CreditorAccount: Type.Object(
              {
                Identification: Identification0Schema,
                Name: Type.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
              },
              {
                additionalProperties: false,
                description:
                  'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
              },
            ),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description: 'Provides the details to identify the debtor account.',
                },
              ),
            ),
            FinalPaymentAmount: Type.Optional(
              Type.Object(
                {
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCodeSchema,
                },
                {
                  additionalProperties: false,
                  description: 'The amount of the final Standing Order',
                },
              ),
            ),
            FinalPaymentDateTime: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              }),
            ),
            FirstPaymentAmount: Type.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description: 'The amount of the first Standing Order',
              },
            ),
            FirstPaymentDateTime: Type.String({
              format: 'date-time',
              description:
                'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            }),
            Frequency: Type.String({
              pattern:
                '^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
              description:
                'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED). \nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
            }),
            NumberOfPayments: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 35,
                description:
                  'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
              }),
            ),
            RecurringPaymentAmount: Type.Optional(
              Type.Object(
                {
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCodeSchema,
                },
                {
                  additionalProperties: false,
                  description: 'The amount of the recurring Standing Order',
                },
              ),
            ),
            RecurringPaymentDateTime: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  'The date on which the first recurring payment for a Standing Order schedule will be made. \nUsage: This must be populated only if the first recurring date is different to the first payment date.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              }),
            ),
            Reference: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 35,
                description:
                  "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
              }),
            ),
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a domestic standing order.',
          },
        ),
        Permission: Type.Literal('Create', {
          description: 'Specifies the Open Banking service request types.',
        }),
        ReadRefundAccount: Type.Optional(
          Type.Union([Type.Literal('No'), Type.Literal('Yes')], {
            description: 'Specifies to share the refund account details with PISP',
          }),
        ),
        SCASupportData: Type.Optional(OBSCASupportData1Schema),
      },
      { additionalProperties: false },
    ),
    Risk: OBRisk1Schema,
  },
  { ref: 'OBWriteDomesticStandingOrderConsent5', additionalProperties: false },
)

export type OBWriteDomesticStandingOrderConsent5 = Static<
  typeof OBWriteDomesticStandingOrderConsent5Schema
>

export const OBWriteDomesticStandingOrderConsentResponse6Schema = Type.Object(
  {
    Data: Type.Object(
      {
        Authorisation: Type.Optional(
          Type.Object(
            {
              AuthorisationType: Type.Union([Type.Literal('Any'), Type.Literal('Single')], {
                description: 'Type of authorisation flow requested.',
              }),
              CompletionDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            },
            {
              additionalProperties: false,
              description: 'The authorisation type request from the TPP.',
            },
          ),
        ),
        Charges: Type.Optional(
          Type.Array(
            Type.Object(
              {
                Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
                ChargeBearer: OBChargeBearerType1CodeSchema,
                Type: OBExternalPaymentChargeType1CodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              },
            ),
          ),
        ),
        ConsentId: Type.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        CutOffDateTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Specified cut-off date and time for the payment consent.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Debtor: Type.Optional(OBCashAccountDebtor4Schema),
        Initiation: Type.Object(
          {
            CreditorAccount: Type.Object(
              {
                Identification: Identification0Schema,
                Name: Type.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
              },
              {
                additionalProperties: false,
                description:
                  'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
              },
            ),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            FinalPaymentAmount: Type.Optional(
              Type.Object(
                {
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCodeSchema,
                },
                {
                  additionalProperties: false,
                  description: 'The amount of the final Standing Order',
                },
              ),
            ),
            FinalPaymentDateTime: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              }),
            ),
            FirstPaymentAmount: Type.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description: 'The amount of the first Standing Order',
              },
            ),
            FirstPaymentDateTime: Type.String({
              format: 'date-time',
              description:
                'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            }),
            Frequency: Type.String({
              pattern:
                '^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
              description:
                'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED). \nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
            }),
            NumberOfPayments: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 35,
                description:
                  'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
              }),
            ),
            RecurringPaymentAmount: Type.Optional(
              Type.Object(
                {
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCodeSchema,
                },
                {
                  additionalProperties: false,
                  description: 'The amount of the recurring Standing Order',
                },
              ),
            ),
            RecurringPaymentDateTime: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  'The date on which the first recurring payment for a Standing Order schedule will be made. \nUsage: This must be populated only if the first recurring date is different to the first payment date.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              }),
            ),
            Reference: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 35,
                description:
                  "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
              }),
            ),
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a domestic standing order.',
          },
        ),
        Permission: Type.Literal('Create', {
          description: 'Specifies the Open Banking service request types.',
        }),
        ReadRefundAccount: Type.Optional(
          Type.Union([Type.Literal('No'), Type.Literal('Yes')], {
            description: 'Specifies to share the refund account details with PISP',
          }),
        ),
        SCASupportData: Type.Optional(OBSCASupportData1Schema),
        Status: Type.Union(
          [
            Type.Literal('Authorised'),
            Type.Literal('AwaitingAuthorisation'),
            Type.Literal('Consumed'),
            Type.Literal('Rejected'),
          ],
          { description: 'Specifies the status of consent resource in code form.' },
        ),
        StatusUpdateDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      },
      { additionalProperties: false },
    ),
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
    Risk: OBRisk1Schema,
  },
  { ref: 'OBWriteDomesticStandingOrderConsentResponse6', additionalProperties: false },
)

export type OBWriteDomesticStandingOrderConsentResponse6 = Static<
  typeof OBWriteDomesticStandingOrderConsentResponse6Schema
>

export const OBWriteDomesticStandingOrderResponse6Schema = Type.Object(
  {
    Data: Type.Object(
      {
        Charges: Type.Optional(
          Type.Array(
            Type.Object(
              {
                Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
                ChargeBearer: OBChargeBearerType1CodeSchema,
                Type: OBExternalPaymentChargeType1CodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              },
            ),
          ),
        ),
        ConsentId: Type.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Debtor: Type.Optional(OBCashAccountDebtor4Schema),
        DomesticStandingOrderId: Type.String({
          minLength: 1,
          maxLength: 40,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the domestic standing order resource.',
        }),
        Initiation: Type.Object(
          {
            CreditorAccount: Type.Object(
              {
                Identification: Identification0Schema,
                Name: Type.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
              },
              {
                additionalProperties: false,
                description:
                  'Identification assigned by an institution to identify an account. This identification is known by the account owner.',
              },
            ),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            FinalPaymentAmount: Type.Optional(
              Type.Object(
                {
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCodeSchema,
                },
                {
                  additionalProperties: false,
                  description: 'The amount of the final Standing Order',
                },
              ),
            ),
            FinalPaymentDateTime: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              }),
            ),
            FirstPaymentAmount: Type.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description: 'The amount of the first Standing Order',
              },
            ),
            FirstPaymentDateTime: Type.String({
              format: 'date-time',
              description:
                'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            }),
            Frequency: Type.String({
              pattern:
                '^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
              description:
                'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED). \nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
            }),
            NumberOfPayments: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 35,
                description:
                  'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
              }),
            ),
            RecurringPaymentAmount: Type.Optional(
              Type.Object(
                {
                  Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                  Currency: ActiveOrHistoricCurrencyCodeSchema,
                },
                {
                  additionalProperties: false,
                  description: 'The amount of the recurring Standing Order',
                },
              ),
            ),
            RecurringPaymentDateTime: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  'The date on which the first recurring payment for a Standing Order schedule will be made. \nUsage: This must be populated only if the first recurring date is different to the first payment date.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              }),
            ),
            Reference: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 35,
                description:
                  "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
              }),
            ),
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a domestic standing order.',
          },
        ),
        MultiAuthorisation: Type.Optional(
          Type.Object(
            {
              ExpirationDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              LastUpdateDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Last date and time at the authorisation flow was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              NumberReceived: Type.Optional(
                Type.Integer({ description: 'Number of authorisations received.' }),
              ),
              NumberRequired: Type.Optional(
                Type.Integer({
                  description:
                    'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
                }),
              ),
              Status: Type.Union(
                [
                  Type.Literal('Authorised'),
                  Type.Literal('AwaitingFurtherAuthorisation'),
                  Type.Literal('Rejected'),
                ],
                { description: 'Specifies the status of the authorisation flow in code form.' },
              ),
            },
            {
              additionalProperties: false,
              description: 'The multiple authorisation flow response from the ASPSP.',
            },
          ),
        ),
        Refund: Type.Optional(
          Type.Object(
            {
              Account: Type.Object(
                {
                  Identification: Identification0Schema,
                  Name: Type.String({
                    minLength: 1,
                    maxLength: 350,
                    description:
                      'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                  }),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description: 'Provides the details to identify an account.',
                },
              ),
            },
            {
              additionalProperties: false,
              description:
                'Unambiguous identification of the refund account to which a refund will be made as a result of the transaction.',
            },
          ),
        ),
        Status: Type.Union(
          [
            Type.Literal('Cancelled'),
            Type.Literal('InitiationCompleted'),
            Type.Literal('InitiationFailed'),
            Type.Literal('InitiationPending'),
          ],
          { description: 'Specifies the status of the payment order resource.' },
        ),
        StatusUpdateDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      },
      { additionalProperties: false },
    ),
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBWriteDomesticStandingOrderResponse6', additionalProperties: false },
)

export type OBWriteDomesticStandingOrderResponse6 = Static<
  typeof OBWriteDomesticStandingOrderResponse6Schema
>

export const OBWriteFile2Schema = Type.Object(
  {
    Data: Type.Object(
      {
        ConsentId: Type.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        Initiation: Type.Object(
          {
            ControlSum: Type.Optional(
              Type.Number({
                description:
                  'Total of all individual amounts included in the group, irrespective of currencies.',
              }),
            ),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            FileHash: Type.String({
              minLength: 1,
              maxLength: 44,
              description: 'A base64 encoding of a SHA256 hash of the file to be uploaded.',
            }),
            FileReference: Type.Optional(
              Type.String({ minLength: 1, maxLength: 40, description: 'Reference for the file.' }),
            ),
            FileType: Type.String({ description: 'Specifies the payment file type.' }),
            LocalInstrument: Type.Optional(OBExternalLocalInstrument1CodeSchema),
            NumberOfTransactions: Type.Optional(
              Type.String({
                pattern: '[0-9]{1,15}',
                description:
                  'Number of individual transactions contained in the payment information group.',
              }),
            ),
            RemittanceInformation: Type.Optional(
              Type.Object(
                {
                  Reference: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 140,
                      description:
                        "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                    }),
                  ),
                },
                {
                  additionalProperties: false,
                  description:
                    "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
                },
              ),
            ),
            RequestedExecutionDateTime: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
              }),
            ),
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds using a payment file.',
          },
        ),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'OBWriteFile2', additionalProperties: false },
)

export type OBWriteFile2 = Static<typeof OBWriteFile2Schema>

export const OBWriteFileConsent3Schema = Type.Object(
  {
    Data: Type.Object(
      {
        Authorisation: Type.Optional(
          Type.Object(
            {
              AuthorisationType: Type.Union([Type.Literal('Any'), Type.Literal('Single')], {
                description: 'Type of authorisation flow requested.',
              }),
              CompletionDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            },
            {
              additionalProperties: false,
              description: 'The authorisation type request from the TPP.',
            },
          ),
        ),
        Initiation: Type.Object(
          {
            ControlSum: Type.Optional(
              Type.Number({
                description:
                  'Total of all individual amounts included in the group, irrespective of currencies.',
              }),
            ),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            FileHash: Type.String({
              minLength: 1,
              maxLength: 44,
              description: 'A base64 encoding of a SHA256 hash of the file to be uploaded.',
            }),
            FileReference: Type.Optional(
              Type.String({ minLength: 1, maxLength: 40, description: 'Reference for the file.' }),
            ),
            FileType: Type.String({ description: 'Specifies the payment file type.' }),
            LocalInstrument: Type.Optional(OBExternalLocalInstrument1CodeSchema),
            NumberOfTransactions: Type.Optional(
              Type.String({
                pattern: '[0-9]{1,15}',
                description:
                  'Number of individual transactions contained in the payment information group.',
              }),
            ),
            RemittanceInformation: Type.Optional(
              Type.Object(
                {
                  Reference: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 140,
                      description:
                        "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                    }),
                  ),
                },
                {
                  additionalProperties: false,
                  description:
                    "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
                },
              ),
            ),
            RequestedExecutionDateTime: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
              }),
            ),
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds using a payment file.',
          },
        ),
        SCASupportData: Type.Optional(OBSCASupportData1Schema),
      },
      { additionalProperties: false },
    ),
  },
  { ref: 'OBWriteFileConsent3', additionalProperties: false },
)

export type OBWriteFileConsent3 = Static<typeof OBWriteFileConsent3Schema>

export const OBWriteFileConsentResponse4Schema = Type.Object(
  {
    Data: Type.Object(
      {
        Authorisation: Type.Optional(
          Type.Object(
            {
              AuthorisationType: Type.Union([Type.Literal('Any'), Type.Literal('Single')], {
                description: 'Type of authorisation flow requested.',
              }),
              CompletionDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            },
            {
              additionalProperties: false,
              description: 'The authorisation type request from the TPP.',
            },
          ),
        ),
        Charges: Type.Optional(
          Type.Array(
            Type.Object(
              {
                Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
                ChargeBearer: OBChargeBearerType1CodeSchema,
                Type: OBExternalPaymentChargeType1CodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              },
            ),
          ),
        ),
        ConsentId: Type.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        CutOffDateTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Specified cut-off date and time for the payment consent.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Debtor: Type.Optional(OBCashAccountDebtor4Schema),
        Initiation: Type.Object(
          {
            ControlSum: Type.Optional(
              Type.Number({
                description:
                  'Total of all individual amounts included in the group, irrespective of currencies.',
              }),
            ),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            FileHash: Type.String({
              minLength: 1,
              maxLength: 44,
              description: 'A base64 encoding of a SHA256 hash of the file to be uploaded.',
            }),
            FileReference: Type.Optional(
              Type.String({ minLength: 1, maxLength: 40, description: 'Reference for the file.' }),
            ),
            FileType: Type.String({ description: 'Specifies the payment file type.' }),
            LocalInstrument: Type.Optional(OBExternalLocalInstrument1CodeSchema),
            NumberOfTransactions: Type.Optional(
              Type.String({
                pattern: '[0-9]{1,15}',
                description:
                  'Number of individual transactions contained in the payment information group.',
              }),
            ),
            RemittanceInformation: Type.Optional(
              Type.Object(
                {
                  Reference: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 140,
                      description:
                        "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                    }),
                  ),
                },
                {
                  additionalProperties: false,
                  description:
                    "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
                },
              ),
            ),
            RequestedExecutionDateTime: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
              }),
            ),
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds using a payment file.',
          },
        ),
        SCASupportData: Type.Optional(OBSCASupportData1Schema),
        Status: Type.Union(
          [
            Type.Literal('Authorised'),
            Type.Literal('AwaitingAuthorisation'),
            Type.Literal('AwaitingUpload'),
            Type.Literal('Consumed'),
            Type.Literal('Rejected'),
          ],
          { description: 'Specifies the status of consent resource in code form.' },
        ),
        StatusUpdateDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the consent resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      },
      { additionalProperties: false },
    ),
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBWriteFileConsentResponse4', additionalProperties: false },
)

export type OBWriteFileConsentResponse4 = Static<typeof OBWriteFileConsentResponse4Schema>

export const OBWriteFileResponse3Schema = Type.Object(
  {
    Data: Type.Object(
      {
        Charges: Type.Optional(
          Type.Array(
            Type.Object(
              {
                Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
                ChargeBearer: OBChargeBearerType1CodeSchema,
                Type: OBExternalPaymentChargeType1CodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              },
            ),
          ),
        ),
        ConsentId: Type.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the message was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Debtor: Type.Optional(OBCashAccountDebtor4Schema),
        FilePaymentId: Type.String({
          minLength: 1,
          maxLength: 40,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the file payment resource.',
        }),
        Initiation: Type.Object(
          {
            ControlSum: Type.Optional(
              Type.Number({
                description:
                  'Total of all individual amounts included in the group, irrespective of currencies.',
              }),
            ),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            FileHash: Type.String({
              minLength: 1,
              maxLength: 44,
              description: 'A base64 encoding of a SHA256 hash of the file to be uploaded.',
            }),
            FileReference: Type.Optional(
              Type.String({ minLength: 1, maxLength: 40, description: 'Reference for the file.' }),
            ),
            FileType: Type.String({ description: 'Specifies the payment file type.' }),
            LocalInstrument: Type.Optional(OBExternalLocalInstrument1CodeSchema),
            NumberOfTransactions: Type.Optional(
              Type.String({
                pattern: '[0-9]{1,15}',
                description:
                  'Number of individual transactions contained in the payment information group.',
              }),
            ),
            RemittanceInformation: Type.Optional(
              Type.Object(
                {
                  Reference: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 140,
                      description:
                        "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                    }),
                  ),
                },
                {
                  additionalProperties: false,
                  description:
                    "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
                },
              ),
            ),
            RequestedExecutionDateTime: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
              }),
            ),
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds using a payment file.',
          },
        ),
        MultiAuthorisation: Type.Optional(
          Type.Object(
            {
              ExpirationDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              LastUpdateDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Last date and time at the authorisation flow was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              NumberReceived: Type.Optional(
                Type.Integer({ description: 'Number of authorisations received.' }),
              ),
              NumberRequired: Type.Optional(
                Type.Integer({
                  description:
                    'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
                }),
              ),
              Status: Type.Union(
                [
                  Type.Literal('Authorised'),
                  Type.Literal('AwaitingFurtherAuthorisation'),
                  Type.Literal('Rejected'),
                ],
                { description: 'Specifies the status of the authorisation flow in code form.' },
              ),
            },
            {
              additionalProperties: false,
              description: 'The multiple authorisation flow response from the ASPSP.',
            },
          ),
        ),
        Status: Type.Union(
          [
            Type.Literal('InitiationCompleted'),
            Type.Literal('InitiationFailed'),
            Type.Literal('InitiationPending'),
          ],
          { description: 'Specifies the status of the payment order resource.' },
        ),
        StatusUpdateDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      },
      { additionalProperties: false },
    ),
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBWriteFileResponse3', additionalProperties: false },
)

export type OBWriteFileResponse3 = Static<typeof OBWriteFileResponse3Schema>

export const OBWriteFundsConfirmationResponse1Schema = Type.Object(
  {
    Data: Type.Object(
      {
        FundsAvailableResult: Type.Optional(
          Type.Object(
            {
              FundsAvailable: Type.Boolean({
                description:
                  'Flag to indicate the availability of funds given the Amount in the consent request.',
              }),
              FundsAvailableDateTime: Type.String({
                format: 'date-time',
                description:
                  'Date and time at which the funds availability check was generated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              }),
            },
            { additionalProperties: false, description: 'Result of a funds availability check.' },
          ),
        ),
        SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
      },
      { additionalProperties: false },
    ),
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBWriteFundsConfirmationResponse1', additionalProperties: false },
)

export type OBWriteFundsConfirmationResponse1 = Static<
  typeof OBWriteFundsConfirmationResponse1Schema
>

export const OBWriteInternational3Schema = Type.Object(
  {
    Data: Type.Object(
      {
        ConsentId: Type.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        Initiation: Type.Object(
          {
            ChargeBearer: Type.Optional(OBChargeBearerType1CodeSchema),
            Creditor: Type.Optional(
              Type.Object(
                {
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 140,
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  PostalAddress: Type.Optional(OBPostalAddress6Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Party to which an amount of money is due.',
                },
              ),
            ),
            CreditorAccount: Type.Object(
              {
                Identification: Identification0Schema,
                Name: Type.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            CreditorAgent: Type.Optional(
              Type.Object(
                {
                  Identification: Type.Optional(Identification1Schema),
                  Name: Type.Optional(NameSchema),
                  PostalAddress: Type.Optional(OBPostalAddress6Schema),
                  SchemeName: Type.Optional(
                    OBExternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                },
                {
                  additionalProperties: false,
                  description: 'Financial institution servicing an account for the creditor.',
                },
              ),
            ),
            CurrencyOfTransfer: Type.String({
              pattern: '^[A-Z]{3,3}$',
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            DestinationCountryCode: Type.Optional(
              Type.String({
                pattern: '[A-Z]{2,2}',
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            EndToEndIdentification: Type.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
            ExchangeRateInformation: Type.Optional(
              Type.Object(
                {
                  ContractIdentification: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 256,
                      description:
                        'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                    }),
                  ),
                  ExchangeRate: Type.Optional(
                    Type.Number({
                      description:
                        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                    }),
                  ),
                  RateType: Type.Union(
                    [Type.Literal('Actual'), Type.Literal('Agreed'), Type.Literal('Indicative')],
                    { description: 'Specifies the type used to complete the currency exchange.' },
                  ),
                  UnitCurrency: Type.String({
                    pattern: '^[A-Z]{3,3}$',
                    description:
                      'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                  }),
                },
                {
                  additionalProperties: false,
                  description: 'Provides details on the currency exchange rate and contract.',
                },
              ),
            ),
            ExtendedPurpose: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 140,
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            InstructedAmount: Type.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              },
            ),
            InstructionIdentification: Type.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            InstructionPriority: Type.Optional(
              Type.Union([Type.Literal('Normal'), Type.Literal('Urgent')], {
                description:
                  'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
              }),
            ),
            LocalInstrument: Type.Optional(OBExternalLocalInstrument1CodeSchema),
            Purpose: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 4,
                description:
                  'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
              }),
            ),
            RemittanceInformation: Type.Optional(
              Type.Object(
                {
                  Reference: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 140,
                      description:
                        "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                    }),
                  ),
                },
                {
                  additionalProperties: false,
                  description:
                    "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
                },
              ),
            ),
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single international payment.',
          },
        ),
      },
      { additionalProperties: false },
    ),
    Risk: OBRisk1Schema,
  },
  { ref: 'OBWriteInternational3', additionalProperties: false },
)

export type OBWriteInternational3 = Static<typeof OBWriteInternational3Schema>

export const OBWriteInternationalConsent5Schema = Type.Object(
  {
    Data: Type.Object(
      {
        Authorisation: Type.Optional(
          Type.Object(
            {
              AuthorisationType: Type.Union([Type.Literal('Any'), Type.Literal('Single')], {
                description: 'Type of authorisation flow requested.',
              }),
              CompletionDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            },
            {
              additionalProperties: false,
              description: 'The authorisation type request from the TPP.',
            },
          ),
        ),
        Initiation: Type.Object(
          {
            ChargeBearer: Type.Optional(OBChargeBearerType1CodeSchema),
            Creditor: Type.Optional(
              Type.Object(
                {
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 140,
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  PostalAddress: Type.Optional(OBPostalAddress6Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Party to which an amount of money is due.',
                },
              ),
            ),
            CreditorAccount: Type.Object(
              {
                Identification: Identification0Schema,
                Name: Type.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            CreditorAgent: Type.Optional(
              Type.Object(
                {
                  Identification: Type.Optional(Identification1Schema),
                  Name: Type.Optional(NameSchema),
                  PostalAddress: Type.Optional(OBPostalAddress6Schema),
                  SchemeName: Type.Optional(
                    OBExternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                },
                {
                  additionalProperties: false,
                  description: 'Financial institution servicing an account for the creditor.',
                },
              ),
            ),
            CurrencyOfTransfer: Type.String({
              pattern: '^[A-Z]{3,3}$',
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            DestinationCountryCode: Type.Optional(
              Type.String({
                pattern: '[A-Z]{2,2}',
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            EndToEndIdentification: Type.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
            ExchangeRateInformation: Type.Optional(
              Type.Object(
                {
                  ContractIdentification: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 256,
                      description:
                        'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                    }),
                  ),
                  ExchangeRate: Type.Optional(
                    Type.Number({
                      description:
                        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                    }),
                  ),
                  RateType: Type.Union(
                    [Type.Literal('Actual'), Type.Literal('Agreed'), Type.Literal('Indicative')],
                    { description: 'Specifies the type used to complete the currency exchange.' },
                  ),
                  UnitCurrency: Type.String({
                    pattern: '^[A-Z]{3,3}$',
                    description:
                      'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                  }),
                },
                {
                  additionalProperties: false,
                  description: 'Provides details on the currency exchange rate and contract.',
                },
              ),
            ),
            ExtendedPurpose: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 140,
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            InstructedAmount: Type.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              },
            ),
            InstructionIdentification: Type.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            InstructionPriority: Type.Optional(
              Type.Union([Type.Literal('Normal'), Type.Literal('Urgent')], {
                description:
                  'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
              }),
            ),
            LocalInstrument: Type.Optional(OBExternalLocalInstrument1CodeSchema),
            Purpose: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 4,
                description:
                  'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
              }),
            ),
            RemittanceInformation: Type.Optional(
              Type.Object(
                {
                  Reference: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 140,
                      description:
                        "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                    }),
                  ),
                },
                {
                  additionalProperties: false,
                  description:
                    "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
                },
              ),
            ),
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single international payment.',
          },
        ),
        ReadRefundAccount: Type.Optional(
          Type.Union([Type.Literal('No'), Type.Literal('Yes')], {
            description: 'Specifies to share the refund account details with PISP',
          }),
        ),
        SCASupportData: Type.Optional(OBSCASupportData1Schema),
      },
      { additionalProperties: false },
    ),
    Risk: OBRisk1Schema,
  },
  { ref: 'OBWriteInternationalConsent5', additionalProperties: false },
)

export type OBWriteInternationalConsent5 = Static<typeof OBWriteInternationalConsent5Schema>

export const OBWriteInternationalConsentResponse6Schema = Type.Object(
  {
    Data: Type.Object(
      {
        Authorisation: Type.Optional(
          Type.Object(
            {
              AuthorisationType: Type.Union([Type.Literal('Any'), Type.Literal('Single')], {
                description: 'Type of authorisation flow requested.',
              }),
              CompletionDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            },
            {
              additionalProperties: false,
              description: 'The authorisation type request from the TPP.',
            },
          ),
        ),
        Charges: Type.Optional(
          Type.Array(
            Type.Object(
              {
                Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
                ChargeBearer: OBChargeBearerType1CodeSchema,
                Type: OBExternalPaymentChargeType1CodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              },
            ),
          ),
        ),
        ConsentId: Type.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        CutOffDateTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Specified cut-off date and time for the payment consent.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Debtor: Type.Optional(OBCashAccountDebtor4Schema),
        ExchangeRateInformation: Type.Optional(
          Type.Object(
            {
              ContractIdentification: Type.Optional(
                Type.String({
                  minLength: 1,
                  maxLength: 256,
                  description:
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                }),
              ),
              ExchangeRate: Type.Number({
                description:
                  'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
              }),
              ExpirationDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Specified date and time the exchange rate agreement will expire.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              RateType: Type.Union(
                [Type.Literal('Actual'), Type.Literal('Agreed'), Type.Literal('Indicative')],
                { description: 'Specifies the type used to complete the currency exchange.' },
              ),
              UnitCurrency: Type.String({
                pattern: '^[A-Z]{3,3}$',
                description:
                  'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
              }),
            },
            {
              additionalProperties: false,
              description:
                'Further detailed information on the exchange rate that has been used in the payment transaction.',
            },
          ),
        ),
        ExpectedExecutionDateTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Expected execution date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedSettlementDateTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Expected settlement date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Initiation: Type.Object(
          {
            ChargeBearer: Type.Optional(OBChargeBearerType1CodeSchema),
            Creditor: Type.Optional(
              Type.Object(
                {
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 140,
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  PostalAddress: Type.Optional(OBPostalAddress6Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Party to which an amount of money is due.',
                },
              ),
            ),
            CreditorAccount: Type.Object(
              {
                Identification: Identification0Schema,
                Name: Type.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            CreditorAgent: Type.Optional(
              Type.Object(
                {
                  Identification: Type.Optional(Identification1Schema),
                  Name: Type.Optional(NameSchema),
                  PostalAddress: Type.Optional(OBPostalAddress6Schema),
                  SchemeName: Type.Optional(
                    OBExternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                },
                {
                  additionalProperties: false,
                  description: 'Financial institution servicing an account for the creditor.',
                },
              ),
            ),
            CurrencyOfTransfer: Type.String({
              pattern: '^[A-Z]{3,3}$',
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            DestinationCountryCode: Type.Optional(
              Type.String({
                pattern: '[A-Z]{2,2}',
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            EndToEndIdentification: Type.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
            ExchangeRateInformation: Type.Optional(
              Type.Object(
                {
                  ContractIdentification: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 256,
                      description:
                        'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                    }),
                  ),
                  ExchangeRate: Type.Optional(
                    Type.Number({
                      description:
                        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                    }),
                  ),
                  RateType: Type.Union(
                    [Type.Literal('Actual'), Type.Literal('Agreed'), Type.Literal('Indicative')],
                    { description: 'Specifies the type used to complete the currency exchange.' },
                  ),
                  UnitCurrency: Type.String({
                    pattern: '^[A-Z]{3,3}$',
                    description:
                      'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                  }),
                },
                {
                  additionalProperties: false,
                  description: 'Provides details on the currency exchange rate and contract.',
                },
              ),
            ),
            ExtendedPurpose: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 140,
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            InstructedAmount: Type.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              },
            ),
            InstructionIdentification: Type.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            InstructionPriority: Type.Optional(
              Type.Union([Type.Literal('Normal'), Type.Literal('Urgent')], {
                description:
                  'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
              }),
            ),
            LocalInstrument: Type.Optional(OBExternalLocalInstrument1CodeSchema),
            Purpose: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 4,
                description:
                  'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
              }),
            ),
            RemittanceInformation: Type.Optional(
              Type.Object(
                {
                  Reference: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 140,
                      description:
                        "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                    }),
                  ),
                },
                {
                  additionalProperties: false,
                  description:
                    "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
                },
              ),
            ),
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single international payment.',
          },
        ),
        ReadRefundAccount: Type.Optional(
          Type.Union([Type.Literal('No'), Type.Literal('Yes')], {
            description: 'Specifies to share the refund account details with PISP',
          }),
        ),
        SCASupportData: Type.Optional(OBSCASupportData1Schema),
        Status: Type.Union(
          [
            Type.Literal('Authorised'),
            Type.Literal('AwaitingAuthorisation'),
            Type.Literal('Consumed'),
            Type.Literal('Rejected'),
          ],
          { description: 'Specifies the status of consent resource in code form.' },
        ),
        StatusUpdateDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      },
      { additionalProperties: false },
    ),
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
    Risk: OBRisk1Schema,
  },
  { ref: 'OBWriteInternationalConsentResponse6', additionalProperties: false },
)

export type OBWriteInternationalConsentResponse6 = Static<
  typeof OBWriteInternationalConsentResponse6Schema
>

export const OBWriteInternationalResponse5Schema = Type.Object(
  {
    Data: Type.Object(
      {
        Charges: Type.Optional(
          Type.Array(
            Type.Object(
              {
                Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
                ChargeBearer: OBChargeBearerType1CodeSchema,
                Type: OBExternalPaymentChargeType1CodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              },
            ),
          ),
        ),
        ConsentId: Type.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the message was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Debtor: Type.Optional(OBCashAccountDebtor4Schema),
        ExchangeRateInformation: Type.Optional(
          Type.Object(
            {
              ContractIdentification: Type.Optional(
                Type.String({
                  minLength: 1,
                  maxLength: 256,
                  description:
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                }),
              ),
              ExchangeRate: Type.Number({
                description:
                  'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
              }),
              ExpirationDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Specified date and time the exchange rate agreement will expire.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              RateType: Type.Union(
                [Type.Literal('Actual'), Type.Literal('Agreed'), Type.Literal('Indicative')],
                { description: 'Specifies the type used to complete the currency exchange.' },
              ),
              UnitCurrency: Type.String({
                pattern: '^[A-Z]{3,3}$',
                description:
                  'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
              }),
            },
            {
              additionalProperties: false,
              description:
                'Further detailed information on the exchange rate that has been used in the payment transaction.',
            },
          ),
        ),
        ExpectedExecutionDateTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Expected execution date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedSettlementDateTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Expected settlement date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Initiation: Type.Object(
          {
            ChargeBearer: Type.Optional(OBChargeBearerType1CodeSchema),
            Creditor: Type.Optional(
              Type.Object(
                {
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 140,
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  PostalAddress: Type.Optional(OBPostalAddress6Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Party to which an amount of money is due.',
                },
              ),
            ),
            CreditorAccount: Type.Object(
              {
                Identification: Identification0Schema,
                Name: Type.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            CreditorAgent: Type.Optional(
              Type.Object(
                {
                  Identification: Type.Optional(Identification1Schema),
                  Name: Type.Optional(NameSchema),
                  PostalAddress: Type.Optional(OBPostalAddress6Schema),
                  SchemeName: Type.Optional(
                    OBExternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                },
                {
                  additionalProperties: false,
                  description: 'Financial institution servicing an account for the creditor.',
                },
              ),
            ),
            CurrencyOfTransfer: Type.String({
              pattern: '^[A-Z]{3,3}$',
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            DestinationCountryCode: Type.Optional(
              Type.String({
                pattern: '[A-Z]{2,2}',
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            EndToEndIdentification: Type.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
            }),
            ExchangeRateInformation: Type.Optional(
              Type.Object(
                {
                  ContractIdentification: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 256,
                      description:
                        'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                    }),
                  ),
                  ExchangeRate: Type.Optional(
                    Type.Number({
                      description:
                        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                    }),
                  ),
                  RateType: Type.Union(
                    [Type.Literal('Actual'), Type.Literal('Agreed'), Type.Literal('Indicative')],
                    { description: 'Specifies the type used to complete the currency exchange.' },
                  ),
                  UnitCurrency: Type.String({
                    pattern: '^[A-Z]{3,3}$',
                    description:
                      'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                  }),
                },
                {
                  additionalProperties: false,
                  description: 'Provides details on the currency exchange rate and contract.',
                },
              ),
            ),
            ExtendedPurpose: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 140,
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            InstructedAmount: Type.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              },
            ),
            InstructionIdentification: Type.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            InstructionPriority: Type.Optional(
              Type.Union([Type.Literal('Normal'), Type.Literal('Urgent')], {
                description:
                  'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
              }),
            ),
            LocalInstrument: Type.Optional(OBExternalLocalInstrument1CodeSchema),
            Purpose: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 4,
                description:
                  'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
              }),
            ),
            RemittanceInformation: Type.Optional(
              Type.Object(
                {
                  Reference: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 140,
                      description:
                        "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                    }),
                  ),
                },
                {
                  additionalProperties: false,
                  description:
                    "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
                },
              ),
            ),
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single international payment.',
          },
        ),
        InternationalPaymentId: Type.String({
          minLength: 1,
          maxLength: 40,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the international payment resource.',
        }),
        MultiAuthorisation: Type.Optional(
          Type.Object(
            {
              ExpirationDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              LastUpdateDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Last date and time at the authorisation flow was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              NumberReceived: Type.Optional(
                Type.Integer({ description: 'Number of authorisations received.' }),
              ),
              NumberRequired: Type.Optional(
                Type.Integer({
                  description:
                    'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
                }),
              ),
              Status: Type.Union(
                [
                  Type.Literal('Authorised'),
                  Type.Literal('AwaitingFurtherAuthorisation'),
                  Type.Literal('Rejected'),
                ],
                { description: 'Specifies the status of the authorisation flow in code form.' },
              ),
            },
            {
              additionalProperties: false,
              description: 'The multiple authorisation flow response from the ASPSP.',
            },
          ),
        ),
        Refund: Type.Optional(
          Type.Object(
            {
              Account: Type.Object(
                {
                  Identification: Identification0Schema,
                  Name: Type.String({
                    minLength: 1,
                    maxLength: 350,
                    description:
                      'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                  }),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description: 'Provides the details to identify an account.',
                },
              ),
              Agent: Type.Optional(
                Type.Object(
                  {
                    Identification: Type.Optional(Identification1Schema),
                    Name: Type.Optional(NameSchema),
                    PostalAddress: Type.Optional(OBPostalAddress6Schema),
                    SchemeName: Type.Optional(
                      OBExternalFinancialInstitutionIdentification4CodeSchema,
                    ),
                  },
                  {
                    additionalProperties: false,
                    description:
                      'Set of elements used to uniquely and unambiguously identify a financial institution or a branch of a financial institution.',
                  },
                ),
              ),
              Creditor: Type.Optional(
                Type.Object(
                  {
                    Name: Type.Optional(
                      Type.String({
                        minLength: 1,
                        maxLength: 140,
                        description:
                          'Name by which a party is known and which is usually used to identify that party.',
                      }),
                    ),
                    PostalAddress: Type.Optional(OBPostalAddress6Schema),
                  },
                  {
                    additionalProperties: false,
                    description: 'Set of elements used to identify a person or an organisation.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        Status: Type.Union(
          [
            Type.Literal('AcceptedCreditSettlementCompleted'),
            Type.Literal('AcceptedSettlementCompleted'),
            Type.Literal('AcceptedSettlementInProcess'),
            Type.Literal('AcceptedWithoutPosting'),
            Type.Literal('Pending'),
            Type.Literal('Rejected'),
          ],
          { description: 'Specifies the status of the payment information group.' },
        ),
        StatusUpdateDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      },
      { additionalProperties: false },
    ),
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBWriteInternationalResponse5', additionalProperties: false },
)

export type OBWriteInternationalResponse5 = Static<typeof OBWriteInternationalResponse5Schema>

export const OBWriteInternationalScheduled3Schema = Type.Object(
  {
    Data: Type.Object(
      {
        ConsentId: Type.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        Initiation: Type.Object(
          {
            ChargeBearer: Type.Optional(OBChargeBearerType1CodeSchema),
            Creditor: Type.Optional(
              Type.Object(
                {
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 140,
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  PostalAddress: Type.Optional(OBPostalAddress6Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Party to which an amount of money is due.',
                },
              ),
            ),
            CreditorAccount: Type.Object(
              {
                Identification: Identification0Schema,
                Name: Type.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            CreditorAgent: Type.Optional(
              Type.Object(
                {
                  Identification: Type.Optional(Identification1Schema),
                  Name: Type.Optional(NameSchema),
                  PostalAddress: Type.Optional(OBPostalAddress6Schema),
                  SchemeName: Type.Optional(
                    OBExternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                },
                {
                  additionalProperties: false,
                  description: 'Financial institution servicing an account for the creditor.',
                },
              ),
            ),
            CurrencyOfTransfer: Type.String({
              pattern: '^[A-Z]{3,3}$',
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            DestinationCountryCode: Type.Optional(
              Type.String({
                pattern: '[A-Z]{2,2}',
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            EndToEndIdentification: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 35,
                description:
                  'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
              }),
            ),
            ExchangeRateInformation: Type.Optional(
              Type.Object(
                {
                  ContractIdentification: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 256,
                      description:
                        'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                    }),
                  ),
                  ExchangeRate: Type.Optional(
                    Type.Number({
                      description:
                        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                    }),
                  ),
                  RateType: Type.Union(
                    [Type.Literal('Actual'), Type.Literal('Agreed'), Type.Literal('Indicative')],
                    { description: 'Specifies the type used to complete the currency exchange.' },
                  ),
                  UnitCurrency: Type.String({
                    pattern: '^[A-Z]{3,3}$',
                    description:
                      'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                  }),
                },
                {
                  additionalProperties: false,
                  description: 'Provides details on the currency exchange rate and contract.',
                },
              ),
            ),
            ExtendedPurpose: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 140,
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            InstructedAmount: Type.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              },
            ),
            InstructionIdentification: Type.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            InstructionPriority: Type.Optional(
              Type.Union([Type.Literal('Normal'), Type.Literal('Urgent')], {
                description:
                  'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
              }),
            ),
            LocalInstrument: Type.Optional(OBExternalLocalInstrument1CodeSchema),
            Purpose: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 4,
                description:
                  'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
              }),
            ),
            RemittanceInformation: Type.Optional(
              Type.Object(
                {
                  Reference: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 140,
                      description:
                        "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                    }),
                  ),
                },
                {
                  additionalProperties: false,
                  description:
                    "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
                },
              ),
            ),
            RequestedExecutionDateTime: Type.String({
              format: 'date-time',
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled international payment.',
          },
        ),
      },
      { additionalProperties: false },
    ),
    Risk: OBRisk1Schema,
  },
  { ref: 'OBWriteInternationalScheduled3', additionalProperties: false },
)

export type OBWriteInternationalScheduled3 = Static<typeof OBWriteInternationalScheduled3Schema>

export const OBWriteInternationalScheduledConsent5Schema = Type.Object(
  {
    Data: Type.Object(
      {
        Authorisation: Type.Optional(
          Type.Object(
            {
              AuthorisationType: Type.Union([Type.Literal('Any'), Type.Literal('Single')], {
                description: 'Type of authorisation flow requested.',
              }),
              CompletionDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            },
            {
              additionalProperties: false,
              description: 'The authorisation type request from the TPP.',
            },
          ),
        ),
        Initiation: Type.Object(
          {
            ChargeBearer: Type.Optional(OBChargeBearerType1CodeSchema),
            Creditor: Type.Optional(
              Type.Object(
                {
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 140,
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  PostalAddress: Type.Optional(OBPostalAddress6Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Party to which an amount of money is due.',
                },
              ),
            ),
            CreditorAccount: Type.Object(
              {
                Identification: Identification0Schema,
                Name: Type.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            CreditorAgent: Type.Optional(
              Type.Object(
                {
                  Identification: Type.Optional(Identification1Schema),
                  Name: Type.Optional(NameSchema),
                  PostalAddress: Type.Optional(OBPostalAddress6Schema),
                  SchemeName: Type.Optional(
                    OBExternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                },
                {
                  additionalProperties: false,
                  description: 'Financial institution servicing an account for the creditor.',
                },
              ),
            ),
            CurrencyOfTransfer: Type.String({
              pattern: '^[A-Z]{3,3}$',
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            DestinationCountryCode: Type.Optional(
              Type.String({
                pattern: '[A-Z]{2,2}',
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            EndToEndIdentification: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 35,
                description:
                  'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
              }),
            ),
            ExchangeRateInformation: Type.Optional(
              Type.Object(
                {
                  ContractIdentification: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 256,
                      description:
                        'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                    }),
                  ),
                  ExchangeRate: Type.Optional(
                    Type.Number({
                      description:
                        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                    }),
                  ),
                  RateType: Type.Union(
                    [Type.Literal('Actual'), Type.Literal('Agreed'), Type.Literal('Indicative')],
                    { description: 'Specifies the type used to complete the currency exchange.' },
                  ),
                  UnitCurrency: Type.String({
                    pattern: '^[A-Z]{3,3}$',
                    description:
                      'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                  }),
                },
                {
                  additionalProperties: false,
                  description: 'Provides details on the currency exchange rate and contract.',
                },
              ),
            ),
            ExtendedPurpose: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 140,
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            InstructedAmount: Type.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              },
            ),
            InstructionIdentification: Type.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            InstructionPriority: Type.Optional(
              Type.Union([Type.Literal('Normal'), Type.Literal('Urgent')], {
                description:
                  'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
              }),
            ),
            LocalInstrument: Type.Optional(OBExternalLocalInstrument1CodeSchema),
            Purpose: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 4,
                description:
                  'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
              }),
            ),
            RemittanceInformation: Type.Optional(
              Type.Object(
                {
                  Reference: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 140,
                      description:
                        "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                    }),
                  ),
                },
                {
                  additionalProperties: false,
                  description:
                    "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
                },
              ),
            ),
            RequestedExecutionDateTime: Type.String({
              format: 'date-time',
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled international payment.',
          },
        ),
        Permission: Type.Literal('Create', {
          description: 'Specifies the Open Banking service request types.',
        }),
        ReadRefundAccount: Type.Optional(
          Type.Union([Type.Literal('No'), Type.Literal('Yes')], {
            description: 'Specifies to share the refund account details with PISP',
          }),
        ),
        SCASupportData: Type.Optional(OBSCASupportData1Schema),
      },
      { additionalProperties: false },
    ),
    Risk: OBRisk1Schema,
  },
  { ref: 'OBWriteInternationalScheduledConsent5', additionalProperties: false },
)

export type OBWriteInternationalScheduledConsent5 = Static<
  typeof OBWriteInternationalScheduledConsent5Schema
>

export const OBWriteInternationalScheduledConsentResponse6Schema = Type.Object(
  {
    Data: Type.Object(
      {
        Authorisation: Type.Optional(
          Type.Object(
            {
              AuthorisationType: Type.Union([Type.Literal('Any'), Type.Literal('Single')], {
                description: 'Type of authorisation flow requested.',
              }),
              CompletionDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            },
            {
              additionalProperties: false,
              description: 'The authorisation type request from the TPP.',
            },
          ),
        ),
        Charges: Type.Optional(
          Type.Array(
            Type.Object(
              {
                Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
                ChargeBearer: OBChargeBearerType1CodeSchema,
                Type: OBExternalPaymentChargeType1CodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              },
            ),
          ),
        ),
        ConsentId: Type.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        CutOffDateTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Specified cut-off date and time for the payment consent.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Debtor: Type.Optional(OBCashAccountDebtor4Schema),
        ExchangeRateInformation: Type.Optional(
          Type.Object(
            {
              ContractIdentification: Type.Optional(
                Type.String({
                  minLength: 1,
                  maxLength: 256,
                  description:
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                }),
              ),
              ExchangeRate: Type.Number({
                description:
                  'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
              }),
              ExpirationDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Specified date and time the exchange rate agreement will expire.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              RateType: Type.Union(
                [Type.Literal('Actual'), Type.Literal('Agreed'), Type.Literal('Indicative')],
                { description: 'Specifies the type used to complete the currency exchange.' },
              ),
              UnitCurrency: Type.String({
                pattern: '^[A-Z]{3,3}$',
                description:
                  'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
              }),
            },
            {
              additionalProperties: false,
              description:
                'Further detailed information on the exchange rate that has been used in the payment transaction.',
            },
          ),
        ),
        ExpectedExecutionDateTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Expected execution date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedSettlementDateTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Expected settlement date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Initiation: Type.Object(
          {
            ChargeBearer: Type.Optional(OBChargeBearerType1CodeSchema),
            Creditor: Type.Optional(
              Type.Object(
                {
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  PostalAddress: Type.Optional(OBPostalAddress6Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Party to which an amount of money is due.',
                },
              ),
            ),
            CreditorAccount: Type.Object(
              {
                Identification: Identification0Schema,
                Name: Type.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            CreditorAgent: Type.Optional(
              Type.Object(
                {
                  Identification: Type.Optional(Identification1Schema),
                  Name: Type.Optional(NameSchema),
                  PostalAddress: Type.Optional(OBPostalAddress6Schema),
                  SchemeName: Type.Optional(
                    OBExternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                },
                {
                  additionalProperties: false,
                  description: 'Financial institution servicing an account for the creditor.',
                },
              ),
            ),
            CurrencyOfTransfer: Type.String({
              pattern: '^[A-Z]{3,3}$',
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            DestinationCountryCode: Type.Optional(
              Type.String({
                pattern: '[A-Z]{2,2}',
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            EndToEndIdentification: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 35,
                description:
                  'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
              }),
            ),
            ExchangeRateInformation: Type.Optional(
              Type.Object(
                {
                  ContractIdentification: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 256,
                      description:
                        'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                    }),
                  ),
                  ExchangeRate: Type.Optional(
                    Type.Number({
                      description:
                        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                    }),
                  ),
                  RateType: Type.Union(
                    [Type.Literal('Actual'), Type.Literal('Agreed'), Type.Literal('Indicative')],
                    { description: 'Specifies the type used to complete the currency exchange.' },
                  ),
                  UnitCurrency: Type.String({
                    pattern: '^[A-Z]{3,3}$',
                    description:
                      'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                  }),
                },
                {
                  additionalProperties: false,
                  description: 'Provides details on the currency exchange rate and contract.',
                },
              ),
            ),
            ExtendedPurpose: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 140,
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            InstructedAmount: Type.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              },
            ),
            InstructionIdentification: Type.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            InstructionPriority: Type.Optional(
              Type.Union([Type.Literal('Normal'), Type.Literal('Urgent')], {
                description:
                  'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
              }),
            ),
            LocalInstrument: Type.Optional(OBExternalLocalInstrument1CodeSchema),
            Purpose: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 4,
                description:
                  'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
              }),
            ),
            RemittanceInformation: Type.Optional(
              Type.Object(
                {
                  Reference: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 140,
                      description:
                        "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                    }),
                  ),
                },
                {
                  additionalProperties: false,
                  description:
                    "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
                },
              ),
            ),
            RequestedExecutionDateTime: Type.String({
              format: 'date-time',
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled international payment.',
          },
        ),
        Permission: Type.Literal('Create', {
          description: 'Specifies the Open Banking service request types.',
        }),
        ReadRefundAccount: Type.Optional(
          Type.Union([Type.Literal('No'), Type.Literal('Yes')], {
            description: 'Specifies to share the refund account details with PISP',
          }),
        ),
        SCASupportData: Type.Optional(OBSCASupportData1Schema),
        Status: Type.Union(
          [
            Type.Literal('Authorised'),
            Type.Literal('AwaitingAuthorisation'),
            Type.Literal('Consumed'),
            Type.Literal('Rejected'),
          ],
          { description: 'Specifies the status of consent resource in code form.' },
        ),
        StatusUpdateDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      },
      { additionalProperties: false },
    ),
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
    Risk: OBRisk1Schema,
  },
  { ref: 'OBWriteInternationalScheduledConsentResponse6', additionalProperties: false },
)

export type OBWriteInternationalScheduledConsentResponse6 = Static<
  typeof OBWriteInternationalScheduledConsentResponse6Schema
>

export const OBWriteInternationalScheduledResponse6Schema = Type.Object(
  {
    Data: Type.Object(
      {
        Charges: Type.Optional(
          Type.Array(
            Type.Object(
              {
                Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
                ChargeBearer: OBChargeBearerType1CodeSchema,
                Type: OBExternalPaymentChargeType1CodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              },
            ),
          ),
        ),
        ConsentId: Type.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the message was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Debtor: Type.Optional(OBCashAccountDebtor4Schema),
        ExchangeRateInformation: Type.Optional(
          Type.Object(
            {
              ContractIdentification: Type.Optional(
                Type.String({
                  minLength: 1,
                  maxLength: 256,
                  description:
                    'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                }),
              ),
              ExchangeRate: Type.Number({
                description:
                  'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
              }),
              ExpirationDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Specified date and time the exchange rate agreement will expire.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              RateType: Type.Union(
                [Type.Literal('Actual'), Type.Literal('Agreed'), Type.Literal('Indicative')],
                { description: 'Specifies the type used to complete the currency exchange.' },
              ),
              UnitCurrency: Type.String({
                pattern: '^[A-Z]{3,3}$',
                description:
                  'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
              }),
            },
            {
              additionalProperties: false,
              description:
                'Further detailed information on the exchange rate that has been used in the payment transaction.',
            },
          ),
        ),
        ExpectedExecutionDateTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Expected execution date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        ExpectedSettlementDateTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Expected settlement date and time for the payment resource.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Initiation: Type.Object(
          {
            ChargeBearer: Type.Optional(OBChargeBearerType1CodeSchema),
            Creditor: Type.Optional(
              Type.Object(
                {
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 140,
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  PostalAddress: Type.Optional(OBPostalAddress6Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Party to which an amount of money is due.',
                },
              ),
            ),
            CreditorAccount: Type.Object(
              {
                Identification: Identification0Schema,
                Name: Type.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
              },
              {
                additionalProperties: false,
                description:
                  'Unambiguous identification of the account of the creditor to which a credit entry will be posted as a result of the payment transaction.',
              },
            ),
            CreditorAgent: Type.Optional(
              Type.Object(
                {
                  Identification: Type.Optional(Identification1Schema),
                  Name: Type.Optional(NameSchema),
                  PostalAddress: Type.Optional(OBPostalAddress6Schema),
                  SchemeName: Type.Optional(
                    OBExternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                },
                {
                  additionalProperties: false,
                  description: 'Financial institution servicing an account for the creditor.',
                },
              ),
            ),
            CurrencyOfTransfer: Type.String({
              pattern: '^[A-Z]{3,3}$',
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            DestinationCountryCode: Type.Optional(
              Type.String({
                pattern: '[A-Z]{2,2}',
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            EndToEndIdentification: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 35,
                description:
                  'Unique identification assigned by the initiating party to unambiguously identify the transaction. This identification is passed on, unchanged, throughout the entire end-to-end chain.\nUsage: The end-to-end identification can be used for reconciliation or to link tasks relating to the transaction. It can be included in several messages related to the transaction.\nOB: The Faster Payments Scheme can only access 31 characters for the EndToEndIdentification field.',
              }),
            ),
            ExchangeRateInformation: Type.Optional(
              Type.Object(
                {
                  ContractIdentification: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 256,
                      description:
                        'Unique and unambiguous reference to the foreign exchange contract agreed between the initiating party/creditor and the debtor agent.',
                    }),
                  ),
                  ExchangeRate: Type.Optional(
                    Type.Number({
                      description:
                        'The factor used for conversion of an amount from one currency to another. This reflects the price at which one currency was bought with another currency.',
                    }),
                  ),
                  RateType: Type.Union(
                    [Type.Literal('Actual'), Type.Literal('Agreed'), Type.Literal('Indicative')],
                    { description: 'Specifies the type used to complete the currency exchange.' },
                  ),
                  UnitCurrency: Type.String({
                    pattern: '^[A-Z]{3,3}$',
                    description:
                      'Currency in which the rate of exchange is expressed in a currency exchange. In the example 1GBP = xxxCUR, the unit currency is GBP.',
                  }),
                },
                {
                  additionalProperties: false,
                  description: 'Provides details on the currency exchange rate and contract.',
                },
              ),
            ),
            ExtendedPurpose: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 140,
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            InstructedAmount: Type.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              },
            ),
            InstructionIdentification: Type.String({
              minLength: 1,
              maxLength: 35,
              description:
                'Unique identification as assigned by an instructing party for an instructed party to unambiguously identify the instruction.\nUsage: the  instruction identification is a point to point reference that can be used between the instructing party and the instructed party to refer to the individual instruction. It can be included in several messages related to the instruction.',
            }),
            InstructionPriority: Type.Optional(
              Type.Union([Type.Literal('Normal'), Type.Literal('Urgent')], {
                description:
                  'Indicator of the urgency or order of importance that the instructing party would like the instructed party to apply to the processing of the instruction.',
              }),
            ),
            LocalInstrument: Type.Optional(OBExternalLocalInstrument1CodeSchema),
            Purpose: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 4,
                description:
                  'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
              }),
            ),
            RemittanceInformation: Type.Optional(
              Type.Object(
                {
                  Reference: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.\nOB: The Faster Payments Scheme can only accept 18 characters for the ReferenceInformation field - which is where this ISO field will be mapped.",
                    }),
                  ),
                  Unstructured: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 140,
                      description:
                        "Information supplied to enable the matching/reconciliation of an entry with the items that the payment is intended to settle, such as commercial invoices in an accounts' receivable system, in an unstructured form.",
                    }),
                  ),
                },
                {
                  additionalProperties: false,
                  description:
                    "Information supplied to enable the matching of an entry with the items that the transfer is intended to settle, such as commercial invoices in an accounts' receivable system.",
                },
              ),
            ),
            RequestedExecutionDateTime: Type.String({
              format: 'date-time',
              description:
                "Date at which the initiating party requests the clearing agent to process the payment. \nUsage: This is the date on which the debtor's account is to be debited.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00",
            }),
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for a single scheduled international payment.',
          },
        ),
        InternationalScheduledPaymentId: Type.String({
          minLength: 1,
          maxLength: 40,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the international scheduled payment resource.',
        }),
        MultiAuthorisation: Type.Optional(
          Type.Object(
            {
              ExpirationDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              LastUpdateDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Last date and time at the authorisation flow was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              NumberReceived: Type.Optional(
                Type.Integer({ description: 'Number of authorisations received.' }),
              ),
              NumberRequired: Type.Optional(
                Type.Integer({
                  description:
                    'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
                }),
              ),
              Status: Type.Union(
                [
                  Type.Literal('Authorised'),
                  Type.Literal('AwaitingFurtherAuthorisation'),
                  Type.Literal('Rejected'),
                ],
                { description: 'Specifies the status of the authorisation flow in code form.' },
              ),
            },
            {
              additionalProperties: false,
              description: 'The multiple authorisation flow response from the ASPSP.',
            },
          ),
        ),
        Refund: Type.Optional(
          Type.Object(
            {
              Account: Type.Object(
                {
                  Identification: Identification0Schema,
                  Name: Type.String({
                    minLength: 1,
                    maxLength: 350,
                    description:
                      'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                  }),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description: 'Provides the details to identify an account.',
                },
              ),
              Agent: Type.Optional(
                Type.Object(
                  {
                    Identification: Type.Optional(Identification1Schema),
                    Name: Type.Optional(NameSchema),
                    PostalAddress: Type.Optional(OBPostalAddress6Schema),
                    SchemeName: Type.Optional(
                      OBExternalFinancialInstitutionIdentification4CodeSchema,
                    ),
                  },
                  {
                    additionalProperties: false,
                    description:
                      'Set of elements used to uniquely and unambiguously identify a financial institution or a branch of a financial institution.',
                  },
                ),
              ),
              Creditor: Type.Optional(
                Type.Object(
                  {
                    Name: Type.Optional(
                      Type.String({
                        minLength: 1,
                        maxLength: 140,
                        description:
                          'Name by which a party is known and which is usually used to identify that party.',
                      }),
                    ),
                    PostalAddress: Type.Optional(OBPostalAddress6Schema),
                  },
                  {
                    additionalProperties: false,
                    description: 'Set of elements used to identify a person or an organisation.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        Status: Type.Union(
          [
            Type.Literal('Cancelled'),
            Type.Literal('InitiationCompleted'),
            Type.Literal('InitiationFailed'),
            Type.Literal('InitiationPending'),
          ],
          { description: 'Specifies the status of the payment order resource.' },
        ),
        StatusUpdateDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      },
      { additionalProperties: false },
    ),
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBWriteInternationalScheduledResponse6', additionalProperties: false },
)

export type OBWriteInternationalScheduledResponse6 = Static<
  typeof OBWriteInternationalScheduledResponse6Schema
>

export const OBWriteInternationalStandingOrder4Schema = Type.Object(
  {
    Data: Type.Object(
      {
        ConsentId: Type.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        Initiation: Type.Object(
          {
            ChargeBearer: Type.Optional(OBChargeBearerType1CodeSchema),
            Creditor: Type.Optional(
              Type.Object(
                {
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  PostalAddress: Type.Optional(OBPostalAddress6Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Party to which an amount of money is due.',
                },
              ),
            ),
            CreditorAccount: Type.Object(
              {
                Identification: Identification0Schema,
                Name: Type.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
              },
              {
                additionalProperties: false,
                description: 'Provides the details to identify the beneficiary account.',
              },
            ),
            CreditorAgent: Type.Optional(
              Type.Object(
                {
                  Identification: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        'Unique and unambiguous identification of the servicing institution.',
                    }),
                  ),
                  Name: Type.Optional(NameSchema),
                  PostalAddress: Type.Optional(OBPostalAddress6Schema),
                  SchemeName: Type.Optional(
                    OBExternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                },
                {
                  additionalProperties: false,
                  description:
                    'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
                },
              ),
            ),
            CurrencyOfTransfer: Type.String({
              pattern: '^[A-Z]{3,3}$',
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description: 'Provides the details to identify the debtor account.',
                },
              ),
            ),
            DestinationCountryCode: Type.Optional(
              Type.String({
                pattern: '[A-Z]{2,2}',
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            ExtendedPurpose: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 140,
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            FinalPaymentDateTime: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              }),
            ),
            FirstPaymentDateTime: Type.String({
              format: 'date-time',
              description:
                'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            }),
            Frequency: Type.String({
              pattern:
                '^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
              description:
                'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED). \nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
            }),
            InstructedAmount: Type.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              },
            ),
            NumberOfPayments: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 35,
                description:
                  'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
              }),
            ),
            Purpose: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 4,
                description:
                  'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
              }),
            ),
            Reference: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 35,
                description:
                  "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
              }),
            ),
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for an international standing order.',
          },
        ),
      },
      { additionalProperties: false },
    ),
    Risk: OBRisk1Schema,
  },
  { ref: 'OBWriteInternationalStandingOrder4', additionalProperties: false },
)

export type OBWriteInternationalStandingOrder4 = Static<
  typeof OBWriteInternationalStandingOrder4Schema
>

export const OBWriteInternationalStandingOrderConsent6Schema = Type.Object(
  {
    Data: Type.Object(
      {
        Authorisation: Type.Optional(
          Type.Object(
            {
              AuthorisationType: Type.Union([Type.Literal('Any'), Type.Literal('Single')], {
                description: 'Type of authorisation flow requested.',
              }),
              CompletionDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            },
            {
              additionalProperties: false,
              description: 'The authorisation type request from the TPP.',
            },
          ),
        ),
        Initiation: Type.Object(
          {
            ChargeBearer: Type.Optional(OBChargeBearerType1CodeSchema),
            Creditor: Type.Optional(
              Type.Object(
                {
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  PostalAddress: Type.Optional(OBPostalAddress6Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Party to which an amount of money is due.',
                },
              ),
            ),
            CreditorAccount: Type.Object(
              {
                Identification: Identification0Schema,
                Name: Type.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
              },
              {
                additionalProperties: false,
                description: 'Provides the details to identify the beneficiary account.',
              },
            ),
            CreditorAgent: Type.Optional(
              Type.Object(
                {
                  Identification: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        'Unique and unambiguous identification of the servicing institution.',
                    }),
                  ),
                  Name: Type.Optional(NameSchema),
                  PostalAddress: Type.Optional(OBPostalAddress6Schema),
                  SchemeName: Type.Optional(
                    OBExternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                },
                {
                  additionalProperties: false,
                  description:
                    'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
                },
              ),
            ),
            CurrencyOfTransfer: Type.String({
              pattern: '^[A-Z]{3,3}$',
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description: 'Provides the details to identify the debtor account.',
                },
              ),
            ),
            DestinationCountryCode: Type.Optional(
              Type.String({
                pattern: '[A-Z]{2,2}',
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            ExtendedPurpose: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 140,
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            FinalPaymentDateTime: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              }),
            ),
            FirstPaymentDateTime: Type.String({
              format: 'date-time',
              description:
                'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            }),
            Frequency: Type.String({
              pattern:
                '^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
              description:
                'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED). \nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
            }),
            InstructedAmount: Type.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              },
            ),
            NumberOfPayments: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 35,
                description:
                  'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
              }),
            ),
            Purpose: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 4,
                description:
                  'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
              }),
            ),
            Reference: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 35,
                description:
                  "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
              }),
            ),
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for an international standing order.',
          },
        ),
        Permission: Type.Literal('Create', {
          description: 'Specifies the Open Banking service request types.',
        }),
        ReadRefundAccount: Type.Optional(
          Type.Union([Type.Literal('No'), Type.Literal('Yes')], {
            description: 'Specifies to share the refund account details with PISP',
          }),
        ),
        SCASupportData: Type.Optional(OBSCASupportData1Schema),
      },
      { additionalProperties: false },
    ),
    Risk: OBRisk1Schema,
  },
  { ref: 'OBWriteInternationalStandingOrderConsent6', additionalProperties: false },
)

export type OBWriteInternationalStandingOrderConsent6 = Static<
  typeof OBWriteInternationalStandingOrderConsent6Schema
>

export const OBWriteInternationalStandingOrderConsentResponse7Schema = Type.Object(
  {
    Data: Type.Object(
      {
        Authorisation: Type.Optional(
          Type.Object(
            {
              AuthorisationType: Type.Union([Type.Literal('Any'), Type.Literal('Single')], {
                description: 'Type of authorisation flow requested.',
              }),
              CompletionDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
            },
            {
              additionalProperties: false,
              description: 'The authorisation type request from the TPP.',
            },
          ),
        ),
        Charges: Type.Optional(
          Type.Array(
            Type.Object(
              {
                Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
                ChargeBearer: OBChargeBearerType1CodeSchema,
                Type: OBExternalPaymentChargeType1CodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              },
            ),
          ),
        ),
        ConsentId: Type.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        CutOffDateTime: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'Specified cut-off date and time for the payment consent.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
          }),
        ),
        Debtor: Type.Optional(OBCashAccountDebtor4Schema),
        Initiation: Type.Object(
          {
            ChargeBearer: Type.Optional(OBChargeBearerType1CodeSchema),
            Creditor: Type.Optional(
              Type.Object(
                {
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  PostalAddress: Type.Optional(OBPostalAddress6Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Party to which an amount of money is due.',
                },
              ),
            ),
            CreditorAccount: Type.Object(
              {
                Identification: Identification0Schema,
                Name: Type.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
              },
              {
                additionalProperties: false,
                description: 'Provides the details to identify the beneficiary account.',
              },
            ),
            CreditorAgent: Type.Optional(
              Type.Object(
                {
                  Identification: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        'Unique and unambiguous identification of the servicing institution.',
                    }),
                  ),
                  Name: Type.Optional(NameSchema),
                  PostalAddress: Type.Optional(OBPostalAddress6Schema),
                  SchemeName: Type.Optional(
                    OBExternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                },
                {
                  additionalProperties: false,
                  description:
                    'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
                },
              ),
            ),
            CurrencyOfTransfer: Type.String({
              pattern: '^[A-Z]{3,3}$',
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            DestinationCountryCode: Type.Optional(
              Type.String({
                pattern: '[A-Z]{2,2}',
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            ExtendedPurpose: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 140,
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            FinalPaymentDateTime: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              }),
            ),
            FirstPaymentDateTime: Type.String({
              format: 'date-time',
              description:
                'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            }),
            Frequency: Type.String({
              pattern:
                '^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
              description:
                'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED). \nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
            }),
            InstructedAmount: Type.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              },
            ),
            NumberOfPayments: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 35,
                description:
                  'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
              }),
            ),
            Purpose: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 4,
                description:
                  'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
              }),
            ),
            Reference: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 35,
                description:
                  "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
              }),
            ),
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for an international standing order.',
          },
        ),
        Permission: Type.Literal('Create', {
          description: 'Specifies the Open Banking service request types.',
        }),
        ReadRefundAccount: Type.Optional(
          Type.Union([Type.Literal('No'), Type.Literal('Yes')], {
            description: 'Specifies to share the refund account details with PISP',
          }),
        ),
        SCASupportData: Type.Optional(OBSCASupportData1Schema),
        Status: Type.Union(
          [
            Type.Literal('Authorised'),
            Type.Literal('AwaitingAuthorisation'),
            Type.Literal('Consumed'),
            Type.Literal('Rejected'),
          ],
          { description: 'Specifies the status of resource in code form.' },
        ),
        StatusUpdateDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      },
      { additionalProperties: false },
    ),
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
    Risk: OBRisk1Schema,
  },
  { ref: 'OBWriteInternationalStandingOrderConsentResponse7', additionalProperties: false },
)

export type OBWriteInternationalStandingOrderConsentResponse7 = Static<
  typeof OBWriteInternationalStandingOrderConsentResponse7Schema
>

export const OBWriteInternationalStandingOrderResponse7Schema = Type.Object(
  {
    Data: Type.Object(
      {
        Charges: Type.Optional(
          Type.Array(
            Type.Object(
              {
                Amount: OBActiveOrHistoricCurrencyAndAmountSchema,
                ChargeBearer: OBChargeBearerType1CodeSchema,
                Type: OBExternalPaymentChargeType1CodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Set of elements used to provide details of a charge for the payment initiation.',
              },
            ),
          ),
        ),
        ConsentId: Type.String({
          minLength: 1,
          maxLength: 128,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the consent resource.',
        }),
        CreationDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the resource was created.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
        Debtor: Type.Optional(OBCashAccountDebtor4Schema),
        Initiation: Type.Object(
          {
            ChargeBearer: Type.Optional(OBChargeBearerType1CodeSchema),
            Creditor: Type.Optional(
              Type.Object(
                {
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        'Name by which a party is known and which is usually used to identify that party.',
                    }),
                  ),
                  PostalAddress: Type.Optional(OBPostalAddress6Schema),
                },
                {
                  additionalProperties: false,
                  description: 'Party to which an amount of money is due.',
                },
              ),
            ),
            CreditorAccount: Type.Object(
              {
                Identification: Identification0Schema,
                Name: Type.String({
                  minLength: 1,
                  maxLength: 350,
                  description:
                    'The account name is the name or names of the account owner(s) represented at an account level.\nNote, the account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                }),
                SchemeName: OBExternalAccountIdentification4CodeSchema,
                SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
              },
              {
                additionalProperties: false,
                description: 'Provides the details to identify the beneficiary account.',
              },
            ),
            CreditorAgent: Type.Optional(
              Type.Object(
                {
                  Identification: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 35,
                      description:
                        'Unique and unambiguous identification of the servicing institution.',
                    }),
                  ),
                  Name: Type.Optional(NameSchema),
                  PostalAddress: Type.Optional(OBPostalAddress6Schema),
                  SchemeName: Type.Optional(
                    OBExternalFinancialInstitutionIdentification4CodeSchema,
                  ),
                },
                {
                  additionalProperties: false,
                  description:
                    'Party that manages the account on behalf of the account owner, that is manages the registration and booking of entries on the account, calculates balances on the account and provides information about the account.\nThis is the servicer of the beneficiary account.',
                },
              ),
            ),
            CurrencyOfTransfer: Type.String({
              pattern: '^[A-Z]{3,3}$',
              description:
                "Specifies the currency of the to be transferred amount, which is different from the currency of the debtor's account.",
            }),
            DebtorAccount: Type.Optional(
              Type.Object(
                {
                  Identification: Identification0Schema,
                  Name: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 350,
                      description:
                        "The account name is the name or names of the account owner(s) represented at an account level, as displayed by the ASPSP's online channels.\nNote, the account name is not the product name or the nickname of the account.",
                    }),
                  ),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description:
                    'Unambiguous identification of the account of the debtor to which a debit entry will be made as a result of the transaction.',
                },
              ),
            ),
            DestinationCountryCode: Type.Optional(
              Type.String({
                pattern: '[A-Z]{2,2}',
                description:
                  'Country in which Credit Account is domiciled. Code to identify a country, a dependency, or another area of particular geopolitical interest, on the basis of country names obtained from the United Nations (ISO 3166, Alpha-2 code).',
              }),
            ),
            ExtendedPurpose: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 140,
                description:
                  'Specifies the purpose of an international payment, when there is no corresponding 4 character code available in the ISO20022 list of Purpose Codes.',
              }),
            ),
            FinalPaymentDateTime: Type.Optional(
              Type.String({
                format: 'date-time',
                description:
                  'The date on which the final payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
              }),
            ),
            FirstPaymentDateTime: Type.String({
              format: 'date-time',
              description:
                'The date on which the first payment for a Standing Order schedule will be made.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
            }),
            Frequency: Type.String({
              pattern:
                '^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlDay:((0[2-9])|([1-2][0-9])|3[0-1]))$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
              description:
                'Individual Definitions:\nEvryDay - Every day\nEvryWorkgDay - Every working day\nIntrvlWkDay - An interval specified in weeks (01 to 09), and the day within the week (01 to 07)\nWkInMnthDay - A monthly interval, specifying the week of the month (01 to 05) and day within the week (01 to 07)\nIntrvlMnthDay - An interval specified in months (between 01 to 06, 12, 24), specifying the day within the month (-5 to -1, 1 to 31)\nQtrDay - Quarterly (either ENGLISH, SCOTTISH, or RECEIVED). \nENGLISH = Paid on the 25th March, 24th June, 29th September and 25th December. \nSCOTTISH = Paid on the 2nd February, 15th May, 1st August and 11th November.\nRECEIVED = Paid on the 20th March, 19th June, 24th September and 20th December. \nIndividual Patterns:\nEvryDay (ScheduleCode)\nEvryWorkgDay (ScheduleCode)\nIntrvlWkDay:IntervalInWeeks:DayInWeek (ScheduleCode + IntervalInWeeks + DayInWeek)\nWkInMnthDay:WeekInMonth:DayInWeek (ScheduleCode + WeekInMonth + DayInWeek)\nIntrvlMnthDay:IntervalInMonths:DayInMonth (ScheduleCode + IntervalInMonths + DayInMonth)\nQtrDay: + either (ENGLISH, SCOTTISH or RECEIVED) ScheduleCode + QuarterDay\nThe regular expression for this element combines five smaller versions for each permitted pattern. To aid legibility - the components are presented individually here:\nEvryDay\nEvryWorkgDay\nIntrvlWkDay:0[1-9]:0[1-7]\nWkInMnthDay:0[1-5]:0[1-7]\nIntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01])\nQtrDay:(ENGLISH|SCOTTISH|RECEIVED)\nFull Regular Expression:\n^(EvryDay)$|^(EvryWorkgDay)$|^(IntrvlWkDay:0[1-9]:0[1-7])$|^(WkInMnthDay:0[1-5]:0[1-7])$|^(IntrvlMnthDay:(0[1-6]|12|24):(-0[1-5]|0[1-9]|[12][0-9]|3[01]))$|^(QtrDay:(ENGLISH|SCOTTISH|RECEIVED))$',
            }),
            InstructedAmount: Type.Object(
              {
                Amount: OBActiveCurrencyAndAmountSimpleTypeSchema,
                Currency: ActiveOrHistoricCurrencyCodeSchema,
              },
              {
                additionalProperties: false,
                description:
                  'Amount of money to be moved between the debtor and creditor, before deduction of charges, expressed in the currency as ordered by the initiating party.\nUsage: This amount has to be transported unchanged through the transaction chain.',
              },
            ),
            NumberOfPayments: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 35,
                description:
                  'Number of the payments that will be made in completing this frequency sequence including any executed since the sequence start date.',
              }),
            ),
            Purpose: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 4,
                description:
                  'Specifies the external purpose code in the format of character string with a maximum length of 4 characters.\nThe list of valid codes is an external code list published separately.\nExternal code sets can be downloaded from www.iso20022.org.',
              }),
            ),
            Reference: Type.Optional(
              Type.String({
                minLength: 1,
                maxLength: 35,
                description:
                  "Unique reference, as assigned by the creditor, to unambiguously refer to the payment transaction.\nUsage: If available, the initiating party should provide this reference in the structured remittance information, to enable reconciliation by the creditor upon receipt of the amount of money.\nIf the business context requires the use of a creditor reference or a payment remit identification, and only one identifier can be passed through the end-to-end chain, the creditor's reference or payment remittance identification should be quoted in the end-to-end transaction identification.",
              }),
            ),
            SupplementaryData: Type.Optional(OBSupplementaryData1Schema),
          },
          {
            additionalProperties: false,
            description:
              'The Initiation payload is sent by the initiating party to the ASPSP. It is used to request movement of funds from the debtor account to a creditor for an international standing order.',
          },
        ),
        InternationalStandingOrderId: Type.String({
          minLength: 1,
          maxLength: 40,
          description:
            'OB: Unique identification as assigned by the ASPSP to uniquely identify the international standing order resource.',
        }),
        MultiAuthorisation: Type.Optional(
          Type.Object(
            {
              ExpirationDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Date and time at which the requested authorisation flow must be completed.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              LastUpdateDateTime: Type.Optional(
                Type.String({
                  format: 'date-time',
                  description:
                    'Last date and time at the authorisation flow was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              ),
              NumberReceived: Type.Optional(
                Type.Integer({ description: 'Number of authorisations received.' }),
              ),
              NumberRequired: Type.Optional(
                Type.Integer({
                  description:
                    'Number of authorisations required for payment order (total required at the start of the multi authorisation journey).',
                }),
              ),
              Status: Type.Union(
                [
                  Type.Literal('Authorised'),
                  Type.Literal('AwaitingFurtherAuthorisation'),
                  Type.Literal('Rejected'),
                ],
                { description: 'Specifies the status of the authorisation flow in code form.' },
              ),
            },
            {
              additionalProperties: false,
              description: 'The multiple authorisation flow response from the ASPSP.',
            },
          ),
        ),
        Refund: Type.Optional(
          Type.Object(
            {
              Account: Type.Object(
                {
                  Identification: Identification0Schema,
                  Name: Type.String({
                    minLength: 1,
                    maxLength: 350,
                    description:
                      'Name of the account, as assigned by the account servicing institution.\nUsage: The account name is the name or names of the account owner(s) represented at an account level. The account name is not the product name or the nickname of the account.\nOB: ASPSPs may carry out name validation for Confirmation of Payee, but it is not mandatory.',
                  }),
                  SchemeName: OBExternalAccountIdentification4CodeSchema,
                  SecondaryIdentification: Type.Optional(SecondaryIdentificationSchema),
                },
                {
                  additionalProperties: false,
                  description: 'Provides the details to identify an account.',
                },
              ),
              Agent: Type.Optional(
                Type.Object(
                  {
                    Identification: Type.Optional(Identification1Schema),
                    Name: Type.Optional(NameSchema),
                    PostalAddress: Type.Optional(OBPostalAddress6Schema),
                    SchemeName: Type.Optional(
                      OBExternalFinancialInstitutionIdentification4CodeSchema,
                    ),
                  },
                  {
                    additionalProperties: false,
                    description:
                      'Set of elements used to uniquely and unambiguously identify a financial institution or a branch of a financial institution.',
                  },
                ),
              ),
              Creditor: Type.Optional(
                Type.Object(
                  {
                    Name: Type.Optional(
                      Type.String({
                        minLength: 1,
                        maxLength: 350,
                        description:
                          'Name by which a party is known and which is usually used to identify that party.',
                      }),
                    ),
                    PostalAddress: Type.Optional(OBPostalAddress6Schema),
                  },
                  {
                    additionalProperties: false,
                    description: 'Set of elements used to identify a person or an organisation.',
                  },
                ),
              ),
            },
            { additionalProperties: false },
          ),
        ),
        Status: Type.Union(
          [
            Type.Literal('Cancelled'),
            Type.Literal('InitiationCompleted'),
            Type.Literal('InitiationFailed'),
            Type.Literal('InitiationPending'),
          ],
          { description: 'Specifies the status of resource in code form.' },
        ),
        StatusUpdateDateTime: Type.String({
          format: 'date-time',
          description:
            'Date and time at which the resource status was updated.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
        }),
      },
      { additionalProperties: false },
    ),
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBWriteInternationalStandingOrderResponse7', additionalProperties: false },
)

export type OBWriteInternationalStandingOrderResponse7 = Static<
  typeof OBWriteInternationalStandingOrderResponse7Schema
>

export const OBWritePaymentDetailsResponse1Schema = Type.Object(
  {
    Data: Type.Object(
      {
        PaymentStatus: Type.Optional(
          Type.Array(
            Type.Object(
              {
                PaymentTransactionId: Type.String({
                  minLength: 1,
                  maxLength: 210,
                  description:
                    'Unique identifier for the transaction within an servicing institution. This identifier is both unique and immutable.',
                }),
                Status: Type.Union(
                  [
                    Type.Literal('Accepted'),
                    Type.Literal('AcceptedCancellationRequest'),
                    Type.Literal('AcceptedCreditSettlementCompleted'),
                    Type.Literal('AcceptedCustomerProfile'),
                    Type.Literal('AcceptedFundsChecked'),
                    Type.Literal('AcceptedSettlementCompleted'),
                    Type.Literal('AcceptedSettlementInProcess'),
                    Type.Literal('AcceptedTechnicalValidation'),
                    Type.Literal('AcceptedWithChange'),
                    Type.Literal('AcceptedWithoutPosting'),
                    Type.Literal('Cancelled'),
                    Type.Literal('NoCancellationProcess'),
                    Type.Literal('PartiallyAcceptedCancellationRequest'),
                    Type.Literal('PartiallyAcceptedTechnicalCorrect'),
                    Type.Literal('PaymentCancelled'),
                    Type.Literal('Pending'),
                    Type.Literal('PendingCancellationRequest'),
                    Type.Literal('Received'),
                    Type.Literal('Rejected'),
                    Type.Literal('RejectedCancellationRequest'),
                  ],
                  {
                    description:
                      'Status of a transfe, as assigned by the transaction administrator.',
                  },
                ),
                StatusDetail: Type.Optional(
                  Type.Object(
                    {
                      LocalInstrument: Type.Optional(OBExternalLocalInstrument1CodeSchema),
                      Status: Type.String({
                        minLength: 1,
                        maxLength: 128,
                        description:
                          'Status of a transfer, as assigned by the transaction administrator.',
                      }),
                      StatusReason: Type.Optional(
                        Type.Union(
                          [
                            Type.Literal('Cancelled'),
                            Type.Literal('PendingFailingSettlement'),
                            Type.Literal('PendingSettlement'),
                            Type.Literal('Proprietary'),
                            Type.Literal('ProprietaryRejection'),
                            Type.Literal('Suspended'),
                            Type.Literal('Unmatched'),
                          ],
                          { description: 'Reason Code provided for the status of a transfer.' },
                        ),
                      ),
                      StatusReasonDescription: Type.Optional(
                        Type.String({
                          minLength: 1,
                          maxLength: 256,
                          description: 'Reason provided for the status of a transfer.',
                        }),
                      ),
                    },
                    {
                      additionalProperties: false,
                      description: 'Payment status details as per underlying Payment Rail.',
                    },
                  ),
                ),
                StatusUpdateDateTime: Type.String({
                  format: 'date-time',
                  description:
                    'Date and time at which the status was assigned to the transfer.All dates in the JSON payloads are represented in ISO 8601 date-time format. \nAll date-time fields in responses must include the timezone. An example is below:\n2017-04-05T10:43:07+00:00',
                }),
              },
              { additionalProperties: false, description: 'Payment status details.' },
            ),
          ),
        ),
      },
      { additionalProperties: false },
    ),
    Links: Type.Optional(LinksSchema),
    Meta: Type.Optional(MetaSchema),
  },
  { ref: 'OBWritePaymentDetailsResponse1', additionalProperties: false },
)

export type OBWritePaymentDetailsResponse1 = Static<typeof OBWritePaymentDetailsResponse1Schema>

export const AuthorizationParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ConsentIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const DomesticPaymentIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const DomesticScheduledPaymentIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const DomesticStandingOrderIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FilePaymentIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const InternationalPaymentIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const InternationalScheduledPaymentIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String()),
)
export const InternationalStandingOrderPaymentIdParamsSchema = resolver(
  toStandardSchemaV1(Type.String()),
)
export const XCustomerUserAgentParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XFapiAuthDateParamsSchema = resolver(
  toStandardSchemaV1(
    Type.String({
      pattern:
        '^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \\d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \\d{4} \\d{2}:\\d{2}:\\d{2} (GMT|UTC)$',
    }),
  ),
)
export const XFapiCustomerIpAddressParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XFapiInteractionIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const XIdempotencyKeyParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^(?!\\s)(.*)(\\S)$', maxLength: 40 })),
)
export const XJwsSignatureParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteFundsConfirmationResponse1Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWriteFundsConfirmationResponse1Schema)),
    },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteFundsConfirmationResponse1Schema)),
    },
  },
  description: 'Domestic Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _200DomesticPaymentConsentsConsentIdReadResponse = {
  content: {
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticConsentResponse5Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticConsentResponse5Schema)),
    },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticConsentResponse5Schema)),
    },
  },
  description: 'Domestic Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _200DomesticPaymentsDomesticPaymentIdPaymentDetailsReadResponse = {
  content: {
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema)),
    },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema)),
    },
  },
  description: 'Payment Details Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _200DomesticPaymentsDomesticPaymentIdReadResponse = {
  content: {
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticResponse5Schema)),
    },
    'application/json': { schema: resolver(toStandardSchemaV1(OBWriteDomesticResponse5Schema)) },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticResponse5Schema)),
    },
  },
  description: 'Domestic Payments Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _200DomesticScheduledPaymentConsentsConsentIdReadResponse = {
  content: {
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticScheduledConsentResponse5Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticScheduledConsentResponse5Schema)),
    },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticScheduledConsentResponse5Schema)),
    },
  },
  description: 'Domestic Scheduled Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _200DomesticScheduledPaymentsDomesticScheduledPaymentIdPaymentDetailsReadResponse = {
  content: {
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema)),
    },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema)),
    },
  },
  description: 'Payment Details Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _200DomesticScheduledPaymentsDomesticScheduledPaymentIdReadResponse = {
  content: {
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticScheduledResponse5Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticScheduledResponse5Schema)),
    },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticScheduledResponse5Schema)),
    },
  },
  description: 'Domestic Scheduled Payments Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _200DomesticStandingOrderConsentsConsentIdReadResponse = {
  content: {
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticStandingOrderConsentResponse6Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticStandingOrderConsentResponse6Schema)),
    },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticStandingOrderConsentResponse6Schema)),
    },
  },
  description: 'Domestic Standing Order Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _200DomesticStandingOrdersDomesticStandingOrderIdPaymentDetailsReadResponse = {
  content: {
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema)),
    },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema)),
    },
  },
  description: 'Payment Details Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _200DomesticStandingOrdersDomesticStandingOrderIdReadResponse = {
  content: {
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticStandingOrderResponse6Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticStandingOrderResponse6Schema)),
    },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticStandingOrderResponse6Schema)),
    },
  },
  description: 'Domestic Standing Orders Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _200FilePaymentConsentsConsentIdFileCreatedResponse = {
  description: 'File Payment Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _200FilePaymentConsentsConsentIdFileReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(FileSchema)) },
    'application/json': { schema: resolver(toStandardSchemaV1(FileSchema)) },
    'application/json; charset=utf-8': { schema: resolver(toStandardSchemaV1(FileSchema)) },
  },
  description: 'File Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _200FilePaymentConsentsConsentIdReadResponse = {
  content: {
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteFileConsentResponse4Schema)),
    },
    'application/json': { schema: resolver(toStandardSchemaV1(OBWriteFileConsentResponse4Schema)) },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteFileConsentResponse4Schema)),
    },
  },
  description: 'File Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _200FilePaymentsFilePaymentIdPaymentDetailsReadResponse = {
  content: {
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema)),
    },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema)),
    },
  },
  description: 'Payment Details Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _200FilePaymentsFilePaymentIdReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBWriteFileResponse3Schema)) },
    'application/json': { schema: resolver(toStandardSchemaV1(OBWriteFileResponse3Schema)) },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteFileResponse3Schema)),
    },
  },
  description: 'File Payments Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _200FilePaymentsFilePaymentIdReportFileReadResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(FileSchema)) },
    'application/json': { schema: resolver(toStandardSchemaV1(FileSchema)) },
    'application/json; charset=utf-8': { schema: resolver(toStandardSchemaV1(FileSchema)) },
  },
  description: 'File Payments Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _200InternationalPaymentConsentsConsentIdFundsConfirmationReadResponse = {
  content: {
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteFundsConfirmationResponse1Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWriteFundsConfirmationResponse1Schema)),
    },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteFundsConfirmationResponse1Schema)),
    },
  },
  description: 'International Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _200InternationalPaymentConsentsConsentIdReadResponse = {
  content: {
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalConsentResponse6Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalConsentResponse6Schema)),
    },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalConsentResponse6Schema)),
    },
  },
  description: 'International Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _200InternationalPaymentsInternationalPaymentIdPaymentDetailsReadResponse = {
  content: {
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema)),
    },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema)),
    },
  },
  description: 'Payment Details Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _200InternationalPaymentsInternationalPaymentIdReadResponse = {
  content: {
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalResponse5Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalResponse5Schema)),
    },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalResponse5Schema)),
    },
  },
  description: 'International Payments Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _200InternationalScheduledPaymentConsentsConsentIdFundsConfirmationReadResponse = {
  content: {
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteFundsConfirmationResponse1Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWriteFundsConfirmationResponse1Schema)),
    },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteFundsConfirmationResponse1Schema)),
    },
  },
  description: 'International Scheduled Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _200InternationalScheduledPaymentConsentsConsentIdReadResponse = {
  content: {
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalScheduledConsentResponse6Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalScheduledConsentResponse6Schema)),
    },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalScheduledConsentResponse6Schema)),
    },
  },
  description: 'International Scheduled Payment Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _200InternationalScheduledPaymentsInternationalScheduledPaymentIdPaymentDetailsReadResponse =
  {
    content: {
      'application/jose+jwe': {
        schema: resolver(toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema)),
      },
      'application/json': {
        schema: resolver(toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema)),
      },
      'application/json; charset=utf-8': {
        schema: resolver(toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema)),
      },
    },
    description: 'Payment Details Read',
    headers: {
      'x-fapi-interaction-id': {
        description: 'An RFC4122 UID used as a correlation id.',
        schema: resolver(toStandardSchemaV1(Type.String())),
      },
      'x-jws-signature': {
        description: 'Header containing a detached JWS signature of the body of the payload.\n',
        schema: resolver(toStandardSchemaV1(Type.String())),
      },
    },
  }
export const _200InternationalScheduledPaymentsInternationalScheduledPaymentIdReadResponse = {
  content: {
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalScheduledResponse6Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalScheduledResponse6Schema)),
    },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalScheduledResponse6Schema)),
    },
  },
  description: 'International Scheduled Payments Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _200InternationalStandingOrderConsentsConsentIdReadResponse = {
  content: {
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalStandingOrderConsentResponse7Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalStandingOrderConsentResponse7Schema)),
    },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalStandingOrderConsentResponse7Schema)),
    },
  },
  description: 'International Standing Order Consents Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _200InternationalStandingOrdersInternationalStandingOrderPaymentIdPaymentDetailsReadResponse =
  {
    content: {
      'application/jose+jwe': {
        schema: resolver(toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema)),
      },
      'application/json': {
        schema: resolver(toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema)),
      },
      'application/json; charset=utf-8': {
        schema: resolver(toStandardSchemaV1(OBWritePaymentDetailsResponse1Schema)),
      },
    },
    description: 'Payment Details Read',
    headers: {
      'x-fapi-interaction-id': {
        description: 'An RFC4122 UID used as a correlation id.',
        schema: resolver(toStandardSchemaV1(Type.String())),
      },
      'x-jws-signature': {
        description: 'Header containing a detached JWS signature of the body of the payload.\n',
        schema: resolver(toStandardSchemaV1(Type.String())),
      },
    },
  }
export const _200InternationalStandingOrdersInternationalStandingOrderPaymentIdReadResponse = {
  content: {
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalStandingOrderResponse7Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalStandingOrderResponse7Schema)),
    },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalStandingOrderResponse7Schema)),
    },
  },
  description: 'International Standing Orders Read',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _201DomesticPaymentConsentsCreatedResponse = {
  content: {
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticConsentResponse5Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticConsentResponse5Schema)),
    },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticConsentResponse5Schema)),
    },
  },
  description: 'Domestic Payment Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _201DomesticPaymentsCreatedResponse = {
  content: {
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticResponse5Schema)),
    },
    'application/json': { schema: resolver(toStandardSchemaV1(OBWriteDomesticResponse5Schema)) },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticResponse5Schema)),
    },
  },
  description: 'Domestic Payments Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _201DomesticScheduledPaymentConsentsCreatedResponse = {
  content: {
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticScheduledConsentResponse5Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticScheduledConsentResponse5Schema)),
    },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticScheduledConsentResponse5Schema)),
    },
  },
  description: 'Domestic Scheduled Payment Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _201DomesticScheduledPaymentsCreatedResponse = {
  content: {
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticScheduledResponse5Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticScheduledResponse5Schema)),
    },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticScheduledResponse5Schema)),
    },
  },
  description: 'Domestic Scheduled Payments Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _201DomesticStandingOrderConsentsCreatedResponse = {
  content: {
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticStandingOrderConsentResponse6Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticStandingOrderConsentResponse6Schema)),
    },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticStandingOrderConsentResponse6Schema)),
    },
  },
  description: 'Domestic Standing Order Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _201DomesticStandingOrdersCreatedResponse = {
  content: {
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticStandingOrderResponse6Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticStandingOrderResponse6Schema)),
    },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteDomesticStandingOrderResponse6Schema)),
    },
  },
  description: 'Domestic Standing Orders Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _201FilePaymentConsentsCreatedResponse = {
  content: {
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteFileConsentResponse4Schema)),
    },
    'application/json': { schema: resolver(toStandardSchemaV1(OBWriteFileConsentResponse4Schema)) },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteFileConsentResponse4Schema)),
    },
  },
  description: 'File Payment Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _201FilePaymentsCreatedResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBWriteFileResponse3Schema)) },
    'application/json': { schema: resolver(toStandardSchemaV1(OBWriteFileResponse3Schema)) },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteFileResponse3Schema)),
    },
  },
  description: 'File Payments Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _201InternationalPaymentConsentsCreatedResponse = {
  content: {
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalConsentResponse6Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalConsentResponse6Schema)),
    },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalConsentResponse6Schema)),
    },
  },
  description: 'International Payment Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _201InternationalPaymentsCreatedResponse = {
  content: {
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalResponse5Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalResponse5Schema)),
    },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalResponse5Schema)),
    },
  },
  description: 'International Payments Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _201InternationalScheduledPaymentConsentsCreatedResponse = {
  content: {
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalScheduledConsentResponse6Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalScheduledConsentResponse6Schema)),
    },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalScheduledConsentResponse6Schema)),
    },
  },
  description: 'International Scheduled Payment Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _201InternationalScheduledPaymentsCreatedResponse = {
  content: {
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalScheduledResponse6Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalScheduledResponse6Schema)),
    },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalScheduledResponse6Schema)),
    },
  },
  description: 'International Scheduled Payments Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _201InternationalStandingOrderConsentsCreatedResponse = {
  content: {
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalStandingOrderConsentResponse7Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalStandingOrderConsentResponse7Schema)),
    },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalStandingOrderConsentResponse7Schema)),
    },
  },
  description: 'International Standing Order Consents Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _201InternationalStandingOrdersCreatedResponse = {
  content: {
    'application/jose+jwe': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalStandingOrderResponse7Schema)),
    },
    'application/json': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalStandingOrderResponse7Schema)),
    },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBWriteInternationalStandingOrderResponse7Schema)),
    },
  },
  description: 'International Standing Orders Created',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _400ErrorResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)) },
    'application/json': { schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)) },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)),
    },
  },
  description: 'Bad request',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _401ErrorResponse = {
  description: 'Unauthorized',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _403ErrorResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)) },
    'application/json': { schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)) },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)),
    },
  },
  description: 'Forbidden',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _404ErrorResponse = {
  description: 'Not found',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _405ErrorResponse = {
  description: 'Method Not Allowed',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _406ErrorResponse = {
  description: 'Not Acceptable',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _415ErrorResponse = {
  description: 'Unsupported Media Type',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _429ErrorResponse = {
  description: 'Too Many Requests',
  headers: {
    'Retry-After': {
      description: 'Number in seconds to wait',
      schema: resolver(toStandardSchemaV1(Type.Integer())),
    },
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
export const _500ErrorResponse = {
  content: {
    'application/jose+jwe': { schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)) },
    'application/json': { schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)) },
    'application/json; charset=utf-8': {
      schema: resolver(toStandardSchemaV1(OBErrorResponse1Schema)),
    },
  },
  description: 'Internal Server Error',
  headers: {
    'x-fapi-interaction-id': {
      description: 'An RFC4122 UID used as a correlation id.',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
    'x-jws-signature': {
      description: 'Header containing a detached JWS signature of the body of the payload.\n',
      schema: resolver(toStandardSchemaV1(Type.String())),
    },
  },
}
